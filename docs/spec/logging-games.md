# Logging a game (playgroup)

Part of the [Gateway Plaza spec](../SPEC.md). Decisions: [#1](../decisions/0001-draws.md), [#2](../decisions/0002-format.md), [#3](../decisions/0003-pod-size.md), [#5](../decisions/0005-bracket.md), [#7](../decisions/0007-bracket-pre-fill.md), [#10](../decisions/0010-win-condition-eliminations.md), [#13](../decisions/0013-decks.md), [#14](../decisions/0014-locked-games.md), [#17](../decisions/0017-game-date.md), [#23](../decisions/0023-who-logs-games.md), [#26](../decisions/0026-creators-seat.md), [#39](../decisions/0039-placements.md), [#40](../decisions/0040-same-commander-twice.md), [#41](../decisions/0041-editing-old-games.md), [#49](../decisions/0049-notes.md), [#64](../decisions/0064-game-creator-leaves.md), [#71](../decisions/0071-logged-by.md).

Mobile-first form, one screen where possible. Games can't be logged in an archived group ([Playgroups](playgroups.md)).

**Required**
- Playgroup (defaults to the last one used)
- **Date played** (date only, no time). Defaults to today in the logging user's timezone and can't be in the future.
- Players (2–8; free-for-all): a current member or guest, and for each one a **commander** (plus partner/background when legal). The same person can't take two seats. Several players **can** play the same commander in one game.
- **The logging member must be one of the players.** The form pre-fills their own seat and doesn't let them remove it. A member can't log a game they didn't play in. This applies to playgroup games only; anonymous submissions ([Anonymous submission](anonymous-submission.md)) are linked to nobody.
- **Result**: either one **winner** or **Draw / no winner**
- **Who started** (the player who took the first turn)

**Deck suggestion (members only)**
- After a seat's player and commander are filled in, if that player has any **non-archived named or linked** deck with the same commander (and the same second commander, if one is entered), those decks are offered as suggestions under the commander field.
- Picking a suggestion links the deck to the seat and fills in its second commander and bracket. Suggestions are never auto-picked, even if there is only one.
- If no deck is picked, the seat stays **generic** and counts towards the player's generic deck for that commander. If that generic deck row exists and has a bracket, it pre-fills the game bracket like any other deck.
- The suggestions are the seated player's decks, whoever is filling in the form.

**Optional**
- Turn order for every seat. If recorded, the starting player must be seat 1.
- Turn count
- Eliminations: who eliminated whom, on which turn, and how (**outcome method**, [Outcome methods](logging-games.md#outcome-methods))
- Finishing place for each player (filled in from eliminations when they're recorded). If a winner is recorded, they're place 1, or place is left empty. In a draw, nobody gets place 1; the players still in at the end share the best place. Players eliminated at the same time share a place and the next place is skipped (standard competition ranking: e.g. 1, 2, 3, 3 in a 4-player game, or 1, 2, 2, 4 if two are eliminated together while two remain).
- Win condition (**outcome method**, [Outcome methods](logging-games.md#outcome-methods))
- Game bracket (1–5). Pre-filled from the seats' decks: the highest bracket among the decks (named, linked or generic) that have one. The player can change it.
- Duration (minutes)
- Notes (free text). Notes are only ever shown to members of the group, even when the group is public.

**Ordering**: games on the same date are ordered by when they were logged (`created_at`).

**Editing:** the game's creator and group admins can edit or delete it, unless the game is locked ([Locked games](logging-games.md#locked-games)). While the game's creator is the person who logged it, their seat can't be removed by anyone, admins included, so every game includes the person who logged it. If the creator was entered by mistake, an admin deletes the game and it is logged again by someone who played.

**When the game's creator leaves:** if the person who logged a game leaves the group or deletes their account, the game's `created_by` becomes the playgroup's creator. From then on the creator-seat rule no longer applies to that game, because the playgroup creator may not have played in it. This also applies to games already reassigned when the playgroup creator changes. Every edit records an `updated_by` / `updated_at`.

**Who logged the game:** every game also keeps `logged_by`, the person who logged it, which never changes. The game page shows "logged by" from it:
- a current or former member: their name (the same as on their seats, [Playgroups](playgroups.md));
- a deleted account: "Spirit".

**Editing games with former members or archived decks:** when a game includes a former member or an archived deck, the creator and admins can keep those seats as they are or swap the member and deck. The form shows a warning on each such seat ("no longer in this playgroup", "archived deck").

## Outcome methods
One fixed list, used for both the win condition and elimination methods (no free text):
`combat`, `commander_damage`, `combo`, `alt_win`, `poison`, `mill`, `life_loss_other` (burn/drain), `conceded`, `other`.

## Locked games
- A playgroup admin can **lock** a game, and any admin can unlock it.
- A locked game can't be edited or deleted by any non-admin, **including its creator**. Admins can still edit and delete it.
- The game page shows a lock badge with who locked it and when. Non-admins see the edit/delete actions disabled with an explanation.
- System actions still apply to locked games: re-linking seats when a guest claim is approved, moving seats when a generic deck becomes a named deck, turning a former member's seats into a guest, reassigning `created_by` when a game's creator leaves, clearing deck links when an account is deleted, and turning a deleted user's seats into Spirit seats ([Privacy](privacy.md)).
