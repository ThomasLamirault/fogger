import { defineConfig } from "vite";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { foggerVitePlugin } from "@fogger/vite-plugin";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const enableFogger = process.env.FOGGER_ENABLE === "1";

export default defineConfig({
  root: __dirname,
  plugins: [
    ...(enableFogger
      ? [
          foggerVitePlugin({
            configPath: path.join(__dirname, "fogger.toml"),
            workspaceRoot: __dirname,
            seed: process.env.FOGGER_SEED,
          }),
        ]
      : []),
  ],
  build: {
    outDir: process.env.FOGGER_OUT_DIR
      ? path.resolve(__dirname, process.env.FOGGER_OUT_DIR)
      : path.join(__dirname, "dist"),
    emptyOutDir: true,
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes("node_modules/three/") || id.includes("node_modules\\three\\")) {
            return "vendor-three";
          }
          return undefined;
        },
      },
    },
  },
});
