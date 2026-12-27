# Main Pages Design Audit & Zero-Speed-Impact Suggestions

**Initial audit:** Prior to 2026-12-27  
**Re-audit date:** 2026-12-27 (verified against live source files; no app code changed in this re-audit)  
**Pages reviewed:** `/` (`HomePage.tsx` + `HomeToolSection.tsx`, `HomePrivacySection.tsx`, `HomeFaqSection.tsx`, `homeConfig.ts`), `/pdf` (`PdfToolsPage.tsx`), `/convert` (`ConvertToolsPage.tsx`), `/image` (`ImageToolsPage.tsx`), `/qr` (`UtilitiesPage.tsx`), `/utilities` (`MoreToolsPage.tsx`), `/private` (`PrivacyToolsPage.tsx`), `/developer` (`DeveloperToolsPage.tsx`), plus shared shell (`App.tsx`, `Navbar.tsx`, `SiteFooter.tsx`, `HubPageLayout.tsx`, `RelatedSectionsPanel.tsx`, `ToolGroupList.tsx`, `src/styles/tokens.css`).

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

### B. Hover feedback (`Navbar.tsx`, `ToolGroupList.tsx`, `HomePage.tsx`) — **Mostly Done**
- **Done:** Inactive desktop nav links (`Navbar.tsx:96–101`) now use `text-[var(--color-text-muted)] hover:text-[var(--color-text)]`; tool cards (`ToolGroupList.tsx:49,84`), category tiles (`HomePage.tsx:281`), and the secondary hero button (`HomePage.tsx:173`) now have subtle accent border/background/shadow/chevron hover transitions.
- **Still open (low priority):** The navbar **Search** button (`Navbar.tsx:125`) and **mobile menu** button (`Navbar.tsx:147`) still declare `transition-colors duration-150` with no `hover:` style change.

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
- **Still open on hubs:** Non-paired hub grids (`ToolGroupList.tsx:33`) use `sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4`, which leaves trailing empty slots on some group counts (e.g., `Edit (5)`, `Privacy (2)`, `To PDF (4)`, `Utilities (4)` on 3-col tablet; `From PDF (6)`, `QR Tools (6)`, `Developer (6)` on 4-col desktop). Because hub group sizes are inherent to each category (5, 6, 7, 8), this is lower priority than the homepage paired sections.

---

## 3. Page-by-Page Status & Remaining Suggestions

### `/` — Home (`src/components/HomePage.tsx` — 384 lines) — **Done**
- Modularized cleanly into `HomePage.tsx` (384 lines), `HomeToolSection.tsx` (81 lines), `homeConfig.ts` (84 lines), `HomePrivacySection.tsx` (119 lines), and `HomeFaqSection.tsx` (47 lines).
- Quick Start rows show `t(item.labelKey)` + `t(item.hintKey)`, 7-tile category strip is balanced across breakpoints with localized `aria-label`, paired tool sections have **0 empty slots** at every breakpoint, `Home intro` includes a localized `/guides` link reusing `footer.guides`, and both privacy columns own separate `<section>` landmarks.
- **No pending items** except real browser visual QA (below).

### `/pdf` — PDF Tools (`src/features/pdf/PdfToolsPage.tsx`) — **Layout Done / Jump Bar Open**
- Renders 6 groups (`PDF_GROUPS` + `CONVERT_GROUPS`): `Organize (8)`, `Edit (5)`, `Secure (6)`, `Optimize (1)`, `To PDF (4)`, `From PDF (6)` (**30 cards total**).
- Already uses `HubPageLayout`, `ToolGroupList` (with icon badges + counts), and global `SiteFooter`.
- **Remaining:**
  - Add a text-only **in-page anchor jump bar** directly below the header (`Organize · Edit · Secure · Optimize · To PDF · From PDF`) using `href="#group-..."` (0 JS). Reference: `./hub-jump-bars-and-info-strips.jpg`.
  - Add `id="group-..."` + `scroll-mt-[72px]` on group headings in `ToolGroupList.tsx` so the sticky navbar (`--nav-height: 56px`) does not cover jumped headings.

### `/convert` — Convert Files (`src/components/ConvertToolsPage.tsx`) — **Layout Done / Minor Polish Open**
- Already uses `HubPageLayout`, `RelatedSectionsPanel` (`/pdf`, `/image`), `ToolGroupList`, and `showGroupPrefix={{ Convert: imagePrefix }}` (`Image` / `फ़ोटो` / `फोटो`) separating PDF conversion from `Image · Convert` with `space-y-[var(--space-8)]`.
- **Optional minor polish:** Add a subtle top hairline divider (`border-t border-[var(--color-border)] pt-[var(--space-6)]`) before the `Image · Convert` block so the split between document and image conversion reads faster at a glance.

### `/image` — Image Tools (`src/features/image/ImageToolsPage.tsx`) — **Layout Done / Optional Jump Bar Open**
- Renders 4 groups: `Compress & Resize (2)`, `Convert (5)`, `Edit (7)`, `Privacy (2)` (**16 cards total**).
- Already uses `HubPageLayout`, `RelatedSectionsPanel` (`/convert`, `/qr`), `ToolGroupList`, and global `SiteFooter`.
- **Optional remaining:** Reuse the same anchor jump bar (`Compress & Resize · Convert · Edit · Privacy`) once added for `/pdf`. Reference: `./hub-jump-bars-and-info-strips.jpg`.

### `/qr` — QR Tools (`src/components/UtilitiesPage.tsx`) — **Layout Done / Info Strip Open**
- Renders 1 group: `QR Tools (6)`.
- Already uses `HubPageLayout`, `RelatedSectionsPanel` (`/image`, `/utilities`), `ToolGroupList`, and global `SiteFooter`.
- **Remaining:** Add a compact, single-line bordered info strip above the cards (`Static codes with no tracking redirects · Verify UPI with ₹1 · Works offline after first load`) using existing tiny `lucide-react` icons and localized copy. Reference: `./hub-jump-bars-and-info-strips.jpg`.
- *(Housekeeping note: `UtilitiesPage.tsx` serves `/qr`, while `MoreToolsPage.tsx` serves `/utilities`.)*

### `/private` — Privacy Tools (`src/components/PrivacyToolsPage.tsx`) — **Layout Done / Info Strip Open**
- Renders 1 group: `Privacy Tools (5)`.
- Already uses `HubPageLayout`, `RelatedSectionsPanel` (`/developer`, `/pdf`), `ToolGroupList`, and global `SiteFooter`.
- **Remaining:** Add a calm, single-line bordered trust strip above the cards (`Zero network requests · In-memory AES-256-GCM · No logs or history`) using existing `lucide-react` icons and localized copy. Reference: `./hub-jump-bars-and-info-strips.jpg`.

### `/utilities` — More Tools (`src/components/MoreToolsPage.tsx`) — **Done**
- Renders 1 group: `Utilities (4)` via `HubPageLayout`, `RelatedSectionsPanel` (`/developer`, `/private`), `ToolGroupList`, and global `SiteFooter`.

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
4. ~~`HomePage.tsx`: modularization (384 lines), Quick Start hints, 7-tile category strip, `/guides` link, merged privacy card with separate landmarks.~~ *(Done)*
5. ~~Desktop nav inactive link hover feedback (`Navbar.tsx`).~~ *(Done)*
6. **Next:** In-page anchor jump bar on `/pdf` (and optionally `/image`) with `id="group-..."` + `scroll-mt-[72px]` on `ToolGroupList.tsx` headings. *(Mockup: `./hub-jump-bars-and-info-strips.jpg`)*
7. **Next:** Subtle one-line info strips on `/qr` and `/private` (localized in `en`/`hi`/`mr`). *(Mockup: `./hub-jump-bars-and-info-strips.jpg`)*
8. **Small polish:** ~~Add `"Skip to main content"` link + `id="main"` (`App.tsx`/`Navbar.tsx`)~~ *(Done)*; add subtle hover states on Navbar Search and mobile menu buttons; optional hairline divider on `/convert`.
9. **Manual QA:** Check every updated page in English, Hindi, and Marathi at `320px`, `640px`, `768px`, `1024px`, `1280px`, and `1440px` in both light and dark themes.
