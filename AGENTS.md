# AGENTS.md

Instructions for any coding agent working in this repo. Gateway Plaza is a Commander (EDH)
game logger and stats tracker, licensed under AGPL-3.0-or-later. People should read
[CONTRIBUTING.md](CONTRIBUTING.md); this file is the short version for agents.

## Source of truth

- [`docs/SPEC.md`](docs/SPEC.md) decides what the product does and how it's built.
  [`docs/BACKLOG.md`](docs/BACKLOG.md) splits it into stories with acceptance criteria and
  the Definition of Done. Where the two differ, the spec wins.
- The spec is split up: `docs/SPEC.md` lists one file per theme or feature in `docs/spec/`,
  and every design decision has its own file in `docs/decisions/`, named by its number
  (decision #84 is `0084-….md`). Decision numbers never change. Cite a section by linking its
  file (and heading), a decision by its number. Git history is the spec's changelog.
- Before working on a story, read it, the spec sections it links to and the decisions
  listed at the top of those sections.
- **If a change would contradict the spec, don't make it.** Stop and flag the conflict (in your
  reply, the issue or the PR) and wait for a decision. The spec is updated first, in the same
  PR, once it's agreed.

## Stack ([tech stack](docs/spec/tech-stack.md))

Next.js (App Router) + TypeScript on Vercel. Postgres on Neon with Drizzle ORM and
drizzle-kit. Better Auth (Google + magic link), Resend for email. Tailwind CSS v4 tokens +
Base UI headless primitives for the Ravnica design system ([Design system](docs/spec/design-system.md)), components in
`components/ui`. Recharts, Zod (one schema shared by form and server action), Cloudflare
Turnstile + Upstash rate limiting, Vercel Cron. Vitest for logic, Playwright for key flows.
ESLint and Prettier (not for Markdown).
Node 26 and pnpm (pinned in `package.json`, run through Corepack).

Check the spec before adding a library that overlaps one of these.

## Commands

Every task runs through [`just`](justfile). Run `just` to list the recipes. Use them rather
than calling tools directly, so you run what CI runs.

| Recipe | Use |
|---|---|
| `just setup` | Install dependencies, the third-party agent skills and the E2E browser |
| `just dev` | Dev server |
| `just format` / `just format-check` | Format / check formatting |
| `just lint`, `just typecheck` | Lint and type-check |
| `just test`, `just e2e` | Vitest and Playwright |
| `just licence-check` | Fail on an incompatible dependency licence |
| `just notices` | Regenerate `THIRD_PARTY_NOTICES` after a dependency change (`just notices-check` checks it) |
| `just dco-check` | Fail on a commit without a sign-off |
| `just ci` | Everything CI runs, in order. Run it before you call a change done. |
| `just db-generate` | Generate a migration from the schema |
| `just db-migrate` | Apply migrations |
| `just symbols-sync`, `just cards-sync` | Pull mana symbols and card data from Scryfall |

Recipes pass extra arguments through (`just test --watch`). A recipe that prints "not set up
yet" has no tool behind it yet; that's expected, not a failure. A new task gets a
`package.json` script and a recipe with a one-line `#` comment.

## Repo layout

```text
app/         Next.js App Router pages and route handlers
db/          Drizzle client, schema and migrations (`migrations/`)
e2e/         Playwright specs (`*.spec.ts`); Vitest tests (`*.test.ts`) sit next to the code
docs/        SPEC.md (the spec's index), BACKLOG.md, data-model.dbml, deployment.md
  spec/        one file per theme or feature of the spec
  decisions/   one file per design decision, named by number (0084-….md)
scripts/     Node scripts behind package.json
.github/     issue and PR templates, Renovate config
.claude/     Claude Code settings, hooks, subagents and our own skills
justfile     every task
skills-lock.json   third-party agent skills, pinned (installed by `just setup`)
```

The rest of the app (`components/ui`, `public/symbols/`, the full database schema) lands in
the Foundation milestone. Follow the paths the spec gives when you create them.

## Rules

- **Definition of Done** ([BACKLOG.md](docs/BACKLOG.md#definition-of-done-every-story))
  applies to every story: server-side authorization on every mutation, shared Zod schemas,
  Vitest and Playwright tests, mobile-first and accessible (WCAG AA, never colour alone),
  UTC timestamps and plain game dates, artist credit on art crops, sample sizes next to every
  average or rate. The PR template repeats it as a checklist.
- **SPDX header** at the top of every new source file, in that file's comment syntax:
  `// SPDX-License-Identifier: AGPL-3.0-or-later`.
- **Comments only where necessary** (decision #86): say why something non-obvious is done,
  never what the code does. No header summaries, section labels, commented-out code or JSDoc
  types. `just` recipe descriptions, `.env.example` and `data-model.dbml` keep theirs.
- **DCO**: every commit is signed off (`git commit -s`). CI rejects commits without
  `Signed-off-by`.
- **Dependencies** must have a licence compatible with AGPL-3.0 (MIT, BSD, ISC, Apache-2.0,
  LGPL, GPL-3.0, OFL for fonts). No GPL-2.0-only, proprietary or unlicensed packages;
  `just licence-check` fails on them.
- **Fan Content Policy**: Magic content is WotC's and Scryfall data is under Scryfall's terms.
  No WotC fonts (such as Beleren), no guild symbols or colours, no re-hosted card images
  (link Scryfall's), and nothing that makes the app commercial.
- **No secrets in the repo.** They live in environment variables ([Tech stack](docs/spec/tech-stack.md)). `.env*` is git-ignored;
  only `.env.example`, with names and no values, is tracked. Don't read or print `.env` files.
- **No Scryfall calls during user requests.** The app reads card data only from local tables,
  filled by the sync jobs from bulk files ([Card sync](docs/spec/card-sync.md)). Mana symbols are served from our own
  files ([Mana and set symbols](docs/spec/design-system.md#mana-and-set-symbols)).

## Skills

Skills don't always load on their own, so load the matching one **before** you start that
kind of work. If a listed skill is missing, run `just setup`.

Ours, committed in `.claude/skills/`:

- **implement-story**: whenever you implement or work on a story from the backlog.
- **spec-change**: whenever the spec changes (a decision, a resolved gap, changed
  acceptance criteria), so the spec and BACKLOG.md change together.

Third-party, pinned in `skills-lock.json` and installed by `just setup`:

- **sql-style-guide**: whenever you write, edit or review hand-written SQL (checks, raw
  queries, stats views, migrations) or name tables and columns. Leave Drizzle-generated
  migration files as generated.
- **better-auth-best-practices**: setting up or changing Better Auth (sessions, providers,
  plugins, the admin plugin).
- **better-auth-security-best-practices**: anything touching auth security: rate limits,
  secrets, cookies, trusted origins.
- **neon-postgres**: Neon connections, pooling, database branches and egress.
- **vercel-react-best-practices**: writing or reviewing React and Next.js components and data
  fetching.
- **vercel-composition-patterns**: designing component APIs and structure, such as the
  design system in `components/ui`.
- **web-design-guidelines**: reviewing UI for accessibility and interface quality ([Non-functional](docs/spec/non-functional.md)).
- **next-dev-loop**: checking a change in the running dev server, not just that it builds.
- **playwright-cli**: driving a browser, and writing or debugging Playwright tests.

Third-party skills are advice; this file and the spec win where they disagree. Use pnpm and
the `just` recipes, keep our migration workflow (drizzle-kit, never `push` against a shared
database), and don't install other skills, global tools or packages a skill suggests without
asking.

## Nested instructions

Keep this file short. Rules that only apply to one area go in an `AGENTS.md` in that folder
(with a `CLAUDE.md` next to it that imports it), once the folder exists.

## Next.js agent rules

`next dev` appends a block managed by Next.js to the end of this file, pointing at the
version-matched docs in `node_modules/next/dist/docs/`. Don't edit or remove it; commit it
when it changes. Read those docs before writing Next.js code.
