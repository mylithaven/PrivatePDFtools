# Homepage Layout & Whitespace Re-Audit

**Reviewed Files:** `src/components/HomePage.tsx`, `src/components/ToolGroupList.tsx`, `src/components/Navbar.tsx`, `src/components/SiteFooter.tsx`, `src/styles/tokens.css`, `src/routeMeta/*`  
**Status:** Fixes applied for all 4 main layout/whitespace findings (minor optional polish items remain listed below)

## Summary

All four remaining whitespace and alignment issues on `/` have been fixed without adding dependencies, fonts, JS, or changing any hub-page grouping or copy:
1. Widened `--container-max` in `src/styles/tokens.css` from `1120px` to **`1280px`**, added `md:grid-cols-3` for **3-column tablet grids** (`768px–1279px`) and `xl:grid-cols-4` (`1280px+`) on hub pages, and paired the 6 curated homepage sections side-by-side **only on `xl` (`1280px+`) desktop** (`PDF Tools 8 + Image Tools 8`, `Convert 4 + QR Tools 4`, `Privacy Tools 4 + More Tools 4` — **32 curated cards total, 2 + 2 = 4 cards wide, 0 empty slots on desktop**). On mobile (`< 768px`) and tablet (`768px–1279px`), sections stay stacked (with 3 columns per section on tablet).
2. Balanced the **merged 2-column privacy card** by switching the 4 risk bullets to a `sm:grid-cols-2` grid and using `justify-start` on both columns so `"Read more"` sits directly beneath its text.
3. Replaced the full-width **`Home intro` bordered card** with a clean borderless **12-column editorial band** (`lg:col-span-4` heading / `lg:col-span-8` prose) and tightened vertical rhythm to `py-[var(--space-6)]`.
4. Balanced the **7-tile category strip** at every breakpoint (`grid-cols-2 sm:grid-cols-12 lg:grid-cols-7` with full-width 7th tile on mobile and `4 + 3` full-width rows on tablet).

---

## Status of All Audit Items

| Item | Status | Notes |
|---|---|---|
| Hero padding & sparse left column | **Done** | `py-[var(--space-6)] md:py-[var(--space-8)]`, `lg:col-span-6` / `lg:col-span-6`, `lg:items-center`, compact 2-col Quick Start grid with `32×32` icons. |
| Quick Start tool titles | **Done** | Every tile shows `t(item.labelKey)` + `t(item.hintKey)`. |
| 7-tile category strip & orphan slots | **Done** | Zero orphan slots: mobile `2+2+2+full`, tablet `4+3` full-width rows, desktop single 7-tile row. |
| Curated public tools + desktop pairing on `/` | **Done** | `/` renders **32** curated tools across 3 `xl` (`1280px+`) desktop pairs (`PDF 8 + Image 8`, `Convert 4 + QR 4`, `Privacy 4 + More 4`), keeps full hub counts + `View all`, omits Developer Tools cards, and keeps mobile/tablet stacked. Reference mockup: `docs/images/desktop-side-by-side-sections.jpg`. |
| Tool card visual anchors & group counts | **Done** | `ToolGroupList.tsx` renders `32×32` soft-accent per-tool icons (`toolIcons.ts`) and `· N` counts beside group headings on hubs (and beside section headings on `/`). |
| 3-col tablet & 4-col desktop grids | **Done** | Hub pages use `grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4`; `/` pairs two `pairedOnDesktop` sections on `xl:grid-cols-2` (**3 cols** on `md`/`lg` tablet stacked, **2 + 2 = 4 cols** on `xl` desktop, **0 empty slots**). |
| Merged privacy card column imbalance | **Done** | Risk bullets laid out in `sm:grid-cols-2`, and both columns use `justify-start` to eliminate the blank gap above `"Read more"`. |
| `Home intro` dead right margin | **Done** | Borderless 12-col editorial band (`lg:col-span-4` heading, `lg:col-span-8` prose) with `py-[var(--space-6)]`. |
| Global footer + localized `Privacy Tools` | **Done** | Shared `SiteFooter.tsx` rendered globally via `App.tsx`, using `t('nav.private')`. |

---

## Current Empty-Slot Count on `/` (`1280px+` Paired `2 + 2 = 4` Layout)

| Desktop Pair (`xl` `1280px+`) | Curated Cards on `/` | Full Hub Count | Desktop Rows (`2` cols per side) | Empty Slots (`xl` 4-col) |
|---|---:|---:|---:|---:|
| Pair 1: PDF Tools + Image Tools | 8 + 8 | 20 + 16 | 4 | **0** |
| Pair 2: Convert + QR Tools | 4 + 4 | 14 + 6 | 2 | **0** |
| Pair 3: Privacy Tools + More Tools | 4 + 4 | 5 + 4 | 2 | **0** |
| **Total** | **32** | **65** *(+6 on `/developer`)* | **8** | **0** |

---

## Remaining Optional Polish (Not Changed)

- ~~**Category strip `aria-label`:** The `<section>` wrapping the 7 tiles still has no `aria-label` (add once a localized key is reviewed for `en`/`hi`/`mr`).~~ *(Done — added `home.categories.ariaLabel` in `en.ts`, `hi.ts`, `mr.ts` and applied it in `HomePage.tsx`.)*
- **Hero inline search:** Search is currently only reachable via the navbar button (`Navbar.tsx`).
- **Desktop `Navbar` hover state:** Inactive desktop nav links in `Navbar.tsx` have `transition-colors duration-150` without a `hover:text-[var(--color-text)]` rule.
- **Browser check:** Test `/` in English, Hindi, and Marathi at `320px`, `640px`, `768px`, `1024px`, and `1440px` in both light and dark modes (especially 2-col Quick Start wrapping and the `4+3` tablet strip). Not tested in a real browser in this session.
