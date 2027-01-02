// SPDX-License-Identifier: AGPL-3.0-or-later

import { expect, test } from "vitest";

import { previewMigrationUrl } from "./migrate-preview.mjs";

const url = "postgresql://owner@preview.test/db";

test("migrates a preview through its branch's direct URL", () => {
    expect(
        previewMigrationUrl({
            VERCEL_ENV: "preview",
            DATABASE_URL: "postgresql://owner@pooler.test/db",
            DATABASE_URL_UNPOOLED: url,
        }),
    ).toBe(url);
});

test.each(["production", "development", undefined])(
    "never migrates when VERCEL_ENV is %s",
    (env) => {
        expect(
            previewMigrationUrl({ VERCEL_ENV: env, DATABASE_URL_UNPOOLED: url }),
        ).toBeUndefined();
    },
);

test("fails a preview without its own branch", () => {
    expect(() => previewMigrationUrl({ VERCEL_ENV: "preview" })).toThrow("DATABASE_URL_UNPOOLED");
});
