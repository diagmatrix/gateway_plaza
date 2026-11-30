# Users & roles

Part of the [Gateway Plaza spec](../SPEC.md). Decisions: [#35](../decisions/0035-demoting-admins.md), [#61](../decisions/0061-creator-role.md), [#74](../decisions/0074-site-admins-and-bans.md).

| Role | Description |
|---|---|
| **Visitor** | Not signed in. Can view the global dashboard and any public profiles/playgroups. Can submit an anonymous game to the global pool. |
| **User** | Signed in. Owns a profile and decks. Can create/join playgroups. Can also submit anonymous games to the global pool ([Anonymous submission](anonymous-submission.md)). |
| **Playgroup member** | Can view everything in the group and log games they played in. Can edit/delete games they created, unless an admin has **locked** the game ([Locked games](logging-games.md#locked-games)). |
| **Playgroup admin** | Creator is the first admin. Can edit/delete any game in the group (locked or not), lock and unlock games, manage members, guests, invites and the group's visibility, and promote other admins. |
| **Guest player** | A name inside a playgroup with no account (e.g. "Pablo"). Appears in games and stats. Can be claimed by a user ([Playgroups](playgroups.md)). |
| **Spirit** | What remains of a deleted account ([Privacy](privacy.md)). Keeps its seats in past games, holds no personal data, and can't sign in. |

A user can be in any number of playgroups.
