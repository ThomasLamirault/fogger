import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { minimatch } from "minimatch";
import type { Plugin, ResolvedConfig } from "vite";
import {
  mangleChunk,
  transformModule,
  type ExecutionPlan,
  type FileMetrics,
  type SymbolEntry,
  type Tier,
} from "@fogger/js";

export interface FoggerViteOptions {
  configPath?: string;
  seed?: string;
  workspaceRoot?: string;
  foggerBin?: string;
  enabled?: boolean;
}

function resolveFoggerBin(explicit: string | undefined, startDir: string): string {
  if (explicit) return explicit;
  if (process.env.FOGGER_BIN) return process.env.FOGGER_BIN;

  let cur = path.resolve(startDir);
  for (let i = 0; i < 8; i++) {
    const release = path.join(cur, "target", "release", "fogger");
    if (fs.existsSync(release)) return release;
    const debug = path.join(cur, "target", "debug", "fogger");
    if (fs.existsSync(debug)) return debug;
    const parent = path.dirname(cur);
    if (parent === cur) break;
    cur = parent;
  }
  return "fogger";
}

function resolveTierFromPlan(plan: ExecutionPlan, relPath: string): Tier {
  const normalized = relPath.replace(/\\/g, "/").replace(/^\.\//, "");

  for (const pat of plan.exclude) {
    if (minimatch(normalized, pat, { dot: true })) {
      return "skip";
    }
  }

  let matched: Tier | null = null;
  for (const rule of plan.tier_rules) {
    if (minimatch(normalized, rule.pattern, { dot: true })) {
      matched = rule.tier;
    }
  }

  return matched ?? plan.default_tier;
}

/**
 * Promotes Fogger Directives and GLSL markers to esbuild legal comments (`/*! ... *\/`)
 * so Vite's TypeScript transpiler preserves them into the downstream transform hook.
 */
function promoteDirectivesToLegalComments(source: string): string {
  return source
    .replace(/\/\*\s*(@fogger:(?:skip|hot|standard|critical))\s*\*\//gi, "/*! $1 */")
    .replace(/\/\/\s*(@fogger:(?:skip|hot|standard|critical))\b/gi, "/*! $1 */")
    .replace(/\/\*\s*(glsl)\s*\*\//gi, "/*! $1 */");
}

export function foggerVitePlugin(options: FoggerViteOptions = {}): Plugin[] {
  const enabled = options.enabled ?? true;
  if (!enabled) return [];

  let viteRoot = process.cwd();
  let workspaceRoot = options.workspaceRoot ?? process.cwd();
  let foggerBin = "fogger";
  let plan: ExecutionPlan | null = null;
  let metrics: FileMetrics[] = [];
  let symbols: SymbolEntry[] = [];

  const prePreserveDirectives: Plugin = {
    name: "vite-plugin-fogger:preserve-directives",
    apply: "build",
    enforce: "pre",
    transform(code, id) {
      if (id.startsWith("\0")) return null;
      const cleanId = id.split("?")[0];
      if (cleanId.includes("node_modules")) return null;
      if (!/\.(js|mjs|cjs|ts|mts|cts)$/i.test(cleanId)) return null;
      const promoted = promoteDirectivesToLegalComments(code);
      if (promoted === code) return null;
      return { code: promoted, map: null };
    },
  };

  const mainPlugin: Plugin = {
    name: "vite-plugin-fogger",
    apply: "build",

    config(userConfig) {
      const existingOutput = userConfig.build?.rollupOptions?.output;
      const existingManualChunks =
        !Array.isArray(existingOutput) && typeof existingOutput?.manualChunks === "function"
          ? existingOutput.manualChunks
          : undefined;

      return {
        esbuild: {
          legalComments: "inline",
        },
        build: {
          // ADR 0002: prevent esbuild constant-folding from simplifying MBA/opaque predicates;
          // fogger-js emits compact obfuscated code on game modules directly.
          minify: false,
          rollupOptions: {
            output: {
              manualChunks(id, meta) {
                if (id.includes("node_modules/three/") || id.includes("node_modules\\three\\")) {
                  return "vendor-three";
                }
                return existingManualChunks ? existingManualChunks(id, meta) : undefined;
              },
            },
          },
        },
      };
    },

    configResolved(resolved: ResolvedConfig) {
      viteRoot = resolved.root;
      workspaceRoot = options.workspaceRoot ?? viteRoot;
      foggerBin = resolveFoggerBin(options.foggerBin, workspaceRoot);
    },

    buildStart() {
      metrics = [];
      symbols = [];

      const cfgPath = options.configPath
        ? path.resolve(viteRoot, options.configPath)
        : path.resolve(viteRoot, "fogger.toml");

      const args = ["plan", "--config", cfgPath];
      if (options.seed) {
        args.push("--seed", options.seed);
      }
      if (process.env.FOGGER_TUNING_JSON) {
        args.push("--tuning-json", process.env.FOGGER_TUNING_JSON);
      }

      const stdout = execFileSync(foggerBin, args, {
        encoding: "utf8",
        cwd: workspaceRoot,
      });
      plan = JSON.parse(stdout) as ExecutionPlan;
      console.info(`[fogger] build seed=${plan.build_seed}`);
    },

    transform(code, id) {
      if (!plan) return null;
      if (id.startsWith("\0")) return null;

      const cleanId = id.split("?")[0];
      if (cleanId.includes("node_modules")) return null;
      if (!/\.(js|mjs|cjs|ts|mts|cts)$/i.test(cleanId)) return null;

      const relPath = path.relative(viteRoot, cleanId).replace(/\\/g, "/");
      if (relPath.startsWith("..")) return null;

      const tier = resolveTierFromPlan(plan, relPath);
      if (tier === "skip") return null;

      const res = transformModule(code, relPath.replace(/\.(ts|mts|cts)$/i, ".js"), plan, tier);
      res.metrics.file = relPath;
      for (const entry of res.symbol_map) {
        entry.file = relPath;
      }
      for (const warn of res.warnings) {
        this.warn(warn);
      }

      metrics.push(res.metrics);
      symbols.push(...res.symbol_map);

      return {
        code: res.code,
        map: null,
      };
    },

    renderChunk(code, chunk) {
      if (!plan) return null;
      // Only mangle game chunks, never vendor/three chunks
      if (chunk.name.includes("vendor") || chunk.fileName.includes("vendor")) {
        return null;
      }
      const res = mangleChunk(code, chunk.fileName, plan);
      symbols.push(...res.symbol_map);
      return {
        code: res.code,
        map: null,
      };
    },

    closeBundle() {
      if (!plan) return;

      const report = {
        build_seed: plan.build_seed,
        language: plan.language,
        files: metrics,
        total_original_bytes: metrics.reduce((acc, m) => acc + m.original_bytes, 0),
        total_obfuscated_bytes: metrics.reduce((acc, m) => acc + m.obfuscated_bytes, 0),
        total_virtualized_functions: metrics.reduce((acc, m) => acc + m.virtualized_functions, 0),
      };

      execFileSync(foggerBin, ["record", "--workspace", workspaceRoot], {
        input: JSON.stringify({ plan, report, symbol_map: symbols }),
        encoding: "utf8",
        cwd: workspaceRoot,
      });
    },
  };

  return [prePreserveDirectives, mainPlugin];
}
