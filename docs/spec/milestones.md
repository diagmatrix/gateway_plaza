# Milestones

Part of the [Gateway Plaza spec](../SPEC.md). Decisions: [#53](../decisions/0053-launch.md), [#72](../decisions/0072-milestone-0.md), [#73](../decisions/0073-agent-skills.md).

0. **Repository & agent setup**: public GitHub repo with a protected `main`, `LICENSE` and README ([Licensing](licensing.md)), contribution files, `justfile` for every task, CI (lint, typecheck, tests, licence check, DCO), dependency updates, `AGENTS.md` and `CLAUDE.md`, Claude Code settings, subagents, our own skills, and vetted third-party skills (SQL style guide, Better Auth, Neon, React, Playwright) installed by `just setup` from a pinned manifest rather than committed, the backlog as GitHub issues, and Vercel and Neon connected to the repo. No app code.
1. **Setup**: data model review ([Data model](data-model.md)), Next.js, Neon, Drizzle schema (including delete rules and game checks), Better Auth with account linking, onboarding, design tokens and base components ([Design system](design-system.md)), deployed to Vercel.
2. **Decks & Scryfall**: daily Oracle Cards and Default Cards sync into `cards`, `printings` and `commanders`, first import, commander autocomplete with pairing rules, deck CRUD (including generic decks), profile picture picker.
3. **Playgroups**: create, invite, join, roles, guests.
4. **Game logging**: form with deck suggestions and generic decks, edit/delete, game locking, game detail.
5. **Stats**: player, deck and playgroup pages, including the playgroup commanders page.
6. **Privacy**: public profiles and groups, Ravnica pseudonyms with character and location art.
7. **Global**: anonymous submission, anti-spam, global dashboard, commanders browser, public player leaderboard, site admin.
8. **Polish**: guest claiming (with eligibility check), privacy policy and legitimate interest assessment ([GDPR assessment of Spirit rows](privacy.md#gdpr-assessment-of-spirit-rows)), data export, account deletion (Spirits), tests, performance, theme polish.

The app goes **public after milestone 8** (decision [#53](../decisions/0053-launch.md)). Earlier milestones can be used privately for testing.
