export type Tier = "skip" | "hot" | "standard" | "critical";
export type VmFallback = "error" | "ast";
export type VmBackend = "wasm" | "js";

export interface TierRule {
  pattern: string;
  tier: Tier;
}

export type MbaOp = "add" | "sub" | "xor" | "and" | "or";

export type MbaExpr =
  | { k: "var"; n: "x" | "y" }
  | { k: "num"; v: number }
  | { k: "not"; a: MbaExpr }
  | { k: "bin"; op: "+" | "-" | "*" | "&" | "|" | "^"; l: MbaExpr; r: MbaExpr };

export interface MbaTemplate {
  op: MbaOp;
  nonlinear: boolean;
  expr: MbaExpr;
}

export interface PassTuning {
  mba_nonlinear_pct: number;
  cff_decoy_states: number;
  opaque_density_pct: number;
  vm_padding_max: number;
}

export const DEFAULT_PASS_TUNING: PassTuning = {
  mba_nonlinear_pct: 35,
  cff_decoy_states: 1,
  opaque_density_pct: 100,
  vm_padding_max: 16,
};

export interface CppOptions {
  keep_exports: string[];
  mangle_internal_names: boolean;
  strip_symbols: boolean;
}

export interface ExecutionPlan {
  version: number;
  language: string;
  build_seed: string;
  default_tier: Tier;
  tier_rules: TierRule[];
  exclude: string[];
  vm_fallback: VmFallback;
  vm_backend?: VmBackend;
  mangle_properties?: string[];
  mba_templates?: MbaTemplate[];
  tuning?: PassTuning;
  cpp?: CppOptions;
  passes_by_tier: Record<Tier, string[]>;
  symbol_map_path: string | null;
}

export interface SymbolEntry {
  original: string;
  obfuscated: string;
  file: string;
  kind: "identifier" | "function" | "vm_function" | "wasm_function" | "property";
  tier: Tier;
}

export interface FileMetrics {
  file: string;
  tier: Tier | null;
  original_bytes: number;
  obfuscated_bytes: number;
  virtualized_functions: number;
  encrypted_strings: number;
  encrypted_shaders: number;
}

export interface TransformResult {
  code: string;
  symbol_map: SymbolEntry[];
  metrics: FileMetrics;
  warnings: string[];
}

export type WorkerRequest =
  | { type: "init"; plan: ExecutionPlan }
  | { type: "transform"; id: string; filename: string; code: string; tier: Tier }
  | { type: "shutdown" };

export type WorkerResponse =
  | { type: "ready" }
  | {
      type: "transformed";
      id: string;
      code: string;
      symbol_map: SymbolEntry[];
      metrics: FileMetrics;
    }
  | { type: "error"; id?: string | null; message: string };
