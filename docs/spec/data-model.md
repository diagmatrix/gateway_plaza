# Data model (Postgres)

Part of the [Gateway Plaza spec](../SPEC.md). Decisions: [#22](../decisions/0022-data-model.md), [#46](../decisions/0046-former-members.md), [#74](../decisions/0074-site-admins-and-bans.md), [#75](../decisions/0075-hard-delete.md), [#76](../decisions/0076-playgroup-founder.md), [#77](../decisions/0077-archived-by.md), [#79](../decisions/0079-no-database-triggers.md), [#80](../decisions/0080-deleted-playgroups.md).

> **Reviewed (US-01, 2026-11-24).** The full definition (types, keys, indexes and every named CHECK) is in `data-model.dbml` in the repository docs, which is the source of truth for names and types. The summary below follows it. There are no database triggers (decision [#79](../decisions/0079-no-database-triggers.md)): rules that span rows are enforced by the app and listed in the `.dbml` notes.

```
users              id (uuid), email (unique; Spirit: 'spirit-<id>@deleted.invalid'), email_verified,
                   display_name, image (always null), handle (unique on lower(handle), nullable),
                   avatar_printing_id → printings (nullable = default picture, Totally Lost GTC #54),
                   is_profile_public, is_leaderboard_public (only true if is_profile_public),
                   timezone, site_role ('user'|'admin'), is_banned, ban_reason, ban_expires_at,
                   created_at, updated_at, deleted_at (nullable; set = Spirit)
                   -- agreed in US-01; full definition and checks in data-model.dbml
  (+ Better Auth tables: sessions, accounts, verifications)

playgroups         id (uuid), name (4–50 chars: Unicode letters, digits, spaces, . _ -), description (nullable),
                   is_public, invite_code (unique, nullable; 10 URL-safe chars, null when disabled or archived),
                   creator_id → users (current creator; first the person who made it, transferable),
                   leaderboard_min_games (int, >= 5, default 5), archived_at (nullable), archived_by → users (nullable),
                   created_at, updated_at
                   -- agreed in US-01; full definition and checks in data-model.dbml

playgroup_members  playgroup_id → playgroups, user_id → users, role ('admin'|'member'),
                   joined_at (latest join; reset on rejoin), left_at (nullable; set = former member, cleared on rejoin),
                   created_at (first join), updated_at
                   PK (playgroup_id, user_id)
                   -- agreed in US-01; full definition and checks in data-model.dbml

guest_players      id (uuid), playgroup_id → playgroups, name (1–30 chars), claimed_by → users (nullable),
                   claimed_at (nullable), created_by → users (nullable; who added it), created_at, updated_at
                   UNIQUE (playgroup_id, lower(name)) WHERE claimed_by IS NULL
                   -- agreed in US-01; full definition and checks in data-model.dbml

guest_claims       id (uuid), playgroup_id, guest_id → guest_players (composite FK with playgroup_id), user_id → users,
                   status ('pending'|'public'|'approved'|'rejected'), reviewed_by, reviewed_at,
                   made_public_at, voting_ends_at, decided_at, decided_by,
                   decision_method ('admin'|'vote'|'override'|'voting_closed'|'archived'|'guest_claimed'),
                   created_at, updated_at
                   UNIQUE (guest_id, user_id); UNIQUE (playgroup_id, user_id) WHERE status IN ('pending','public','approved')
                   -- agreed in US-01; full definition and checks in data-model.dbml

notifications      id (uuid), user_id → users, type ('claim_created'|'claim_made_public'|'claim_decided'|'game_logged'),
                   guest_claim_id → guest_claims (nullable), game_id → games (nullable; exactly one subject),
                   created_at, read_at (nullable). No payload: text is built from the subject when shown.

guest_claim_votes  claim_id → guest_claims, user_id → users, is_accepted, created_at
                   PK (claim_id, user_id); votes can't be changed

cards              oracle_id (PK), scryfall_id (Scryfall's chosen printing), name, type_line,
                   color_identity (text[]), keywords (text[]), commander_legality, raw (jsonb),
                   source_hash, updated_at
                   (every card in Scryfall's Oracle Cards bulk file, see card-sync.md; images, artist and set come
                    from printings via scryfall_id; trigram + unaccent index on name for autocomplete)

printings          scryfall_id (PK), oracle_id (nullable), name, set_code, collector_number, lang,
                   layout, image_normal_url, image_art_crop_url, artist, source_hash, updated_at
                   UNIQUE (set_code, collector_number, lang)
                   (every printing in Scryfall's Default Cards bulk file, tokens included, see card-sync.md;
                    only the columns we need, no raw object, to keep storage small)
                   -- cards and printings are raw Scryfall data: no CHECK constraints

commanders         oracle_id (PK) → cards, has_partner, partner_with_oracle_id (nullable, no FK),
                   partner_variant (nullable; e.g. 'Friends forever'), can_choose_background, is_background,
                   is_doctor, is_doctors_companion, updated_at
                   (derived from cards, see card-sync.md; one column per pairing ability, a card can have several;
                    rows are never deleted: a card that disappears is kept and logged for review)

commander_pairs    first_id → commanders, second_id → commanders,
                   pairing_type ('partner'|'partner_with'|'partner_variant'|'background'|'doctor'), updated_at
                   PK (first_id, second_id); every legal pair, in canonical order (see decks.md), derived in the sync

decks              id (uuid), owner_id → users, commander_id → commanders, partner_id → commanders (nullable),
                   name (nullable; 1–60 chars, free text), url (nullable; any http(s) link), bracket (1–5, nullable),
                   archived_at (nullable), created_at, updated_at
                   FK (commander_id, partner_id) → commander_pairs: a pair must be legal and in canonical order (see decks.md)
                   -- several named/linked decks per (owner, commander) allowed
                   -- generic deck = name IS NULL AND url IS NULL; at most one per owner + commander(s):
                   --   UNIQUE NULLS NOT DISTINCT (owner_id, commander_id, partner_id) WHERE name IS NULL AND url IS NULL
                   -- colour identity is derived from cards, not stored
                   -- agreed in US-01; full definition and checks in data-model.dbml

games              id (uuid), playgroup_id → playgroups (nullable = anonymous), status ('completed'|'in_progress'),
                   played_date, is_draw, win_method (outcome method, nullable), turn_count (1–50), duration_minutes,
                   bracket (1–5), notes (nullable, ≤ 2000 chars, never on anonymous games),
                   locked_at, locked_by → users, created_by → users, logged_by → users (never changes),
                   updated_by → users, submitter_ip_hash (anonymous only), flag_reasons (text[]), flag_approved_at (flagged = reasons and not approved),
                   created_at, updated_at
                   -- no source column: anonymous = playgroup_id IS NULL
                   -- creator-seat rule applies while created_by = logged_by (no marker column)
                   -- agreed in US-01; full definition and checks in data-model.dbml

game_players       id (uuid), game_id → games, user_id → users (nullable), guest_id → guest_players (nullable),
                   deck_id (nullable = generic seat), commander_id → commanders, partner_id → commanders (nullable),
                   seat (1–8, nullable), is_starter, is_winner, placement (1–8, nullable), eliminated_turn (nullable),
                   eliminated_by (nullable), elimination_method (outcome method, nullable), created_at, updated_at
                   UNIQUE (game_id, user_id), UNIQUE (game_id, guest_id), UNIQUE (game_id, seat)
                   UNIQUE (game_id) WHERE is_starter; UNIQUE (game_id) WHERE is_winner   -- at most one each
                   FK (deck_id, user_id) → decks (id, owner_id) ON DELETE SET NULL (deck_id): the deck is the seated user's
                   FK (game_id, eliminated_by) → game_players (game_id, id) ON DELETE SET NULL (eliminated_by)
                   FK (commander_id, partner_id) → commander_pairs: legal pair in canonical order
                   -- at most one of user_id / guest_id; both null only for anonymous games
                   -- enforced in the app (game service, decision #79): 2–8 seats; exactly one starter
                   --   (seat 1 if seats are set); exactly one winner unless a draw, none if it is; winner placed
                   --   1 or null; nobody placed 1 in a draw; the logger has a seat while created_by = logged_by;
                   --   seat commanders match the deck's
```

## Delete behavior
An account is hard-deleted only when nothing outside the user's own data points at it; otherwise it becomes a Spirit ([Privacy](privacy.md), decision [#75](../decisions/0075-hard-delete.md)). The `RESTRICT` rules on `users` below are what decide between the two.

| Reference | On delete |
|---|---|
| `sessions`, `accounts`, `playgroup_members`, `decks`, `notifications`, `guest_claims.user_id`, `guest_claim_votes.user_id` → users | CASCADE (the user's own data) |
| `game_players.user_id`, `games.created_by` / `logged_by` / `updated_by` / `locked_by`, `playgroups.creator_id`, `guest_players.claimed_by` → users | RESTRICT (the user becomes a Spirit instead) |
| `playgroups.archived_by`, `guest_players.created_by`, `guest_claims.reviewed_by` / `decided_by` → users | SET NULL (`archived_by` is first handed to the longest-standing remaining admin, else member) |
| `game_players.deck_id` → decks | SET NULL (`deck_id` only; the seat becomes generic and keeps its user and commander) |
| `game_players.game_id`, `notifications.game_id` → games | CASCADE |
| `games.playgroup_id` → playgroups | RESTRICT (the app first turns the group's games into anonymous games, decision [#80](../decisions/0080-deleted-playgroups.md)) |
| `playgroup_members`, `guest_players` → playgroups | CASCADE |
| `guest_claims` → guest_players, `guest_claim_votes` and `notifications.guest_claim_id` → guest_claims | CASCADE |
| `game_players.guest_id` → guest_players | RESTRICT (a guest with games can't be deleted, only renamed or claimed) |
| `game_players.eliminated_by` → game_players | SET NULL (`eliminated_by` only) |
| `commanders`, `commander_pairs`, `decks`/`game_players` → commanders | RESTRICT (commanders are never deleted; the sync logs missing cards for review) |

On account deletion the app, in one transaction, hands over the user's group roles ([Playgroups](playgroups.md), [Privacy](privacy.md)), deletes their own data (cascades above), and then either deletes the user row or, if a `RESTRICT` reference remains, anonymizes it as a Spirit.

Commander and partner are stored on `game_players` even when a deck is linked, so generic seats, Spirit seats (whose decks are deleted) and anonymous seats all use the same stats queries.

A future `game_events` table (life changes, commander damage, eliminations with timestamps) will support live mode.
