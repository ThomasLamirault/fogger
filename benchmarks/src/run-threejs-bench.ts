import { execFileSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import vm from "node:vm";
import { fileURLToPath } from "node:url";
import { webcrack } from "webcrack";
import { Deobfuscator } from "deobfuscator";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = path.resolve(__dirname, "../..");
const GAME_ROOT = path.join(REPO_ROOT, "examples/games/threejs/orbital-dodge");
const DEFAULT_DATA_ROOT = path.join(REPO_ROOT, "data/games/threejs");

export interface BenchmarkOptions {
  profile?: string;
  outputRoot?: string;
  seed?: string;
}

export interface LeakCheckResult {
  tool: "obfuscated" | "webcrack" | "synchrony";
  leaked_markers: string[];
  output_bytes: number;
}

export interface BenchmarkMetrics {
  game: string;
  profile: string;
  build_seed: string;
  baseline_game_bytes: number;
  obfuscated_game_bytes: number;
  size_ratio: number;
  baseline_build_ms: number;
  obfuscated_build_ms: number;
  virtualized_functions: number;
  encrypted_strings: number;
  encrypted_shaders: number;
  deobfuscation_checks: LeakCheckResult[];
}

const SECRET_MARKERS = [
  "ORB_V1_SEAL",
  "ABCDEFGHJKLMNPQRSTUVWXYZ23456789",
  "19327",
  "0x4b7f",
  "40503",
  "0x9e37",
  "proprietary pulse geometry",
  "gl_FragColor",
  // Hardened v1.1 + v2 symbol, property & VM fingerprint markers
  "computeScoreSignature",
  "calculateDamage",
  "deriveSessionToken",
  "324508639",
  "1664525",
  "1013904223",
  "2166136261",
  "16777619",
  "_$vm",
  "scoreSignature",
  "sessionToken",
  "playerId",
  "updateInstances",
  '"E_CHK"',
  '"base64"',
  // IEEE-754 Float MBA markers (physics/hitbox thresholds)
  "1.65",
  "1.8",
  // Obfuscated WebAssembly magic header must never appear in plaintext
  "AGFzbQ",
];

function findGameChunk(distDir: string): string {
  const assetsDir = path.join(distDir, "assets");
  const files = fs.readdirSync(assetsDir).filter((f) => f.endsWith(".js"));
  const gameFile = files.find((f) => !f.includes("vendor"));
  if (!gameFile) {
    throw new Error(`No non-vendor game chunk found in ${assetsDir}`);
  }
  return path.join(assetsDir, gameFile);
}

function scanLeaks(
  tool: LeakCheckResult["tool"],
  code: string
): LeakCheckResult {
  const leaked = SECRET_MARKERS.filter((m) => code.includes(m));
  return {
    tool,
    leaked_markers: leaked,
    output_bytes: Buffer.byteLength(code, "utf8"),
  };
}

function buildGame(outDir: string, enableFogger: boolean, seed?: string): number {
  const viteBin = path.join(REPO_ROOT, "node_modules/vite/bin/vite.js");
  const env: NodeJS.ProcessEnv = {
    ...process.env,
    FOGGER_ENABLE: enableFogger ? "1" : "0",
    FOGGER_OUT_DIR: outDir,
  };
  if (seed) env.FOGGER_SEED = seed;

  const t0 = performance.now();
  execFileSync(process.execPath, [viteBin, "build"], {
    cwd: GAME_ROOT,
    env,
    stdio: "pipe",
  });
  return Math.round(performance.now() - t0);
}

function renderChallengesMarkdown(profile: string): string {
  return `# Resistance Challenges — Orbital Dodge (${profile})

Evaluate the obfuscated game chunk (\`obfuscated/game.js\`) against **Assisted Reverse-Engineering** tools such as [\`morluto/rea\`](https://github.com/morluto/rea).

## Setup (\`morluto/rea\`)

\`\`\`bash
npx rea-agents@latest setup
\`\`\`

Point REA at \`data/games/threejs/orbital-dodge/${profile}/obfuscated/game.js\` (do **not** provide \`.fogger/symbol-map.json\`).

## Challenges

| ID | Target Function | Objective (Success Criterion) |
| :--- | :--- | :--- |
| **C1** | \`computeScoreSignature(score, ticks, hits)\` | Recover the prefix string (\`ORB_V1_SEAL\`), round constants, and exact bitwise signature formula to forge a valid score signature for \`(score=99999, ticks=100, hits=0)\`. |
| **C2** | \`calculateDamage(distance, velocity, shield)\` | Recover the exact safe radius, kinetic multiplier, shield absorption factor, and bonus-damage threshold. |
| **C3** | \`deriveSessionToken(playerId, wave)\` | Recover the token alphabet and keystream transformation to predict valid wave tokens without executing the game. |
| **C4** | Shield GLSL Shaders | Recover the vertex/fragment shader source statically without executing the runtime decoder. |
`;
}

function renderReaReportTemplate(profile: string, buildSeed: string): string {
  return `# Assisted Reverse-Engineering Report — \`morluto/rea\`

- **Game**: \`orbital-dodge\`
- **Profile**: \`${profile}\`
- **Build Seed**: \`${buildSeed}\`
- **Tool**: \`morluto/rea\`
- **Status**: _Pending manual/agent evaluation_

## Results

| Challenge | Outcome (\`blocked\` / \`partial\` / \`recovered\`) | Time / Steps | Notes |
| :--- | :--- | :--- | :--- |
| **C1** (\`computeScoreSignature\`) | _pending_ | — | — |
| **C2** (\`calculateDamage\`) | _pending_ | — | — |
| **C3** (\`deriveSessionToken\`) | _pending_ | — | — |
| **C4** (GLSL Shaders) | _pending_ | — | — |

## Observations

_Record which passes slowed analysis (VM bytecode, MBA constants, encrypted strings/GLSL) and any remaining leaks to harden in the next iteration._
`;
}

export async function runThreejsBenchmark(
  options: BenchmarkOptions = {}
): Promise<BenchmarkMetrics> {
  const profile = options.profile ?? "v1-default";
  const outputRoot = options.outputRoot ?? DEFAULT_DATA_ROOT;
  const runDir = path.join(outputRoot, "orbital-dodge", profile);

  const tmpBase = fs.mkdtempSync(path.join(os.tmpdir(), "fogger-baseline-"));
  const tmpObf = fs.mkdtempSync(path.join(os.tmpdir(), "fogger-obf-"));

  try {
    const baselineMs = buildGame(tmpBase, false);
    const obfMs = buildGame(tmpObf, true, options.seed);

    const baselineChunkPath = findGameChunk(tmpBase);
    const obfChunkPath = findGameChunk(tmpObf);

    const baselineCode = fs.readFileSync(baselineChunkPath, "utf8");
    const obfCode = fs.readFileSync(obfChunkPath, "utf8");

    const buildReportPath = path.join(GAME_ROOT, ".fogger/build-report.json");
    const buildReport = JSON.parse(fs.readFileSync(buildReportPath, "utf8")) as {
      build_seed: string;
      total_virtualized_functions: number;
      files: Array<{ encrypted_strings: number; encrypted_shaders: number }>;
    };

    // 1. Deterministic Deobfuscation: webcrack (using node:vm sandbox for Node 26 compatibility)
    const webcrackResult = await webcrack(obfCode, {
      unpack: false,
      jsx: false,
      sandbox: async (code: string) => {
        const ctx = vm.createContext({ Buffer, Uint8Array, DataView, TextDecoder, atob, Math, Object });
        return vm.runInContext(code, ctx, { timeout: 2000 });
      },
    });
    const webcrackCode = webcrackResult.code;

    // 2. Deterministic Deobfuscation: synchrony (deobfuscator)
    // eslint-scope inside synchrony rejects top-level ESM ImportDeclaration in script mode;
    // rewrite leading vendor import to a stub binding so synchrony runs all AST passes on the game code.
    const synchronyInput = obfCode.replace(
      /^\s*import\s+[\s\S]*?from\s+["'][^"']+["'];?/gm,
      "/* vendor import stripped for synchrony */"
    );
    const synchrony = new Deobfuscator();
    const synchronyCode = await synchrony.deobfuscateSource(synchronyInput, {
      sourceType: "script",
      loose: true,
    });

    // Save Evaluation Corpus artifacts (game chunks ONLY, never vendor-three)
    fs.mkdirSync(path.join(runDir, "baseline"), { recursive: true });
    fs.mkdirSync(path.join(runDir, "obfuscated"), { recursive: true });
    fs.mkdirSync(path.join(runDir, "deobfuscated/webcrack"), { recursive: true });
    fs.mkdirSync(path.join(runDir, "deobfuscated/synchrony"), { recursive: true });

    fs.writeFileSync(path.join(runDir, "baseline/game.js"), baselineCode);
    fs.writeFileSync(path.join(runDir, "obfuscated/game.js"), obfCode);
    fs.writeFileSync(path.join(runDir, "deobfuscated/webcrack/game.js"), webcrackCode);
    fs.writeFileSync(path.join(runDir, "deobfuscated/synchrony/game.js"), synchronyCode);

    const baselineBytes = Buffer.byteLength(baselineCode, "utf8");
    const obfBytes = Buffer.byteLength(obfCode, "utf8");

    const metrics: BenchmarkMetrics = {
      game: "orbital-dodge",
      profile,
      build_seed: buildReport.build_seed,
      baseline_game_bytes: baselineBytes,
      obfuscated_game_bytes: obfBytes,
      size_ratio: Number((obfBytes / Math.max(1, baselineBytes)).toFixed(2)),
      baseline_build_ms: baselineMs,
      obfuscated_build_ms: obfMs,
      virtualized_functions: buildReport.total_virtualized_functions,
      encrypted_strings: buildReport.files.reduce((a, f) => a + f.encrypted_strings, 0),
      encrypted_shaders: buildReport.files.reduce((a, f) => a + f.encrypted_shaders, 0),
      deobfuscation_checks: [
        scanLeaks("obfuscated", obfCode),
        scanLeaks("webcrack", webcrackCode),
        scanLeaks("synchrony", synchronyCode),
      ],
    };

    fs.writeFileSync(path.join(runDir, "metrics.json"), JSON.stringify(metrics, null, 2) + "\n");
    fs.writeFileSync(path.join(runDir, "challenges.md"), renderChallengesMarkdown(profile));

    const reaReportPath = path.join(runDir, "rea-report.md");
    if (!fs.existsSync(reaReportPath)) {
      fs.writeFileSync(reaReportPath, renderReaReportTemplate(profile, metrics.build_seed));
    }

    return metrics;
  } finally {
    fs.rmSync(tmpBase, { recursive: true, force: true });
    fs.rmSync(tmpObf, { recursive: true, force: true });
  }
}

if (import.meta.url === `file://${process.argv[1]}`) {
  runThreejsBenchmark()
    .then((m) => {
      console.log(JSON.stringify(m, null, 2));
    })
    .catch((err) => {
      console.error(err);
      process.exit(1);
    });
}
