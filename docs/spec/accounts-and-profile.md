# Authentication & profile

Part of the [Gateway Plaza spec](../SPEC.md). Decisions: [#16](../decisions/0016-profile-picture.md), [#31](../decisions/0031-handles.md), [#32](../decisions/0032-handle-reuse.md), [#33](../decisions/0033-timezone.md), [#54](../decisions/0054-email-change.md).

- **Better Auth** with:
  - Google OAuth
  - Email magic link (transactional email via **Resend**)
- **Account linking**: Google and magic link sign-ins with the same verified email resolve to the same account (Better Auth account linking enabled, trusted provider: Google).
- **Onboarding**: on first sign-in the user picks a display name and a unique handle (pre-filled from Google when available; magic link users must enter one). Both are editable later. The handle `spirit` (any case) is reserved. The user's **timezone** is detected from the browser at onboarding and can be changed in the account details on `/me`.
- **Handle rules**: 8 to 20 characters. Allowed characters are letters and digits (`A–Z`, `a–z`, `0–9`) plus `.`, `_` and `-`. Handles are unique regardless of case. A handle pre-filled from Google is only a suggestion and must pass the same rules before it can be saved. A handle that is given up (changed, or cleared by account deletion) can be taken by anyone; old links to `/u/[handle]` then lead to the new owner.
- **Email change**: users can change their account email from the account details on `/me`. The new address must be verified before it takes effect.
- **Profile picture**: a card art from Scryfall, chosen by **printing**: the user enters a set code and a collector number (e.g. `GTC` + `54`).
  - **Default**: *Totally Lost* from Gatecrash (`GTC` #54). The Google profile photo is not used.
  - The **art crop** of the printing is shown (for double-faced cards, the front face). Scryfall's guidelines require the artist and copyright to be credited wherever an art crop is shown without the full card, so the profile page shows "Art: *card name* by *artist*" next to the picture, and a tooltip does the same on small avatars.
  - The printing is looked up in the local `printings` table ([Card sync](card-sync.md)); unknown printings are rejected. No Scryfall API call is made. The user row stores a reference to the printing (`avatar_printing_id`), so the image URL and artist stay current after each sync. The image itself is hotlinked from Scryfall's image servers, not re-hosted.
  - The picker autocompletes collector numbers once a set code is entered, and shows a live preview before saving.
  - Tokens are allowed (the Spirit picture, [Privacy](privacy.md), is a token printing).
