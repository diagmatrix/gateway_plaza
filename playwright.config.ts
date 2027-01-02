// SPDX-License-Identifier: AGPL-3.0-or-later

import { defineConfig, devices } from "@playwright/test";

const port = 3100;

export default defineConfig({
    testDir: "./e2e",
    forbidOnly: Boolean(process.env.CI),
    use: { baseURL: `http://localhost:${port}` },
    projects: [{ name: "mobile", use: { ...devices["Pixel 7"] } }],
    webServer: {
        command: `pnpm run build && pnpm run start --port ${port}`,
        url: `http://localhost:${port}`,
        timeout: 180_000,
        // Nothing listens here, so a build that read the database would fail.
        env: { DATABASE_URL: "postgresql://app@127.0.0.1:1/none" },
    },
});
