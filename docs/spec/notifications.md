# Notifications

Part of the [Gateway Plaza spec](../SPEC.md). Decisions: [#60](../decisions/0060-notifications.md), [#69](../decisions/0069-notifications.md).

- **In-app only** (no email). Notifications are kept forever. Types:
  - A guest claim is made: the group's admins.
  - A claim goes public: every current member except the claimant.
  - A claim is decided, including an admin's rejection (with the deadline to make it public): the claimant.
  - A playgroup game is logged: every player in it except the person who logged it.
- A **badge in the header** shows the number of unread notifications and opens the **Notifications** section of `/me`.
