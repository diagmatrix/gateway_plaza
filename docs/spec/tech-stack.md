# Tech stack

Part of the [Gateway Plaza spec](../SPEC.md). Decisions: [#81](../decisions/0081-database-roles.md), [#84](../decisions/0084-deployment-and-migrations.md), [#86](../decisions/0086-code-comments.md), [#87](../decisions/0087-lint-and-format.md).

| Concern | Choice |
|---|---|
| Framework | Next.js (App Router) + TypeScript |
| Hosting | Vercel |
| Database | Postgres on Neon (via Vercel Marketplace) |
| ORM / migrations | Drizzle ORM + drizzle-kit |
| Auth | Better Auth (Google + magic link) |
| Email | Resend |
| UI | Custom Ravnica design system ([Design system](design-system.md)): Tailwind CSS v4 tokens + Base UI headless primitives, mobile-first |
| Card data | Scryfall Oracle Cards and Default Cards bulk files, synced daily into `cards` and `printings`, with `commanders` derived from them ([Card sync](card-sync.md)) |
| Scheduled jobs | Vercel Cron |
| Charts | Recharts, styled with the design system tokens |
| Anti-spam | Cloudflare Turnstile + Upstash rate limiting |
| Validation | Zod (shared between forms and server actions) |
| Tests | Vitest (logic, stats), Playwright (key flows) |
| Lint and format | ESLint (Next.js config), Prettier |

**Database roles:** two Postgres roles on Neon (decision [#81](../decisions/0081-database-roles.md)). An **owner** role owns the schema and is used only by drizzle-kit migrations (`DATABASE_MIGRATION_URL`). An **app** role is used by the running app, cron jobs included (`DATABASE_URL`): it has `SELECT`, `INSERT`, `UPDATE` and `DELETE` on the tables and no DDL rights, and no `UPDATE` on `guest_claim_votes`, so votes are immutable without a trigger. `ALTER DEFAULT PRIVILEGES` on the owner role grants the app role access to tables created by later migrations, and migrations that need a narrower grant set it explicitly.

**Deployment** (decision [#84](../decisions/0084-deployment-and-migrations.md); the pipeline and setup are in `docs/deployment.md`): Vercel builds a preview for every pull request and production from `main`.
- **Production migrations** run in a `Migrate database` CI job on `main`, after every other check, as the owner role. Its URL is a secret of a GitHub environment and is never set on Vercel, because Vercel has no build-only variables. Vercel's Deployment Checks hold each production release until the CI checks and that job pass, so code never goes live before its schema or without passing CI.
- **Every migration works with the code that's live while it runs** and with the code a rollback would restore: schema changes go in steps (expand, then contract). The build never reads the database.
- **Previews** each get a Neon branch from the Marketplace integration, which injects that branch's connection strings. Previews may run as the owner role and migrate their own branch in the build. This is the only exception to the owner role never reaching the running app: preview branches are throwaway and previews stay behind Vercel's deployment protection.

**Environment variables:** `DATABASE_URL` (app role), `DATABASE_MIGRATION_URL` (owner role, migrations only; not given to the running app outside previews), `BETTER_AUTH_SECRET`, `BETTER_AUTH_URL`, `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET`, `RESEND_API_KEY`, `TURNSTILE_SITE_KEY`, `TURNSTILE_SECRET_KEY`, `UPSTASH_REDIS_REST_URL`, `UPSTASH_REDIS_REST_TOKEN`, `IP_HASH_SALT`, `PSEUDONYM_SECRET` (keyed hash for Ravnica pseudonyms, [Privacy](privacy.md)), `CRON_SECRET`. Site admins are users with `site_role = 'admin'`, set with `just make-site-admin <email>`.
