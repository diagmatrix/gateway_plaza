# Decision 77: Archived by

- **Status:** Accepted
- **Sections:** [Playgroups](../spec/playgroups.md), [Data model](../spec/data-model.md)
- **Referenced by:** [#22](0022-data-model.md)

On account deletion, `archived_by` passes to the longest-standing remaining admin, else member; null only if no members remain (FK `ON DELETE SET NULL` as a backstop).
