// SPDX-License-Identifier: AGPL-3.0-or-later

import { sql } from "drizzle-orm";
import { connection } from "next/server";

import { getDb } from "../../../db";

export async function GET() {
    // The build must not read the database (decision #84).
    await connection();
    try {
        await getDb().execute(sql`SELECT 1`);
        return Response.json({ status: "ok" });
    } catch (error) {
        console.error("Health check failed", error);
        return Response.json({ status: "unavailable" }, { status: 503 });
    }
}
