import { describe, expect, it } from "vitest";
import { spawn } from "node:child_process";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const WORKER_PATH = path.resolve(__dirname, "../dist/worker.js");

describe("fogger-js NDJSON worker seam", () => {
  it("handles init -> transform -> shutdown over stdio NDJSON", async () => {
    const child = spawn(process.execPath, [WORKER_PATH], {
      stdio: ["pipe", "pipe", "pipe"],
    });

    const lines: string[] = [];
    let resolveLine: ((l: string) => void) | null = null;
    let buf = "";

    child.stdout.on("data", (chunk: Buffer) => {
      buf += chunk.toString("utf8");
      let nl = buf.indexOf("\n");
      while (nl !== -1) {
        const line = buf.slice(0, nl).trim();
        buf = buf.slice(nl + 1);
        if (line) {
          if (resolveLine) {
            const cb = resolveLine;
            resolveLine = null;
            cb(line);
          } else {
            lines.push(line);
          }
        }
        nl = buf.indexOf("\n");
      }
    });

    const nextJson = async () => {
      if (lines.length > 0) return JSON.parse(lines.shift()!);
      return new Promise<Record<string, unknown>>((resolve) => {
        resolveLine = (l) => resolve(JSON.parse(l));
      });
    };

    const send = (obj: unknown) => {
      child.stdin.write(JSON.stringify(obj) + "\n");
    };

    send({
      type: "init",
      plan: {
        version: 1,
        language: "js",
        build_seed: "11223344556677889900aabbccddeeff",
        default_tier: "standard",
        tier_rules: [],
        exclude: [],
        vm_fallback: "error",
        passes_by_tier: {
          skip: [],
          hot: ["mangle"],
          standard: ["glsl-protect", "string-encrypt", "mba-constants", "opaque-predicates", "cff-light", "mangle"],
          critical: ["glsl-protect", "string-encrypt", "mba-constants", "vm-bytecode", "mangle"],
        },
        symbol_map_path: ".fogger/symbol-map.json",
      },
    });

    const ready = await nextJson();
    expect(ready.type).toBe("ready");

    send({
      type: "transform",
      id: "req-1",
      filename: "src/secret.js",
      tier: "critical",
      code: "export function addSecret(a) { return a + 1337; }",
    });

    const resp = await nextJson();
    expect(resp.type).toBe("transformed");
    expect(resp.id).toBe("req-1");
    expect((resp.metrics as { virtualized_functions: number }).virtualized_functions).toBe(1);

    send({ type: "shutdown" });
    await new Promise<void>((resolve) => child.on("exit", () => resolve()));
  });
});
