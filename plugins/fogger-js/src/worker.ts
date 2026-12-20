import readline from "node:readline";
import { transformModule } from "./index.js";
import type { ExecutionPlan, WorkerRequest, WorkerResponse } from "./types.js";

function writeResponse(resp: WorkerResponse): void {
  process.stdout.write(JSON.stringify(resp) + "\n");
}

export function startWorker(): void {
  let activePlan: ExecutionPlan | null = null;
  const rl = readline.createInterface({
    input: process.stdin,
    crlfDelay: Infinity,
  });

  rl.on("line", (rawLine) => {
    const line = rawLine.trim();
    if (!line) return;

    let req: WorkerRequest;
    try {
      req = JSON.parse(line) as WorkerRequest;
    } catch (err) {
      writeResponse({
        type: "error",
        id: null,
        message: `invalid JSON request: ${(err as Error).message}`,
      });
      return;
    }

    if (req.type === "init") {
      activePlan = req.plan;
      writeResponse({ type: "ready" });
      return;
    }

    if (req.type === "shutdown") {
      rl.close();
      process.exit(0);
    }

    if (req.type === "transform") {
      if (!activePlan) {
        writeResponse({
          type: "error",
          id: req.id,
          message: "worker received transform before init",
        });
        return;
      }
      try {
        const result = transformModule(req.code, req.filename, activePlan, req.tier);
        for (const warn of result.warnings) {
          process.stderr.write(`[fogger-js] warning: ${warn}\n`);
        }
        writeResponse({
          type: "transformed",
          id: req.id,
          code: result.code,
          symbol_map: result.symbol_map,
          metrics: result.metrics,
        });
      } catch (err) {
        writeResponse({
          type: "error",
          id: req.id,
          message: err instanceof Error ? err.message : String(err),
        });
      }
    }
  });
}

// Run when invoked directly as a worker process
if (import.meta.url === `file://${process.argv[1]}`) {
  startWorker();
}
