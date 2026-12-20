use serde::{Deserialize, Serialize};
use std::collections::BTreeMap;

pub const PROTOCOL_VERSION: u32 = 1;

#[derive(Debug, Clone, Copy, PartialEq, Eq, PartialOrd, Ord, Hash, Serialize, Deserialize)]
#[serde(rename_all = "lowercase")]
pub enum Tier {
    Skip,
    Hot,
    Standard,
    Critical,
}

#[derive(Debug, Clone, Copy, PartialEq, Eq, Default, Serialize, Deserialize)]
#[serde(rename_all = "lowercase")]
pub enum VmFallback {
    #[default]
    Error,
    Ast,
}

#[derive(Debug, Clone, PartialEq, Eq, Serialize, Deserialize)]
pub struct TierRule {
    pub pattern: String,
    pub tier: Tier,
}

#[derive(Debug, Clone, PartialEq, Eq, Serialize, Deserialize)]
pub struct ExecutionPlan {
    pub version: u32,
    pub language: String,
    pub build_seed: String,
    pub default_tier: Tier,
    pub tier_rules: Vec<TierRule>,
    pub exclude: Vec<String>,
    pub vm_fallback: VmFallback,
    #[serde(default)]
    pub mangle_properties: Vec<String>,
    pub passes_by_tier: BTreeMap<Tier, Vec<String>>,
    pub symbol_map_path: Option<String>,
}

#[derive(Debug, Clone, PartialEq, Eq, Serialize, Deserialize)]
pub struct SymbolEntry {
    pub original: String,
    pub obfuscated: String,
    pub file: String,
    pub kind: String,
    pub tier: Tier,
}

#[derive(Debug, Clone, PartialEq, Eq, Default, Serialize, Deserialize)]
pub struct FileMetrics {
    pub file: String,
    pub tier: Option<Tier>,
    pub original_bytes: usize,
    pub obfuscated_bytes: usize,
    pub virtualized_functions: usize,
    pub encrypted_strings: usize,
    pub encrypted_shaders: usize,
}

#[derive(Debug, Clone, PartialEq, Eq, Serialize, Deserialize)]
pub struct BuildReport {
    pub build_seed: String,
    pub language: String,
    pub files: Vec<FileMetrics>,
    pub total_original_bytes: usize,
    pub total_obfuscated_bytes: usize,
    pub total_virtualized_functions: usize,
}

#[derive(Debug, Clone, PartialEq, Eq, Serialize, Deserialize)]
#[serde(tag = "type", rename_all = "snake_case")]
pub enum WorkerRequest {
    Init {
        plan: ExecutionPlan,
    },
    Transform {
        id: String,
        filename: String,
        code: String,
        tier: Tier,
    },
    Shutdown,
}

#[derive(Debug, Clone, PartialEq, Eq, Serialize, Deserialize)]
#[serde(tag = "type", rename_all = "snake_case")]
pub enum WorkerResponse {
    Ready,
    Transformed {
        id: String,
        code: String,
        symbol_map: Vec<SymbolEntry>,
        metrics: FileMetrics,
    },
    Error {
        id: Option<String>,
        message: String,
    },
}
