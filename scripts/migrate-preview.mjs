// SPDX-License-Identifier: AGPL-3.0-or-later

import { spawnSync } from "node:child_process";

export function previewMigrationUrl(env) {
    if (env.VERCEL_ENV !== "preview") return undefined;
    if (!env.DATABASE_URL_UNPOOLED) {
        throw new Error(
            "DATABASE_URL_UNPOOLED is not set: the Neon integration made no branch for this preview.",
        );
    }
    return env.DATABASE_URL_UNPOOLED;
}

if (import.meta.main) {
    const url = previewMigrationUrl(process.env);
    if (url) {
        const { status } = spawnSync("pnpm run db:migrate", {
            env: { ...process.env, DATABASE_MIGRATION_URL: url },
            shell: true,
            stdio: "inherit",
        });
        process.exit(status ?? 1);
    }
    console.log("Not a preview: migrations run in the `Migrate database` CI job.");
}
