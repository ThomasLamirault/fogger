use crate::FoggerError;
use crate::config::FoggerConfig;
use std::path::Path;

/// Cascade resolution order for Language Plugins:
/// 1. Explicit command in `fogger.toml` (`[plugins.<lang>] command = [...]`)
/// 2. Environment variable `FOGGER_PLUGIN_<LANG>`
/// 3. Local monorepo workspace (`plugins/fogger-<lang>/dist/worker.js` or native binary)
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

    let local_js_worker = workspace_root.join(format!("plugins/fogger-{language}/dist/worker.js"));
    if local_js_worker.is_file() {
        return Ok(vec![
            "node".to_string(),
            local_js_worker.to_string_lossy().to_string(),
        ]);
    }

    let local_native = workspace_root.join(format!(
        "plugins/fogger-{language}/dist/fogger-plugin-{language}"
    ));
    if local_native.is_file() {
        return Ok(vec![local_native.to_string_lossy().to_string()]);
    }

    Ok(vec![format!("fogger-plugin-{language}")])
}

pub fn read_plugin_env(language: &str) -> Option<String> {
    let key = format!("FOGGER_PLUGIN_{}", language.to_ascii_uppercase());
    std::env::var(key).ok().filter(|v| !v.trim().is_empty())
}
