import { configDefaults, defineConfig } from "vitest/config";

export default defineConfig({
  // Reprend l'alias `@/` déclaré dans tsconfig.json.
  resolve: { tsconfigPaths: true },
  test: {
    environment: "jsdom",
    setupFiles: ["./vitest.setup.ts"],
    // Les tests de e2e/ appartiennent à Playwright.
    exclude: [...configDefaults.exclude, "e2e/**"],
  },
});
