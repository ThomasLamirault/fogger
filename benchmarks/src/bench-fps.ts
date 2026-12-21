import { execFileSync } from "node:child_process";
import fs from "node:fs";
import http from "node:http";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { chromium } from "playwright";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = path.resolve(__dirname, "../..");

export type BenchGameId = "orbital-dodge" | "dead-district";

export interface FrameBenchResult {
  avgFrameMs: number;
  score: number;
  signature: string;
  token: string;
  consoleErrors: string[];
}

function serveDir(dir: string): Promise<{ url: string; close: () => Promise<void> }> {
  return new Promise((resolve) => {
    const server = http.createServer((req, res) => {
      const reqPath = (req.url ?? "/").split("?")[0];
      const filePath = path.join(dir, reqPath === "/" ? "index.html" : reqPath);
      if (!fs.existsSync(filePath) || fs.statSync(filePath).isDirectory()) {
        res.writeHead(404);
        res.end("Not found");
        return;
      }
      const ext = path.extname(filePath);
      const mime =
        ext === ".html"
          ? "text/html"
          : ext === ".js"
            ? "application/javascript"
            : ext === ".css"
              ? "text/css"
              : "application/octet-stream";
      res.writeHead(200, { "Content-Type": mime });
      fs.createReadStream(filePath).pipe(res);
    });
    server.listen(0, "127.0.0.1", () => {
      const addr = server.address();
      const port = typeof addr === "object" && addr ? addr.port : 0;
      resolve({
        url: `http://127.0.0.1:${port}`,
        close: () => new Promise<void>((r) => server.close(() => r())),
      });
    });
  });
}

export async function measureBuild(
  distDir: string,
  frames = 120,
  game: BenchGameId = "orbital-dodge"
): Promise<FrameBenchResult> {
  const srv = await serveDir(distDir);
  const browser = await chromium.launch({
    headless: true,
    args: ["--use-gl=angle", "--use-angle=swiftshader", "--enable-webgl"],
  });

  const handleKey =
    game === "dead-district" ? "__DEAD_DISTRICT_BENCH__" : "__ORBITAL_BENCH__";

  try {
    const page = await browser.newPage();
    const consoleErrors: string[] = [];
    page.on("pageerror", (e) => consoleErrors.push(e.message));
    page.on("console", (msg) => {
      if (msg.type() === "error") consoleErrors.push(msg.text());
    });

    await page.goto(srv.url, { waitUntil: "networkidle" });
    await page.waitForFunction(
      (key: string) =>
        Boolean((window as unknown as Record<string, { ready?: boolean }>)[key]?.ready),
      handleKey,
      { timeout: 10000 }
    );

    const res = await page.evaluate(
      ({ n, key }: { n: number; key: string }) => {
        const handle = (
          window as unknown as Record<
            string,
            {
              runFrames: (c: number) => {
                avgFrameMs: number;
                score: number;
                signature?: string;
                token?: string;
                seal?: string;
                kills?: number;
                wave?: number;
              };
            }
          >
        )[key];
        const out = handle.runFrames(n);
        return {
          avgFrameMs: out.avgFrameMs,
          score: out.score,
          signature: out.signature ?? out.seal ?? "",
          token: out.token ?? `K${out.kills ?? 0}-W${out.wave ?? 1}`,
        };
      },
      { n: frames, key: handleKey }
    );

    return { ...res, consoleErrors };
  } finally {
    await browser.close();
    await srv.close();
  }
}

async function main(): Promise<void> {
  const argv = process.argv.slice(2);
  const idx = argv.indexOf("--game");
  const game: BenchGameId =
    idx !== -1 && argv[idx + 1] === "dead-district" ? "dead-district" : "orbital-dodge";
  const gameRoot = path.join(REPO_ROOT, "examples/games/threejs", game);

  const viteBin = path.join(REPO_ROOT, "node_modules/vite/bin/vite.js");
  const tmpBase = fs.mkdtempSync(path.join(os.tmpdir(), `fogger-fps-${game}-base-`));
  const tmpObf = fs.mkdtempSync(path.join(os.tmpdir(), `fogger-fps-${game}-obf-`));

  try {
    execFileSync(process.execPath, [viteBin, "build"], {
      cwd: gameRoot,
      env: { ...process.env, FOGGER_ENABLE: "0", FOGGER_OUT_DIR: tmpBase },
      stdio: "pipe",
    });
    execFileSync(process.execPath, [viteBin, "build"], {
      cwd: gameRoot,
      env: { ...process.env, FOGGER_ENABLE: "1", FOGGER_OUT_DIR: tmpObf },
      stdio: "pipe",
    });

    const base = await measureBuild(tmpBase, 120, game);
    const obf = await measureBuild(tmpObf, 120, game);

    const summary = {
      game,
      baseline: base,
      obfuscated: obf,
      deltaFrameMs: Number((obf.avgFrameMs - base.avgFrameMs).toFixed(3)),
      functionalMatch:
        base.score === obf.score &&
        base.signature === obf.signature &&
        base.token === obf.token,
    };

    console.log(JSON.stringify(summary, null, 2));

    if (base.consoleErrors.length > 0 || obf.consoleErrors.length > 0) {
      throw new Error(`WebGL/console errors detected: ${JSON.stringify(summary)}`);
    }
    if (!summary.functionalMatch) {
      throw new Error(`Baseline vs obfuscated divergence: ${JSON.stringify(summary)}`);
    }
  } catch (err) {
    const msg = err instanceof Error ? err.message : String(err);
    if (msg.includes("Executable doesn't exist")) {
      console.error(
        "[fogger bench:fps] Chromium not installed for Playwright. Run: npx playwright install chromium"
      );
      process.exit(2);
    }
    throw err;
  } finally {
    fs.rmSync(tmpBase, { recursive: true, force: true });
    fs.rmSync(tmpObf, { recursive: true, force: true });
  }
}

if (import.meta.url === `file://${process.argv[1]}`) {
  main().catch((err) => {
    console.error(err);
    process.exit(1);
  });
}
