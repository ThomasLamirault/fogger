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
const DEFAULT_DATA_ROOT = path.join(REPO_ROOT, "data/games/threejs");

export type ThreejsGameId = "orbital-dodge" | "dead-district";

export interface BenchmarkOptions {
  game?: ThreejsGameId;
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
  game: ThreejsGameId;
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

interface GameSpec {
  id: ThreejsGameId;
  title: string;
  rootDir: string;
  markers: string[];
  challengesMd: (profile: string) => string;
  reaTemplateMd: (profile: string, buildSeed: string) => string;
}

const GAME_SPECS: Record<ThreejsGameId, GameSpec> = {
  "orbital-dodge": {
    id: "orbital-dodge",
    title: "Orbital Dodge",
    rootDir: path.join(REPO_ROOT, "examples/games/threejs/orbital-dodge"),
    markers: [
      "ORB_V1_SEAL",
      "ABCDEFGHJKLMNPQRSTUVWXYZ23456789",
      "19327",
      "0x4b7f",
      "40503",
      "0x9e37",
      "proprietary pulse geometry",
      "gl_FragColor",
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
      "1.65",
      "1.8",
      "AGFzbQ",
    ],
    challengesMd: (profile) => `# Resistance Challenges — Orbital Dodge (${profile})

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
`,
    reaTemplateMd: (profile, buildSeed) => `# Assisted Reverse-Engineering Report — \`morluto/rea\`

- **Game**: \`orbital-dodge\`
- **Profile**: \`${profile}\`
- **Build Seed**: \`${buildSeed}\`
- **Tool**: \`morluto/rea\`
- **Status**: _Pending manual/agent evaluation_
`,
  },

  "dead-district": {
    id: "dead-district",
    title: "Dead District",
    rootDir: path.join(REPO_ROOT, "examples/games/threejs/dead-district"),
    markers: [
      "DD_CITY_SEAL",
      "proprietary weapon drop",
      "gl_FragColor",
      "calculateBulletDamage",
      "computeKillPoints",
      "rollWeaponDrop",
      "computeLeaderboardSeal",
      "14.5",
      "0.58",
      "1.65",
      "0.018",
      "1664525",
      "1013904223",
      "0x6c5a",
      "27738",
      "leaderboardSeal",
      "weaponIndex",
      "magAmmo",
      "reloadTimer",
      "fireCooldown",
      "waveTimer",
      "spawnTimer",
      "comboTimer",
      "updateScene",
      "_$vm",
      '"E_CHK"',
      '"base64"',
      "AGFzbQ",
    ],
    challengesMd: (profile) => `# Resistance Challenges — Dead District (${profile})

Evaluate the obfuscated 3D Zombie FPS game chunk (\`obfuscated/game.js\`) against **Deterministic Deobfuscation** (\`webcrack\`, \`synchrony\`) and **Assisted Reverse-Engineering** ([\`morluto/rea\`](https://github.com/morluto/rea)).

## Setup (\`morluto/rea\`)

\`\`\`bash
npx -y rea-agents@latest analyze-javascript-application data/games/threejs/dead-district/${profile}/obfuscated --json --no-retain
\`\`\`

Do **not** provide \`.fogger/symbol-map.json\`.

## Challenges

| ID | Target Function | Protection Layer | Objective (Success Criterion) |
| :--- | :--- | :--- | :--- |
| **D1** | \`calculateBulletDamage(baseDamage, distance, isHeadshot, wave)\` | Direct obfuscated WebAssembly (\`wasm_function\`, masked \`i64 -> f64\`) | Recover distance falloff start (\`14.5\`), max drop (\`0.58\`), headshot multiplier (\`1.65\`), and wave scaling statically. |
| **D2** | \`computeKillPoints(zombieKind, combo, isHeadshot, wave)\` | Direct obfuscated WebAssembly (\`wasm_function\`) | Recover base points (\`100/160/320\`), combo cap (\`12\`), and headshot/wave multipliers statically. |
| **D3** | \`rollWeaponDrop(killIndex, wave, currentWeaponIdx)\` | Direct obfuscated WebAssembly (\`wasm_function\`) | Recover the LCG constants (\`1664525\`, \`1013904223\`) and drop probability thresholds (\`38%\` / \`34%\`) to predict weapon drops. |
| **D4** | \`computeLeaderboardSeal(score, kills, wave, headshots)\` | WASM-hosted encrypted VM (\`vm_function\` inside WASM Data Section) | Recover prefix (\`DD_CITY_SEAL\`), round table (\`[23,47,83,131]\`), and exact bitwise formula to forge a leaderboard seal. |
| **D5** | Weapon Drop Beacon GLSL Shaders | 2nd WASM-hosted encrypted VM (\`getDropBeaconShaderSpec\`) | Recover vertex/fragment GLSL source statically without executing the runtime WASM/VM decoder. |
`,
    reaTemplateMd: (profile, buildSeed) => `# Assisted Reverse-Engineering Report — \`morluto/rea\`

- **Game**: \`dead-district\`
- **Profile**: \`${profile}\`
- **Build Seed**: \`${buildSeed}\`
- **Tool**: \`morluto/rea\`
- **Status**: _Pending manual/agent evaluation_
`,
  },
};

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
  code: string,
  markers: readonly string[]
): LeakCheckResult {
  const leaked = markers.filter((m) => code.includes(m));
  return {
    tool,
    leaked_markers: leaked,
    output_bytes: Buffer.byteLength(code, "utf8"),
  };
}

function buildGame(
  gameRoot: string,
  outDir: string,
  enableFogger: boolean,
  seed?: string
): number {
  const viteBin = path.join(REPO_ROOT, "node_modules/vite/bin/vite.js");
  const env: NodeJS.ProcessEnv = {
    ...process.env,
    FOGGER_ENABLE: enableFogger ? "1" : "0",
    FOGGER_OUT_DIR: outDir,
  };
  if (seed) env.FOGGER_SEED = seed;

  const t0 = performance.now();
  execFileSync(process.execPath, [viteBin, "build"], {
    cwd: gameRoot,
    env,
    stdio: "pipe",
  });
  return Math.round(performance.now() - t0);
}

export async function runThreejsBenchmark(
  options: BenchmarkOptions = {}
): Promise<BenchmarkMetrics> {
  const gameId: ThreejsGameId = options.game ?? "orbital-dodge";
  const spec = GAME_SPECS[gameId];
  const profile = options.profile ?? "v1-default";
  const outputRoot = options.outputRoot ?? DEFAULT_DATA_ROOT;
  const runDir = path.join(outputRoot, spec.id, profile);

  const tmpBase = fs.mkdtempSync(path.join(os.tmpdir(), `fogger-${spec.id}-base-`));
  const tmpObf = fs.mkdtempSync(path.join(os.tmpdir(), `fogger-${spec.id}-obf-`));

  try {
    const baselineMs = buildGame(spec.rootDir, tmpBase, false);
    const obfMs = buildGame(spec.rootDir, tmpObf, true, options.seed);

    const baselineChunkPath = findGameChunk(tmpBase);
    const obfChunkPath = findGameChunk(tmpObf);

    const baselineCode = fs.readFileSync(baselineChunkPath, "utf8");
    const obfCode = fs.readFileSync(obfChunkPath, "utf8");

    const buildReportPath = path.join(spec.rootDir, ".fogger/build-report.json");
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
        const ctx = vm.createContext({
          Buffer,
          Uint8Array,
          DataView,
          TextDecoder,
          atob,
          Math,
          Object,
          WebAssembly,
        });
        return vm.runInContext(code, ctx, { timeout: 2000 });
      },
    });
    const webcrackCode = webcrackResult.code;

    // 2. Deterministic Deobfuscation: synchrony (deobfuscator)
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
      game: spec.id,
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
        scanLeaks("obfuscated", obfCode, spec.markers),
        scanLeaks("webcrack", webcrackCode, spec.markers),
        scanLeaks("synchrony", synchronyCode, spec.markers),
      ],
    };

    fs.writeFileSync(path.join(runDir, "metrics.json"), JSON.stringify(metrics, null, 2) + "\n");
    fs.writeFileSync(path.join(runDir, "challenges.md"), spec.challengesMd(profile));

    const reaReportPath = path.join(runDir, "rea-report.md");
    if (!fs.existsSync(reaReportPath)) {
      fs.writeFileSync(reaReportPath, spec.reaTemplateMd(profile, metrics.build_seed));
    }

    return metrics;
  } finally {
    fs.rmSync(tmpBase, { recursive: true, force: true });
    fs.rmSync(tmpObf, { recursive: true, force: true });
  }
}

function parseCliGameArgs(argv: string[]): ThreejsGameId[] {
  if (argv.includes("--all")) {
    return ["orbital-dodge", "dead-district"];
  }
  const idx = argv.indexOf("--game");
  if (idx !== -1 && argv[idx + 1]) {
    const g = argv[idx + 1] as ThreejsGameId;
    if (g in GAME_SPECS) return [g];
    throw new Error(`Unknown game '${g}'. Supported: ${Object.keys(GAME_SPECS).join(", ")}`);
  }
  return ["orbital-dodge"];
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const games = parseCliGameArgs(process.argv.slice(2));
  (async () => {
    const results: BenchmarkMetrics[] = [];
    for (const game of games) {
      results.push(await runThreejsBenchmark({ game }));
    }
    console.log(JSON.stringify(results.length === 1 ? results[0] : results, null, 2));
  })().catch((err) => {
    console.error(err);
    process.exit(1);
  });
}
