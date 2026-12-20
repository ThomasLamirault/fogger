use crate::FoggerError;
use crate::plan::{build_execution_plan, parse_config, resolve_file_tier};
use crate::plugin::{read_plugin_env, resolve_plugin_command};
use fogger_protocol::{
    BuildReport, ExecutionPlan, FileMetrics, SymbolEntry, Tier, WorkerRequest, WorkerResponse,
};
use std::fs;
use std::io::{BufRead, BufReader, Write};
use std::path::{Path, PathBuf};
use std::process::{Child, ChildStdin, ChildStdout, Command, Stdio};
use walkdir::WalkDir;

#[derive(Debug, Clone)]
pub struct BuildOptions {
    pub config_path: PathBuf,
    pub input_dir: PathBuf,
    pub output_dir: PathBuf,
    pub workspace_root: PathBuf,
    pub seed_override: Option<String>,
}

pub struct PluginWorker {
    child: Child,
    stdin: ChildStdin,
    stdout: BufReader<ChildStdout>,
}

impl PluginWorker {
    pub fn spawn(command: &[String], plan: &ExecutionPlan) -> Result<Self, FoggerError> {
        let (bin, args) = command
            .split_first()
            .ok_or_else(|| FoggerError::Plugin("empty plugin command".to_string()))?;

        let mut child = Command::new(bin)
            .args(args)
            .stdin(Stdio::piped())
            .stdout(Stdio::piped())
            .stderr(Stdio::inherit())
            .spawn()
            .map_err(|e| {
                FoggerError::Plugin(format!("failed to spawn plugin '{}': {e}", command.join(" ")))
            })?;

        let stdin = child
            .stdin
            .take()
            .ok_or_else(|| FoggerError::Plugin("plugin stdin unavailable".to_string()))?;
        let stdout = child
            .stdout
            .take()
            .ok_or_else(|| FoggerError::Plugin("plugin stdout unavailable".to_string()))?;

        let mut worker = Self {
            child,
            stdin,
            stdout: BufReader::new(stdout),
        };

        worker.send(&WorkerRequest::Init { plan: plan.clone() })?;
        match worker.recv()? {
            WorkerResponse::Ready => Ok(worker),
            WorkerResponse::Error { message, .. } => Err(FoggerError::Plugin(message)),
            other => Err(FoggerError::Protocol(format!(
                "expected Ready from plugin, got {other:?}"
            ))),
        }
    }

    pub fn transform(
        &mut self,
        id: String,
        filename: String,
        code: String,
        tier: Tier,
    ) -> Result<(String, Vec<SymbolEntry>, FileMetrics), FoggerError> {
        self.send(&WorkerRequest::Transform {
            id: id.clone(),
            filename,
            code,
            tier,
        })?;

        match self.recv()? {
            WorkerResponse::Transformed {
                id: resp_id,
                code,
                symbol_map,
                metrics,
            } => {
                if resp_id != id {
                    return Err(FoggerError::Protocol(format!(
                        "mismatched response id: expected {id}, got {resp_id}"
                    )));
                }
                Ok((code, symbol_map, metrics))
            }
            WorkerResponse::Error { message, .. } => Err(FoggerError::Plugin(message)),
            other => Err(FoggerError::Protocol(format!(
                "expected Transformed from plugin, got {other:?}"
            ))),
        }
    }

    pub fn shutdown(mut self) -> Result<(), FoggerError> {
        let _ = self.send(&WorkerRequest::Shutdown);
        let _ = self.child.wait();
        Ok(())
    }

    fn send(&mut self, req: &WorkerRequest) -> Result<(), FoggerError> {
        let line = serde_json::to_string(req)
            .map_err(|e| FoggerError::Protocol(format!("serialize error: {e}")))?;
        self.stdin.write_all(line.as_bytes())?;
        self.stdin.write_all(b"\n")?;
        self.stdin.flush()?;
        Ok(())
    }

    fn recv(&mut self) -> Result<WorkerResponse, FoggerError> {
        let mut line = String::new();
        let n = self.stdout.read_line(&mut line)?;
        if n == 0 {
            return Err(FoggerError::Plugin(
                "plugin closed stdout unexpectedly".to_string(),
            ));
        }
        serde_json::from_str::<WorkerResponse>(line.trim()).map_err(|e| {
            FoggerError::Protocol(format!("invalid plugin JSON response '{line}': {e}"))
        })
    }
}

fn is_supported_source(language: &str, path: &Path) -> bool {
    let ext = path
        .extension()
        .and_then(|e| e.to_str())
        .unwrap_or("")
        .to_ascii_lowercase();
    match language {
        "js" => matches!(ext.as_str(), "js" | "mjs" | "cjs" | "ts" | "mts" | "cts"),
        "cpp" => matches!(ext.as_str(), "c" | "cc" | "cpp" | "cxx"),
        _ => false,
    }
}

pub fn run_build(opts: &BuildOptions) -> Result<BuildReport, FoggerError> {
    let toml_content = fs::read_to_string(&opts.config_path)?;
    let cfg = parse_config(&toml_content)?;
    let plan = build_execution_plan(&toml_content, opts.seed_override.as_deref())?;

    let plugin_cmd = resolve_plugin_command(
        &cfg,
        &plan.language,
        &opts.workspace_root,
        read_plugin_env(&plan.language),
    )?;

    fs::create_dir_all(&opts.output_dir)?;

    let mut worker = PluginWorker::spawn(&plugin_cmd, &plan)?;
    let mut files_metrics = Vec::new();
    let mut all_symbols = Vec::new();

    let mut entries: Vec<PathBuf> = WalkDir::new(&opts.input_dir)
        .into_iter()
        .filter_map(Result::ok)
        .filter(|e| e.file_type().is_file())
        .map(|e| e.into_path())
        .collect();
    entries.sort();

    for (idx, path) in entries.into_iter().enumerate() {
        let rel = path
            .strip_prefix(&opts.input_dir)
            .unwrap_or(&path)
            .to_string_lossy()
            .replace('\\', "/");
        let dest = opts.output_dir.join(&rel);
        if let Some(parent) = dest.parent() {
            fs::create_dir_all(parent)?;
        }

        if !is_supported_source(&plan.language, &path) {
            fs::copy(&path, &dest)?;
            continue;
        }

        let tier = resolve_file_tier(&plan, &rel)?;
        let source = fs::read_to_string(&path)?;

        if tier == Tier::Skip {
            fs::write(&dest, &source)?;
            files_metrics.push(FileMetrics {
                file: rel,
                tier: Some(Tier::Skip),
                original_bytes: source.len(),
                obfuscated_bytes: source.len(),
                ..Default::default()
            });
            continue;
        }

        let (out_code, symbols, metrics) =
            worker.transform(format!("req-{idx}"), rel.clone(), source, tier)?;
        fs::write(&dest, out_code)?;
        all_symbols.extend(symbols);
        files_metrics.push(metrics);
    }

    worker.shutdown()?;

    let total_original_bytes = files_metrics.iter().map(|m| m.original_bytes).sum();
    let total_obfuscated_bytes = files_metrics.iter().map(|m| m.obfuscated_bytes).sum();
    let total_virtualized_functions = files_metrics.iter().map(|m| m.virtualized_functions).sum();

    let report = BuildReport {
        build_seed: plan.build_seed.clone(),
        language: plan.language.clone(),
        files: files_metrics,
        total_original_bytes,
        total_obfuscated_bytes,
        total_virtualized_functions,
    };

    write_private_artifacts(&opts.workspace_root, &plan, &report, &all_symbols)?;

    Ok(report)
}

pub fn write_private_artifacts(
    workspace_root: &Path,
    plan: &ExecutionPlan,
    report: &BuildReport,
    symbols: &[SymbolEntry],
) -> Result<(), FoggerError> {
    let fogger_dir = workspace_root.join(".fogger");
    fs::create_dir_all(&fogger_dir)?;

    let report_path = fogger_dir.join("build-report.json");
    let report_json = serde_json::to_string_pretty(report)
        .map_err(|e| FoggerError::Protocol(format!("serialize report: {e}")))?;
    fs::write(report_path, report_json)?;

    if let Some(sym_rel) = &plan.symbol_map_path {
        let sym_path = if Path::new(sym_rel).is_absolute() {
            PathBuf::from(sym_rel)
        } else {
            workspace_root.join(sym_rel)
        };
        if let Some(parent) = sym_path.parent() {
            fs::create_dir_all(parent)?;
        }
        let sym_json = serde_json::to_string_pretty(symbols)
            .map_err(|e| FoggerError::Protocol(format!("serialize symbol map: {e}")))?;
        fs::write(sym_path, sym_json)?;
    }

    Ok(())
}
