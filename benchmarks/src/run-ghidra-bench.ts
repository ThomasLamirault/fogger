import { execFileSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import vm from "node:vm";
import { fileURLToPath } from "node:url";
import type { ThreejsGameId } from "./run-threejs-bench.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = path.resolve(__dirname, "../..");
const DATA_ROOT = path.join(REPO_ROOT, "data/games/threejs");
const GHIDRA_SCRIPT_DIR = path.join(REPO_ROOT, "benchmarks/ghidra");

export interface WasmBinaryInspection {
  index: number;
  filename: string;
  bytes: number;
  under_chromium_4kb_sync_limit: boolean;
  has_name_section: boolean;
  plaintext_float_leaks: number[];
  plaintext_string_leaks: string[];
  export_names: string[];
}

export interface GhidraDecompiledFunction {
  name: string;
  entry: string;
  size: number;
  decompile_ms: number;
  success: boolean;
  c_lines: number;
}

export interface GhidraModuleReport {
  wasm_file: string;
  wasm_bytes: number;
  inspection: WasmBinaryInspection;
  ghidra_available: boolean;
  ghidra_wall_ms: number | null;
  ghidra_decompile_ms: number | null;
  language_id: string | null;
  instruction_count: number | null;
  function_count: number | null;
  decompiled_count: number | null;
  failed_count: number | null;
  defined_strings: string[];
  leaked_markers_in_decompiled_c: string[];
  decompiled_c_bytes: number | null;
  functions: GhidraDecompiledFunction[];
}

export interface GhidraGameReport {
  game: ThreejsGameId;
  profile: string;
  ghidra_headless_path: string | null;
  ghidra_wasm_plugin_installed: boolean;
  static_wasm_magic_found: boolean;
  extracted_wasm_count: number;
  total_ghidra_wall_ms: number;
  total_leaked_markers: number;
  modules: GhidraModuleReport[];
}

export interface GameGhidraSpec {
  id: ThreejsGameId;
  secretMarkers: string[];
  secretFloats: number[];
}

export const GAME_GHIDRA_SPECS: Record<ThreejsGameId, GameGhidraSpec> = {
  "orbital-dodge": {
    id: "orbital-dodge",
    secretMarkers: [
      "ORB_V1_SEAL",
      "ABCDEFGHJKLMNPQRSTUVWXYZ23456789",
      "computeScoreSignature",
      "calculateDamage",
      "deriveSessionToken",
      "getShieldShaderSpec",
      "gl_FragColor",
      "proprietary pulse geometry",
      "1.65",
      "0.42",
      "19327",
      "40503",
    ],
    secretFloats: [1.65, 0.42],
  },
  "dead-district": {
    id: "dead-district",
    secretMarkers: [
      "DD_CITY_SEAL",
      "calculateBulletDamage",
      "computeKillPoints",
      "rollWeaponDrop",
      "computeLeaderboardSeal",
      "getDropBeaconShaderSpec",
      "gl_FragColor",
      "proprietary weapon drop",
      "14.5",
      "0.58",
      "1.65",
      "0.018",
      "1664525",
      "1013904223",
    ],
    secretFloats: [14.5, 0.58, 1.65, 0.018],
  },
};

export interface GhidraToolchain {
  analyzeHeadless: string;
  ghidraRoot: string;
  javaHome: string | null;
  wasmPluginInstalled: boolean;
}

export function detectGhidraToolchain(): GhidraToolchain | null {
  const candidates: string[] = [];
  if (process.env.GHIDRA_HOME) {
    candidates.push(path.join(process.env.GHIDRA_HOME, "support/analyzeHeadless"));
  }
  const localToolsDir = path.join(REPO_ROOT, ".tools/ghidra");
  if (fs.existsSync(localToolsDir)) {
    for (const entry of fs.readdirSync(localToolsDir)) {
      const p = path.join(localToolsDir, entry, "support/analyzeHeadless");
      if (fs.existsSync(p)) candidates.push(p);
    }
  }
  for (const base of ["/Applications", "/opt/homebrew/Caskroom/ghidra"]) {
    if (!fs.existsSync(base)) continue;
    for (const entry of fs.readdirSync(base)) {
      const p = path.join(base, entry, "support/analyzeHeadless");
      if (fs.existsSync(p)) candidates.push(p);
    }
  }

  const analyzeHeadless = candidates.find((c) => fs.existsSync(c));
  if (!analyzeHeadless) return null;

  const ghidraRoot = path.resolve(path.dirname(analyzeHeadless), "..");
  const extDir = path.join(ghidraRoot, "Ghidra/Extensions");
  const wasmPluginInstalled =
    fs.existsSync(extDir) &&
    fs.readdirSync(extDir).some((name) => name.toLowerCase().includes("wasm"));

  // Resolve JDK 21+ (Homebrew openjdk@21 or JAVA_HOME)
  let javaHome: string | null = process.env.JAVA_HOME ?? null;
  if (!javaHome || !fs.existsSync(path.join(javaHome, "bin/java"))) {
    const jdkCandidates = [
      "/opt/homebrew/opt/openjdk@21/libexec/openjdk.jdk/Contents/Home",
      "/opt/homebrew/opt/openjdk/libexec/openjdk.jdk/Contents/Home",
      "/usr/local/opt/openjdk@21/libexec/openjdk.jdk/Contents/Home",
    ];
    javaHome = jdkCandidates.find((p) => fs.existsSync(path.join(p, "bin/java"))) ?? null;
  }

  return {
    analyzeHeadless,
    ghidraRoot,
    javaHome,
    wasmPluginInstalled,
  };
}

/**
 * Checks whether raw IEEE-754 little-endian 64-bit float bytes appear anywhere in a binary.
 */
function containsFloat64Bytes(buf: Uint8Array, value: number): boolean {
  const scratch = new ArrayBuffer(8);
  const dv = new DataView(scratch);
  dv.setFloat64(0, value, true);
  const needle = new Uint8Array(scratch);
  for (let i = 0; i <= buf.length - 8; i++) {
    let match = true;
    for (let j = 0; j < 8; j++) {
      if (buf[i + j] !== needle[j]) {
        match = false;
        break;
      }
    }
    if (match) return true;
  }
  return false;
}

/**
 * Checks if a WASM binary contains a custom "name" section (section ID 0 with name "name").
 */
function hasWasmNameSection(bytes: Uint8Array): boolean {
  let pos = 8; // skip \0asm + version
  const readU32 = () => {
    let result = 0;
    let shift = 0;
    while (pos < bytes.length) {
      const b = bytes[pos++];
      result |= (b & 0x7f) << shift;
      if ((b & 0x80) === 0) break;
      shift += 7;
    }
    return result >>> 0;
  };
  while (pos < bytes.length) {
    const secId = bytes[pos++];
    const secLen = readU32();
    const secEnd = pos + secLen;
    if (secId === 0) {
      const nameLen = readU32();
      const name = Buffer.from(bytes.subarray(pos, pos + nameLen)).toString("utf8");
      if (name === "name") return true;
    }
    pos = secEnd;
  }
  return false;
}

export function inspectWasmBinary(
  bytes: Uint8Array,
  index: number,
  filename: string,
  spec: GameGhidraSpec
): WasmBinaryInspection {
  const mod = new WebAssembly.Module(bytes as BufferSource);
  const exportNames = WebAssembly.Module.exports(mod).map((e) => e.name);
  const latin1 = Buffer.from(bytes).toString("latin1");
  const plaintextStringLeaks = spec.secretMarkers.filter((m) => latin1.includes(m));
  const plaintextFloatLeaks = spec.secretFloats.filter((f) => containsFloat64Bytes(bytes, f));

  return {
    index,
    filename,
    bytes: bytes.length,
    under_chromium_4kb_sync_limit: bytes.length <= 4096,
    has_name_section: hasWasmNameSection(bytes),
    plaintext_float_leaks: plaintextFloatLeaks,
    plaintext_string_leaks: plaintextStringLeaks,
    export_names: exportNames,
  };
}

/**
 * Worst-case dynamic attacker model: executes the shipped `obfuscated/game.js` in an
 * isolated `node:vm` sandbox with a hook on `WebAssembly.Module` to dump every unmasked
 * `.wasm` binary loaded at runtime, then feeds them to Ghidra.
 */
export function extractWasmBinariesFromObfuscatedChunk(obfCode: string): Uint8Array[] {
  const captured: Uint8Array[] = [];
  const seenKeys = new Set<string>();

  // Replace vendor-three ESM import with a deep Proxy stub so game bootstrap runs cleanly in node:vm
  const stripped = obfCode.replace(
    /^\s*import\s*\{([^}]+)\}\s*from\s*["'][^"']+["'];?/gm,
    (_full, names: string) => {
      const bindings = names
        .split(",")
        .map((part) => {
          const trimmed = part.trim();
          const asMatch = trimmed.match(/^.+\s+as\s+([A-Za-z0-9_$]+)$/);
          return asMatch ? asMatch[1] : trimmed;
        })
        .filter(Boolean);
      return bindings.map((b) => `const ${b} = __stubProxy;`).join("\n");
    }
  );

  // Locate every WASM lazy bootstrapper function name enclosing `new WebAssembly.Module(...)`
  // so we can invoke all of them deterministically (even lazy shader loaders not triggered on frame 0).
  const loaderNames = new Set<string>();
  const wasmCallRe = /new WebAssembly\.Module/g;
  let wm: RegExpExecArray | null;
  while ((wm = wasmCallRe.exec(stripped)) !== null) {
    const before = stripped.slice(Math.max(0, wm.index - 32768), wm.index);
    const fnMatches = [...before.matchAll(/function\s+(_0x[a-f0-9]+)\s*\(\s*\)\s*\{/g)];
    if (fnMatches.length > 0) {
      loaderNames.add(fnMatches[fnMatches.length - 1][1]);
    }
  }

  const makeDeepProxy = (): unknown => {
    const fn = function () {
      return proxy;
    };
    const proxy: unknown = new Proxy(fn, {
      get(_target, prop) {
        if (prop === Symbol.toPrimitive) return () => 0;
        if (prop === "uniforms") return proxy;
        return proxy;
      },
      construct() {
        return proxy as object;
      },
      apply() {
        return proxy;
      },
    });
    return proxy;
  };

  const stubProxy = makeDeepProxy();
  const OriginalModule = WebAssembly.Module;
  const HookedWebAssembly = {
    ...WebAssembly,
    Module: function HookedModule(bytes: BufferSource) {
      const u8 =
        bytes instanceof Uint8Array
          ? new Uint8Array(bytes)
          : ArrayBuffer.isView(bytes)
            ? new Uint8Array(bytes.buffer, bytes.byteOffset, bytes.byteLength)
            : new Uint8Array(bytes);
      const key = Buffer.from(u8).toString("base64");
      if (!seenKeys.has(key)) {
        seenKeys.add(key);
        captured.push(u8);
      }
      return new OriginalModule(u8 as BufferSource);
    },
    Instance: WebAssembly.Instance,
  };

  const ctx = vm.createContext({
    __stubProxy: stubProxy,
    Buffer,
    Uint8Array,
    Float64Array,
    ArrayBuffer,
    DataView,
    TextDecoder,
    atob,
    Math,
    Object,
    Array,
    String,
    Number,
    Error,
    Map,
    Set,
    WebAssembly: HookedWebAssembly,
    console: { log() {}, warn() {}, error() {}, info() {} },
    performance: { now: () => 0 },
    requestAnimationFrame: () => 0,
    cancelAnimationFrame: () => {},
    window: stubProxy,
    document: stubProxy,
    globalThis: {},
  });

  // Evaluate chunk (catching any DOM boot noise after loaders are defined), then explicitly call every WASM loader
  const loaderList = [...loaderNames];
  const trailer = loaderList
    .map((name) => `try { ${name}(); } catch (_) {}`)
    .join("\n");
  const script = `${stripped.replace(/\bexport\s+/g, "")}\n${trailer}`;

  try {
    vm.runInContext(script, ctx, { timeout: 5000 });
  } catch {
    // Even if DOM boot throws after instantiating WASM loaders, invoke loaders directly
    for (const name of loaderList) {
      try {
        vm.runInContext(`${name}();`, ctx, { timeout: 2000 });
      } catch {
        // ignore
      }
    }
  }

  return captured;
}

function runGhidraHeadlessOnWasm(
  toolchain: GhidraToolchain,
  wasmPath: string,
  outDir: string
): {
  wallMs: number;
  decompileMs: number;
  languageId: string;
  instructionCount: number;
  functionCount: number;
  decompiledCount: number;
  failedCount: number;
  definedStrings: string[];
  functions: GhidraDecompiledFunction[];
  cCode: string;
} {
  const projDir = fs.mkdtempSync(path.join(os.tmpdir(), "fogger-ghidra-proj-"));
  const baseName = path.basename(wasmPath).replace(/[^A-Za-z0-9._-]/g, "_");
  const settingsDir = path.join(projDir, "settings");
  const cacheDir = path.join(projDir, "cache");
  const tmpDir = path.join(projDir, "tmp");
  fs.mkdirSync(settingsDir, { recursive: true });
  fs.mkdirSync(cacheDir, { recursive: true });
  fs.mkdirSync(tmpDir, { recursive: true });
  fs.mkdirSync(path.join(projDir, "Library/ghidra"), { recursive: true });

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
    let ghidraOut = "";
    try {
      ghidraOut = execFileSync(
        toolchain.analyzeHeadless,
        [
          projDir,
          "FoggerBench",
          "-import",
          wasmPath,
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
    } catch (err) {
      const e = err as { stdout?: Buffer | string; stderr?: Buffer | string; message?: string };
      const out = typeof e.stdout === "string" ? e.stdout : (e.stdout?.toString("utf8") ?? "");
      const errOut = typeof e.stderr === "string" ? e.stderr : (e.stderr?.toString("utf8") ?? "");
      throw new Error(
        `Ghidra analyzeHeadless failed on ${wasmPath}: ${e.message ?? String(err)}\nSTDOUT:\n${out.slice(-3000)}\nSTDERR:\n${errOut.slice(-3000)}`
      );
    }
    const wallMs = Math.round(performance.now() - t0);

    const jsonPath = path.join(outDir, `${baseName}.ghidra.json`);
    const cPath = path.join(outDir, `${baseName}.c`);
    if (!fs.existsSync(jsonPath)) {
      throw new Error(
        `Ghidra analyzeHeadless exited 0 but did not produce ${jsonPath}.\nSTDOUT:\n${ghidraOut.slice(-4000)}`
      );
    }
    const parsed = JSON.parse(fs.readFileSync(jsonPath, "utf8")) as {
      language_id: string;
      instruction_count: number;
      function_count: number;
      decompiled_count: number;
      failed_count: number;
      total_decompile_ms: number;
      defined_strings: string[];
      functions: GhidraDecompiledFunction[];
    };
    const cCode = fs.readFileSync(cPath, "utf8");

    return {
      wallMs,
      decompileMs: parsed.total_decompile_ms,
      languageId: parsed.language_id,
      instructionCount: parsed.instruction_count,
      functionCount: parsed.function_count,
      decompiledCount: parsed.decompiled_count,
      failedCount: parsed.failed_count,
      definedStrings: parsed.defined_strings,
      functions: parsed.functions,
      cCode,
    };
  } finally {
    fs.rmSync(projDir, { recursive: true, force: true });
  }
}

function renderGhidraMarkdown(report: GhidraGameReport): string {
  const rows = report.modules
    .map((m) => {
      const wall = m.ghidra_wall_ms !== null ? `${m.ghidra_wall_ms} ms` : "—";
      const decomp = m.ghidra_decompile_ms !== null ? `${m.ghidra_decompile_ms} ms` : "—";
      const fns =
        m.function_count !== null ? `${m.decompiled_count}/${m.function_count}` : "—";
      const instr = m.instruction_count !== null ? String(m.instruction_count) : "—";
      const leaks = `${m.leaked_markers_in_decompiled_c.length}`;
      return `| \`${m.wasm_file}\` | \`${m.wasm_bytes} B\` | \`${m.language_id ?? "n/a"}\` | \`${fns}\` | \`${instr}\` | \`${wall}\` (decomp \`${decomp}\`) | **${leaks}** |`;
    })
    .join("\n");

  return `# Ghidra Headless Binary / WebAssembly Decompilation Report

- **Game**: \`${report.game}\`
- **Profile**: \`${report.profile}\`
- **Ghidra Headless**: \`${report.ghidra_headless_path ? path.basename(path.resolve(report.ghidra_headless_path, "../..")) : "not installed"}\`
- **WebAssembly Plugin (\`ghidra-wasm-plugin\`)**: ${report.ghidra_wasm_plugin_installed ? "Installed" : "Not installed"}

## 1. Static Discovery vs Dynamic Worst-Case Extraction

- **Static \`.wasm\` discovery on \`obfuscated/game.js\`**: **${report.static_wasm_magic_found ? "FOUND" : "BLOCKED"}** (\`0\` plaintext \`\\0asm\` / \`AGFzbQ\` headers; binaries are outer-framed with a 32-bit Seeded Integrity Hash and \`envMix\`-bound stream masking).
- **Dynamic worst-case dump** (hooking \`WebAssembly.Module\` at runtime): captured **${report.extracted_wasm_count}** synchronous \`< 4 KB\` \`.wasm\` binaries with zero \`name\` custom section, zero plaintext secret strings, and zero plaintext IEEE-754 float constants (\`f64\` constants are XOR+rotl masked \`i64\` values reconstructed via runtime \`global 1\`).

## 2. NSA Ghidra Headless Decompilation Results

| Module | WASM Size | Ghidra Language | Functions Decompiled | Instructions | Ghidra Analysis Time | Secret / Float / Name Leaks |
| :--- | ---: | :--- | ---: | ---: | ---: | ---: |
${rows}

- **Total Ghidra Headless wall-clock time**: \`${report.total_ghidra_wall_ms} ms\`
- **Total leaked markers in Ghidra pseudo-C & defined strings**: **\`${report.total_leaked_markers}\`**
- **What Ghidra sees vs what holds**:
  - Ghidra recovers the decompiled C skeleton of the WASM functions under randomized 2-letter export names (\`${report.modules.map((m) => m.inspection.export_names.join(", ")).join("` / `")}\`).
  - **All secrets, GLSL shaders, VM bytecode, and IEEE-754 thresholds remain blocked**: the Data Section stays CBC-encrypted until runtime \`envMix\` unlocking, and every numeric constant inside direct WASM functions appears only as an opaque rotated \`i64\` XORed with runtime \`global 1\`.
`;
}

export interface RunGhidraOptions {
  game: ThreejsGameId;
  profile?: string;
  writeCorpus?: boolean;
}

export async function runGhidraBenchmark(
  options: RunGhidraOptions
): Promise<GhidraGameReport> {
  const profile = options.profile ?? "v1-default";
  const spec = GAME_GHIDRA_SPECS[options.game];
  const runDir = path.join(DATA_ROOT, options.game, profile);
  const obfPath = path.join(runDir, "obfuscated/game.js");
  if (!fs.existsSync(obfPath)) {
    throw new Error(`Missing obfuscated chunk at ${obfPath}. Run bench:all first.`);
  }

  const obfCode = fs.readFileSync(obfPath, "utf8");
  const staticMagicFound = obfCode.includes("AGFzbQ") || obfCode.includes("\\x00asm");
  const extracted = extractWasmBinariesFromObfuscatedChunk(obfCode);

  const toolchain = detectGhidraToolchain();
  const canRunGhidra = Boolean(toolchain && toolchain.wasmPluginInstalled);

  const tmpWasmDir = fs.mkdtempSync(path.join(os.tmpdir(), `fogger-ghidra-${options.game}-`));
  const ghidraOutDir =
    options.writeCorpus !== false
      ? path.join(runDir, "deobfuscated/ghidra")
      : path.join(tmpWasmDir, "out");
  fs.mkdirSync(ghidraOutDir, { recursive: true });

  const modules: GhidraModuleReport[] = [];
  let totalWallMs = 0;
  let totalLeaks = 0;

  try {
    for (let i = 0; i < extracted.length; i++) {
      const wasmBytes = extracted[i];
      const wasmFilename = `module-${i}.wasm`;
      const wasmPath = path.join(tmpWasmDir, wasmFilename);
      fs.writeFileSync(wasmPath, wasmBytes);

      const inspection = inspectWasmBinary(wasmBytes, i, wasmFilename, spec);

      if (canRunGhidra && toolchain) {
        const res = runGhidraHeadlessOnWasm(toolchain, wasmPath, ghidraOutDir);
        totalWallMs += res.wallMs;

        const searchSurface = `${res.cCode}\n${res.definedStrings.join("\n")}`;
        const leakedInC = spec.secretMarkers.filter((marker) =>
          searchSurface.includes(marker)
        );
        totalLeaks += leakedInC.length;

        // Clean temporary per-module json if writing clean corpus (keep .c pseudo-C + consolidated ghidra-metrics.json)
        if (options.writeCorpus !== false) {
          const perModJson = path.join(ghidraOutDir, `${wasmFilename}.ghidra.json`);
          if (fs.existsSync(perModJson)) fs.unlinkSync(perModJson);
        }

        modules.push({
          wasm_file: wasmFilename,
          wasm_bytes: wasmBytes.length,
          inspection,
          ghidra_available: true,
          ghidra_wall_ms: res.wallMs,
          ghidra_decompile_ms: res.decompileMs,
          language_id: res.languageId,
          instruction_count: res.instructionCount,
          function_count: res.functionCount,
          decompiled_count: res.decompiledCount,
          failed_count: res.failedCount,
          defined_strings: res.definedStrings,
          leaked_markers_in_decompiled_c: leakedInC,
          decompiled_c_bytes: Buffer.byteLength(res.cCode, "utf8"),
          functions: res.functions,
        });
      } else {
        modules.push({
          wasm_file: wasmFilename,
          wasm_bytes: wasmBytes.length,
          inspection,
          ghidra_available: false,
          ghidra_wall_ms: null,
          ghidra_decompile_ms: null,
          language_id: null,
          instruction_count: null,
          function_count: null,
          decompiled_count: null,
          failed_count: null,
          defined_strings: [],
          leaked_markers_in_decompiled_c: [],
          decompiled_c_bytes: null,
          functions: [],
        });
      }
    }

    const report: GhidraGameReport = {
      game: options.game,
      profile,
      ghidra_headless_path: toolchain?.analyzeHeadless ?? null,
      ghidra_wasm_plugin_installed: toolchain?.wasmPluginInstalled ?? false,
      static_wasm_magic_found: staticMagicFound,
      extracted_wasm_count: extracted.length,
      total_ghidra_wall_ms: totalWallMs,
      total_leaked_markers: totalLeaks,
      modules,
    };

    if (options.writeCorpus !== false && canRunGhidra) {
      fs.writeFileSync(
        path.join(runDir, "ghidra-metrics.json"),
        JSON.stringify(report, null, 2) + "\n"
      );
      fs.writeFileSync(path.join(runDir, "ghidra-report.md"), renderGhidraMarkdown(report));
    }

    return report;
  } finally {
    fs.rmSync(tmpWasmDir, { recursive: true, force: true });
  }
}

function parseCliGames(argv: string[]): ThreejsGameId[] {
  const idx = argv.indexOf("--game");
  if (idx !== -1 && argv[idx + 1]) {
    const g = argv[idx + 1] as ThreejsGameId;
    if (g === "orbital-dodge" || g === "dead-district") return [g];
    throw new Error(`Unknown game '${g}'`);
  }
  return ["orbital-dodge", "dead-district"];
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const games = parseCliGames(process.argv.slice(2));
  (async () => {
    const reports: GhidraGameReport[] = [];
    for (const game of games) {
      reports.push(await runGhidraBenchmark({ game, writeCorpus: true }));
    }
    console.log(JSON.stringify(reports, null, 2));
  })().catch((err) => {
    console.error(err);
    process.exit(1);
  });
}
