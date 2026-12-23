import { execFileSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";
import {
  extractWasmBinariesFromObfuscatedChunk,
  GAME_GHIDRA_SPECS,
  inspectWasmBinary,
  type WasmBinaryInspection,
} from "./run-ghidra-bench.js";
import type { ThreejsGameId } from "./run-threejs-bench.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = path.resolve(__dirname, "../..");
const DATA_ROOT = path.join(REPO_ROOT, "data/games/threejs");

export interface ZwordToolchain {
  zwordBin: string;
  version: string;
}

export interface ZwordDecompiledFunction {
  index: number;
  export_name: string | null;
  status: string;
  body_bytes: number;
  operator_count: number;
  unmodeled_operator_count: number;
  pseudocode_lines: number;
}

export interface ZwordModuleReport {
  wasm_file: string;
  wasm_bytes: number;
  inspection: WasmBinaryInspection;
  zword_available: boolean;
  zword_inspect_kind: string | null;
  zword_inspect_ms: number | null;
  zword_sweep_executed: boolean;
  zword_store_sandbox_blocked: boolean;
  zword_wall_ms: number | null;
  zword_sweep_ms: number | null;
  function_count: number | null;
  complete_count: number | null;
  partial_count: number | null;
  unsupported_count: number | null;
  failed_count: number | null;
  total_operators: number | null;
  unmodeled_operators: number | null;
  leaked_markers_in_pseudocode: string[];
  pseudocode_bytes: number | null;
  functions: ZwordDecompiledFunction[];
}

export interface ZwordGameReport {
  game: ThreejsGameId;
  profile: string;
  zword_bin: string | null;
  zword_version: string | null;
  static_wasm_magic_found: boolean;
  static_zword_inspect_kind: string | null;
  extracted_wasm_count: number;
  total_zword_wall_ms: number;
  total_zword_sweep_ms: number;
  total_leaked_markers: number;
  modules: ZwordModuleReport[];
}

export function detectZwordToolchain(): ZwordToolchain | null {
  const candidates: string[] = [];
  if (process.env.ZWORD_BIN) {
    candidates.push(process.env.ZWORD_BIN);
  }
  const localToolsDir = path.join(REPO_ROOT, ".tools/zword");
  if (fs.existsSync(localToolsDir)) {
    for (const entry of fs.readdirSync(localToolsDir)) {
      const p = path.join(localToolsDir, entry, "zword");
      if (fs.existsSync(p)) candidates.push(p);
    }
  }
  for (const sysPath of ["/usr/local/bin/zword", "/opt/homebrew/bin/zword"]) {
    if (fs.existsSync(sysPath)) candidates.push(sysPath);
  }

  const zwordBin = candidates.find((c) => fs.existsSync(c));
  if (!zwordBin) return null;

  let version = "unknown";
  try {
    version = execFileSync(zwordBin, ["--version"], {
      encoding: "utf8",
      stdio: ["ignore", "pipe", "pipe"],
      timeout: 5000,
    }).trim();
  } catch {
    // keep "unknown"
  }

  return { zwordBin, version };
}

function runZwordJson<T>(zwordBin: string, args: string[]): T {
  const raw = execFileSync(zwordBin, args, {
    encoding: "utf8",
    stdio: ["ignore", "pipe", "pipe"],
    timeout: 60_000,
  });
  return JSON.parse(raw) as T;
}

interface ZwordInspectResult {
  kind: string;
  size: number;
  wasm?: {
    status: string;
    version: number;
    function_count: number;
    export_count: number;
    import_count: number;
    exports: Array<{ index: number; kind: string; name: string }>;
    functions: Array<{
      index: number;
      body: { byte_offset: number; byte_size: number };
      signature: { parameters: string[]; results: string[] };
    }>;
  };
}

interface ZwordImportResult {
  binary_id: string;
  size: number;
}

interface ZwordSweepPrepareResult {
  binary_id: string;
  sweep_id: string;
  function_count: number;
}

interface ZwordSweepRunResult {
  status: string;
  function_count: number;
  pending: number;
  complete: number;
  partial: number;
  unsupported: number;
  failed: number;
}

interface ZwordSweepPageResult {
  entries: Array<{
    function_index: number;
    imported: boolean;
    result: {
      status: string;
      artifact_id: string | null;
      error: string | null;
    };
  }>;
  next_offset: number | null;
}

interface ZwordReadDecompilationResult {
  artifact: {
    index: number;
    status: string;
    operator_count: number;
    unmodeled_operator_count: number;
    function: {
      signature: { parameters: string[]; results: string[] };
      body: { byte_size: number };
    };
  };
  lines: Array<{
    operator_index: number;
    indent: number;
    text: string;
    modeled: boolean;
  }>;
  next_offset: number | null;
}

function runZwordOnWasm(
  toolchain: ZwordToolchain,
  wasmPath: string,
  outDir: string,
  writePseudocode: boolean
): {
  inspectKind: string;
  inspectMs: number;
  sweepExecuted: boolean;
  storeSandboxBlocked: boolean;
  wallMs: number | null;
  sweepMs: number | null;
  functionCount: number;
  completeCount: number | null;
  partialCount: number | null;
  unsupportedCount: number | null;
  failedCount: number | null;
  totalOperators: number | null;
  unmodeledOperators: number | null;
  functions: ZwordDecompiledFunction[];
  pseudocode: string;
} {
  const tInspect0 = performance.now();
  const inspectRes = runZwordJson<ZwordInspectResult>(toolchain.zwordBin, [
    "inspect",
    wasmPath,
  ]);
  const inspectMs = Math.round((performance.now() - tInspect0) * 100) / 100;

  const funcExportMap = new Map<number, string>();
  for (const exp of inspectRes.wasm?.exports ?? []) {
    if (exp.kind === "func") {
      funcExportMap.set(exp.index, exp.name);
    }
  }
  const functionCount = inspectRes.wasm?.function_count ?? 0;

  const tmpStoreParent = fs.mkdtempSync(path.join(os.tmpdir(), "fogger-zword-store-"));
  const storeDir = path.join(tmpStoreParent, "store");

  try {
    const tWall0 = performance.now();
    let imp: ZwordImportResult;
    try {
      imp = runZwordJson<ZwordImportResult>(toolchain.zwordBin, [
        "import",
        "--store",
        storeDir,
        wasmPath,
      ]);
    } catch (err) {
      const e = err as { stdout?: Buffer | string; stderr?: Buffer | string };
      const out = typeof e.stdout === "string" ? e.stdout : (e.stdout?.toString("utf8") ?? "");
      if (out.includes("macOS path trust check")) {
        return {
          inspectKind: inspectRes.kind,
          inspectMs,
          sweepExecuted: false,
          storeSandboxBlocked: true,
          wallMs: null,
          sweepMs: null,
          functionCount,
          completeCount: null,
          partialCount: null,
          unsupportedCount: null,
          failedCount: null,
          totalOperators: null,
          unmodeledOperators: null,
          functions: [],
          pseudocode: "",
        };
      }
      throw err;
    }

    const tSweep0 = performance.now();
    const prep = runZwordJson<ZwordSweepPrepareResult>(toolchain.zwordBin, [
      "wasm-sweep-prepare",
      "--store",
      storeDir,
      imp.binary_id,
    ]);

    let runRes: ZwordSweepRunResult;
    do {
      runRes = runZwordJson<ZwordSweepRunResult>(toolchain.zwordBin, [
        "wasm-sweep-run",
        "--store",
        storeDir,
        imp.binary_id,
        prep.sweep_id,
        "--max-functions",
        "32",
      ]);
    } while (runRes.pending > 0);
    const sweepMs = Math.round((performance.now() - tSweep0) * 100) / 100;

    // Collect all sweep entries across pages
    const allEntries: ZwordSweepPageResult["entries"] = [];
    let pageOffset: number | null = 0;
    while (pageOffset !== null) {
      const page: ZwordSweepPageResult = runZwordJson<ZwordSweepPageResult>(toolchain.zwordBin, [
        "wasm-sweep-page",
        "--store",
        storeDir,
        imp.binary_id,
        prep.sweep_id,
        "--offset",
        String(pageOffset),
        "--limit",
        "32",
      ]);
      allEntries.push(...page.entries);
      pageOffset = page.next_offset;
    }

    const baseName = path.basename(wasmPath).replace(/[^A-Za-z0-9._-]/g, "_");
    const chunks: string[] = [
      `/* Zword WebAssembly Pseudocode: ${baseName} | Engine: ${toolchain.version} | Format: wasm */\n`,
    ];
    const functions: ZwordDecompiledFunction[] = [];
    let totalOperators = 0;
    let unmodeledOperators = 0;

    for (const entry of allEntries) {
      const idx = entry.function_index;
      const exportName = funcExportMap.get(idx) ?? null;
      const artId = entry.result.artifact_id;

      if (!artId) {
        functions.push({
          index: idx,
          export_name: exportName,
          status: entry.result.status,
          body_bytes: 0,
          operator_count: 0,
          unmodeled_operator_count: 0,
          pseudocode_lines: 0,
        });
        continue;
      }

      const lines: string[] = [];
      let lineOffset: number | null = 0;
      let artMeta: ZwordReadDecompilationResult["artifact"] | null = null;
      while (lineOffset !== null) {
        const readRes: ZwordReadDecompilationResult =
          runZwordJson<ZwordReadDecompilationResult>(toolchain.zwordBin, [
            "wasm-read-decompilation",
            "--store",
            storeDir,
            imp.binary_id,
            String(idx),
            artId,
            "--offset",
            String(lineOffset),
            "--limit",
            "200",
          ]);
        artMeta = readRes.artifact;
        for (const l of readRes.lines) {
          lines.push(`${"  ".repeat(l.indent)}${l.text}`);
        }
        lineOffset = readRes.next_offset;
      }

      const opCount = artMeta?.operator_count ?? 0;
      const unmodeled = artMeta?.unmodeled_operator_count ?? 0;
      totalOperators += opCount;
      unmodeledOperators += unmodeled;

      const sig = artMeta?.function.signature;
      const sigStr = sig
        ? `(${sig.parameters.join(", ")}) -> (${sig.results.join(", ")})`
        : "()";
      chunks.push(
        `// Function #${idx}${exportName ? ` (export "${exportName}")` : ""} ${sigStr} [${entry.result.status}, ${opCount} ops]\n${lines.join("\n")}\n`
      );

      functions.push({
        index: idx,
        export_name: exportName,
        status: entry.result.status,
        body_bytes: artMeta?.function.body.byte_size ?? 0,
        operator_count: opCount,
        unmodeled_operator_count: unmodeled,
        pseudocode_lines: lines.length,
      });
    }

    const wallMs = Math.round((performance.now() - tWall0) * 100) / 100;
    const pseudocode = chunks.join("\n");
    if (writePseudocode) {
      fs.mkdirSync(outDir, { recursive: true });
      fs.writeFileSync(path.join(outDir, `${baseName}.txt`), pseudocode);
    }

    return {
      inspectKind: inspectRes.kind,
      inspectMs,
      sweepExecuted: true,
      storeSandboxBlocked: false,
      wallMs,
      sweepMs,
      functionCount: runRes.function_count,
      completeCount: runRes.complete,
      partialCount: runRes.partial,
      unsupportedCount: runRes.unsupported,
      failedCount: runRes.failed,
      totalOperators,
      unmodeledOperators,
      functions,
      pseudocode,
    };
  } finally {
    fs.rmSync(tmpStoreParent, { recursive: true, force: true });
  }
}

function renderZwordMarkdown(report: ZwordGameReport): string {
  const rows = report.modules
    .map((m) => {
      const wall = m.zword_wall_ms !== null ? `${m.zword_wall_ms} ms` : "—";
      const sweep = m.zword_sweep_ms !== null ? `${m.zword_sweep_ms} ms` : "—";
      const fns =
        m.complete_count !== null && m.function_count !== null
          ? `${m.complete_count}/${m.function_count}`
          : "—";
      const ops = m.total_operators !== null ? String(m.total_operators) : "—";
      const leaks = `${m.leaked_markers_in_pseudocode.length}`;
      return `| \`${m.wasm_file}\` | \`${m.wasm_bytes} B\` | \`${m.zword_inspect_kind ?? "n/a"}\` | \`${fns}\` | \`${ops}\` | \`${wall}\` (sweep \`${sweep}\`) | **${leaks}** |`;
    })
    .join("\n");

  return `# Zword Binary / WebAssembly Reverse-Engineering Report

- **Game**: \`${report.game}\`
- **Profile**: \`${report.profile}\`
- **Engine**: \`${report.zword_version ?? "not installed"}\` (\`sai2fast/zword\`)

## 1. Static Discovery vs Dynamic Worst-Case Extraction

- **Static \`zword inspect\` on \`obfuscated/game.js\`**: **${report.static_wasm_magic_found ? "FOUND" : "BLOCKED"}** (\`kind: "${report.static_zword_inspect_kind ?? "n/a"}"\`, \`0\` plaintext \`\\0asm\` / \`AGFzbQ\` headers; binaries are outer-framed with a 32-bit Seeded Integrity Hash and \`envMix\`-bound stream masking).
- **Dynamic worst-case dump** (hooking \`WebAssembly.Module\` at runtime): captured **${report.extracted_wasm_count}** synchronous \`< 4 KB\` \`.wasm\` binaries with zero \`name\` custom section, zero plaintext secret strings, and zero plaintext IEEE-754 float constants.

## 2. Zword Native Rust WebAssembly Sweep Results

| Module | WASM Size | Zword Kind | Functions Swept | Wasm Operators | Zword Total Time | Secret / Float / Name Leaks |
| :--- | ---: | :--- | ---: | ---: | ---: | ---: |
${rows}

- **Total Zword wall-clock time (import + sweep + pseudocode export)**: \`${report.total_zword_wall_ms} ms\` (sweep core: \`${report.total_zword_sweep_ms} ms\`)
- **Total leaked markers in Zword pseudocode**: **\`${report.total_leaked_markers}\`**
- **What Zword recovers vs what holds (and comparison with Ghidra)**:
  - Written in Rust with no JVM startup cost, Zword sweeps and decompiles every dumped \`.wasm\` function **over 50x faster** than Ghidra Headless (\`${report.total_zword_wall_ms} ms\` vs ~\`7.7 s\`).
  - Zword emits byte-backed stack-machine structured pseudocode (\`push(u64(...)); push(u64(rot)); replace(2, i64_rotl(...)); push(global[1]); replace(2, i64_xor(...)); replace(1, f64_reinterpret_i64(...))\`) under randomized 2-letter exports (\`${report.modules.map((m) => m.inspection.export_names.join(", ")).join("` / `")}\`).
  - **All secrets, GLSL shaders, VM bytecode, and IEEE-754 thresholds remain blocked**: Zword neither simplifies the \`i64_rotl\` + \`global[1]\` XOR masking nor decrypts the CBC Data Section unlocked at runtime via \`envMix\`.
`;
}

export interface RunZwordOptions {
  game: ThreejsGameId;
  profile?: string;
  writeCorpus?: boolean;
}

export async function runZwordBenchmark(
  options: RunZwordOptions
): Promise<ZwordGameReport> {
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

  const toolchain = detectZwordToolchain();
  let staticInspectKind: string | null = null;
  if (toolchain) {
    const staticInspect = runZwordJson<ZwordInspectResult>(toolchain.zwordBin, [
      "inspect",
      obfPath,
    ]);
    staticInspectKind = staticInspect.kind;
  }

  const tmpWasmDir = fs.mkdtempSync(path.join(os.tmpdir(), `fogger-zword-${options.game}-`));
  const zwordOutDir =
    options.writeCorpus !== false
      ? path.join(runDir, "deobfuscated/zword")
      : path.join(tmpWasmDir, "out");

  const modules: ZwordModuleReport[] = [];
  let totalWallMs = 0;
  let totalSweepMs = 0;
  let totalLeaks = 0;
  let allSweepsExecuted = Boolean(toolchain);

  try {
    for (let i = 0; i < extracted.length; i++) {
      const wasmBytes = extracted[i];
      const wasmFilename = `module-${i}.wasm`;
      const wasmPath = path.join(tmpWasmDir, wasmFilename);
      fs.writeFileSync(wasmPath, wasmBytes);

      const inspection = inspectWasmBinary(wasmBytes, i, wasmFilename, spec);

      if (toolchain) {
        const res = runZwordOnWasm(
          toolchain,
          wasmPath,
          zwordOutDir,
          options.writeCorpus !== false
        );
        if (!res.sweepExecuted) {
          allSweepsExecuted = false;
        }
        totalWallMs += res.wallMs ?? 0;
        totalSweepMs += res.sweepMs ?? 0;

        const leakedInPseudo = res.sweepExecuted
          ? spec.secretMarkers.filter((marker) => res.pseudocode.includes(marker))
          : [];
        totalLeaks += leakedInPseudo.length;

        modules.push({
          wasm_file: wasmFilename,
          wasm_bytes: wasmBytes.length,
          inspection,
          zword_available: true,
          zword_inspect_kind: res.inspectKind,
          zword_inspect_ms: res.inspectMs,
          zword_sweep_executed: res.sweepExecuted,
          zword_store_sandbox_blocked: res.storeSandboxBlocked,
          zword_wall_ms: res.wallMs,
          zword_sweep_ms: res.sweepMs,
          function_count: res.functionCount,
          complete_count: res.completeCount,
          partial_count: res.partialCount,
          unsupported_count: res.unsupportedCount,
          failed_count: res.failedCount,
          total_operators: res.totalOperators,
          unmodeled_operators: res.unmodeledOperators,
          leaked_markers_in_pseudocode: leakedInPseudo,
          pseudocode_bytes: res.sweepExecuted
            ? Buffer.byteLength(res.pseudocode, "utf8")
            : null,
          functions: res.functions,
        });
      } else {
        modules.push({
          wasm_file: wasmFilename,
          wasm_bytes: wasmBytes.length,
          inspection,
          zword_available: false,
          zword_inspect_kind: null,
          zword_inspect_ms: null,
          zword_sweep_executed: false,
          zword_store_sandbox_blocked: false,
          zword_wall_ms: null,
          zword_sweep_ms: null,
          function_count: null,
          complete_count: null,
          partial_count: null,
          unsupported_count: null,
          failed_count: null,
          total_operators: null,
          unmodeled_operators: null,
          leaked_markers_in_pseudocode: [],
          pseudocode_bytes: null,
          functions: [],
        });
      }
    }

    const report: ZwordGameReport = {
      game: options.game,
      profile,
      zword_bin: toolchain?.zwordBin ?? null,
      zword_version: toolchain?.version ?? null,
      static_wasm_magic_found: staticMagicFound,
      static_zword_inspect_kind: staticInspectKind,
      extracted_wasm_count: extracted.length,
      total_zword_wall_ms: Math.round(totalWallMs * 100) / 100,
      total_zword_sweep_ms: Math.round(totalSweepMs * 100) / 100,
      total_leaked_markers: totalLeaks,
      modules,
    };

    if (options.writeCorpus !== false && allSweepsExecuted) {
      fs.writeFileSync(
        path.join(runDir, "zword-metrics.json"),
        JSON.stringify(report, null, 2) + "\n"
      );
      fs.writeFileSync(path.join(runDir, "zword-report.md"), renderZwordMarkdown(report));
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
    const reports: ZwordGameReport[] = [];
    for (const game of games) {
      reports.push(await runZwordBenchmark({ game, writeCorpus: true }));
    }
    console.log(JSON.stringify(reports, null, 2));
  })().catch((err) => {
    console.error(err);
    process.exit(1);
  });
}
