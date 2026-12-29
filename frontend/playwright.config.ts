import { defineConfig, devices } from "@playwright/test";

const baseURL = "http://localhost:3000";

export default defineConfig({
  testDir: "./e2e",
  use: { baseURL, trace: "retain-on-failure" },
  projects: [{ name: "chromium", use: devices["Desktop Chrome"] }],
  // Sert le site construit par `npm run test:e2e` juste avant les tests.
  webServer: {
    command: "npm run start",
    url: baseURL,
    env: { PORT: "3000" },
    // Échoue si le port est occupé, plutôt que de tester un autre serveur.
    reuseExistingServer: false,
  },
});
