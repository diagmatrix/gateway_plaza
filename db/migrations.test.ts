// SPDX-License-Identifier: AGPL-3.0-or-later

import { randomUUID } from "node:crypto";

import { drizzle } from "drizzle-orm/node-postgres";
import { migrate } from "drizzle-orm/node-postgres/migrator";
import { Client } from "pg";
import { afterAll, beforeAll, beforeEach, describe, expect, test } from "vitest";

// A throwaway server: the tests create databases and change the cluster-wide `app` role.
const serverUrl = process.env.TEST_DATABASE_URL;
if (!serverUrl && process.env.CI) throw new Error("TEST_DATABASE_URL is not set in CI");

describe.skipIf(!serverUrl)("migrations", () => {
    const password = randomUUID();
    const database = `migrations_${randomUUID().replaceAll("-", "")}`;
    let server: Client;
    let owner: Client;
    let app: Client;

    async function connect(overrides: { username?: string; password?: string; database?: string }) {
        const url = new URL(serverUrl!);
        if (overrides.username) url.username = overrides.username;
        if (overrides.password) url.password = overrides.password;
        if (overrides.database) url.pathname = overrides.database;
        const client = new Client({ connectionString: url.href });
        await client.connect();
        return client;
    }

    const runMigrations = () => migrate(drizzle(owner), { migrationsFolder: "db/migrations" });

    beforeAll(async () => {
        server = await connect({});
        const { rowCount } = await server.query("SELECT 1 FROM pg_roles WHERE rolname = 'app'");
        if (!rowCount) await server.query("CREATE ROLE app");
        await server.query(`ALTER ROLE app LOGIN PASSWORD '${password}'`);
        await server.query(`CREATE DATABASE ${database}`);
        owner = await connect({ database });
    });

    afterAll(async () => {
        await app?.end();
        await owner?.end();
        await server?.query(`DROP DATABASE IF EXISTS ${database}`);
        await server?.end();
    });

    test.each([
        ["ALTER ROLE app CREATEROLE", "ALTER ROLE app NOCREATEROLE"],
        ["GRANT pg_write_all_data TO app", "REVOKE pg_write_all_data FROM app"],
    ])("refuse an app role that grants can't restrict: %s", async (widen, restore) => {
        await owner.query(widen);
        try {
            await expect(runMigrations()).rejects.toMatchObject({
                cause: { message: expect.stringContaining("more privileges than decision #81") },
            });
        } finally {
            await owner.query(restore);
        }
    });

    describe("once applied", () => {
        beforeAll(async () => {
            await runMigrations();
            await owner.query(
                "CREATE TABLE later_rows (id INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY, name TEXT)",
            );
            app = await connect({ username: "app", password, database });
        });

        beforeEach(async () => {
            await owner.query("TRUNCATE later_rows");
        });

        test("the app role reads and writes tables made by later migrations", async () => {
            await app.query("INSERT INTO later_rows (name) VALUES ('a')");
            await app.query("UPDATE later_rows SET name = 'b'");
            const { rows } = await app.query("SELECT name FROM later_rows");
            expect(rows).toEqual([{ name: "b" }]);
            expect((await app.query("DELETE FROM later_rows")).rowCount).toBe(1);
        });

        test.each([
            "CREATE TABLE app_table (id INTEGER)",
            "ALTER TABLE later_rows ADD COLUMN extra TEXT",
            "DROP TABLE later_rows",
            "TRUNCATE later_rows",
            "CREATE SCHEMA app_schema",
            "SELECT * FROM drizzle.__drizzle_migrations",
        ])("the app role can't run %s", async (statement) => {
            await expect(app.query(statement)).rejects.toMatchObject({
                code: "42501",
            });
        });
    });
});
