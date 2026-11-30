# Decision 81: Database roles

- **Status:** Accepted; refined by [#84](0084-deployment-and-migrations.md)
- **Sections:** [Tech stack](../spec/tech-stack.md)
- **Referenced by:** [#84](0084-deployment-and-migrations.md)

An owner role runs migrations; the app runs as a role with DML only and no `UPDATE` on `guest_claim_votes`.
