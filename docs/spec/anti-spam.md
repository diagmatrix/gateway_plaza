# Anti-spam for anonymous submissions

Part of the [Gateway Plaza spec](../SPEC.md). Decisions: [#11](../decisions/0011-anonymous-duplicates.md), [#57](../decisions/0057-soft-checks.md).

1. **Bot check**: Cloudflare Turnstile (or Vercel BotID) on the anonymous form.
2. **Rate limiting**: per IP hash, e.g. 5 submissions/hour and 20/day (Upstash Redis via the Vercel Marketplace).
3. **Validation**: commanders must exist in the `commanders` table, with legal pairings. 2–8 players, exactly one starter, exactly one winner or a draw, placement rules from [Logging games](logging-games.md), turn count between 1 and 50, no future dates, and no free-text fields.
4. **Duplicate detection**: identical submissions (same commanders, winner and date) from the same IP hash within 24 hours are **flagged** (step 5), not rejected, since a group can play the same matchup twice in one night.
5. **Flagging**: games that fail a soft check are stored with the reasons in `flag_reasons` (non-empty = flagged), and left out of global stats until a site admin reviews them. Approving sets `flag_approved_at` and keeps the reasons. Soft checks never reject. The checks are:
   - **Burst**: more than 3 submissions from one IP hash within 15 minutes.
   - **Early win**: a win on turn 1–3 that isn't a `combo` or `alt_win`.
   - **Same commander**: every seat plays the same commander.
   - **Short game**: a duration under 10 minutes with 4 or more players.
   - **Duplicate**: step 4.
6. **Privacy**: only a salted hash of the IP is stored, never the raw IP.

A minimal **site-admin** page (reserved to users with `site_role = 'admin'`) to review flagged games and delete spam, and to search and edit game notes when a deleted user asks for a note that calls out their handle to be removed ([Privacy](privacy.md)).

The site admin page shows each flagged game's reasons.
