# Decks

Part of the [Gateway Plaza spec](../SPEC.md). Decisions: [#5](../decisions/0005-bracket.md), [#13](../decisions/0013-decks.md), [#36](../decisions/0036-commander-pair-order.md), [#55](../decisions/0055-deck-edits.md), [#56](../decisions/0056-generic-to-named-deck.md), [#58](../decisions/0058-commander-pairs.md), [#68](../decisions/0068-pairing-types.md).

- A deck belongs to a user and has:
  - **Commander** (required), picked with autocomplete from the local `commanders` table ([Card sync](card-sync.md)). Only cards that can legally be a commander are offered.
  - Optional **second commander**, only when the pairing is legal (Comprehensive Rules 702.124, as of November 2026):
    - **Partner**: any two cards with plain Partner.
    - **Partner with [name]**: only the named card, and only if it names this one back.
    - **Partner—[text]**: only another card with the **same** text. Known variants: *Friends forever* (Stranger Things Secret Lair; re-templated from "Friends forever" in January 2026), *Father & son* (God of War Secret Lair), *Survivors* (The Last of Us Secret Lair), *Character select* (Teenage Mutant Ninja Turtles Commander). New variants are recognised from the card text, with no code change.
    - **Choose a Background**: a creature with it plus a legendary Background enchantment. A Background can't be a commander on its own.
    - **Doctor's companion**: a card with it plus a legendary Time Lord Doctor creature with no other creature types.
    - Different variants never mix (plain Partner can't pair with Partner—Survivors, for example). A card with two pairing abilities (e.g. Amy Pond: Partner with Rory Williams and Doctor's companion) uses one of them per pair.
  - **Canonical pair order**: a pair is always stored and compared in one order, so the same two commanders are the same pair everywhere (generic decks, seats, stats). Partner, Partner with and every Partner—[text] variant: alphabetical by card name. Background pairs: the creature first, then the Background. Doctor's companion pairs: the Doctor first, then the companion.
  - **Precomputed pairs**: every legal pair is derived from the card data during the sync ([Card sync](card-sync.md)) and stored in canonical order in `commander_pairs`. Pickers and validation read from that table, so the rules live in one place.
  - Optional **name** and optional **link** (Moxfield, Archidekt, etc.). Both can be empty. The link is stored as-is and not parsed.
  - Color identity and card art come from Scryfall.
  - Optional bracket (1–5). This pre-fills the game's bracket ([Logging games](logging-games.md)).
- A user can have **several named or linked decks with the same commander** (e.g. two Atraxa builds).
- **Generic deck**: a deck with **neither a name nor a link** is the player's *generic deck* for that commander (or commander pair). It is **unique per player and commander(s)**: a player can't create a second one, and the form offers to open the existing one instead.
  - It collects **every generic seat** of that player with that commander: every game where the player played the commander without picking a named/linked deck, whether or not the generic deck row exists yet.
  - Creating the row is optional. It exists so the player can set a bracket for their generic games, archive it, or see it in their deck list. Without a row, the generic deck is still shown in the player's stats, built from the seats.
  - Its display label is the commander name(s).
- **Display label** for other decks: the deck's name if it has one, otherwise the host of the link (e.g. "Moxfield deck") followed by the commander name.
- Decks can be archived (hidden from pickers and suggestions, stats kept). Players **can't delete** decks; archiving is how a deck is removed. (Decks are only deleted with the account, [Privacy](privacy.md).)
- **Editing a deck**: the commander(s) can never be changed. The name and link can be changed, but once a deck has a name, the name can't be removed, only changed. A deck that has a name or link can never become a generic deck.
- **Turning a generic deck into a named deck**: when a player has no named or linked deck for a commander, they can give their generic deck for it a name (and link). Every generic seat of theirs with that commander moves to the new named deck. Later games without a deck start a new generic deck.
- **Generic seat**: a seat with a commander but no named/linked deck (`deck_id` empty). Members play a generic seat whenever no deck is picked ([Logging games](logging-games.md)). Generic seats count towards the player's generic deck for that commander, the player's stats and the commander's stats.
- Guests don't have decks, but the same idea applies in stats: a guest's games with a commander are grouped together.
