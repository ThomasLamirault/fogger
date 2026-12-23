use fogger_cli_cxx::{CxxOptions, run_cxx};
use std::env;
use std::process::ExitCode;

#[path = "../cxx.rs"]
mod fogger_cli_cxx;

fn main() -> ExitCode {
    let args: Vec<String> = env::args().skip(1).collect();
    match run_cxx(CxxOptions {
        config: None,
        plugin: None,
        seed: None,
        args,
    }) {
        Ok(code) => code,
        Err(err) => {
            eprintln!("[fogger-cxx] error: {err:#}");
            ExitCode::FAILURE
        }
    }
}
