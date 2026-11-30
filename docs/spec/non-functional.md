# Non-functional

Part of the [Gateway Plaza spec](../SPEC.md). Decisions: [#17](../decisions/0017-game-date.md), [#43](../decisions/0043-sample-sizes.md).

- Mobile-first. Logging a 4-player game should take **under 60 seconds** on a phone.
- The global dashboard (including the player leaderboard) is cached and revalidated periodically (e.g. every 10 minutes) rather than computed on every request.
- Respect Scryfall's usage guidelines: use bulk data instead of per-request API calls (no exceptions), send a descriptive User-Agent, credit the artist wherever an art crop is shown, and credit Scryfall and Wizards of the Coast (Fan Content Policy) in the footer, next to the "Source code" and licence links ([Licensing](licensing.md)). The Ravnica theme, character and location names fall under the same Fan Content Policy: the app must stay free and non-commercial.
- Game dates are stored as plain dates (no timezone). Other timestamps are stored in UTC and shown in the viewer's timezone.
- Authorization is checked on the server for every mutation (playgroup membership, role, and game lock).
- Accessibility: keyboard-navigable forms, enough contrast, colour identity shown with labels and not colour alone, and pseudonyms marked by more than colour ([Privacy](privacy.md)).
