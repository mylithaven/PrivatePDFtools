# Homepage Layout & Whitespace Re-Audit

**Initial audit:** Applied prior to 2026-12-27  
**Re-audit date:** 2026-12-27 (verified against live source files; no code changes made in this re-audit)  
**Reviewed Files:** `src/components/HomePage.tsx` (752 lines), `src/components/ToolGroupList.tsx` (134 lines), `src/components/Navbar.tsx` (206 lines), `src/components/SiteFooter.tsx` (134 lines), `src/styles/tokens.css` (81 lines), `src/routeMeta/*`, `src/lib/hubSeo.ts`  
**Status:** Original 4 desktop layout/whitespace fixes remain intact; **all actionable re-audit findings (#1–#6) have now been applied.**

---

## Summary of Previously Applied Fixes (Still Verified)

1. **`--container-max: 1280px`** (`src/styles/tokens.css:52`), with 3 paired desktop sections (`xl:grid-cols-2`, `1280px+`): `PDF 8 + Image 8`, `Convert 4 + QR 4`, `Privacy 4 + More 4` (**32 curated cards, 2 + 2 = 4 wide, 0 empty slots on `xl` desktop**).
2. **Hero & Quick Start** (`HomePage.tsx:152–284`): Balanced `lg:col-span-6` / `lg:col-span-6` with `lg:items-center`, compact 2-col Quick Start grid with `32×32` icons, localized labels + hints.
3. **7-tile category strip** (`HomePage.tsx:287–336`): Has localized `aria-label={t('home.categories.ariaLabel')}` and balanced spans across breakpoints (mobile `2+2+2+full`, tablet `4+3` full-width rows, desktop single 7-tile row).
4. **Merged 2-column privacy card** (`HomePage.tsx:613–706`): 4 risk bullets laid out in `sm:grid-cols-2` with `justify-start` on both columns.
5. **Borderless `Home intro` editorial band** (`HomePage.tsx:580–610`): `lg:col-span-4` heading / `lg:col-span-8` prose with `py-[var(--space-6)]`.
6. **Global `SiteFooter.tsx`**: Rendered via `App.tsx` with localized `t('nav.private')` and `LanguageSwitcher`.

---

## Current Audit Status Table

| Item | Status | Notes |
|---|---|---|
| Hero padding & sparse left column | **Done** | Verified in `HomePage.tsx:152–284`. |
| Quick Start tool titles | **Done** | Shows `t(item.labelKey)` + `t(item.hintKey)`. |
| 7-tile category strip & `aria-label` | **Done** | Balanced `2+2+2+full` / `4+3` / `7`; `aria-label` added. |
| Curated public tools + desktop pairing (`xl`) | **Done** | 32 curated cards across 3 pairs; **0 empty slots on `xl` (`1280px+`)**. |
| Tool card visual anchors & group counts | **Done** | `32×32` soft-accent icons (`toolIcons.ts`) + `· N` counts. |
| `Home intro` dead right margin | **Done** | Borderless 12-col band verified. |
| Merged privacy card column imbalance | **Done** | `sm:grid-cols-2` bullets + `justify-start`. |
| Global footer + localized `Privacy Tools` | **Done** | Verified in `SiteFooter.tsx`. |

---

## Current Card & Empty-Slot Count on `/`

| Section / Pair | Curated Cards on `/` | Hub Count | Desktop `xl` (`2+2`) Empty Slots | Tablet `md`/`lg` (`3`-col) Rows & Empty Slots |
|---|---:|---:|---:|---|
| Pair 1: PDF Tools + Image Tools | 8 + 8 | 20 + 16 | **0** | `2×4` (`sm`/`md`), `4×2` (`lg`) (**0 empty slots**) |
| Pair 2: Convert + QR Tools | 4 + 4 | 14\* + 6 | **0** | `2×2` (`sm`/`md`), `4×1` (`lg`) (**0 empty slots**) |
| Pair 3: Privacy Tools + More Tools | 4 + 4 | 5 + 4 | **0** | `2×2` (`sm`/`md`), `4×1` (`lg`) (**0 empty slots**) |
| **Total** | **32** | **67 unique** *(+6 on `/developer`)* | **0** | **0 empty slots at every breakpoint** |

\* *Count overlap note:* `Convert` (`14`) includes 10 `pdf`-category tools (outside `PDF_GROUPS`) plus 4 `image`-category tools (`/image/convert`, `/image/ocr`, `/image/hindi-ocr`, `/image/marathi-ocr`), so those 4 image tools are counted in both `Convert` (`14`) and `Image` (`16`). Summing all 7 category tiles yields `71` vs **`67` unique tools**.

---

## New Findings Identified in Re-Audit (2026-12-27)

| Priority | Area | File & Lines | Finding | Recommended Fix |
|---|---|---|---|---|
| **High** | File size (`CODE-1`) | `src/components/HomePage.tsx` (now modularized) | **Fixed:** Extracted `src/components/HomeToolSection.tsx`, `src/components/homeConfig.ts`, `src/components/HomePrivacySection.tsx`, and `src/components/HomeFaqSection.tsx` so `HomePage.tsx` is under 400 lines with zero visual change. | Done. |
| **Medium** | Tablet orphan grid rows | `src/components/ToolGroupList.tsx:32` | **Fixed:** Switched `pairedOnDesktop` grid from `sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-2` to `sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-2` for **0 empty slots at every breakpoint**. Mockup: `/docs/homepage-tablet-grid-fix.jpg`. | Done. |
| **Medium** | Missing hover feedback | `Navbar.tsx:96`, `ToolGroupList.tsx:49,84`, `HomePage.tsx:173,281` | **Fixed:** Added subtle hover feedback across inactive desktop nav links (`hover:text-[var(--color-text)]`), secondary hero CTA (`hover:border-[var(--color-accent)] hover:bg-[var(--color-accent-soft)]`), category tiles (`hover:border-[var(--color-accent)] hover:shadow-sm`), and tool cards (accent border, subtle shadow, and chevron highlight). Mockup: `/docs/homepage-hover-states.jpg`. | Done. |
| **Medium** | Mobile footer tap targets | `src/components/SiteFooter.tsx:27, 48–127` | **Fixed:** Added `inline-flex min-h-[44px] items-center sm:min-h-0` to footer links and switched footer row layout from `sm:flex-row` to `lg:flex-row` (with `gap-y-0 sm:gap-y-[var(--space-2)]`). | Done. |
| **Medium** | Guides discoverability | `src/components/HomePage.tsx` | **Fixed:** Added a localized `/guides` link under the `Home intro` heading reusing existing translation key `footer.guides` (`en`/`hi`/`mr`, keeping key count at 2,402). | Done. |
| **Low** | Landmark semantics | `src/components/HomePrivacySection.tsx` | **Fixed:** Split the merged 2-column privacy band into two separate `<section>` landmarks (`aria-labelledby="home-why-private-heading"` and `aria-labelledby="home-privacy-heading"`). | Done. |
| **Low** | Category count clarity | `src/components/HomePage.tsx` | The 7 category tiles add up to `71` (`20+14+16+6+5+4+6`) instead of `67` unique tools because 4 image tools appear in both `Image` and `Convert`. | Left as-is (accurate per destination hub). |

---

## Remaining Carried-Forward Items

- **Hero inline search:** Search is currently only reachable via the navbar button (`Navbar.tsx:118–135`).
- **Real browser visual QA (`TR-8`, `TEST-7`):** Not tested in a real browser in this session. Manually verify `/` in English, Hindi, and Marathi at `320px`, `640px`, `768px`, `1024px`, `1280px`, and `1440px` in light and dark modes (checking Quick Start wrapping, `4+3` tablet category strip, footer wrapping, and hover/focus states).
