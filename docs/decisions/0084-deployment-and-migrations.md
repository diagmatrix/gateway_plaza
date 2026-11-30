# Decision 84: Deployment and migrations

- **Status:** Accepted
- **Sections:** [Tech stack](../spec/tech-stack.md)

Production migrations run as a CI job on `main` after every check, with the owner URL only in a GitHub environment; Vercel releases production only once CI and the migrations pass. Previews get a Neon branch each and may run as the owner role there. Refines [#81](0081-database-roles.md).
