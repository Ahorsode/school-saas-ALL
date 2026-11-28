import { defineConfig } from "vitest/config";

export default defineConfig({
  // Vite 8 resolves the "@/*" alias from tsconfig.json and compiles TSX itself,
  // so no React plugin is needed for component tests.
  resolve: { tsconfigPaths: true },
  oxc: { jsx: { runtime: "automatic" } },
  test: {
    environment: "happy-dom",
    setupFiles: ["./vitest.setup.ts"],
    include: ["src/**/*.test.{ts,tsx}"],
  },
});
