# Main Pages Design Audit & Zero-Speed-Impact Suggestions

**Initial audit:** Prior to 2026-12-27  
**Previous re-audit:** 2026-12-27  
**Latest re-audit date:** 2026-12-30 (verified against live source files; no app code changed in this re-audit)  
**Pages reviewed:** `/` (`HomePage.tsx` + `SmartDropZone.tsx`, `HomeToolSection.tsx`, `homeConfig.ts`, `HomePrivacySection.tsx`, `HomeFaqSection.tsx`), `/pdf` (`PdfToolsPage.tsx`), `/convert` (`ConvertToolsPage.tsx`), `/image` (`ImageToolsPage.tsx`), `/qr` (`UtilitiesPage.tsx`), `/utilities` (`MoreToolsPage.tsx`), `/private` (`PrivacyToolsPage.tsx`), `/developer` (`DeveloperToolsPage.tsx`), plus shared shell (`App.tsx`, `Navbar.tsx`, `SiteFooter.tsx`, `HubPageLayout.tsx`, `HubHighlightStrip.tsx`, `RelatedSectionsPanel.tsx`, `ToolGroupList.tsx`, `src/styles/tokens.css`).

> **Performance rule:** Every remaining suggestion adds **zero** new npm packages, **zero** new fonts, **zero** runtime images, and **zero** scroll/animation JS. Everything uses existing CSS tokens in `src/styles/tokens.css`, Tailwind utilities, and already-bundled `lucide-react` icons.

---

## 1. Visual Mockups

Mockups in `/docs/` (illustrative card subtitles in AI-rendered mockups are placeholders; use real app copy from `src/i18n/dicts/{en,hi,mr}/` when implementing):

- **Hub jump bars (`/pdf`, `/image`) & info strips (`/qr`, `/private`):** `./hub-jump-bars-and-info-strips.jpg`
- **Homepage tablet grid fix (`/`):** `./homepage-tablet-grid-fix.jpg` *(implemented)*
- **Subtle hover states spec:** `./homepage-hover-states.jpg` *(implemented)*
- **Earlier baseline mockups:** `./images/home-redesign-mockup.jpg`, `./images/pdf-hub-redesign-mockup.jpg`, `./images/qr-hub-responsive-mockup.jpg`, `./images/homepage-improvements-comparison.jpg`

---

## 2. Shared Issues Status

### A. Global footer across all pages (`src/App.tsx:256`, `src/components/SiteFooter.tsx`) — **Done**
- Rendered globally in `src/App.tsx` with `flex min-h-dvh flex-col` and `<main className="flex-1">`.
- Localized `Privacy Tools` label uses `t('nav.private')`.
- **Re-audit improvement verified:** Footer links now have `inline-flex min-h-[44px] items-center sm:min-h-0` for comfortable mobile tap targets, and the horizontal layout switches at `lg:flex-row` (so 11 footer items don't crowd the brand on `640px–1023px` tablets in Hindi/Marathi).

### B. Hover feedback (`Navbar.tsx`, `ToolGroupList.tsx`, `HomePage.tsx`) — **Done**
- **Done:** Inactive desktop nav links (`Navbar.tsx:96–101`) use `text-[var(--color-text-muted)] hover:text-[var(--color-text)]`; tool cards (`ToolGroupList.tsx:50,85`), category tiles (`HomePage.tsx`), and the secondary hero button have subtle accent border/background/shadow/chevron hover transitions.
- **Newly verified done (2026-12-30):** Both the navbar **Search** button (`Navbar.tsx:135`) and the **mobile menu** button (`Navbar.tsx:155`) now include `hover:bg-[var(--color-bg)]`.

### C. Tool card visual anchors & group counts (`ToolGroupList.tsx`) — **Done**
- All cards render a `32×32` rounded-square soft-accent `lucide-react` icon badge (`src/components/toolIcons.ts`) and group headings display `· N` tool counts.

### D. Consistent hub layout & "Related tool sections" panel (`HubPageLayout.tsx`, `RelatedSectionsPanel.tsx`) — **Done**
- All **7 hubs** now use shared `HubPageLayout.tsx` (`md:grid-cols-[minmax(0,1fr)_20rem] lg:grid-cols-[minmax(0,1fr)_23rem]`) and `RelatedSectionsPanel.tsx` with localized `en`/`hi`/`mr` cross-links defined in `src/lib/hubSeo.ts`:
  - `/pdf` → `/convert`, `/private`
  - `/convert` → `/pdf`, `/image`
  - `/image` → `/convert`, `/qr`
  - `/qr` → `/image`, `/utilities`
  - `/utilities` → `/developer`, `/private`
  - `/developer` → `/utilities`, `/private`
  - `/private` → `/developer`, `/pdf`

### E. Accessibility — Skip link (`src/App.tsx:251`, `src/components/Navbar.tsx:50`) — **Done**
- Added a localized `sr-only focus:not-sr-only` `"Skip to main content"` link (`nav.skipToContent` in `en`/`hi`/`mr`) before `<header>` and set `id="main" tabIndex={-1}` on `<main>`. Invisible during normal browsing; appears top-left only on keyboard Tab focus.

### F. Hub card grid breakpoint balance (`ToolGroupList.tsx:31–33`) — **Partial**
- **Done on `/`:** `pairedOnDesktop` grids now use `sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-2` (**0 empty slots at every breakpoint** on the homepage).
- **Still open on hubs:** Non-paired hub grids (`ToolGroupList.tsx:33`) use `sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4`, which leaves trailing empty slots on some group counts (e.g., `Edit (5)`, `Privacy (2)`, `To PDF (4)`, `Utilities (5)` on 3-col tablet; `From PDF (6)`, `QR Tools (6)`, `Developer (6)`, `Utilities (5)` on 4-col desktop). Because hub group sizes are inherent to each category (5, 6, 7, 8), this is lower priority than the homepage paired sections.

---

## 3. Page-by-Page Status & Remaining Suggestions

### `/` — Home (`src/components/HomePage.tsx` — 303 lines) — **Done**
- Further modularized since 2026-12-27 (`HomePage.tsx` down from 384 → **303 lines**, SmartDrop extracted to `src/features/smartdrop/SmartDropZone.tsx` — 305 lines), alongside `HomeToolSection.tsx` (81 lines), `homeConfig.ts` (84 lines), `HomePrivacySection.tsx` (119 lines), and `HomeFaqSection.tsx` (47 lines).
- SmartDrop copy now uses `"Start with SmartDrop"` and `"Drag files or a folder, paste with Ctrl+V, or choose from your device."`, and the entire dashed area opens the file picker.
- Quick Start rows show `t(item.labelKey)` + `t(item.hintKey)`, 7-tile category strip is balanced across breakpoints with localized `aria-label`, paired tool sections have **0 empty slots** at every breakpoint, `Home intro` includes a localized `/guides` link reusing `footer.guides`, and both privacy columns own separate `<section>` landmarks.
- **Note on SmartDrop follow-up UX:** After files are added, SmartDrop opens a modal dialog (`ToolPickerDialog.tsx` — 536 lines). Consider replacing the pop-up with an in-flow panel or drawer if mobile/desktop ergonomics feel crowded.
- **No other pending items** except real browser visual QA (below).

### `/pdf` — PDF Tools (`src/features/pdf/PdfToolsPage.tsx`) — **Layout Done / Jump Bar Open**
- Renders 6 groups (`PDF_GROUPS` + `CONVERT_GROUPS`): `Organize (8)`, `Edit (5)`, `Secure (6)`, `Optimize (1)`, `To PDF (4)`, `From PDF (6)` (**30 cards total**).
- Already uses `HubPageLayout`, `ToolGroupList` (with icon badges + counts), and global `SiteFooter`.
- **Remaining:**
  - Add a text-only **in-page anchor jump bar** directly below the header (`Organize · Edit · Secure · Optimize · To PDF · From PDF`) using `href="#group-..."` (0 JS). Reference: `./hub-jump-bars-and-info-strips.jpg`.
  - Add `id="group-..."` + `scroll-mt-[72px]` on group headings in `ToolGroupList.tsx` so the sticky navbar (`--nav-height: 56px`) does not cover jumped headings.

### `/convert` — Convert Files (`src/components/ConvertToolsPage.tsx`) — **Done**
- Uses `HubPageLayout`, `RelatedSectionsPanel` (`/pdf`, `/image`), `ToolGroupList`, and `showGroupPrefix={{ Convert: imagePrefix }}` (`Image` / `फ़ोटो` / `फोटो`) separating PDF conversion (10 tools) from `Image · Convert` (4 tools; 14 cross-listed total via `isConvertHubTool`).
- **Newly verified done (2026-12-30):** Top hairline divider (`border-t border-[var(--color-border)] pt-[var(--space-8)]` at `ConvertToolsPage.tsx:38`) is in place before the `Image · Convert` block.
- *(Note: `HEIC, AVIF & SVG to JPG/PNG` at `/image/heic-converter` is in the `Image` → `Convert` group, and is intentionally or currently excluded from `isConvertHubTool`.)*

### `/image` — Image Tools (`src/features/image/ImageToolsPage.tsx`) — **Layout Done / Optional Jump Bar Open**
- Renders 4 groups: `Compress & Resize (2)`, `Convert (5)`, `Edit (7)`, `Privacy (2)` (**16 cards total**).
- Already uses `HubPageLayout`, `RelatedSectionsPanel` (`/convert`, `/qr`), `ToolGroupList`, and global `SiteFooter`.
- **Optional remaining:** Reuse the same anchor jump bar (`Compress & Resize · Convert · Edit · Privacy`) once added for `/pdf`. Reference: `./hub-jump-bars-and-info-strips.jpg`.

### `/qr` — QR Tools (`src/components/UtilitiesPage.tsx`) — **Done**
- Renders 1 group: `QR Tools (6)`.
- Uses `HubPageLayout`, `RelatedSectionsPanel` (`/image`, `/utilities`), `ToolGroupList`, and global `SiteFooter`.
- **Newly verified done (2026-12-30):** Renders `<HubHighlightStrip icon={QrCode} text={t('hubStrip.qr')} />` (`UtilitiesPage.tsx:20`): *"Static codes, no tracking links · Test UPI with ₹1 first · Works offline after you open each tool once"*.
- *(Housekeeping note: `UtilitiesPage.tsx` serves `/qr`, while `MoreToolsPage.tsx` serves `/utilities`.)*

### `/private` — Privacy Tools (`src/components/PrivacyToolsPage.tsx`) — **Done**
- Renders 1 group: `Privacy Tools (5)`.
- Uses `HubPageLayout`, `RelatedSectionsPanel` (`/developer`, `/pdf`), `ToolGroupList`, and global `SiteFooter`.
- **Newly verified done (2026-12-30):** Renders `<HubHighlightStrip icon={ShieldCheck} text={t('hubStrip.private')} />` (`PrivacyToolsPage.tsx:20`): *"Your files never leave your device · AES-256 encryption in your browser · Passwords are never saved"*.

### `/utilities` — More Tools (`src/components/MoreToolsPage.tsx`) — **Done**
- Renders 1 group: `Utilities (5)` *(grew from 4 with `Edit ZIP Online` at `/utilities/zip-editor`)* via `HubPageLayout`, `RelatedSectionsPanel` (`/developer`, `/private`), `ToolGroupList`, and global `SiteFooter`.

### `/developer` — Developer Tools (`src/components/DeveloperToolsPage.tsx`) — **Layout Done / Optional Hint Open**
- Renders 1 group: `Developer Tools (6)` via `HubPageLayout`, `RelatedSectionsPanel` (`/utilities`, `/private`), `ToolGroupList`, and global `SiteFooter`.
- **Optional:** Consider a compact monospace hint strip (`JSON · JWT · UUID · Timestamp · Base64 · CSV`) if helpful for quick scanning.

### Fonts & Theme Tokens (`src/styles/tokens.css`) — **Verified Good**
- `Noto Sans Devanagari` remains scoped strictly to `html[lang="hi"]` and `html[lang="mr"]` (`tokens.css:55–58`), keeping English startup loads fast.
- Light/dark color tokens and `--container-max: 1280px` are consistent across all shared components.

---

## 4. Updated Priority Checklist

1. ~~`ToolGroupList.tsx`: icon badges, group counts, hover states, and homepage tablet grid balance.~~ *(Done)*
2. ~~Global `<SiteFooter />` with 44px mobile tap targets and `lg:flex-row` wrapping.~~ *(Done)*
3. ~~Shared `<HubPageLayout />` + `<RelatedSectionsPanel />` across all 7 hubs.~~ *(Done)*
4. ~~`HomePage.tsx`: modularization (303 lines; SmartDrop extracted to `SmartDropZone.tsx`), Quick Start hints, 7-tile category strip, `/guides` link, merged privacy card with separate landmarks.~~ *(Done)*
5. ~~Desktop nav inactive link hover feedback + Search & mobile menu button hover states (`Navbar.tsx:135,155`).~~ *(Done)*
6. ~~Skip-to-main-content link + `id="main"` (`App.tsx`/`Navbar.tsx`).~~ *(Done)*
7. ~~One-line `<HubHighlightStrip />` info strips on `/qr` and `/private` (`en`/`hi`/`mr`).~~ *(Done)*
8. ~~Top hairline divider separating PDF conversion and `Image · Convert` on `/convert` (`ConvertToolsPage.tsx:38`).~~ *(Done)*
9. **Next:** In-page anchor jump bar on `/pdf` (and optionally `/image`) with `id="group-..."` + `scroll-mt-[72px]` on `ToolGroupList.tsx` headings (neither is implemented yet in `ToolGroupList.tsx:113–125`). *(Mockup: `./hub-jump-bars-and-info-strips.jpg`)*
10. **Optional polish:** Compact monospace hint strip on `/developer` (`JSON · JWT · UUID · Timestamp · Base64 · CSV`); optional renaming of `UtilitiesPage.tsx` ↔ `MoreToolsPage.tsx` for route clarity; decide whether `/image/heic-converter` should also appear on `/convert`.
11. **Optional UX review:** Evaluate replacing the SmartDrop modal (`ToolPickerDialog.tsx`) with an inline panel or drawer when files are added.
12. **Manual QA:** Check every updated page in English, Hindi, and Marathi at `320px`, `640px`, `768px`, `1024px`, `1280px`, and `1440px` in both light and dark themes (no browser runtime is available in this container).
