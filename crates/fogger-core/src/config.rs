use fogger_protocol::{CppOptions, PassTuning, Tier, TierRule, VmBackend, VmFallback};
use serde::Deserialize;
use std::collections::BTreeMap;

#[derive(Debug, Clone, Deserialize)]
pub struct FoggerConfig {
    #[serde(default = "default_language")]
    pub language: String,
    #[serde(default = "default_tier")]
    pub default_tier: Tier,
    pub seed: Option<String>,
    #[serde(default = "default_exclude")]
    pub exclude: Vec<String>,
    #[serde(default)]
    pub tiers: Vec<TierRule>,
    #[serde(default)]
    pub js: JsConfig,
    #[serde(default)]
    pub cpp: CppOptions,
    #[serde(default)]
    pub tuning: PassTuning,
    #[serde(default)]
    pub plugins: BTreeMap<String, PluginConfig>,
    #[serde(default = "default_symbol_map_path")]
    pub symbol_map_path: Option<String>,
}

#[derive(Debug, Clone, Default, Deserialize)]
pub struct JsConfig {
    #[serde(default)]
    pub vm_fallback: VmFallback,
    #[serde(default)]
    pub vm_backend: VmBackend,
    #[serde(default)]
    pub mangle_properties: Vec<String>,
}

#[derive(Debug, Clone, Default, Deserialize)]
pub struct PluginConfig {
    pub command: Option<Vec<String>>,
}

fn default_language() -> String {
    "js".to_string()
}

fn default_tier() -> Tier {
    Tier::Standard
}

fn default_exclude() -> Vec<String> {
    vec![
        "node_modules/**".to_string(),
        "dist/**".to_string(),
        ".fogger/**".to_string(),
    ]
}

fn default_symbol_map_path() -> Option<String> {
    Some(".fogger/symbol-map.json".to_string())
}
