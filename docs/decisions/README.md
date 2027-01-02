# Decisions

Part of the [Gateway Plaza spec](../SPEC.md). Every design decision has its own file, named by its number, so "decision #84" is [`0084-deployment-and-migrations.md`](0084-deployment-and-migrations.md).

- Numbers never change and are never reused. The next decision takes the next number.
- A decision that replaces another doesn't delete it: the old file's status becomes *Superseded by #N* (or *Accepted; refined by #N* when only part of it changes), and the new file says what it replaces.
- Each file links the spec sections it affects. Those sections say what the product does; the decision records what was chosen.
- When and why a decision changed is in the git history.

| # | Topic | Status | Sections |
|---|---|---|---|
| [1](0001-draws.md) | Draws | Accepted | [Logging games](../spec/logging-games.md) |
| [2](0002-format.md) | Format | Accepted | [Scope](../spec/scope.md), [Logging games](../spec/logging-games.md) |
| [3](0003-pod-size.md) | Pod size | Accepted | [Logging games](../spec/logging-games.md), [Stats](../spec/stats.md) |
| [4](0004-account-deletion.md) | Account deletion | Superseded by [#18](0018-account-deletion.md) | [Privacy](../spec/privacy.md) |
| [5](0005-bracket.md) | Bracket | Accepted | [Decks](../spec/decks.md), [Logging games](../spec/logging-games.md), [Global dashboard](../spec/global-dashboard.md) |
| [6](0006-anonymous-notes.md) | Anonymous notes | Accepted | [Anonymous submission](../spec/anonymous-submission.md) |
| [7](0007-bracket-pre-fill.md) | Bracket pre-fill | Accepted | [Logging games](../spec/logging-games.md) |
| [8](0008-empty-playgroup.md) | Empty playgroup | Accepted | [Playgroups](../spec/playgroups.md) |
| [9](0009-guest-claim-conflicts.md) | Guest claim conflicts | Superseded by [#15](0015-guest-claims.md) | [Playgroups](../spec/playgroups.md) |
| [10](0010-win-condition-eliminations.md) | Win condition / eliminations | Accepted | [Outcome methods](../spec/logging-games.md#outcome-methods) |
| [11](0011-anonymous-duplicates.md) | Anonymous duplicates | Accepted | [Anonymous submission](../spec/anonymous-submission.md), [Anti-spam](../spec/anti-spam.md) |
| [12](0012-card-data.md) | Card data | Accepted | [Card sync](../spec/card-sync.md) |
| [13](0013-decks.md) | Decks | Accepted | [Decks](../spec/decks.md), [Logging games](../spec/logging-games.md) |
| [14](0014-locked-games.md) | Locked games | Accepted | [Locked games](../spec/logging-games.md#locked-games) |
| [15](0015-guest-claims.md) | Guest claims | Accepted; supersedes [#9](0009-guest-claim-conflicts.md) | [Playgroups](../spec/playgroups.md) |
| [16](0016-profile-picture.md) | Profile picture | Accepted | [Accounts & profile](../spec/accounts-and-profile.md), [Card sync](../spec/card-sync.md) |
| [17](0017-game-date.md) | Game date | Accepted | [Logging games](../spec/logging-games.md), [Non-functional](../spec/non-functional.md) |
| [18](0018-account-deletion.md) | Account deletion | Accepted; supersedes [#4](0004-account-deletion.md) | [Privacy](../spec/privacy.md), [GDPR assessment of Spirit rows](../spec/privacy.md#gdpr-assessment-of-spirit-rows) |
| [19](0019-public-leaderboard.md) | Public leaderboard | Accepted | [Public player leaderboard](../spec/global-dashboard.md#public-player-leaderboard-opt-in) |
| [20](0020-private-names.md) | Private names | Accepted | [Privacy](../spec/privacy.md) |
| [21](0021-ui.md) | UI | Accepted | [Design system](../spec/design-system.md) |
| [22](0022-data-model.md) | Data model | Accepted | [Data model](../spec/data-model.md) |
| [23](0023-who-logs-games.md) | Who logs games | Accepted | [Logging games](../spec/logging-games.md) |
| [24](0024-card-sync.md) | Card sync | Accepted | [Card sync](../spec/card-sync.md) |
| [25](0025-private-playgroup-picture.md) | Private playgroup picture | Accepted | [Privacy](../spec/privacy.md) |
| [26](0026-creators-seat.md) | Creator's seat | Accepted; refined by [#64](0064-game-creator-leaves.md) | [Logging games](../spec/logging-games.md) |
| [27](0027-card-storage-fallback.md) | Card storage fallback | Accepted | [Card sync](../spec/card-sync.md) |
| [28](0028-mana-symbols.md) | Mana symbols | Accepted | [Mana and set symbols](../spec/design-system.md#mana-and-set-symbols) |
| [29](0029-set-symbols.md) | Set symbols | Accepted | [Mana and set symbols](../spec/design-system.md#mana-and-set-symbols) |
| [30](0030-licence.md) | Licence | Accepted | [Licensing](../spec/licensing.md) |
| [31](0031-handles.md) | Handles | Accepted | [Accounts & profile](../spec/accounts-and-profile.md) |
| [32](0032-handle-reuse.md) | Handle reuse | Accepted | [Accounts & profile](../spec/accounts-and-profile.md) |
| [33](0033-timezone.md) | Timezone | Accepted | [Accounts & profile](../spec/accounts-and-profile.md) |
| [34](0034-last-admin-leaves.md) | Last admin leaves | Accepted | [Playgroups](../spec/playgroups.md) |
| [35](0035-demoting-admins.md) | Demoting admins | Accepted; second half superseded by [#61](0061-creator-role.md) | [Roles](../spec/roles.md), [Playgroups](../spec/playgroups.md) |
| [36](0036-commander-pair-order.md) | Commander pair order | Accepted | [Decks](../spec/decks.md) |
| [37](0037-anonymous-players.md) | Anonymous players | Accepted | [Anonymous submission](../spec/anonymous-submission.md) |
| [38](0038-deleting-archiving-groups.md) | Deleting / archiving groups | Accepted | [Playgroups](../spec/playgroups.md) |
| [39](0039-placements.md) | Placements | Accepted | [Logging games](../spec/logging-games.md) |
| [40](0040-same-commander-twice.md) | Same commander twice | Accepted | [Logging games](../spec/logging-games.md) |
| [41](0041-editing-old-games.md) | Editing old games | Accepted | [Logging games](../spec/logging-games.md) |
| [42](0042-guest-claims.md) | Guest claims | Accepted | [Playgroups](../spec/playgroups.md) |
| [43](0043-sample-sizes.md) | Sample sizes | Accepted | [Stats](../spec/stats.md), [Non-functional](../spec/non-functional.md) |
| [44](0044-playgroup-leaderboard-threshold.md) | Playgroup leaderboard threshold | Accepted | [Stats](../spec/stats.md) |
| [45](0045-invite-codes.md) | Invite codes | Accepted | [Playgroups](../spec/playgroups.md) |
| [46](0046-former-members.md) | Former members | Accepted | [Playgroups](../spec/playgroups.md), [Data model](../spec/data-model.md) |
| [47](0047-private-groups-via-public-profiles.md) | Private groups via public profiles | Accepted | [Privacy](../spec/privacy.md) |
| [48](0048-public-head-to-head.md) | Public head-to-head | Accepted | [Stats](../spec/stats.md), [Privacy](../spec/privacy.md) |
| [49](0049-notes.md) | Notes | Accepted | [Logging games](../spec/logging-games.md), [Privacy](../spec/privacy.md) |
| [50](0050-active-commanders.md) | Active commanders | Accepted | [Global dashboard](../spec/global-dashboard.md), [Commanders browser](../spec/global-dashboard.md#commanders-browser) |
| [51](0051-data-export.md) | Data export | Accepted | [Privacy](../spec/privacy.md) |
| [52](0052-notes-removal.md) | Notes removal | Accepted | [Privacy](../spec/privacy.md), [GDPR assessment of Spirit rows](../spec/privacy.md#gdpr-assessment-of-spirit-rows) |
| [53](0053-launch.md) | Launch | Accepted | [Milestones](../spec/milestones.md) |
| [54](0054-email-change.md) | Email change | Accepted | [Accounts & profile](../spec/accounts-and-profile.md) |
| [55](0055-deck-edits.md) | Deck edits | Accepted | [Decks](../spec/decks.md) |
| [56](0056-generic-to-named-deck.md) | Generic → named deck | Accepted | [Decks](../spec/decks.md) |
| [57](0057-soft-checks.md) | Soft checks | Accepted | [Anti-spam](../spec/anti-spam.md) |
| [58](0058-commander-pairs.md) | Commander pairs | Accepted; refined by [#68](0068-pairing-types.md) | [Decks](../spec/decks.md), [Card sync](../spec/card-sync.md) |
| [59](0059-public-claims.md) | Public claims | Accepted | [Playgroups](../spec/playgroups.md) |
| [60](0060-notifications.md) | Notifications | Accepted | [Notifications](../spec/notifications.md) |
| [61](0061-creator-role.md) | Creator role | Accepted | [Roles](../spec/roles.md), [Playgroups](../spec/playgroups.md) |
| [62](0062-archiving.md) | Archiving | Accepted | [Playgroups](../spec/playgroups.md) |
| [63](0063-former-member-to-guest.md) | Former member → guest | Accepted | [Playgroups](../spec/playgroups.md) |
| [64](0064-game-creator-leaves.md) | Game creator leaves | Accepted | [Logging games](../spec/logging-games.md) |
| [65](0065-notes-removal.md) | Notes removal | Accepted | [Privacy](../spec/privacy.md), [GDPR assessment of Spirit rows](../spec/privacy.md#gdpr-assessment-of-spirit-rows) |
| [66](0066-leaderboard-threshold-default.md) | Leaderboard threshold default | Accepted | [Stats](../spec/stats.md) |
| [67](0067-guests-in-exports.md) | Guests in exports | Accepted | [Privacy](../spec/privacy.md) |
| [68](0068-pairing-types.md) | Pairing types | Accepted | [Decks](../spec/decks.md), [Card sync](../spec/card-sync.md) |
| [69](0069-notifications.md) | Notifications | Accepted | [Notifications](../spec/notifications.md), [Pages](../spec/pages.md) |
| [70](0070-creator-succession-on-deletion.md) | Creator succession on deletion | Accepted | [Playgroups](../spec/playgroups.md) |
| [71](0071-logged-by.md) | Logged by | Accepted | [Logging games](../spec/logging-games.md) |
| [72](0072-milestone-0.md) | Milestone 0 | Accepted | [Milestones](../spec/milestones.md) |
| [73](0073-agent-skills.md) | Agent skills | Accepted | [Milestones](../spec/milestones.md) |
| [74](0074-site-admins-and-bans.md) | Site admins and bans | Accepted | [Roles](../spec/roles.md), [Data model](../spec/data-model.md) |
| [75](0075-hard-delete.md) | Hard delete | Accepted | [Privacy](../spec/privacy.md), [Delete behavior](../spec/data-model.md#delete-behavior) |
| [76](0076-playgroup-founder.md) | Playgroup founder | Accepted | [Data model](../spec/data-model.md) |
| [77](0077-archived-by.md) | Archived by | Accepted | [Playgroups](../spec/playgroups.md), [Data model](../spec/data-model.md) |
| [78](0078-rejoining.md) | Rejoining | Accepted | [Playgroups](../spec/playgroups.md) |
| [79](0079-no-database-triggers.md) | No database triggers | Accepted | [Data model](../spec/data-model.md) |
| [80](0080-deleted-playgroups.md) | Deleted playgroups | Accepted | [Playgroups](../spec/playgroups.md), [Delete behavior](../spec/data-model.md#delete-behavior) |
| [81](0081-database-roles.md) | Database roles | Accepted; refined by [#84](0084-deployment-and-migrations.md) | [Tech stack](../spec/tech-stack.md) |
| [82](0082-commanders-pages.md) | Commanders pages | Accepted | [Playgroup commanders](../spec/stats.md#playgroup-commanders), [Commanders browser](../spec/global-dashboard.md#commanders-browser), [Pages](../spec/pages.md) |
| [83](0083-commander-tiers.md) | Commander tiers | Accepted | [Playgroup commanders](../spec/stats.md#playgroup-commanders), [Commanders browser](../spec/global-dashboard.md#commanders-browser) |
| [84](0084-deployment-and-migrations.md) | Deployment and migrations | Accepted | [Tech stack](../spec/tech-stack.md) |
| [85](0085-spec-layout.md) | Spec layout | Accepted | [Spec layout](../SPEC.md) |
| [86](0086-code-comments.md) | Code comments | Accepted | [Tech stack](../spec/tech-stack.md) |
| [87](0087-lint-and-format.md) | Lint and format tools | Accepted | [Tech stack](../spec/tech-stack.md) |

## Open questions

None right now.

## Template

```markdown
# Decision N: Short topic

- **Status:** Accepted
- **Sections:** [Section name](../spec/section-file.md)

The decision in one or two sentences.
```
