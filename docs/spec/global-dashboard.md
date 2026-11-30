# Global dashboard (public)

Part of the [Gateway Plaza spec](../SPEC.md). Decisions: [#5](../decisions/0005-bracket.md), [#19](../decisions/0019-public-leaderboard.md), [#50](../decisions/0050-active-commanders.md), [#82](../decisions/0082-commanders-pages.md), [#83](../decisions/0083-commander-tiers.md).

Commander totals, built from **all games**: playgroup games plus anonymous ones.
- Total games, number of active commanders (commanders with at least one counted game)
- Most-played commanders, and win rate per commander (shown once a commander has at least N games, default 10)
- Color identity popularity and win rate
- Bracket distribution (from the game's bracket)
- Starting-player win rate, and draw rate
- Pod-size filter (default: all; 4-player highlighted)
- Filter: **"All games" / "Playgroup games only"**. Anonymous games are the less trusted source, so this lets visitors exclude them.

The commander totals never show player names, playgroup names, or individual games. Players and playgroups **cannot opt out** of being counted in them, because the data is anonymous totals.

## Public player leaderboard (opt-in)
- A separate section of the dashboard listing **top players by win rate** and **top players by total games**.
- Only players who **opt in** appear. The opt-in is a setting on `/me`, off by default, and only available while the player's profile is public ([Privacy](privacy.md)). Making the profile private again removes them from the leaderboard.
- Counted from the player's seats in playgroup games (all their groups, public or private). Anonymous games are never attributed to a player. Only totals are shown, never group names or individual games.
- Win rate ranking needs a minimum number of games (default 20). The pod-size filter applies.
- Each entry shows the player's profile picture, display name and handle, and links to their public profile.
- Guests and Spirits never appear.

## Commanders browser
`/commanders` is a public page listing every **active commander** (decision [#50](../decisions/0050-active-commanders.md)), built from the same games as the dashboard and with the same filters (pod size; "All games" / "Playgroup games only"). Flagged games are left out.
- **Summary**: number of active commanders, top colour identities, most-played commanders.
- **Browse**: search by name; colour identity filter (W, U, B, R, G, colourless) with **exact**, **at most** and **at least** modes; sort by name, games, wins, win rate or tier, ascending or descending. Filters, sort and page live in the URL so a view can be shared. Results are paginated on the server.
- **Entries**: a partner pair is one entry, in canonical order ([Decks](decks.md)), with a combined colour identity. Each entry shows the art crop(s) with artist credit, name(s), colour identity, wins / games, win rate and tier.
- **Tiers** (decision [#83](../decisions/0083-commander-tiers.md)): commanders with at least N games (the dashboard's threshold, default 10) are split into quartiles by win rate: **S**, **A**, **B**, **C**. Others are "Unranked". Next to the tier, the **delta** is the win rate minus the expected win rate, which is the average of 1 / pod size over the commander's games, so a 4-player-only commander is compared with 25% and a mix of pod sizes is compared fairly. Tiers are always shown with the label, never by colour alone.
- **Detail** `/commanders/[slug]`: colour identity, games, wins, draws, win rate, tier and delta, each with its count; links to Scryfall and EDHREC; and a **matchups** table against every opponent commander seen in the same games: games together, this commander won, the opponent won, neither won (another seat won, or a draw). Sortable and paginated. When the same commander sat on several seats (decision [#40](../decisions/0040-same-commander-twice.md)), the mirror counts as a matchup against itself, and a seat is never matched against itself.
- **Slug**: the card name lowercased, unaccented and joined with hyphens; a pair joins both slugs with `--` in canonical order. A pair in the other order redirects to the canonical URL.

Like the rest of the dashboard, it never shows player names, playgroup names or individual games, and is cached and revalidated periodically.
