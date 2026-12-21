import { execFileSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";
import {
  analyzeChunkComplexity,
  DEFAULT_PASS_TUNING,
  type ChunkComplexityMetrics,
  type PassTuning,
} from "@fogger/js";
import { measureBuild, type FrameBenchResult } from "./bench-fps.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = path.resolve(__dirname, "../..");
const GAME_ROOT = path.join(REPO_ROOT, "examples/games/threejs/orbital-dodge");
const DEFAULT_REPORT_PATH = path.join(
  REPO_ROOT,
  "data/games/threejs/orbital-dodge/v1-default/tuning-report.json"
);

const SECRET_MARKERS = [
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
];

export interface TunerOptions {
  seed?: string;
  maxChunkBytes?: number;
  maxFrameDeltaMs?: number;
  generations?: number;
  withRea?: boolean;
  withFps?: boolean;
  reportPath?: string | null;
}

export interface EvaluatedCandidate {
  id: string;
  generation: number;
  tuning: PassTuning;
  build_ms: number;
  leaked_markers: string[];
  complexity: ChunkComplexityMetrics;
  within_size_budget: boolean;
  fitness: number;
}

export interface LiveReaVerification {
  visited_ast_nodes: number;
  semantic_unknowns: number;
  call_flow_unknowns: number;
  data_flow_unknowns: number;
  object_flow_unknowns: number;
  complete_evidence_bytes: number;
  estimated_complete_tokens: number;
  budget_multiplier: number;
}

export interface LiveFpsVerification {
  baseline: FrameBenchResult;
  obfuscated: FrameBenchResult;
  delta_frame_ms: number;
  functional_match: boolean;
  within_fps_budget: boolean;
}

export interface TuningReport {
  game: string;
  build_seed: string;
  budget: {
    max_chunk_bytes: number;
    max_frame_delta_ms: number;
  };
  generations: number;
  evaluations: number;
  default_candidate: EvaluatedCandidate;
  winner: EvaluatedCandidate;
  pareto_frontier: EvaluatedCandidate[];
  all_candidates: EvaluatedCandidate[];
  recommended_toml: string;
  live_verification?: {
    rea?: LiveReaVerification;
    fps?: LiveFpsVerification;
  };
}

function clampTuning(t: PassTuning): PassTuning {
  return {
    mba_nonlinear_pct: Math.max(0, Math.min(100, Math.round(t.mba_nonlinear_pct))),
    cff_decoy_states: Math.max(0, Math.min(8, Math.round(t.cff_decoy_states))),
    opaque_density_pct: Math.max(0, Math.min(100, Math.round(t.opaque_density_pct))),
    vm_padding_max: Math.max(4, Math.min(64, Math.round(t.vm_padding_max))),
  };
}

function tuningKey(t: PassTuning): string {
  return `${t.mba_nonlinear_pct}:${t.cff_decoy_states}:${t.opaque_density_pct}:${t.vm_padding_max}`;
}

function createDeterministicRng(seedHex: string): () => number {
  let state = 0x9e3779b9;
  for (let i = 0; i < seedHex.length; i++) {
    state = Math.imul(state ^ seedHex.charCodeAt(i), 0x85ebca6b) >>> 0;
  }
  state = (state | 1) >>> 0;
  return () => {
    state = (state + 0x6d2b79f5) >>> 0;
    let z = state;
    z = Math.imul(z ^ (z >>> 15), z | 1) >>> 0;
    z ^= (z + Math.imul(z ^ (z >>> 7), z | 61)) >>> 0;
    return ((z ^ (z >>> 14)) >>> 0) / 0x100000000;
  };
}

function findGameChunk(distDir: string): string {
  const assetsDir = path.join(distDir, "assets");
  const files = fs.readdirSync(assetsDir).filter((f) => f.endsWith(".js"));
  const gameFile = files.find((f) => !f.includes("vendor"));
  if (!gameFile) {
    throw new Error(`No non-vendor game chunk found in ${assetsDir}`);
  }
  return path.join(assetsDir, gameFile);
}

function buildWithTuning(
  outDir: string,
  seed: string,
  tuning: PassTuning | null,
  enableFogger = true
): number {
  const viteBin = path.join(REPO_ROOT, "node_modules/vite/bin/vite.js");
  const env: NodeJS.ProcessEnv = {
    ...process.env,
    FOGGER_ENABLE: enableFogger ? "1" : "0",
    FOGGER_OUT_DIR: outDir,
    FOGGER_SEED: seed,
  };
  if (tuning) {
    env.FOGGER_TUNING_JSON = JSON.stringify(tuning);
  } else {
    delete env.FOGGER_TUNING_JSON;
  }

  const t0 = performance.now();
  execFileSync(process.execPath, [viteBin, "build"], {
    cwd: GAME_ROOT,
    env,
    stdio: "pipe",
  });
  return Math.round(performance.now() - t0);
}

function computeFitness(
  complexity: ChunkComplexityMetrics,
  leakedCount: number,
  buildMs: number,
  maxChunkBytes: number
): number {
  const sizeRatio = complexity.bytes / Math.max(1, maxChunkBytes);
  const sizePenalty = sizeRatio > 1 ? (sizeRatio - 1) * 180 : 0;
  const compactnessBonus = sizeRatio <= 1 ? (1 - sizeRatio) * 6 : 0;
  const buildPenalty = buildMs > 3000 ? ((buildMs - 3000) / 3000) * 10 : 0;
  const leakPenalty = leakedCount * 1000;
  return Number(
    (complexity.static_resistance_score + compactnessBonus - sizePenalty - buildPenalty - leakPenalty).toFixed(2)
  );
}

/**
 * Computes the 2D Pareto frontier: maximize `static_resistance_score`, minimize `bytes`
 * among all candidates that have zero leaked markers.
 */
function computeParetoFrontier(candidates: EvaluatedCandidate[]): EvaluatedCandidate[] {
  const valid = candidates.filter((c) => c.leaked_markers.length === 0);
  return valid
    .filter((a) => {
      return !valid.some(
        (b) =>
          b.id !== a.id &&
          b.complexity.static_resistance_score >= a.complexity.static_resistance_score &&
          b.complexity.bytes <= a.complexity.bytes &&
          (b.complexity.static_resistance_score > a.complexity.static_resistance_score ||
            b.complexity.bytes < a.complexity.bytes)
      );
    })
    .sort((a, b) => a.complexity.bytes - b.complexity.bytes);
}

function mutateGenome(parent: PassTuning, rand: () => number): PassTuning {
  const step = (deltaMax: number) => Math.round((rand() * 2 - 1) * deltaMax);
  return clampTuning({
    mba_nonlinear_pct: parent.mba_nonlinear_pct + step(25),
    cff_decoy_states: parent.cff_decoy_states + step(3),
    opaque_density_pct: parent.opaque_density_pct + step(25),
    vm_padding_max: parent.vm_padding_max + step(16),
  });
}

function crossoverGenomes(a: PassTuning, b: PassTuning, rand: () => number): PassTuning {
  return clampTuning({
    mba_nonlinear_pct: rand() < 0.5 ? a.mba_nonlinear_pct : b.mba_nonlinear_pct,
    cff_decoy_states: rand() < 0.5 ? a.cff_decoy_states : b.cff_decoy_states,
    opaque_density_pct: rand() < 0.5 ? a.opaque_density_pct : b.opaque_density_pct,
    vm_padding_max: rand() < 0.5 ? a.vm_padding_max : b.vm_padding_max,
  });
}

function formatRecommendedToml(t: PassTuning): string {
  return [
    "[tuning]",
    `mba_nonlinear_pct = ${t.mba_nonlinear_pct}`,
    `cff_decoy_states = ${t.cff_decoy_states}`,
    `opaque_density_pct = ${t.opaque_density_pct}`,
    `vm_padding_max = ${t.vm_padding_max}`,
  ].join("\n");
}

function runLiveReaOnChunk(chunkCode: string): LiveReaVerification {
  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), "fogger-tune-rea-"));
  try {
    fs.writeFileSync(path.join(tmpDir, "game.js"), chunkCode);
    const stdout = execFileSync(
      "npx",
      ["-y", "rea-agents@latest", "analyze-javascript-application", tmpDir, "--json", "--no-retain"],
      { encoding: "utf8", maxBuffer: 32 * 1024 * 1024, stdio: ["ignore", "pipe", "ignore"] }
    );
    const parsed = JSON.parse(stdout) as {
      summary: {
        normalized_result: {
          summary: {
            statistics: { visited_ast_nodes: number };
            coverage: {
              semantic_unknowns: number;
              semantic: {
                families: Array<{ family: string; unknown_count: number }>;
              };
            };
          };
        };
      };
      delivery: {
        budget_bytes: number;
        complete_bytes: number;
        estimated_complete_tokens: number;
      };
    };

    const s = parsed.summary.normalized_result.summary;
    const fam = (name: string) =>
      s.coverage.semantic.families.find((f) => f.family === name)?.unknown_count ?? 0;

    return {
      visited_ast_nodes: s.statistics.visited_ast_nodes,
      semantic_unknowns: s.coverage.semantic_unknowns,
      call_flow_unknowns: fam("call-flow"),
      data_flow_unknowns: fam("data-flow"),
      object_flow_unknowns: fam("object-flow"),
      complete_evidence_bytes: parsed.delivery.complete_bytes,
      estimated_complete_tokens: parsed.delivery.estimated_complete_tokens,
      budget_multiplier: Math.round(parsed.delivery.complete_bytes / parsed.delivery.budget_bytes),
    };
  } finally {
    fs.rmSync(tmpDir, { recursive: true, force: true });
  }
}

/**
 * Acoda-inspired adversarial evolutionary optimizer for Fogger's `[tuning]` knobs.
 * Searches the Pareto frontier of static/REA resistance vs bundle size & 60 FPS frame budget.
 */
export async function runAdversarialTuner(
  options: TunerOptions = {}
): Promise<TuningReport> {
  const seed = options.seed ?? "4f626974616c446f64676532303236ff";
  const maxChunkBytes = options.maxChunkBytes ?? 105_000;
  const maxFrameDeltaMs = options.maxFrameDeltaMs ?? 0.2;
  const generations = Math.max(1, options.generations ?? 3);
  const rand = createDeterministicRng(seed);

  const cache = new Map<string, EvaluatedCandidate>();
  const allCandidates: EvaluatedCandidate[] = [];
  let winnerChunkCode = "";
  let winnerFitness = -Infinity;

  const evaluate = (id: string, generation: number, rawTuning: PassTuning): EvaluatedCandidate => {
    const tuning = clampTuning(rawTuning);
    const key = tuningKey(tuning);
    const existing = cache.get(key);
    if (existing) return existing;

    const tmpOut = fs.mkdtempSync(path.join(os.tmpdir(), "fogger-tune-build-"));
    try {
      const buildMs = buildWithTuning(tmpOut, seed, tuning, true);
      const chunkPath = findGameChunk(tmpOut);
      const code = fs.readFileSync(chunkPath, "utf8");
      const leaked = SECRET_MARKERS.filter((m) => code.includes(m));
      const complexity = analyzeChunkComplexity(code);
      const fitness = computeFitness(complexity, leaked.length, buildMs, maxChunkBytes);

      const candidate: EvaluatedCandidate = {
        id,
        generation,
        tuning,
        build_ms: buildMs,
        leaked_markers: leaked,
        complexity,
        within_size_budget: complexity.bytes <= maxChunkBytes,
        fitness,
      };
      cache.set(key, candidate);
      allCandidates.push(candidate);

      if (fitness > winnerFitness) {
        winnerFitness = fitness;
        winnerChunkCode = code;
      }
      return candidate;
    } finally {
      fs.rmSync(tmpOut, { recursive: true, force: true });
    }
  };

  // Generation 0: diverse seed genomes covering the tuning hypercube
  const seedGenomes: Array<{ id: string; tuning: PassTuning }> = [
    { id: "g0-default", tuning: { ...DEFAULT_PASS_TUNING } },
    {
      id: "g0-compact",
      tuning: { mba_nonlinear_pct: 10, cff_decoy_states: 0, opaque_density_pct: 60, vm_padding_max: 8 },
    },
    {
      id: "g0-mba-heavy",
      tuning: { mba_nonlinear_pct: 80, cff_decoy_states: 2, opaque_density_pct: 100, vm_padding_max: 16 },
    },
    {
      id: "g0-cff-heavy",
      tuning: { mba_nonlinear_pct: 40, cff_decoy_states: 7, opaque_density_pct: 100, vm_padding_max: 32 },
    },
    {
      id: "g0-max",
      tuning: { mba_nonlinear_pct: 100, cff_decoy_states: 8, opaque_density_pct: 100, vm_padding_max: 64 },
    },
  ];

  const defaultCandidate = evaluate(seedGenomes[0].id, 0, seedGenomes[0].tuning);
  for (let i = 1; i < seedGenomes.length; i++) {
    evaluate(seedGenomes[i].id, 0, seedGenomes[i].tuning);
  }

  // Evolutionary generations 1..G-1: mutate & crossover top-2 parents
  for (let gen = 1; gen < generations; gen++) {
    const ranked = [...allCandidates].sort((a, b) => b.fitness - a.fitness);
    const p1 = ranked[0].tuning;
    const p2 = (ranked[1] ?? ranked[0]).tuning;

    const proposals: PassTuning[] = [
      mutateGenome(p1, rand),
      mutateGenome(p1, rand),
      mutateGenome(p2, rand),
      mutateGenome(crossoverGenomes(p1, p2, rand), rand),
    ];

    proposals.forEach((proposal, idx) => {
      evaluate(`g${gen}-c${idx}`, gen, proposal);
    });
  }

  const sorted = [...allCandidates].sort((a, b) => b.fitness - a.fitness);
  const winner = sorted[0];
  const paretoFrontier = computeParetoFrontier(allCandidates);

  const report: TuningReport = {
    game: "orbital-dodge",
    build_seed: seed,
    budget: {
      max_chunk_bytes: maxChunkBytes,
      max_frame_delta_ms: maxFrameDeltaMs,
    },
    generations,
    evaluations: allCandidates.length,
    default_candidate: defaultCandidate,
    winner,
    pareto_frontier: paretoFrontier,
    all_candidates: sorted,
    recommended_toml: formatRecommendedToml(winner.tuning),
  };

  // Optional live verification on winning Pareto genome (--with-rea / --with-fps)
  if (options.withRea || options.withFps) {
    report.live_verification = {};
    if (options.withRea) {
      report.live_verification.rea = runLiveReaOnChunk(winnerChunkCode);
    }
    if (options.withFps) {
      const tmpBase = fs.mkdtempSync(path.join(os.tmpdir(), "fogger-tune-fps-base-"));
      const tmpWin = fs.mkdtempSync(path.join(os.tmpdir(), "fogger-tune-fps-win-"));
      try {
        buildWithTuning(tmpBase, seed, null, false);
        buildWithTuning(tmpWin, seed, winner.tuning, true);
        const baseline = await measureBuild(tmpBase, 120);
        const obfuscated = await measureBuild(tmpWin, 120);
        const deltaFrameMs = Number((obfuscated.avgFrameMs - baseline.avgFrameMs).toFixed(3));
        const functionalMatch =
          baseline.score === obfuscated.score &&
          baseline.signature === obfuscated.signature &&
          baseline.token === obfuscated.token &&
          baseline.consoleErrors.length === 0 &&
          obfuscated.consoleErrors.length === 0;
        report.live_verification.fps = {
          baseline,
          obfuscated,
          delta_frame_ms: deltaFrameMs,
          functional_match: functionalMatch,
          within_fps_budget: deltaFrameMs <= maxFrameDeltaMs,
        };
      } finally {
        fs.rmSync(tmpBase, { recursive: true, force: true });
        fs.rmSync(tmpWin, { recursive: true, force: true });
      }
    }
  }

  const outPath = options.reportPath === undefined ? DEFAULT_REPORT_PATH : options.reportPath;
  if (outPath) {
    fs.mkdirSync(path.dirname(outPath), { recursive: true });
    fs.writeFileSync(outPath, JSON.stringify(report, null, 2) + "\n");
  }

  return report;
}

function parseCliArgs(argv: string[]): TunerOptions {
  const opts: TunerOptions = {};
  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i];
    if (arg === "--with-rea") opts.withRea = true;
    else if (arg === "--with-fps") opts.withFps = true;
    else if (arg === "--max-bytes" && argv[i + 1]) opts.maxChunkBytes = Number(argv[++i]);
    else if (arg === "--max-fps-delta" && argv[i + 1]) opts.maxFrameDeltaMs = Number(argv[++i]);
    else if (arg === "--generations" && argv[i + 1]) opts.generations = Number(argv[++i]);
    else if (arg === "--seed" && argv[i + 1]) opts.seed = argv[++i];
  }
  return opts;
}

if (import.meta.url === `file://${process.argv[1]}`) {
  runAdversarialTuner(parseCliArgs(process.argv.slice(2)))
    .then((report) => {
      console.log(
        JSON.stringify(
          {
            evaluations: report.evaluations,
            budget: report.budget,
            default_candidate: report.default_candidate,
            winner: report.winner,
            pareto_count: report.pareto_frontier.length,
            recommended_toml: report.recommended_toml,
            live_verification: report.live_verification ?? null,
          },
          null,
          2
        )
      );
    })
    .catch((err) => {
      console.error(err);
      process.exit(1);
    });
}
