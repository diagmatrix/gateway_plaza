// SPDX-License-Identifier: AGPL-3.0-or-later

import { attachDatabasePool } from "@vercel/functions";
import { drizzle, type NodePgDatabase } from "drizzle-orm/node-postgres";
import { Pool } from "pg";

import * as schema from "./schema";

let db: NodePgDatabase<typeof schema> | undefined;

// Created on first use, so importing this module during the build needs no database.
export function getDb() {
    if (!db) {
        const connectionString = process.env.DATABASE_URL;
        // Without this, pg silently falls back to the PG* variables.
        if (!connectionString) throw new Error("DATABASE_URL is not set");

        const pool = new Pool({ connectionString, connectionTimeoutMillis: 10_000 });
        // An idle client that loses its connection would otherwise crash the process.
        pool.on("error", (error) => console.error("Idle database client failed", error));
        attachDatabasePool(pool);
        db = drizzle(pool, { schema });
    }
    return db;
}
