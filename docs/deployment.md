# Deployment

How Gateway Plaza gets from a pull request to production ([Tech stack](spec/tech-stack.md), US-98). The app is hosted on
Vercel, with Postgres on Neon added through the Vercel Marketplace. This file is the
reference for the pipeline and the one-time setup; the spec decides what it has to do.

## The pipeline

| Event | Vercel | Neon | Migrations |
|---|---|---|---|
| Pull request opened or pushed | Preview deployment for that commit | Branch `preview/<git-branch>` from the default branch, made by the integration | Applied to the preview branch (see [Previews](#previews)) |
| Merge to `main` | Production build of the merge commit, **held** until the Deployment Checks pass | Production branch | `Migrate database` job in CI, after every other check passes |
| Checks pass | The held build is released to the production domain | — | — |

### Production only ships commits that passed CI (AC4)

Two things together:

1. **The ruleset on `main`** (US-91) only lets in pull requests whose CI checks passed on an
   up-to-date branch.
2. **Vercel Deployment Checks** hold every production deployment until the GitHub checks
   for its commit pass, and only then assign it to the production domain. Required checks:
   `Licences`, `Format`, `Lint`, `Typecheck`, `Unit tests`, `E2E tests` and
   `Migrate database`. All of them run again on the push to `main`, so the merge commit
   itself is what's checked, not only the PR head.

`DCO` isn't on that list: it only runs on pull requests. If several merges land while CI is
still busy on `main`, GitHub keeps only the newest pending run, so an in-between commit may
never be released; the next one carries its changes and its migrations.

A maintainer can still bypass the checks with **Force Promote** on the deployment page.
That's for emergencies only, and the migrations must already have run.

### Migrations run as a CI step (AC5)

`just db-migrate` runs drizzle-kit as the **owner** role (`DATABASE_MIGRATION_URL`, decision
#81). It runs in the `Migrate database` job of [`ci.yml`](../.github/workflows/ci.yml), not in
Vercel's build, because:

- Vercel has no build-only environment variables. Anything the build can read, the running
  functions can read too, and [Tech stack](spec/tech-stack.md) says the running app never receives the owner credentials.
  The owner URL is therefore a secret of the `database-production` **GitHub environment**
  and is never set on Vercel. (Not `production`: GitHub environment names ignore case, and
  Vercel already records its own deployments in one called `Production`.)
- The job runs only on `main`, after every other check, one at a time (`concurrency`), and is
  never cancelled halfway.
- Because the production release waits for it, new code never goes live before its schema.

**Rule for every migration:** it must work with the code that's live while it runs, and with
the code you might roll back to. The old deployment keeps serving traffic between the
migration and the release, and Vercel's Instant Rollback only rolls back code, never the
schema. So change the schema in steps (expand, then contract): add a column, ship the code
that uses it, and drop the old one in a later PR. Never rename or drop something the live
code still reads in the same PR that stops reading it. Two more rules follow from the same
timing:

- Vercel builds in parallel with the migration, so **the build must not read the database**
  (no prerendering from database queries). Pages that need data render at request time.
- A migration should run in one transaction, so a failure or timeout leaves nothing half
  applied. A statement that can't (such as `CREATE INDEX CONCURRENTLY`) goes in its own
  migration and must be safe to run again.

If `Migrate database` fails, the release stays held, production keeps running the previous
deployment, and the fix goes through a normal PR.

### Previews

Each Git branch with a preview gets its own Neon branch (`preview/<git-branch>`, reused by
that branch's later deployments) from the Marketplace integration, which
injects `DATABASE_URL` (pooled), `DATABASE_URL_UNPOOLED` (direct) and `PG*` variables into
that deployment only, overriding the project's Preview variables. A preview never touches
the production database. The integration deletes preview branches when their deployments
are removed (Vercel's retention, six months by default), not when the Git branch is merged.

**Previews may run as the owner role** (decision #84). The injected URLs are most likely the
owner role's, and they reach the preview's running code. That's accepted for previews only,
since each one has a throwaway branch. The preview build migrates its own branch with
`DATABASE_URL_UNPOOLED` before `next build`, in the `vercel-build` script, which Vercel runs
instead of `build`. The same script skips migrations for production. Code must not depend on
owner rights: the two-role grants are tested in CI against real Postgres, not in previews.

Preview branches start as a copy of the production branch, data included. Keep Vercel
Deployment Protection on for previews so only the team can open them.

## Environment variables (AC3)

`.env.example` lists every variable from [Tech stack](spec/tech-stack.md). Each environment gets its **own** value; never
reuse a production secret in a preview or locally.

Never put a production URL in a local `.env` or `.env.local`: `just db-migrate` reads both
(`.env.local` wins) and would migrate production.

| Variable | Production (Vercel) | Preview (Vercel) | `database-production` GitHub environment | Local `.env.local` |
|---|---|---|---|---|
| `DATABASE_URL` | App role URL, set by hand | Injected by the Neon integration | — | Local or dev branch |
| `DATABASE_MIGRATION_URL` | **Never** | **Never** | Owner role URL (secret) | Local or dev branch |
| `BETTER_AUTH_SECRET` | Yes | Yes (different value) | — | Yes |
| `BETTER_AUTH_URL` | Production URL | Decided in M1 (preview URLs change per deployment) | — | `http://localhost:3000` |
| `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET` | Yes | Yes | — | Yes |
| `RESEND_API_KEY` | Yes | Yes | — | Yes |
| `TURNSTILE_SITE_KEY`, `TURNSTILE_SECRET_KEY` | Yes | Turnstile test keys | — | Turnstile test keys |
| `UPSTASH_REDIS_REST_URL`, `UPSTASH_REDIS_REST_TOKEN` | Yes (Marketplace) | Yes | — | Yes |
| `IP_HASH_SALT`, `PSEUDONYM_SECRET` | Yes, never rotated casually | Yes | — | Yes |
| `CRON_SECRET` | Yes | Yes | — | Yes |

Values are added only once the service exists (AC3). The ones you can generate today are
the random secrets (`BETTER_AUTH_SECRET`, `IP_HASH_SALT`, `PSEUDONYM_SECRET`,
`CRON_SECRET`), e.g. with `openssl rand -base64 32`. Mark every secret **Sensitive** on
Vercel. `PSEUDONYM_SECRET` decides the Ravnica pseudonyms ([Privacy](spec/privacy.md)), so changing it in production
renames every private player.

## One-time setup

Done by a maintainer with access to the accounts. Tick each item when it's done.

**Vercel**

- [ ] Create the Vercel project from the GitHub repository (Vercel for GitHub). Framework:
      Next.js. Production branch: `main`. Previews for every other branch are on by default.
- [ ] Settings → Deployment Checks → add the GitHub checks listed above. Requires automatic
      production aliasing to stay on. Confirm the feature is available on the plan in use.
- [ ] Keep Deployment Protection (Vercel Authentication) on for previews.
- [ ] Add the random secrets per environment (table above), marked Sensitive.

**Neon (through the Vercel Marketplace)**

- [ ] Storage → add Neon from the Marketplace and connect it to the project, with
      **Create database branch for deployment** on for **Preview** only. Leave Production
      unchecked for branching: production uses the default branch.
- [ ] Check that branching is really on before the first PR: the integration also sets
      project-wide Preview variables, and without a branch of its own a preview build would
      migrate whatever database those point at.
- [ ] Note which role the injected preview connection strings use (Neon console → Roles).
      The owner role is fine there (decision #84).
- [ ] Create the **app** role on the production branch **with SQL** (below), not in the Neon
      console. Its grants (DML only, through `ALTER DEFAULT PRIVILEGES`) come with the first
      migration; US-05 removes `UPDATE` on `guest_claim_votes`.
- [ ] Make sure production `DATABASE_URL` on Vercel is the **app** role's pooled URL. If the
      integration manages that variable with the owner role, don't ship US-04 until it's
      fixed: the exception in decision #84 covers previews only.

Neon adds every role made in its console to `neon_superuser`, which can read and write all
data and create roles and databases whatever we grant. The first migration refuses such an
`app` role. To replace one, delete it in the console (Branches → `main` → Roles), then run
this in the SQL Editor as the owner role, with a generated password:

```sql
CREATE ROLE app LOGIN PASSWORD '<generated password>';
```

Then update production `DATABASE_URL` on Vercel with the new password. Preview branches copy
their roles from `main`, so do this before the first preview.

**GitHub**

- [ ] Settings → Environments → create `database-production`, limited to the `main` branch.
- [ ] Add the secret `DATABASE_MIGRATION_URL` to it: the owner role's **direct** (unpooled)
      URL of the production branch.
- [ ] Leave `Migrate database` out of the `main` ruleset: it never runs on pull requests,
      so requiring it would block every merge.

**Check it works** (once US-04 lands the app)

- [ ] A PR gets a preview URL and its own Neon branch, and the build log shows its migrations.
      `/api/health` on the preview answers `{"status":"ok"}`.
- [ ] A merge to `main` builds, waits on Deployment Checks, runs `Migrate database`, then
      goes live. `/api/health` on production answers `{"status":"ok"}`.
- [ ] A merge whose CI fails is never promoted.
