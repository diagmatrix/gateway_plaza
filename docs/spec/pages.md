# Pages

Part of the [Gateway Plaza spec](../SPEC.md). Decisions: [#69](../decisions/0069-notifications.md), [#82](../decisions/0082-commanders-pages.md).

- `/` — landing page, global dashboard preview, "Log an anonymous game"
- `/stats` — global dashboard, including the public player leaderboard
- `/commanders` — public commanders browser ([Commanders browser](global-dashboard.md#commanders-browser))
- `/commanders/[slug]` — one commander or pair: stats, tier, matchups
- `/submit` — anonymous game form
- `/login`
- `/onboarding` — choose display name and handle (first sign-in)
- `/privacy` — privacy policy
- `/me` — my profile, profile picture, account details (email, timezone), decks, stats, privacy and leaderboard settings, data export, delete account
- `/me/decks` — manage decks
- `/u/[handle]` — public profile (if public); Spirits have none
- `/groups` — my playgroups, create/join
- `/g/[id]` — playgroup overview (leaderboard, recent games)
- `/g/[id]/commanders` — the group's commanders, with players and timeline ([Playgroup commanders](stats.md#playgroup-commanders))
- `/g/[id]/commanders/[slug]` — one commander or pair within the group
- `/g/[id]/games/new` — log a game
- `/g/[id]/games/[gameId]` — game detail / edit, lock/unlock (admins)
- `/g/[id]/settings` — members, guests, claims, invite link, visibility, leaderboard threshold, archive/delete (admins)
- `/join/[code]` — accept an invite
- `/admin` — site admin: flagged anonymous games, notes search and edit
- `/dev/ui` — design system style guide (development only)
