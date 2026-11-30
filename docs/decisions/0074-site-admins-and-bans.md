# Decision 74: Site admins and bans

- **Status:** Accepted
- **Sections:** [Roles](../spec/roles.md), [Data model](../spec/data-model.md)
- **Referenced by:** [#22](0022-data-model.md)

Better Auth's admin plugin: `users.site_role` (`user`/`admin`, one role only). Bans are "Later" ([Scope](../spec/scope.md)). Its remove-user, impersonate and set-password permissions are disabled. Admins are made with a `just` recipe, not an env var.
