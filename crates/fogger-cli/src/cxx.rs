use anyhow::{Context, Result, bail};
use fogger_core::build_execution_plan_with_tuning;
use fogger_protocol::{ExecutionPlan, SymbolEntry};
use std::collections::BTreeSet;
use std::env;
use std::fs;
use std::path::{Path, PathBuf};
use std::process::{Command, ExitCode};

pub struct CxxOptions {
    pub config: Option<PathBuf>,
    pub plugin: Option<PathBuf>,
    pub seed: Option<String>,
    pub args: Vec<String>,
}

/// Resolves an LLVM-compatible `clang++` binary (never Apple Clang on macOS, which cannot load
/// open-source LLVM `-fpass-plugin` shared libraries).
pub fn resolve_llvm_cxx() -> Result<PathBuf> {
    if let Ok(explicit) = env::var("FOGGER_CXX")
        && !explicit.trim().is_empty()
    {
        let cand = PathBuf::from(explicit);
        let output = Command::new(&cand)
            .arg("--version")
            .output()
            .with_context(|| format!("failed to run FOGGER_CXX='{}'", cand.display()))?;
        let ver = String::from_utf8_lossy(&output.stdout);
        if ver.contains("Apple clang") {
            bail!(
                "FOGGER_CXX='{}' is Apple Clang, which does not support LLVM -fpass-plugin. \
                 Use Homebrew LLVM (`/opt/homebrew/opt/llvm/bin/clang++`).",
                cand.display()
            );
        }
        return Ok(cand);
    }

    let candidates = [
        PathBuf::from("/opt/homebrew/opt/llvm/bin/clang++"),
        PathBuf::from("/usr/local/opt/llvm/bin/clang++"),
        PathBuf::from("clang++"),
    ];

    let mut apple_clang_seen: Option<PathBuf> = None;

    for cand in candidates {
        let output = match Command::new(&cand).arg("--version").output() {
            Ok(out) if out.status.success() => out,
            _ => continue,
        };
        let ver = String::from_utf8_lossy(&output.stdout);
        if ver.contains("Apple clang") {
            apple_clang_seen.get_or_insert(cand);
            continue;
        }
        return Ok(cand);
    }

    if let Some(apple) = apple_clang_seen {
        bail!(
            "Detected Apple Clang at '{}' which does not support LLVM -fpass-plugin. \
             Install Homebrew LLVM (`brew install llvm`) or set FOGGER_CXX=/opt/homebrew/opt/llvm/bin/clang++.",
            apple.display()
        );
    }
    bail!(
        "No LLVM clang++ compiler found. Install LLVM (`brew install llvm` on macOS or `apt install clang` on Linux) \
         or set FOGGER_CXX."
    );
}

pub fn resolve_llvm_plugin(explicit: Option<&Path>) -> Result<PathBuf> {
    let mut candidates: Vec<PathBuf> = Vec::new();
    if let Some(p) = explicit {
        candidates.push(p.to_path_buf());
    }
    if let Ok(p) = env::var("FOGGER_LLVM_PLUGIN")
        && !p.trim().is_empty()
    {
        candidates.push(PathBuf::from(p));
    }

    let lib_name = if cfg!(target_os = "macos") {
        "libfogger-llvm.dylib"
    } else if cfg!(target_os = "windows") {
        "fogger-llvm.dll"
    } else {
        "libfogger-llvm.so"
    };

    if let Ok(exe) = env::current_exe() {
        // target/debug/fogger -> repo root
        if let Some(root) = exe.parent().and_then(|p| p.parent()).and_then(|p| p.parent()) {
            candidates.push(root.join("plugins/fogger-cpp/build").join(lib_name));
        }
        if let Some(dir) = exe.parent() {
            candidates.push(dir.join(lib_name));
        }
    }
    if let Ok(cwd) = env::current_dir() {
        for ancestor in cwd.ancestors() {
            candidates.push(ancestor.join("plugins/fogger-cpp/build").join(lib_name));
        }
    }

    for cand in &candidates {
        if cand.is_file() {
            return Ok(cand.clone());
        }
    }

    bail!(
        "Could not locate LLVM pass plugin '{}'. Build it first with:\n  \
         cmake -S plugins/fogger-cpp -B plugins/fogger-cpp/build && cmake --build plugins/fogger-cpp/build\n\
         or set FOGGER_LLVM_PLUGIN.",
        lib_name
    );
}

fn find_fogger_config(explicit: Option<&Path>) -> Option<PathBuf> {
    if let Some(p) = explicit
        && p.is_file()
    {
        return Some(p.to_path_buf());
    }
    if let Ok(p) = env::var("FOGGER_CONFIG") {
        let pb = PathBuf::from(p);
        if pb.is_file() {
            return Some(pb);
        }
    }
    if let Ok(cwd) = env::current_dir() {
        for ancestor in cwd.ancestors() {
            let candidate = ancestor.join("fogger.toml");
            if candidate.is_file() {
                return Some(candidate);
            }
        }
    }
    None
}

fn find_include_dir(plugin_path: &Path) -> Option<PathBuf> {
    // plugins/fogger-cpp/build/libfogger-llvm.dylib -> plugins/fogger-cpp/include
    let inc = plugin_path.parent()?.parent()?.join("include");
    if inc.is_dir() { Some(inc) } else { None }
}

fn is_source_file_arg(arg: &str) -> bool {
    if arg.starts_with('-') {
        return false;
    }
    matches!(
        Path::new(arg).extension().and_then(|e| e.to_str()),
        Some("c" | "cc" | "cpp" | "cxx" | "C" | "mm" | "m")
    )
}

fn find_output_path(args: &[String]) -> Option<PathBuf> {
    let mut i = 0;
    while i < args.len() {
        if args[i] == "-o" && i + 1 < args.len() {
            return Some(PathBuf::from(&args[i + 1]));
        }
        if let Some(rest) = args[i].strip_prefix("-o")
            && !rest.is_empty()
        {
            return Some(PathBuf::from(rest));
        }
        i += 1;
    }
    None
}

fn merge_symbol_map_ndjson(ndjson_path: &Path, json_path: &Path) -> Result<()> {
    if !ndjson_path.is_file() {
        return Ok(());
    }
    let raw = fs::read_to_string(ndjson_path)?;
    let mut seen = BTreeSet::new();
    let mut entries: Vec<SymbolEntry> = Vec::new();
    for line in raw.lines() {
        let trimmed = line.trim();
        if trimmed.is_empty() {
            continue;
        }
        if let Ok(entry) = serde_json::from_str::<SymbolEntry>(trimmed) {
            let key = (
                entry.original.clone(),
                entry.obfuscated.clone(),
                entry.file.clone(),
            );
            if seen.insert(key) {
                entries.push(entry);
            }
        }
    }
    if let Some(parent) = json_path.parent() {
        fs::create_dir_all(parent)?;
    }
    fs::write(json_path, serde_json::to_string_pretty(&entries)?)?;
    Ok(())
}

pub fn run_cxx(opts: CxxOptions) -> Result<ExitCode> {
    let cxx = resolve_llvm_cxx()?;

    // Baseline / disabled mode: invoke LLVM clang++ directly with -DFOGGER_DISABLE
    let disabled = matches!(
        env::var("FOGGER_DISABLE").ok().as_deref(),
        Some("1" | "true" | "TRUE" | "yes")
    );
    if disabled {
        let mut cmd = Command::new(&cxx);
        if opts.args.iter().any(|a| is_source_file_arg(a)) {
            cmd.arg("-DFOGGER_DISABLE=1");
        }
        cmd.args(&opts.args);
        let status = cmd
            .status()
            .with_context(|| format!("failed to invoke {}", cxx.display()))?;
        return Ok(ExitCode::from(status.code().unwrap_or(1) as u8));
    }

    // Pass-through for pure probe flags (--version, -v, -E, -M, etc.)
    let has_sources = opts.args.iter().any(|a| is_source_file_arg(a));
    let is_compile_only = opts.args.iter().any(|a| a == "-c");
    let is_probe = opts.args.iter().any(|a| {
        matches!(
            a.as_str(),
            "--version" | "-V" | "-E" | "-dumpversion" | "-dumpmachine" | "-print-target-triple"
        )
    });
    if is_probe {
        let status = Command::new(&cxx)
            .args(&opts.args)
            .status()
            .with_context(|| format!("failed to invoke {}", cxx.display()))?;
        return Ok(ExitCode::from(status.code().unwrap_or(1) as u8));
    }

    let plugin_path = resolve_llvm_plugin(opts.plugin.as_deref())?;
    let config_path = find_fogger_config(opts.config.as_deref());
    let (workspace_root, plan): (PathBuf, ExecutionPlan) = match config_path {
        Some(cfg_path) => {
            let root = cfg_path
                .parent()
                .map(Path::to_path_buf)
                .unwrap_or_else(|| PathBuf::from("."));
            let content = fs::read_to_string(&cfg_path)
                .with_context(|| format!("failed to read {}", cfg_path.display()))?;
            let seed_env = opts.seed.or_else(|| env::var("FOGGER_SEED").ok());
            let plan = build_execution_plan_with_tuning(&content, seed_env.as_deref(), None)?;
            (root, plan)
        }
        None => {
            let root = env::current_dir()?;
            let seed_env = opts.seed.or_else(|| env::var("FOGGER_SEED").ok());
            let default_toml = "language = \"cpp\"\ndefault_tier = \"standard\"\n";
            let plan =
                build_execution_plan_with_tuning(default_toml, seed_env.as_deref(), None)?;
            (root, plan)
        }
    };

    let fogger_dir = workspace_root.join(".fogger");
    fs::create_dir_all(&fogger_dir)?;
    let plan_path = fogger_dir.join("execution-plan.json");
    fs::write(&plan_path, serde_json::to_string_pretty(&plan)?)?;

    let ndjson_sym_path = fogger_dir.join("symbol-map.ndjson");
    let json_sym_path = plan
        .symbol_map_path
        .as_deref()
        .map(|p| workspace_root.join(p))
        .unwrap_or_else(|| fogger_dir.join("symbol-map.json"));

    let mut cmd = Command::new(&cxx);
    if has_sources {
        cmd.arg(format!("-fpass-plugin={}", plugin_path.display()));
        if let Some(inc) = find_include_dir(&plugin_path) {
            cmd.arg(format!("-I{}", inc.display()));
        }
        if !opts.args.iter().any(|a| a.starts_with("-fvisibility=")) {
            cmd.arg("-fvisibility=hidden");
        }
        if !opts.args.iter().any(|a| a == "-frtti" || a == "-fno-rtti") {
            cmd.arg("-fno-rtti");
        }
    }
    cmd.args(&opts.args);
    cmd.env("FOGGER_PLAN_PATH", &plan_path);
    cmd.env("FOGGER_SYMBOL_MAP_APPEND", &ndjson_sym_path);
    cmd.env("FOGGER_SOURCE_ROOT", &workspace_root);

    let status = cmd
        .status()
        .with_context(|| format!("failed to invoke {}", cxx.display()))?;
    if !status.success() {
        return Ok(ExitCode::from(status.code().unwrap_or(1) as u8));
    }

    // Aggregate per-TU symbol entries into private .fogger/symbol-map.json
    let _ = merge_symbol_map_ndjson(&ndjson_sym_path, &json_sym_path);

    // Strip local/non-exported symbols after link when strip_symbols = true
    if !is_compile_only
        && plan.cpp.strip_symbols
        && let Some(out_path) = find_output_path(&opts.args)
        && out_path.is_file()
    {
        let strip_flag = if cfg!(target_os = "macos") {
            "-x" // macOS Mach-O: preserve global exports (*_library_init), strip local symbols
        } else {
            "--strip-unneeded"
        };
        let _ = Command::new("strip")
            .arg(strip_flag)
            .arg(&out_path)
            .status();
    }

    Ok(ExitCode::SUCCESS)
}
