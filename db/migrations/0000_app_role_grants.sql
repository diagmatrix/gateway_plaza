/* SPDX-License-Identifier: AGPL-3.0-or-later */

/*
 * Grants can't limit a role that holds these attributes or memberships, and Neon gives them
 * to every role made in its console (decision #81). See docs/deployment.md to recreate it.
 */
DO $$
BEGIN
    IF EXISTS (
        SELECT
            1
        FROM pg_roles
        WHERE
            pg_roles.rolname = 'app'
            AND (
                pg_roles.rolsuper IS true
                OR pg_roles.rolcreaterole IS true
                OR pg_roles.rolcreatedb IS true
                OR pg_roles.rolreplication IS true
                OR pg_roles.rolbypassrls IS true
                OR pg_roles.oid IN (
                    SELECT
                        pg_auth_members.member
                    FROM pg_auth_members
                )
            )
    ) THEN
        RAISE EXCEPTION 'Role "app" has more privileges than decision #81 allows; recreate it with SQL';
    END IF;
END
$$;
--> statement-breakpoint
GRANT USAGE ON SCHEMA public TO app;
--> statement-breakpoint
ALTER DEFAULT PRIVILEGES IN SCHEMA public GRANT SELECT, INSERT, UPDATE, DELETE ON TABLES TO app;
