# Decision 27: Card storage fallback

- **Status:** Accepted
- **Sections:** [Card sync](../spec/card-sync.md)

If storage becomes a problem, switch `printings` to a lazy cache: fetched from Scryfall on first use and stored, never fetched twice.
