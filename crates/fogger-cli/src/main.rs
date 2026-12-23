mod cxx;

use anyhow::Result;
use clap::{Parser, Subcommand};
use cxx::{CxxOptions, run_cxx};
use fogger_core::{
    BuildOptions, build_execution_plan_with_tuning, run_build, write_private_artifacts,
};
use fogger_protocol::{BuildReport, ExecutionPlan, PassTuning, SymbolEntry};
use serde::Deserialize;
use std::fs;
use std::io::{self, Read};
use std::path::PathBuf;
use std::process::ExitCode;

#[derive(Parser)]
#[command(name = "fogger", version, about = "Game-oriented multi-language obfuscator")]
struct Cli {
    #[command(subcommand)]
    command: Commands,
}

#[derive(Subcommand)]
enum Commands {
    /// Produce a canonical Execution Plan as JSON on stdout
    Plan {
        #[arg(long, default_value = "fogger.toml")]
        config: PathBuf,
        #[arg(long)]
        seed: Option<String>,
        #[arg(long)]
        tuning_json: Option<String>,
    },
    /// Obfuscate a source directory using the configured Language Plugin worker
    Build {
        #[arg(long, default_value = "fogger.toml")]
        config: PathBuf,
        #[arg(long)]
        input: PathBuf,
        #[arg(long)]
        output: PathBuf,
        #[arg(long)]
        workspace: Option<PathBuf>,
        #[arg(long)]
        seed: Option<String>,
    },
    /// Persist private build artifacts (.fogger/build-report.json and symbol-map.json) from stdin JSON
    Record {
        #[arg(long)]
        workspace: Option<PathBuf>,
    },
    /// Compile C/C++ sources via LLVM Clang with the Fogger LLVM pass plugin
    Cxx {
        #[arg(long)]
        config: Option<PathBuf>,
        #[arg(long)]
        plugin: Option<PathBuf>,
        #[arg(long)]
        seed: Option<String>,
        #[arg(trailing_var_arg = true, allow_hyphen_values = true)]
        args: Vec<String>,
    },
}

#[derive(Deserialize)]
struct RecordPayload {
    plan: ExecutionPlan,
    report: BuildReport,
    symbol_map: Vec<SymbolEntry>,
}

fn main() -> ExitCode {
    match run() {
        Ok(code) => code,
        Err(err) => {
            eprintln!("[fogger] error: {err:#}");
            ExitCode::FAILURE
        }
    }
}

fn run() -> Result<ExitCode> {
    let cli = Cli::parse();
    match cli.command {
        Commands::Plan {
            config,
            seed,
            tuning_json,
        } => {
            let content = fs::read_to_string(&config)?;
            let tuning_override: Option<PassTuning> = match tuning_json {
                Some(raw) => Some(serde_json::from_str(&raw)?),
                None => None,
            };
            let plan = build_execution_plan_with_tuning(&content, seed.as_deref(), tuning_override)?;
            println!("{}", serde_json::to_string_pretty(&plan)?);
        }
        Commands::Build {
            config,
            input,
            output,
            workspace,
            seed,
        } => {
            let workspace_root = match workspace {
                Some(p) => p,
                None => std::env::current_dir()?,
            };
            let report = run_build(&BuildOptions {
                config_path: config,
                input_dir: input,
                output_dir: output,
                workspace_root,
                seed_override: seed,
            })?;
            eprintln!(
                "[fogger] build complete (seed={}, files={}, virtualized={})",
                report.build_seed,
                report.files.len(),
                report.total_virtualized_functions
            );
            println!("{}", serde_json::to_string_pretty(&report)?);
        }
        Commands::Record { workspace } => {
            let workspace_root = match workspace {
                Some(p) => p,
                None => std::env::current_dir()?,
            };
            let mut raw = String::new();
            io::stdin().read_to_string(&mut raw)?;
            let payload: RecordPayload = serde_json::from_str(&raw)?;
            write_private_artifacts(
                &workspace_root,
                &payload.plan,
                &payload.report,
                &payload.symbol_map,
            )?;
        }
        Commands::Cxx {
            config,
            plugin,
            seed,
            args,
        } => {
            return run_cxx(CxxOptions {
                config,
                plugin,
                seed,
                args,
            });
        }
    }
    Ok(ExitCode::SUCCESS)
}
