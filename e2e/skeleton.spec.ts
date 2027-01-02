// SPDX-License-Identifier: AGPL-3.0-or-later

import { expect, test } from "@playwright/test";

test("the home page loads", async ({ page }) => {
    await page.goto("/");

    await expect(page).toHaveTitle("Gateway Plaza");
    await expect(page.getByRole("heading", { level: 1 })).toHaveText("Gateway Plaza");
});

test("the health check reports an unreachable database", async ({ request }) => {
    const response = await request.get("/api/health");

    expect(response.status()).toBe(503);
    expect(await response.json()).toEqual({ status: "unavailable" });
});
