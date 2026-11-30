# Commander Game Tracker — Specification

Status: **Draft**

A web app for Magic: The Gathering Commander players to log games, track stats per player, deck and playgroup, and browse a public global dashboard of commander statistics. Deployed on Vercel. The look and feel is themed on the plane of **Ravnica**: a vast gothic city.

This file is the entry point. The spec is split into one file per theme or feature in [`spec/`](spec/), and every design decision has its own file in [`decisions/`](decisions/README.md) ([decision #85](decisions/0085-spec-layout.md)).

## How to cite the spec

- **Sections** have names, not numbers. Cite one by linking its file, and a heading inside it when you mean part of it: [Logging games](spec/logging-games.md), [Locked games](spec/logging-games.md#locked-games).
- **Decisions** keep their numbers. "Decision #84" is [`decisions/0084-deployment-and-migrations.md`](decisions/0084-deployment-and-migrations.md): four digits, then the topic.
- **Git history is the changelog.** The spec has no version number; the backlog matches the spec at the same commit.

## Sections

**Product**

- [Goals & scope](spec/scope.md): v1, later, out of scope
- [Users & roles](spec/roles.md)
- [Privacy model](spec/privacy.md), with the GDPR assessment of Spirit rows
- [Pages](spec/pages.md)
- [Non-functional](spec/non-functional.md)
- [Milestones](spec/milestones.md)

**Features**

- [Authentication & profile](spec/accounts-and-profile.md)
- [Playgroups](spec/playgroups.md)
- [Decks](spec/decks.md)
- [Logging a game](spec/logging-games.md), with outcome methods and locked games
- [Anonymous game submission](spec/anonymous-submission.md)
- [Anti-spam for anonymous submissions](spec/anti-spam.md)
- [Stats](spec/stats.md), with the playgroup commanders page
- [Global dashboard](spec/global-dashboard.md), with the public player leaderboard and the commanders browser
- [Notifications](spec/notifications.md)

**Technical**

- [Tech stack](spec/tech-stack.md)
- [Data model (Postgres)](spec/data-model.md), with delete behaviour. The full definition is in [`data-model.dbml`](data-model.dbml).
- [Card data sync](spec/card-sync.md)
- [UI: Ravnica design system](spec/design-system.md), with mana and set symbols
- [Licensing](spec/licensing.md)
- [Deployment runbook](deployment.md)

**[Decisions](decisions/README.md)**: every design decision, with the open questions and a template.

## Changing the spec

A change updates, in one commit: the section files it touches, a decision file (new, or a status change on an old one) and the [decisions index](decisions/README.md), and [`BACKLOG.md`](BACKLOG.md). The `spec-change` skill in `.claude/skills/` walks through it.

A new theme or feature gets its own file in `spec/`, named after it in kebab case, and a line in the list above.
