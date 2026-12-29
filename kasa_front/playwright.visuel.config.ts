import { defineConfig } from "@playwright/test";
import base from "./playwright.config";

/** Comparaison à la maquette, lancée à part par `npm run test:visuel`. */
export default defineConfig(base, {
  testDir: "./visuel",
  testMatch: "*.visuel.ts",
  // Captures et images de différence, effacées à chaque lancement.
  outputDir: "./visuel/resultats",
});
