# UI: Ravnica design system

Part of the [Gateway Plaza spec](../SPEC.md). Decisions: [#21](../decisions/0021-ui.md), [#28](../decisions/0028-mana-symbols.md), [#29](../decisions/0029-set-symbols.md).

The app should feel like **Ravnica, the city that covers a whole world**: towering gothic architecture, layered districts, spires and bridges, rather than a stock component kit. The theme draws on the **city**, not on guild branding: no guild symbols, guild colours or watermarks. Game symbols (mana and set symbols) are used where they carry information ([Mana and set symbols](design-system.md#mana-and-set-symbols)).

**Visual direction**
- **Architecture as framing**: pointed arches, buttresses, tracery and wrought-iron filigree as frame shapes for cards, panels and dialogs; a layered skyline silhouette of spires as the header and page background, deeper layers fading into haze.
- **Materials**: weathered stone and slate for surfaces, aged parchment for content areas (light theme), soot and night sky (dark theme), with brass, gilt and verdigris copper as accents.
- **Light**: lamplight and stained-glass glow as the highlight treatment (focus rings, active states, the winner of a game), over mostly muted, dusky surfaces.
- **Density**: the city is crowded and vertical; layouts can be rich and layered on desktop, but stay simple and fast on mobile (logging in under 60 seconds still rules, [Non-functional](non-functional.md)).
- **Colour identity** chips use the mana symbols ([Mana and set symbols](design-system.md#mana-and-set-symbols)) with text labels; these are generic game symbols, not guild branding.
- **Card art** (commanders, profile pictures, pseudonyms) is the main source of colour, framed by the architecture.

**Building blocks**
- **Behaviour from headless primitives**: [Base UI](https://base-ui.com) (MUI team, stable, v1.6 at the time of writing, and shadcn/ui's default primitive library since July 2026) provides accessible, unstyled dialogs, popovers, comboboxes, menus, tabs, etc. We get focus management, keyboard support and ARIA for free and own 100% of the styling. Radix UI is the alternative; Base UI is preferred because it's the more actively developed of the two.
- **Look from our own tokens**: Tailwind CSS v4's CSS-first `@theme` defines the design tokens (colours, fonts, radii, shadows, textures, frame shapes) as CSS variables, so components, charts and plain CSS share one source. Light and dark themes; every pairing checked against WCAG AA contrast.
- **Components live in the repo** (`components/ui`), written in the same "copy into your codebase" style as shadcn/ui. The shadcn CLI can still scaffold a primitive's wiring as a starting point, but every component is restyled to the Ravnica tokens; no default shadcn theme is shipped.
- **Ornament as SVG**: arches, filigree and the skyline are original SVG assets (drawn for this app, not traced from WotC art), used as masks, borders and backgrounds so they scale and theme with the tokens.
- **Motion**: CSS transitions by default; the Motion library (motion.dev) only if a specific interaction needs it. Respect `prefers-reduced-motion`.
- **Fonts**: a carved-stone display face for headings and a readable text face, both open-licensed and loaded with `next/font`. Candidates from Google Fonts: **Cinzel** (inscriptional capitals) or **Cormorant** for display, paired with a clean serif or sans for body text and numbers. WotC's own card fonts (e.g. Beleren) are not freely licensed and must not be used.
- **Art**: card art only via Scryfall, credited per [Accounts & profile](accounts-and-profile.md). No guild symbols; mana and set symbols per [Mana and set symbols](design-system.md#mana-and-set-symbols).
- A **style guide page** (dev only, e.g. `/dev/ui`) shows every token and component, so the theme can be reviewed in one place.

## Mana and set symbols
- **Mana symbols** (colour identity chips, commander details, outcome icons where useful) come from Scryfall's symbology: `GET https://api.scryfall.com/symbology` lists every symbol with an `svg_uri`.
  - A script (`pnpm symbols:sync`) downloads the SVGs into the repo (e.g. `public/symbols/mana/`) together with a small JSON manifest (symbol → file, English name). The files are **committed**, and the script is run when Scryfall adds symbols (new sets), not on every build. That keeps deploys independent of Scryfall being up. The build checks that every symbol the UI uses exists in the manifest.
  - Served as static files from our own domain, so no request to Scryfall at runtime.
  - Each symbol has an accessible name from the manifest (e.g. "Green") and is always paired with a text label in colour identity chips ([Non-functional](non-functional.md)).
  - Scryfall's docs don't state a licence for these SVGs. The symbols are WotC trademarks, used under the Fan Content Policy like the rest of the theme; credited in the footer with Scryfall.
- **Set symbols** (only if needed, e.g. in the profile picture picker): the **Keyrune** icon font by Andrew Gioia (npm `keyrune`, v3.19.0, released May 2026, actively maintained).
  - Licence: the **font files are SIL OFL 1.1** and its **CSS and SVG sources are GPL-3.0-only**. Both are compatible with the app's AGPL-3.0 licence ([Licensing](licensing.md); GPL-3.0 §13 explicitly allows combining with AGPL-3.0 code), so Keyrune is used as published: installed from npm, its stylesheet imported, font self-hosted through the build. Its files keep their own licences, listed in the third-party notices.
  - New sets appear in Keyrune some time after release, so the UI falls back to the set code as text when a glyph is missing.
