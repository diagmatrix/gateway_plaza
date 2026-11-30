# Privacy model

Part of the [Gateway Plaza spec](../SPEC.md). Decisions: [#4](../decisions/0004-account-deletion.md), [#18](../decisions/0018-account-deletion.md), [#20](../decisions/0020-private-names.md), [#25](../decisions/0025-private-playgroup-picture.md), [#47](../decisions/0047-private-groups-via-public-profiles.md), [#48](../decisions/0048-public-head-to-head.md), [#49](../decisions/0049-notes.md), [#51](../decisions/0051-data-export.md), [#52](../decisions/0052-notes-removal.md), [#65](../decisions/0065-notes-removal.md), [#67](../decisions/0067-guests-in-exports.md), [#75](../decisions/0075-hard-delete.md).

| Layer | Default | Who can change it | What becomes public |
|---|---|---|---|
| Global dashboard (commander totals) | Always public | Nobody | Totals only ([Global dashboard](global-dashboard.md)) |
| Public player leaderboard | **Off** | The player (requires a public profile) | Player's name, handle, picture, games and win rate ([Public player leaderboard](global-dashboard.md#public-player-leaderboard-opt-in)) |
| Player profile | **Private** | The player | Display name, picture, decks, overall stats, game history |
| Playgroup | **Private** | Group admins | Group name, leaderboard, game list, group stats |

**Ravnica pseudonyms for private players and playgroups:**
Where a private player or playgroup would show up on a public page, it is shown under a **Ravnica pseudonym** instead of its real name:
- Private **players** (and guests of private groups) get the name of a **Ravnica character** (e.g. "Niv-Mizzet", "Lavinia", "Krenko").
- Private **playgroups** get the name of a **Ravnica location** (e.g. "Tenth District", "Nivix", "Rix Maadi"). Their picture is the **card art of that location** (a card depicting it, such as a land or a spell set there), credited like any art crop.
- **Player picture**: a private player's picture is the **card art of their pseudonym character** (the art crop of that character's card, e.g. *Niv-Mizzet, Parun* for "Niv-Mizzet"), with the artist credited in the tooltip like any art crop ([Accounts & profile](accounts-and-profile.md)). Their real profile picture is never shown. Each entry in the character and location lists is mapped to one printing in the local `printings` table ([Card sync](card-sync.md)), so no API calls are needed.
- A pseudonym must never be mistaken for a real player or group: it is **not clickable**, uses a distinct muted colour **and** italics plus a mask icon (not colour alone, [Non-functional](non-functional.md)), and has a tooltip "Private player" / "Private playgroup".
- **Stable per page context, not across the site**: the pseudonym is derived from a keyed hash of (subject id, context id), where the context is the public playgroup or public profile being viewed. The same private player keeps the same pseudonym everywhere on one public group's pages (so a leaderboard and game list stay readable), but gets a different one on another group or profile, so pseudonyms can't be used to track someone across the site. Collisions within one context are resolved deterministically (next free name in the list).
- The character and location lists are curated in the codebase (Fan Content Policy applies, [Non-functional](non-functional.md)).
- Spirits are always shown as "Spirit", never with a pseudonym.

**How the layers combine:**
- On a **public playgroup's** pages, a member with a **private profile** appears under a Ravnica character pseudonym. Their commander and placement are still shown. Members of the group always see real names.
- On a **public profile**, games from **private playgroups** show the commander and result. The group appears under a Ravnica location pseudonym, and the opponents under character pseudonyms.
- Guests follow their playgroup's visibility.
- Everyone signed in can see everything inside the playgroups they belong to. Public pages render the same for every viewer: when a member of a private group opens one of that group's games from someone else's public profile, they are redirected to their own member view of the group instead.
- **Head-to-head on public profiles** only lists opponents whose profiles are public. Private players are left out, not pseudonymised.
- **Notes** are never shown outside the group's members ([Logging games](logging-games.md)).

**Account deletion ("Spirit"):**
- If nothing outside the user's own data points at the user row (no seats, no games they created, logged, edited or locked, no groups they founded, no claims they reviewed), the row is **hard-deleted** along with their own data, and nothing below applies.
- Otherwise the user row is **kept**, so the user's seats, created games and edits keep pointing at it. It is anonymized:
  - Display name becomes **"Spirit"**. The handle is cleared (handles are unique, so it can't be set to "spirit" for everyone; the reserved handle is never assigned).
  - Profile picture becomes the **Spirit token from Gatecrash Tokens** (`TGTC` #7), shown like any art crop with its artist credit.
  - Email is overwritten with a non-routable placeholder (`spirit-<id>@deleted.invalid`); timezone and all other personal fields are cleared; `deleted_at` is set; profile and leaderboard opt-in are turned off.
- Sessions, linked auth accounts (Google, magic link), memberships and pending guest claims are deleted. The person can't sign in to the Spirit; signing up again with the same email creates a new, unrelated account.
- **Decks are deleted.** Seats that used them keep their commander and become generic.
- Seats keep their commander, placement and result, so group and global stats stay correct. Wherever the user's name appeared on seats and as "edited by", "Spirit" is shown with the Spirit token picture. Games they logged are reassigned to the playgroup's creator ([Logging games](logging-games.md)). A group with several deleted users shows several "Spirit" entries.
- If they were a group's last admin, the longest-standing member is promoted. If they were its creator, the longest-standing admin becomes creator. If they archived it, `archived_by` passes to the longest-standing remaining admin, else member. If no members remain, the group is deleted.
- Game notes written by the user are part of the group's records and are kept.
- A deleted user can ask the site admin to remove notes that **directly call out their handle**, in games created or last modified **before** their account was deleted (a reused handle may belong to someone else afterwards). The site admin page has a tool to search and edit notes ([Anti-spam](anti-spam.md)).

## GDPR assessment of Spirit rows
*Not legal advice; a reasoned reading of the rules to check with a professional before launch.*

- **Is a Spirit still personal data?** Probably yes. Under GDPR Recital 26, data is anonymous only if nobody can identify the person by means "reasonably likely to be used". The EU Court of Justice (*EDPS v SRB*, C-413/23 P, 4 Sept 2025) said this depends on context and on who could realistically re-identify. Here, other members of the group know who sat in those games, and the Spirit row links all of the person's seats together. So, at least for the app operator, Spirit seats are best treated as **pseudonymised personal data**, not anonymous data. (The v0.3 design, with seats unlinked, had the same issue in a weaker form, because group members can still recognise individual games.)
- **Can we keep it after an erasure request?** Erasure (Art. 17) isn't absolute. Keeping a minimal record that other members rely on (their own game history and stats) can be justified as a **legitimate interest** (Art. 6(1)(f)), as long as what is kept is minimal and the person was told in advance. What's kept is minimal: commander, seat, placement, result and date, with no name, email, handle, picture or decks.
- **What the spec does to support this:**
  1. Everything that identifies the person directly is deleted or overwritten (see "Account deletion" above).
  2. The privacy policy states before sign-up that game results stay in the group's records as "Spirit" after deletion, and why.
  3. A short written **legitimate interest assessment** is kept with the privacy policy.
  4. Spirits never appear outside the groups they played in: no public profile, no leaderboard, no head-to-head.
  5. Free-text game notes can mention people by name. They are only visible to group members. Admins can edit notes, and a deleted user can ask the site admin to remove notes that directly call out their handle.
  6. The Spirit row keeps no link to the old email or auth accounts, so the operator can't tie a Spirit back to a real account either.
- **Remaining risk**: a regulator could still take the view that the person should have been fully erased. If that becomes a concern, the fallback is to turn the person's seats into unlinked seats (no `user_id`) and drop the Spirit row; stats stay correct either way.

**Data protection (GDPR):**
- Privacy policy page, linked from sign-in and the footer.
- Only essential cookies (the auth session). No analytics cookies, so no consent banner is needed. If analytics is added later, it must be cookie-free (e.g. Vercel Web Analytics) or ask for consent.
- **Data export**: `/me` offers a JSON download of the user's profile, decks, memberships and **every game they played in**. Other players in those games whose profiles are private are anonymised. Guests are exported as they are.
- **Account deletion**: self-service from `/me`, as described above. The confirmation screen repeats what is kept as "Spirit" ([GDPR assessment of Spirit rows](privacy.md#gdpr-assessment-of-spirit-rows)).
