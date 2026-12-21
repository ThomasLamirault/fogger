export type Tier = "skip" | "hot" | "standard" | "critical";
export type VmFallback = "error" | "ast";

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

export interface ExecutionPlan {
  version: number;
  language: string;
  build_seed: string;
  default_tier: Tier;
  tier_rules: TierRule[];
  exclude: string[];
  vm_fallback: VmFallback;
  mangle_properties?: string[];
  mba_templates?: MbaTemplate[];
  passes_by_tier: Record<Tier, string[]>;
  symbol_map_path: string | null;
}

export interface SymbolEntry {
  original: string;
  obfuscated: string;
  file: string;
  kind: "identifier" | "function" | "vm_function" | "property";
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
