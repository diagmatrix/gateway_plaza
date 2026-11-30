# Stats

Part of the [Gateway Plaza spec](../SPEC.md). Decisions: [#3](../decisions/0003-pod-size.md), [#43](../decisions/0043-sample-sizes.md), [#44](../decisions/0044-playgroup-leaderboard-threshold.md), [#48](../decisions/0048-public-head-to-head.md), [#66](../decisions/0066-leaderboard-threshold-default.md), [#82](../decisions/0082-commanders-pages.md), [#83](../decisions/0083-commander-tiers.md).

**Counting rules:** a draw counts as a game played but as a win for nobody. Win rate = wins / games played, so draws lower it. Stats can be filtered by pod size, so 4-player numbers stay comparable. Generic seats count for the player's generic deck with that commander ([Decks](decks.md)).

**Sample sizes:** every average and rate is shown with the number of games (or recorded values) it is based on, so users can judge how reliable it is. Optional fields that weren't filled in are left out of the calculation and the count. The turn of a win is the game's turn count.

**Player (within a playgroup and overall):** games played, wins, draws, win rate, win rate when starting vs not, most-played decks/commanders, head-to-head record against other players.

**Head-to-head (A vs B)**, over games where both played. Spirits are left out: they can't be picked as A or B, and don't appear in anyone's head-to-head list.
- Games together, A's wins, B's wins.
- **Finished higher**: how often A placed better than B. Only games where both have a place count; ties count for neither.

**Deck** (named, linked or generic): games played, wins, win rate, average finishing place, average turn of win or elimination, win rate by turn-order seat.

**Playgroup:** leaderboard (wins, win rate with a minimum-games threshold set by the group's admins, never below 5), games over time, most-played commanders, starting-player advantage, average game length (turns/minutes). Spirits keep their seats in game lists, but are left out of the leaderboard ranking and head-to-head.

## Playgroup commanders
`/g/[id]/commanders` lists every commander (or pair) played in the group, using the shared commanders browser of [Commanders browser](global-dashboard.md#commanders-browser) over the group's games only. On top of what the global page shows, a member also sees:
- **Players**: who played that commander in the group, members and guests, with how many games each. Spirits appear as "Spirit".
- **Timeline**: the dates it was played, each marked as all wins, all losses or mixed, with the number of games that day.
- Tiers use the group's leaderboard threshold (see Playgroup above) as the minimum number of games, instead of the global N.

Where a group is public ([Privacy](privacy.md)), its commanders page follows the same visibility and pseudonym rules as the rest of its public pages.
