import { defineConfig } from "@playwright/test";

export default defineConfig({
  testDir: "e2e",
  testMatch: "*.pw.ts",
  fullyParallel: true,
  workers: 2,
  timeout: 30_000,
  use: { baseURL: "http://localhost:5192", channel: "chrome", locale: "pt-BR", trace: "retain-on-failure" },
  projects: [
    { name: "computador", use: { viewport: { width: 1440, height: 860 } } },
    { name: "celular", use: { viewport: { width: 390, height: 780 }, hasTouch: true, isMobile: true } },
  ],
  webServer: { command: "npm run start -- -p 5192", url: "http://localhost:5192", reuseExistingServer: false },
});
