# Anonymous game submission (global pool)

Part of the [Gateway Plaza spec](../SPEC.md). Decisions: [#6](../decisions/0006-anonymous-notes.md), [#11](../decisions/0011-anonymous-duplicates.md), [#37](../decisions/0037-anonymous-players.md).

- Available from the home page to visitors **and signed-in users**.
- The game belongs to no playgroup and is linked to no user, even when a signed-in user submits it (`created_by` stays null). Players are entered **only as commanders** (no names are stored) and are shown as "Player 1", "Player 2", … "Player N". Eliminations refer to these seats.
- Required: the commanders (2–8), the result (winner or draw), who started, and the date played. Optional fields are the same as in 3.4, except there are **no notes**: anonymous submissions never store free text.
- These games feed the **global dashboard only**.
- **Anti-spam** (see [Anti-spam](anti-spam.md)).
