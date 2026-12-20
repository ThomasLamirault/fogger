use crate::FoggerError;
use crate::config::FoggerConfig;
use std::path::Path;

/// Cascade resolution order (Q18):
/// 1. Explicit command in `fogger.toml` (`[plugins.<lang>] command = [...]`)
/// 2. Environment variable `FOGGER_PLUGIN_<LANG>`
/// 3. Local monorepo workspace (`plugins/fogger-<lang>/dist/worker.js` via `node` for js)
/// 4. Executable `fogger-plugin-<lang>` in `PATH`
pub fn resolve_plugin_command(
    config: &FoggerConfig,
    language: &str,
    workspace_root: &Path,
    env_override: Option<String>,
) -> Result<Vec<String>, FoggerError> {
    if let Some(plugin_cfg) = config.plugins.get(language)
        && let Some(cmd) = &plugin_cfg.command
        && !cmd.is_empty()
    {
        return Ok(cmd.clone());
    }

    if let Some(raw_env) = env_override {
        let parts: Vec<String> = raw_env
            .split_whitespace()
            .map(ToString::to_string)
            .collect();
        if !parts.is_empty() {
            return Ok(parts);
        }
    }

    if language == "js" {
        let local_worker = workspace_root.join("plugins/fogger-js/dist/worker.js");
        if local_worker.is_file() {
            return Ok(vec![
                "node".to_string(),
                local_worker.to_string_lossy().to_string(),
            ]);
        }
    }

    Ok(vec![format!("fogger-plugin-{language}")])
}

pub fn read_plugin_env(language: &str) -> Option<String> {
    let key = format!("FOGGER_PLUGIN_{}", language.to_ascii_uppercase());
    std::env::var(key).ok().filter(|v| !v.trim().is_empty())
}
