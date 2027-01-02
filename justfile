# SPDX-License-Identifier: AGPL-3.0-or-later

# Keep recipe bodies to plain commands (`pnpm run ...`) that read the same in
# sh and PowerShell, so one justfile works on every OS.

# Unix uses just's default `sh`. Windows uses Windows PowerShell, which every
# Windows install has, so contributors don't need Git Bash or WSL.
set windows-shell := ["powershell.exe", "-NoLogo", "-NoProfile", "-Command"]

# The skills CLI (used by `setup`) sends anonymous usage telemetry unless this is set.
export DISABLE_TELEMETRY := "1"

# List every recipe with its description
default:
    @{{ just_executable() }} --list --unsorted --justfile "{{ justfile() }}"

# Install dependencies, the third-party agent skills and the E2E browser
[group('setup')]
setup:
    pnpm install
    pnpm run skills:install
    pnpm exec playwright install chromium

# Start the app's dev server
[group('develop')]
dev *args:
    pnpm run dev {{ args }}

# Format every file in place
[group('develop')]
format *args:
    pnpm run format {{ args }}

# Check formatting without changing files
[group('check')]
format-check:
    pnpm run format:check

# Lint the code
[group('check')]
lint *args:
    pnpm run lint {{ args }}

# Type-check the code
[group('check')]
typecheck:
    pnpm run typecheck

# Fail on a dependency with an incompatible or unknown licence
[group('check')]
licence-check:
    pnpm run licence-check

# Fail if THIRD_PARTY_NOTICES is out of date with the dependency tree
[group('check')]
notices-check:
    pnpm run notices:check

# Fail on a commit without a DCO sign-off (default range: origin/main..HEAD)
[group('check')]
dco-check *args:
    pnpm run dco-check {{ args }}

# Run the unit tests (Vitest)
[group('check')]
test *args:
    pnpm run test {{ args }}

# Run the end-to-end tests (Playwright)
[group('check')]
e2e *args:
    pnpm run e2e {{ args }}

# Run every check CI runs, in the same order
[group('check')]
ci: format-check lint typecheck licence-check notices-check dco-check test e2e

# Regenerate THIRD_PARTY_NOTICES from the production dependencies
[group('develop')]
notices:
    pnpm run notices

# Preview the backlog as GitHub issues (`--done US-01` closes a story, `--create` creates them)
[group('develop')]
backlog-issues *args:
    pnpm run backlog:issues {{ args }}

# Generate a migration from the schema (`--custom --name=<name>` for hand-written SQL)
[group('data')]
db-generate *args:
    pnpm run db:generate {{ args }}

# Apply database migrations (uses DATABASE_MIGRATION_URL)
[group('data')]
db-migrate:
    pnpm run db:migrate

# Download Scryfall's mana symbol SVGs into the repo
[group('data')]
symbols-sync:
    pnpm run symbols:sync

# Sync card data from Scryfall's bulk files into the database
[group('data')]
cards-sync:
    pnpm run cards:sync
