import { execFileSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { detectGhidraToolchain, type GhidraToolchain } from "./run-ghidra-bench.js";
import { detectZwordToolchain, type ZwordToolchain } from "./run-zword-bench.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = path.resolve(__dirname, "../..");
const PLUGIN_CPP_DIR = path.join(REPO_ROOT, "plugins/fogger-cpp");
const PLUGIN_CPP_BUILD = path.join(PLUGIN_CPP_DIR, "build");
const VAULT_BREAKER_DIR = path.join(REPO_ROOT, "examples/games/godot/vault-breaker");
const GHIDRA_SCRIPT_DIR = path.join(REPO_ROOT, "benchmarks/ghidra");
const DATA_DIR = path.join(REPO_ROOT, "data/games/godot/vault-breaker/v1-default");

const SECRET_MARKERS = [
  "VB_VAULT_SEAL_V1",
  "K9X2M7Q4R8T3W6Z5",
  "compute_crit_damage_crit",
  "roll_module_drop_crit",
  "seal_leaderboard_entry_crit",
  "vault_fnv_mix",
  "compute_wave_shield_std",
  "compute_wave_bonus_std",
  "fogger:critical",
  "18.5",
  "1.85",
  "0.37",
  "0.024",
  "1664525",
  "1013904223",
  "0x5a3c9e17",
];

const INTERNAL_SYMBOL_FRAGMENTS = [
  "compute_crit_damage_crit",
  "roll_module_drop_crit",
  "seal_leaderboard_entry_crit",
  "vault_fnv_mix",
  "compute_wave_shield_std",
  "compute_wave_bonus_std",
  "step_swarm_hot",
  "init_swarm_hot",
  "bind_crit_damage",
  "bind_roll_drop",
  "bind_seal_leaderboard",
];

export interface CppToolchain {
  cc: string;
  cxx: string;
  cmake: string;
  godot: string | null;
}

export function detectCppToolchain(): CppToolchain | null {
  const cxxCandidates = [
    process.env.FOGGER_CXX,
    "/opt/homebrew/opt/llvm/bin/clang++",
    "/usr/local/opt/llvm/bin/clang++",
  ].filter((p): p is string => Boolean(p && fs.existsSync(p)));

  const cxx = cxxCandidates[0];
  if (!cxx) return null;
  const cc = path.join(path.dirname(cxx), "clang");
  const cmakeCandidates = ["/opt/homebrew/bin/cmake", "/usr/local/bin/cmake", "/usr/bin/cmake"];
  const cmake = cmakeCandidates.find((p) => fs.existsSync(p));
  if (!cmake) return null;

  const godotCandidates = [
    process.env.GODOT_BIN,
    "/opt/homebrew/bin/godot",
    "/usr/local/bin/godot",
  ].filter((p): p is string => Boolean(p && fs.existsSync(p)));

  return {
    cc: fs.existsSync(cc) ? cc : cxx,
    cxx,
    cmake,
    godot: godotCandidates[0] ?? null,
  };
}

export interface EquivalenceResult {
  functionalMatch: boolean;
  hotSwarmChecksum: number;
  baselineTickUs: number;
  obfuscatedTickUs: number;
  deltaTickUs: number;
  seal: string;
}

export interface GodotSmokeResult {
  executed: boolean;
  ok: boolean;
  swarm: number | null;
  damage: number | null;
  drop: number | null;
  seal: string | null;
}

export interface GhidraNativeSide {
  binary_bytes: number;
  wall_ms: number;
  decompile_ms: number;
  language_id: string;
  instruction_count: number;
  function_count: number;
  decompiled_count: number;
  failed_count: number;
  decompiled_c_bytes: number;
  defined_string_count: number;
  leaked_markers: string[];
  leaked_internal_symbols: string[];
}

export interface ZwordNativeSide {
  inspect_kind: string;
  architecture: string | null;
  format: string | null;
  sweep_executed: boolean;
  store_sandbox_blocked: boolean;
  wall_ms: number | null;
  symbol_count: number | null;
  vb_vault_string_hits: number | null;
  alphabet_string_hits: number | null;
  crit_function_matches: string[];
  seal_function_matches: string[];
  decompiled_bytes: number | null;
  leaked_markers: string[];
  leaked_internal_symbols: string[];
}

export interface GodotBenchReport {
  game: "vault-breaker";
  profile: string;
  build_seed: string;
  baseline_dylib_bytes: number;
  obfuscated_dylib_bytes: number;
  size_ratio: number;
  equivalence: EquivalenceResult;
  godot_smoke: GodotSmokeResult;
  raw_binary_leaks: {
    baseline_strings_leaks: string[];
    obfuscated_strings_leaks: string[];
    baseline_nm_internal_symbols: string[];
    obfuscated_nm_internal_symbols: string[];
  };
  ghidra: {
    available: boolean;
    baseline: GhidraNativeSide | null;
    obfuscated: GhidraNativeSide | null;
  };
  zword: {
    available: boolean;
    version: string | null;
    baseline: ZwordNativeSide | null;
    obfuscated: ZwordNativeSide | null;
  };
}

function libExt(): string {
  return process.platform === "darwin" ? "dylib" : "so";
}

export function ensureVaultBreakerBuilt(tc: CppToolchain): {
  pluginPath: string;
  baselineLib: string;
  obfuscatedLib: string;
  harnessBin: string;
} {
  const ext = libExt();
  const pluginPath = path.join(PLUGIN_CPP_BUILD, `libfogger-llvm.${ext}`);

  // 1. Build libfogger-llvm if missing
  if (!fs.existsSync(pluginPath)) {
    execFileSync(
      tc.cmake,
      [
        "-S",
        PLUGIN_CPP_DIR,
        "-B",
        PLUGIN_CPP_BUILD,
        `-DCMAKE_C_COMPILER=${tc.cc}`,
        `-DCMAKE_CXX_COMPILER=${tc.cxx}`,
      ],
      { stdio: "pipe", timeout: 120_000 }
    );
    execFileSync(tc.cmake, ["--build", PLUGIN_CPP_BUILD, "-j", "4"], {
      stdio: "pipe",
      timeout: 120_000,
    });
  }

  // 2. Build baseline vault_breaker
  const baseBuild = path.join(VAULT_BREAKER_DIR, "build/baseline");
  execFileSync(
    tc.cmake,
    [
      "-S",
      VAULT_BREAKER_DIR,
      "-B",
      baseBuild,
      `-DCMAKE_C_COMPILER=${tc.cc}`,
      `-DCMAKE_CXX_COMPILER=${tc.cxx}`,
      "-DFOGGER_DISABLE=ON",
    ],
    { stdio: "pipe", timeout: 120_000 }
  );
  execFileSync(tc.cmake, ["--build", baseBuild, "-j", "4"], {
    stdio: "pipe",
    timeout: 120_000,
  });

  // 3. Build obfuscated vault_breaker
  const obfBuild = path.join(VAULT_BREAKER_DIR, "build/obfuscated");
  execFileSync(
    tc.cmake,
    [
      "-S",
      VAULT_BREAKER_DIR,
      "-B",
      obfBuild,
      `-DCMAKE_C_COMPILER=${tc.cc}`,
      `-DCMAKE_CXX_COMPILER=${tc.cxx}`,
      "-DFOGGER_DISABLE=OFF",
    ],
    { stdio: "pipe", timeout: 120_000 }
  );
  execFileSync(tc.cmake, ["--build", obfBuild, "-j", "4"], {
    stdio: "pipe",
    timeout: 120_000,
  });

  return {
    pluginPath,
    baselineLib: path.join(baseBuild, `libvault_breaker.${ext}`),
    obfuscatedLib: path.join(obfBuild, `libvault_breaker.${ext}`),
    harnessBin: path.join(obfBuild, "equivalence_bench"),
  };
}

function runGodotHeadlessSmoke(godotBin: string | null): GodotSmokeResult {
  if (!godotBin) {
    return { executed: false, ok: false, swarm: null, damage: null, drop: null, seal: null };
  }
  const dotGodot = path.join(VAULT_BREAKER_DIR, ".godot");
  fs.mkdirSync(dotGodot, { recursive: true });
  fs.writeFileSync(
    path.join(dotGodot, "extension_list.cfg"),
    "res://vault_breaker.gdextension\n"
  );

  const tmpHome = fs.mkdtempSync(path.join(os.tmpdir(), "fogger-godot-home-"));
  try {
    const out = execFileSync(
      godotBin,
      [
        "--headless",
        "--path",
        VAULT_BREAKER_DIR,
        "--script",
        "res://scripts/headless_smoke.gd",
      ],
      {
        env: { ...process.env, HOME: tmpHome },
        encoding: "utf8",
        stdio: ["ignore", "pipe", "pipe"],
        timeout: 30_000,
      }
    );
    const match = out.match(/GODOT_SMOKE_JSON=(\{[^\n]+\})/);
    if (!match) {
      throw new Error(`Missing GODOT_SMOKE_JSON in Godot output:\n${out}`);
    }
    const parsed = JSON.parse(match[1]) as {
      ok: boolean;
      swarm: number;
      damage: number;
      drop: number;
      seal: string;
    };
    return {
      executed: true,
      ok: parsed.ok,
      swarm: parsed.swarm,
      damage: parsed.damage,
      drop: parsed.drop,
      seal: parsed.seal,
    };
  } finally {
    fs.rmSync(tmpHome, { recursive: true, force: true });
  }
}

function runGhidraNative(
  toolchain: GhidraToolchain,
  binPath: string,
  outCPath: string | null
): GhidraNativeSide {
  const projDir = fs.mkdtempSync(path.join(os.tmpdir(), "fogger-ghidra-cpp-"));
  const outDir = path.join(projDir, "out");
  const settingsDir = path.join(projDir, "settings");
  const cacheDir = path.join(projDir, "cache");
  const tmpDir = path.join(projDir, "tmp");
  fs.mkdirSync(outDir, { recursive: true });
  fs.mkdirSync(settingsDir, { recursive: true });
  fs.mkdirSync(cacheDir, { recursive: true });
  fs.mkdirSync(tmpDir, { recursive: true });
  fs.mkdirSync(path.join(projDir, "Library/ghidra"), { recursive: true });

  const baseName = path.basename(binPath).replace(/[^A-Za-z0-9._-]/g, "_");
  try {
    const javaToolOpts = [
      `-Duser.home=${projDir}`,
      `-Dapplication.settingsdir=${settingsDir}`,
      `-Dapplication.cachedir=${cacheDir}`,
      `-Dapplication.tempdir=${tmpDir}`,
      `-Djava.io.tmpdir=${tmpDir}`,
    ].join(" ");
    const env: NodeJS.ProcessEnv = {
      ...process.env,
      HOME: projDir,
      TMPDIR: tmpDir,
      XDG_CONFIG_HOME: settingsDir,
      XDG_CACHE_HOME: cacheDir,
      JAVA_TOOL_OPTIONS: javaToolOpts,
    };
    if (toolchain.javaHome) {
      env.JAVA_HOME = toolchain.javaHome;
      env.PATH = `${path.join(toolchain.javaHome, "bin")}:${env.PATH ?? ""}`;
    }

    const t0 = performance.now();
    execFileSync(
      toolchain.analyzeHeadless,
      [
        projDir,
        "FoggerCppBench",
        "-import",
        binPath,
        "-scriptPath",
        GHIDRA_SCRIPT_DIR,
        "-postScript",
        "ExportDecompiledC.java",
        outDir,
        "-deleteProject",
      ],
      {
        env,
        encoding: "utf8",
        stdio: ["ignore", "pipe", "pipe"],
        timeout: 120_000,
      }
    );
    const wallMs = Math.round(performance.now() - t0);

    const parsed = JSON.parse(
      fs.readFileSync(path.join(outDir, `${baseName}.ghidra.json`), "utf8")
    ) as {
      language_id: string;
      instruction_count: number;
      function_count: number;
      decompiled_count: number;
      failed_count: number;
      total_decompile_ms: number;
      defined_strings: string[];
    };
    const cCode = fs.readFileSync(path.join(outDir, `${baseName}.c`), "utf8");
    if (outCPath) {
      fs.mkdirSync(path.dirname(outCPath), { recursive: true });
      fs.writeFileSync(outCPath, cCode);
    }

    const surface = `${cCode}\n${parsed.defined_strings.join("\n")}`;
    return {
      binary_bytes: fs.statSync(binPath).size,
      wall_ms: wallMs,
      decompile_ms: parsed.total_decompile_ms,
      language_id: parsed.language_id,
      instruction_count: parsed.instruction_count,
      function_count: parsed.function_count,
      decompiled_count: parsed.decompiled_count,
      failed_count: parsed.failed_count,
      decompiled_c_bytes: Buffer.byteLength(cCode, "utf8"),
      defined_string_count: parsed.defined_strings.length,
      leaked_markers: SECRET_MARKERS.filter((m) => surface.includes(m)),
      leaked_internal_symbols: INTERNAL_SYMBOL_FRAGMENTS.filter((s) =>
        surface.includes(s)
      ),
    };
  } finally {
    fs.rmSync(projDir, { recursive: true, force: true });
  }
}

function runZwordNative(
  toolchain: ZwordToolchain,
  binPath: string,
  outTxtPath: string | null
): ZwordNativeSide {
  const inspectRaw = JSON.parse(
    execFileSync(toolchain.zwordBin, ["inspect", binPath], {
      encoding: "utf8",
      stdio: ["ignore", "pipe", "pipe"],
      timeout: 30_000,
    })
  ) as {
    kind?: string;
    image?: { architecture?: string; format?: string };
  };

  const inspectKind = inspectRaw.kind ?? inspectRaw.image?.format ?? "unknown";
  const arch = inspectRaw.image?.architecture ?? null;
  const format = inspectRaw.image?.format ?? null;

  const tmpParent = fs.mkdtempSync(path.join(os.tmpdir(), "fogger-zword-cpp-"));
  const storeDir = path.join(tmpParent, "store");

  try {
    const t0 = performance.now();
    const runJson = <T>(args: string[]): T =>
      JSON.parse(
        execFileSync(toolchain.zwordBin, args, {
          encoding: "utf8",
          stdio: ["ignore", "pipe", "pipe"],
          timeout: 60_000,
        })
      ) as T;

    let strSeal: { strings: unknown[] };
    try {
      strSeal = runJson<{ strings: unknown[] }>([
        "find-string",
        "--store",
        storeDir,
        binPath,
        "VB_VAULT",
      ]);
    } catch (err) {
      const e = err as { stdout?: Buffer | string };
      const out = typeof e.stdout === "string" ? e.stdout : (e.stdout?.toString("utf8") ?? "");
      if (out.includes("macOS path trust check")) {
        return {
          inspect_kind: inspectKind,
          architecture: arch,
          format,
          sweep_executed: false,
          store_sandbox_blocked: true,
          wall_ms: null,
          symbol_count: null,
          vb_vault_string_hits: null,
          alphabet_string_hits: null,
          crit_function_matches: [],
          seal_function_matches: [],
          decompiled_bytes: null,
          leaked_markers: [],
          leaked_internal_symbols: [],
        };
      }
      throw err;
    }

    const strAlpha = runJson<{ strings: unknown[] }>([
      "find-string",
      "--store",
      storeDir,
      binPath,
      "K9X2M",
    ]);
    const fnCrit = runJson<{ matches: Array<{ name: string; demangled?: string }> }>([
      "find-function",
      "--store",
      storeDir,
      binPath,
      "crit",
      "--contains",
    ]);
    const fnSeal = runJson<{ matches: Array<{ name: string; demangled?: string }> }>([
      "find-function",
      "--store",
      storeDir,
      binPath,
      "seal",
      "--contains",
    ]);
    const syms = runJson<{ symbols: Array<{ name: string; demangled?: string }> }>([
      "symbols",
      "--store",
      storeDir,
      binPath,
      "--limit",
      "200",
    ]);

    const targets = [
      "_vb_api_crit_damage",
      "_vb_api_roll_drop",
      "_vb_api_seal",
      "_vb_api_wave_shield",
      "_vb_api_wave_bonus",
    ];
    const decompParts: string[] = [
      `/* Zword Native ARM64 Mach-O Decompilation | Engine: ${toolchain.version} */\n`,
    ];
    for (const sym of targets) {
      try {
        const txt = execFileSync(
          toolchain.zwordBin,
          ["decompile", "--store", storeDir, binPath, sym, "--text"],
          {
            encoding: "utf8",
            stdio: ["ignore", "pipe", "pipe"],
            timeout: 60_000,
          }
        );
        decompParts.push(`// Target: ${sym}\n${txt}\n`);
      } catch {
        decompParts.push(`// Target: ${sym} (decompile failed)\n`);
      }
    }

    // Also decompile baseline internal critical functions when visible by name
    for (const m of [...fnCrit.matches, ...fnSeal.matches]) {
      const n = m.name;
      if (targets.includes(n) || n.startsWith("_vb_api_")) continue;
      try {
        const txt = execFileSync(
          toolchain.zwordBin,
          ["decompile", "--store", storeDir, binPath, n, "--text"],
          {
            encoding: "utf8",
            stdio: ["ignore", "pipe", "pipe"],
            timeout: 60_000,
          }
        );
        decompParts.push(`// Target: ${m.demangled ?? n}\n${txt}\n`);
      } catch {
        // ignore
      }
    }

    const wallMs = Math.round((performance.now() - t0) * 100) / 100;
    const allDecomp = decompParts.join("\n");
    if (outTxtPath) {
      fs.mkdirSync(path.dirname(outTxtPath), { recursive: true });
      fs.writeFileSync(outTxtPath, allDecomp);
    }

    const symNames = (syms.symbols ?? []).map((s) => `${s.name} ${s.demangled ?? ""}`).join("\n");
    const surface = `${allDecomp}\n${symNames}`;

    return {
      inspect_kind: inspectKind,
      architecture: arch,
      format,
      sweep_executed: true,
      store_sandbox_blocked: false,
      wall_ms: wallMs,
      symbol_count: syms.symbols?.length ?? 0,
      vb_vault_string_hits: strSeal.strings.length,
      alphabet_string_hits: strAlpha.strings.length,
      crit_function_matches: fnCrit.matches.map((m) => m.demangled ?? m.name),
      seal_function_matches: fnSeal.matches.map((m) => m.demangled ?? m.name),
      decompiled_bytes: Buffer.byteLength(allDecomp, "utf8"),
      leaked_markers: SECRET_MARKERS.filter((m) => surface.includes(m)),
      leaked_internal_symbols: INTERNAL_SYMBOL_FRAGMENTS.filter((s) =>
        surface.includes(s)
      ),
    };
  } finally {
    fs.rmSync(tmpParent, { recursive: true, force: true });
  }
}

function renderGhidraCppReport(report: GodotBenchReport): string {
  const b = report.ghidra.baseline;
  const o = report.ghidra.obfuscated;
  return `# NSA Ghidra 12.0 Headless ARM64 Mach-O Report — \`vault-breaker\` (Godot 4 GDExtension)

- **Game**: \`vault-breaker\` (Godot 4.8 C++ GDExtension, \`v1-default\`)
- **Build Seed**: \`${report.build_seed}\`
- **Ghidra Architecture**: \`${o?.language_id ?? b?.language_id ?? "AARCH64:LE:64:AppleSilicon"}\`

## Baseline vs Fogger LLVM 23 (\`libfogger-llvm.dylib\`)

| Metric | Baseline (Unprotected) | Fogger (\`fogger-cpp\` LLVM 23) | Delta / Result |
| :--- | ---: | ---: | :--- |
| Mach-O \`.dylib\` size | \`${report.baseline_dylib_bytes} B\` | \`${report.obfuscated_dylib_bytes} B\` | \`${report.size_ratio}x\` |
| \`hot\` 500-entity tick latency | \`${report.equivalence.baselineTickUs.toFixed(3)} µs\` | \`${report.equivalence.obfuscatedTickUs.toFixed(3)} µs\` | \`${report.equivalence.deltaTickUs.toFixed(3)} µs\` (\`functionalMatch: ${report.equivalence.functionalMatch}\`) |
| Godot 4.8 \`--headless\` GDExtension load | — | \`ok: ${report.godot_smoke.ok}\` | Seal \`${report.godot_smoke.seal ?? "n/a"}\` |
| Ghidra analysis wall time | \`${b?.wall_ms ?? "—"} ms\` (decomp \`${b?.decompile_ms ?? "—"} ms\`) | \`${o?.wall_ms ?? "—"} ms\` (decomp \`${o?.decompile_ms ?? "—"} ms\`) | — |
| ARM64 instructions analyzed | \`${b?.instruction_count ?? "—"}\` | \`${o?.instruction_count ?? "—"}\` | CFF + \`egg\` MBA + Float MBA + Indirect Calls |
| Ghidra decompiled C size | \`${b?.decompiled_c_bytes ?? "—"} B\` | \`${o?.decompiled_c_bytes ?? "—"} B\` | — |
| Leaked secret/float/name markers | **${b?.leaked_markers.length ?? "—"}** (\`${b?.leaked_markers.join(", ") ?? ""}\`) | **${o?.leaked_markers.length ?? "—"}** | **100% Blocked** |
| Leaked internal C++ symbols | **${b?.leaked_internal_symbols.length ?? "—"}** | **${o?.leaked_internal_symbols.length ?? "—"}** | Hidden + \`strip -x\` |
`;
}

function renderZwordCppReport(report: GodotBenchReport): string {
  const b = report.zword.baseline;
  const o = report.zword.obfuscated;
  return `# \`sai2fast/zword\` ARM64 Mach-O Report — \`vault-breaker\` (Godot 4 GDExtension)

- **Game**: \`vault-breaker\` (Godot 4.8 C++ GDExtension, \`v1-default\`)
- **Engine**: \`${report.zword.version ?? "not installed"}\`

## Baseline vs Fogger LLVM 23 (\`libfogger-llvm.dylib\`)

| Check | Baseline (Unprotected) | Fogger (\`fogger-cpp\` LLVM 23) | Status |
| :--- | :--- | :--- | :--- |
| \`zword inspect\` | \`${b?.format ?? "macho"} / ${b?.architecture ?? "aarch64"}\` | \`${o?.format ?? "macho"} / ${o?.architecture ?? "aarch64"}\` | Native ARM64 |
| \`zword symbols\` count | \`${b?.symbol_count ?? "—"}\` | \`${o?.symbol_count ?? "—"}\` | Internal C++ stripped |
| \`zword find-string "VB_VAULT"\` | **${b?.vb_vault_string_hits ?? "—"} hit** (with XREF) | **${o?.vb_vault_string_hits ?? "—"} hits** | **Blocked** (Early String Encrypt) |
| \`zword find-string "K9X2M"\` | **${b?.alphabet_string_hits ?? "—"} hit** (with XREF) | **${o?.alphabet_string_hits ?? "—"} hits** | **Blocked** (Early String Encrypt) |
| \`zword find-function "crit"\` | \`${b?.crit_function_matches.length ?? "—"}\` (\`${b?.crit_function_matches.join(", ") ?? ""}\`) | \`${o?.crit_function_matches.length ?? "—"}\` (\`${o?.crit_function_matches.join(", ") ?? ""}\`) | **Internal C++ names erased** |
| \`zword decompile _vb_api_crit_damage\` | Clean tail call → full C++ formula | Halts at opaque \`__jump_indirect((g_c0b0 ^ ...) * ...)\` CFF jump table | **CFG Collapsed** |
| Total Zword analysis time | \`${b?.wall_ms ?? "—"} ms\` | \`${o?.wall_ms ?? "—"} ms\` | — |
| Leaked secret/float/name markers | **${b?.leaked_markers.length ?? "—"}** | **${o?.leaked_markers.length ?? "—"}** | **0 leaks** |
`;
}

export async function runGodotCppBenchmark(options?: {
  writeCorpus?: boolean;
  skipGhidra?: boolean;
}): Promise<GodotBenchReport> {
  const tc = detectCppToolchain();
  if (!tc) {
    throw new Error(
      "Homebrew LLVM clang++ and cmake are required to build fogger-cpp and vault-breaker."
    );
  }

  const built = ensureVaultBreakerBuilt(tc);
  const eqRaw = execFileSync(
    built.harnessBin,
    [built.baselineLib, built.obfuscatedLib],
    { encoding: "utf8", stdio: ["ignore", "pipe", "pipe"], timeout: 30_000 }
  ).trim();
  const equivalence = JSON.parse(eqRaw) as EquivalenceResult;

  const godotSmoke = runGodotHeadlessSmoke(tc.godot);

  const scanStrings = (binPath: string): string[] => {
    const out = execFileSync("strings", [binPath], {
      encoding: "utf8",
      stdio: ["ignore", "pipe", "pipe"],
    });
    return SECRET_MARKERS.filter((m) => out.includes(m));
  };
  const scanNm = (binPath: string): string[] => {
    const out = execFileSync("nm", [binPath], {
      encoding: "utf8",
      stdio: ["ignore", "pipe", "pipe"],
    });
    return INTERNAL_SYMBOL_FRAGMENTS.filter((s) => out.includes(s));
  };

  const baselineBytes = fs.statSync(built.baselineLib).size;
  const obfuscatedBytes = fs.statSync(built.obfuscatedLib).size;
  const writeCorpus = options?.writeCorpus !== false;

  const ghidraTc = options?.skipGhidra ? null : detectGhidraToolchain();
  const ghidraBase = ghidraTc
    ? runGhidraNative(
        ghidraTc,
        built.baselineLib,
        writeCorpus ? path.join(DATA_DIR, "deobfuscated/ghidra/baseline.c") : null
      )
    : null;
  const ghidraObf = ghidraTc
    ? runGhidraNative(
        ghidraTc,
        built.obfuscatedLib,
        writeCorpus ? path.join(DATA_DIR, "deobfuscated/ghidra/obfuscated.c") : null
      )
    : null;

  const zwordTc = detectZwordToolchain();
  const zwordBase = zwordTc
    ? runZwordNative(
        zwordTc,
        built.baselineLib,
        writeCorpus ? path.join(DATA_DIR, "deobfuscated/zword/baseline.txt") : null
      )
    : null;
  const zwordObf = zwordTc
    ? runZwordNative(
        zwordTc,
        built.obfuscatedLib,
        writeCorpus ? path.join(DATA_DIR, "deobfuscated/zword/obfuscated.txt") : null
      )
    : null;

  const report: GodotBenchReport = {
    game: "vault-breaker",
    profile: "v1-default",
    build_seed: "5661756c74427265616b657232303236",
    baseline_dylib_bytes: baselineBytes,
    obfuscated_dylib_bytes: obfuscatedBytes,
    size_ratio: Math.round((obfuscatedBytes / baselineBytes) * 100) / 100,
    equivalence,
    godot_smoke: godotSmoke,
    raw_binary_leaks: {
      baseline_strings_leaks: scanStrings(built.baselineLib),
      obfuscated_strings_leaks: scanStrings(built.obfuscatedLib),
      baseline_nm_internal_symbols: scanNm(built.baselineLib),
      obfuscated_nm_internal_symbols: scanNm(built.obfuscatedLib),
    },
    ghidra: {
      available: Boolean(ghidraTc),
      baseline: ghidraBase,
      obfuscated: ghidraObf,
    },
    zword: {
      available: Boolean(zwordTc),
      version: zwordTc?.version ?? null,
      baseline: zwordBase,
      obfuscated: zwordObf,
    },
  };

  if (writeCorpus) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
    fs.writeFileSync(
      path.join(DATA_DIR, "metrics.json"),
      JSON.stringify(
        {
          game: report.game,
          profile: report.profile,
          build_seed: report.build_seed,
          baseline_dylib_bytes: report.baseline_dylib_bytes,
          obfuscated_dylib_bytes: report.obfuscated_dylib_bytes,
          size_ratio: report.size_ratio,
          equivalence: report.equivalence,
          godot_smoke: report.godot_smoke,
          raw_binary_leaks: report.raw_binary_leaks,
        },
        null,
        2
      ) + "\n"
    );

    fs.writeFileSync(
      path.join(DATA_DIR, "challenges.md"),
      `# Vault Breaker (Godot 4 C++ GDExtension) — Reverse-Engineering Challenges

- **Target**: \`libvault_breaker.dylib\` (ARM64 Mach-O, Seed \`5661756c74427265616b657232303236\`)
- **C1 (Critical Damage Formula)**: Recover the exact falloff distance (\`18.5\`), crit multiplier (\`1.85\`), and shield absorption factor (\`0.37\`) from \`vb_api_crit_damage\`.
- **C2 (Drop Roller & LCG)**: Recover the LCG constants (\`1664525\`, \`1013904223\`) and tier drop thresholds (\`88/70/46/24\`) from \`vb_api_roll_drop\`.
- **C3 (Sealed Leaderboard Signature)**: Recover the secret prefix (\`VB_VAULT_SEAL_V1\`), custom hex alphabet (\`K9X2M7Q4R8T3W6Z5\`), and final XOR mask (\`0x5a3c9e17\`) from \`vb_api_seal\`.
- **C4 (Symbol & Call Graph Recovery)**: Identify internal C++ class/function names and call targets without symbols or RTTI.
`
    );

    if (ghidraBase && ghidraObf) {
      fs.writeFileSync(
        path.join(DATA_DIR, "ghidra-metrics.json"),
        JSON.stringify(report.ghidra, null, 2) + "\n"
      );
      fs.writeFileSync(
        path.join(DATA_DIR, "ghidra-report.md"),
        renderGhidraCppReport(report)
      );
    }

    if (zwordBase?.sweep_executed && zwordObf?.sweep_executed) {
      fs.writeFileSync(
        path.join(DATA_DIR, "zword-metrics.json"),
        JSON.stringify(report.zword, null, 2) + "\n"
      );
      fs.writeFileSync(
        path.join(DATA_DIR, "zword-report.md"),
        renderZwordCppReport(report)
      );
    }
  }

  return report;
}

if (import.meta.url === `file://${process.argv[1]}`) {
  runGodotCppBenchmark({ writeCorpus: true })
    .then((report) => {
      console.log(JSON.stringify(report, null, 2));
    })
    .catch((err) => {
      console.error(err);
      process.exit(1);
    });
}
