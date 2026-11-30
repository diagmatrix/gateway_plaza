# Goals & scope

Part of the [Gateway Plaza spec](../SPEC.md). Decisions: [#2](../decisions/0002-format.md).

## v1 (MVP)
- Accounts (Google + email magic link).
- Playgroups: create, join by invite, belong to several.
- Decks: users register decks (commander from Scryfall, plus an optional name and link).
- Log games after they finish (mobile-first form). Seats can use a registered deck or just a commander ("generic").
- Guest players in games, claimable later by real accounts.
- Anonymous game submission without an account (global pool only), with anti-spam.
- Stats: per player, per deck, per playgroup.
- Public global dashboard (aggregated, anonymous), plus an opt-in public player leaderboard.
- Privacy controls for player profiles and playgroups.
- Ravnica-themed custom UI.

## Later (designed for, not built in v1)
- **Live game mode**: start a game, track life totals and commander damage, and save automatically when it ends. The data model already supports games with `in_progress` status.
- Decklist import and parsing (Moxfield/Archidekt).
- Seasons / leagues per playgroup.
- **Banning users**: site admins can ban a signed-in user, optionally until a date. Better Auth's admin plugin already provides it, and its columns (`is_banned`, `ban_reason`, `ban_expires_at`) exist from v1.

## Out of scope
- Card-level stats, deck building, trading, rules enforcement.
- Team formats (Two-Headed Giant, etc.). Every game is free-for-all. Teams could be added later with an optional `team` column on `game_players`.
