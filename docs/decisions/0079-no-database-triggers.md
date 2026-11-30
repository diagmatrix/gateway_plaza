# Decision 79: No database triggers

- **Status:** Accepted
- **Sections:** [Data model](../spec/data-model.md)
- **Referenced by:** [#22](0022-data-model.md)

The schema holds keys, foreign keys, unique indexes and named CHECKs only. Rules that span rows or tables are enforced by the app, in one transaction that locks the parent row, and covered by integration tests.
