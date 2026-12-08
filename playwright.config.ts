import { defineConfig } from "@playwright/test";

const baseURL = "http://localhost:3000";

export default defineConfig({
  testDir: "./tests/smoke",
  use: {
    baseURL,
    browserName: "chromium",
    colorScheme: "light",
    reducedMotion: "reduce",
    serviceWorkers: "block",
    launchOptions: { args: ["--no-proxy-server"] },
    viewport: { width: 1280, height: 800 },
  },
  webServer: {
    command: "pnpm dev:next --hostname localhost --port 3000",
    url: `${baseURL}/logo.svg`,
    reuseExistingServer: true,
  },
});
