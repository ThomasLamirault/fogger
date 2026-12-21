pub mod config;
pub mod plan;
pub mod plugin;
pub mod runner;

use thiserror::Error;

pub use config::{FoggerConfig, JsConfig, PluginConfig};
pub use plan::{
    build_execution_plan, build_execution_plan_with_tuning, parse_config, resolve_file_tier,
};
pub use plugin::{read_plugin_env, resolve_plugin_command};
pub use runner::{BuildOptions, PluginWorker, run_build, write_private_artifacts};

#[derive(Debug, Error)]
pub enum FoggerError {
    #[error("config error: {0}")]
    Config(String),
    #[error("io error: {0}")]
    Io(#[from] std::io::Error),
    #[error("plugin error: {0}")]
    Plugin(String),
    #[error("protocol error: {0}")]
    Protocol(String),
}
