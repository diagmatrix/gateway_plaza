# Licensing

Part of the [Gateway Plaza spec](../SPEC.md). Decisions: [#30](../decisions/0030-licence.md).

The app's source code is licensed under **GNU AGPL-3.0-or-later** (SPDX `AGPL-3.0-or-later`): users may also follow any later AGPL version published by the FSF. Keyrune's GPL-3.0-only parts stay under GPL-3.0; combining them is still allowed, they just can't move to a later version with the rest of the code.

- **Public repository** with the full source. Secrets live only in environment variables ([Tech stack](tech-stack.md)), never in the repo; `.env.example` lists the variable names with no values.
- **Source for network users (AGPL §13)**: the footer of the hosted app has a "Source code" link to the repository, pointing at the commit that is deployed (Vercel exposes the commit SHA at build time). Anyone who hosts a modified fork must offer their modified source the same way.
- **Licence files**: `LICENSE` (AGPL-3.0 text) at the root, and an SPDX header (`// SPDX-License-Identifier: AGPL-3.0-or-later`) in source files.
- **Dependencies**: AGPL-3.0 can include MIT, BSD, ISC, Apache-2.0, LGPL and GPL-3.0 code; OFL fonts are shipped alongside it. A **licence check in CI** fails the build on any dependency with an incompatible or unknown licence (e.g. GPL-2.0-only, proprietary or "no licence"), so a new package can't slip in unnoticed. The expected stack (Next.js, Drizzle, Better Auth, Base UI, Tailwind, Recharts, Zod, Motion) should be verified by that check, not assumed.
- **Third-party notices**: a generated `THIRD_PARTY_NOTICES` file (and a page linked from the footer) lists dependency licences, including Keyrune's OFL/GPL-3.0 parts and the fonts.
- **What the licence does not cover**: Magic: The Gathering names, symbols, card art, the Ravnica setting and the mana/set symbols are WotC property, used under the **Fan Content Policy**; Scryfall's data and images are used under **Scryfall's terms**. The AGPL grants no rights to any of them. The README states this, and that any fork must follow the Fan Content Policy too (free, non-commercial). The code licence lets others fork and even charge for the software, but the Magic content limits what a fork can actually do with it.
- **Contributions**: contributors sign off their commits with the **DCO** (Developer Certificate of Origin, `git commit -s`), checked in CI, confirming they have the right to submit their code under the project licence. No CLA, so the project can't later be relicensed without contributors' agreement, which is the intended effect of choosing AGPL.
