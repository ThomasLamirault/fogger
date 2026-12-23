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

#[derive(Debug, Clone, Copy, PartialEq, Eq, Default, Serialize, Deserialize)]
#[serde(rename_all = "lowercase")]
pub enum VmBackend {
    #[default]
    Wasm,
    Js,
}

#[derive(Debug, Clone, PartialEq, Eq, Serialize, Deserialize)]
pub struct TierRule {
    pub pattern: String,
    pub tier: Tier,
}

#[derive(Debug, Clone, Copy, PartialEq, Eq, Hash, Serialize, Deserialize)]
#[serde(rename_all = "lowercase")]
pub enum MbaOp {
    Add,
    Sub,
    Xor,
    And,
    Or,
}

#[derive(Debug, Clone, PartialEq, Eq, Hash, Serialize, Deserialize)]
#[serde(tag = "k", rename_all = "lowercase")]
pub enum MbaExpr {
    Var {
        n: String,
    },
    Num {
        v: i32,
    },
    Not {
        a: Box<MbaExpr>,
    },
    Bin {
        op: String,
        l: Box<MbaExpr>,
        r: Box<MbaExpr>,
    },
}

#[derive(Debug, Clone, PartialEq, Eq, Serialize, Deserialize)]
pub struct MbaTemplate {
    pub op: MbaOp,
    pub nonlinear: bool,
    pub expr: MbaExpr,
}

#[derive(Debug, Clone, PartialEq, Eq, Serialize, Deserialize)]
pub struct PassTuning {
    #[serde(default = "default_mba_nonlinear_pct")]
    pub mba_nonlinear_pct: u8,
    #[serde(default = "default_cff_decoy_states")]
    pub cff_decoy_states: u8,
    #[serde(default = "default_opaque_density_pct")]
    pub opaque_density_pct: u8,
    #[serde(default = "default_vm_padding_max")]
    pub vm_padding_max: u8,
}

fn default_mba_nonlinear_pct() -> u8 {
    35
}
fn default_cff_decoy_states() -> u8 {
    1
}
fn default_opaque_density_pct() -> u8 {
    100
}
fn default_vm_padding_max() -> u8 {
    16
}

impl Default for PassTuning {
    fn default() -> Self {
        Self {
            mba_nonlinear_pct: default_mba_nonlinear_pct(),
            cff_decoy_states: default_cff_decoy_states(),
            opaque_density_pct: default_opaque_density_pct(),
            vm_padding_max: default_vm_padding_max(),
        }
    }
}

impl PassTuning {
    pub fn clamped(self) -> Self {
        Self {
            mba_nonlinear_pct: self.mba_nonlinear_pct.min(100),
            cff_decoy_states: self.cff_decoy_states.min(8),
            opaque_density_pct: self.opaque_density_pct.min(100),
            vm_padding_max: self.vm_padding_max.clamp(4, 64),
        }
    }
}

#[derive(Debug, Clone, PartialEq, Eq, Serialize, Deserialize)]
pub struct CppOptions {
    #[serde(default = "default_cpp_keep_exports")]
    pub keep_exports: Vec<String>,
    #[serde(default = "default_true")]
    pub mangle_internal_names: bool,
    #[serde(default = "default_true")]
    pub strip_symbols: bool,
}

fn default_cpp_keep_exports() -> Vec<String> {
    vec!["*_library_init".to_string()]
}

fn default_true() -> bool {
    true
}

impl Default for CppOptions {
    fn default() -> Self {
        Self {
            keep_exports: default_cpp_keep_exports(),
            mangle_internal_names: true,
            strip_symbols: true,
        }
    }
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
    pub vm_backend: VmBackend,
    #[serde(default)]
    pub mangle_properties: Vec<String>,
    #[serde(default)]
    pub mba_templates: Vec<MbaTemplate>,
    #[serde(default)]
    pub tuning: PassTuning,
    #[serde(default)]
    pub cpp: CppOptions,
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
