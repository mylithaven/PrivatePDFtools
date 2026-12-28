# `routeMeta` Split Plan (Read-Only Analysis)

Date: 2026-12-28  
Rules: `PERF-1`, `SEO-5`  
Status: **Waiting for approval — no code changed.**

## Current State & Measured Sizes

- Current main chunk (`index-CquBAjKb.js`): **405,730 B raw / 85,350 B gzip** (`83.35 kB` gz).
- Total `src/routeMeta/*.ts` source (68 tools, 11 static pages): **140,608 B raw**.
- Serialized payload breakdown:

| Dataset | Raw | Gzip |
| --- | ---: | ---: |
| `TOOL_ROUTE_META` (full current) | 122,612 B | **26,616 B** |
| `TOOL_ROUTE_META` slim (`path`, `category`, `group`, `title` + `smartMatch` fields) | 9,923 B | **1,691 B** |
| `TOOL_ROUTE_META` ultra-slim (`path`, `category`, `group`, `title`) | 6,527 B | **1,399 B** |
| Lazy SEO + `description` + `keywords` + `hi`/`mr` | 114,610 B | **25,625 B** |
| `STATIC_PAGE_SEO` (11 pages) | 5,418 B | **1,719 B** |

*(Separately, `hubSeo.ts` is ~8.1 kB gz and `HUB_TOOL_LABELS` is ~6.1 kB gz — keep those as a separate follow-up.)*

## Estimated Saving

- Moving `description`, `keywords`, `seoTitle`, `seoDescription`, `staticDescription`, and `hi`/`mr` overrides out of `index` into a lazy chunk saves **~24.9 kB gzip** (`~25.2 kB` gz if `smartMatch` fields also move into the lazy `ToolPickerDialog` path).
- Main chunk (`index`) drops from **~83.4 kB gz** to **~58–59 kB gz** (**~30% smaller**).

## Recommended Split

1. **Always-loaded slim list (`src/routeMeta/manifest.ts`)**
   - `path`, `category`, `group`, `title` (plus optional `accepts`, `inputMode`, `minFiles`, `smartDropRank` — only `+292 B` gz — or move those into the lazy chunk too).
   - Icons stay mapped by `path` / `ToolGroup` in `src/components/toolIcons.ts`.
   - Keep `getToolSection()`, `getRelatedTools()`, `SITE_URL`, and group constants here.
   - Preserve the exact route array order so `sitemap.xml` stays byte-for-byte identical.
2. **Lazy SEO & full metadata (`src/routeMeta/seoFull.ts` + existing `pdf.ts` / `image.ts` / etc.)**
   - Contains `description`, `keywords`, `seoTitle`, `seoDescription`, `staticDescription`, `hi`, `mr`, `buildToolWebAppJsonLd`, `buildToolBreadcrumbJsonLd`, and `STATIC_PAGE_SEO`.
   - Loaded via dynamic `import()` when:
     - a tool/static route needs client-side `<head>` SEO (`App.tsx`),
     - `ToolSearchDialog` opens,
     - `ToolPickerDialog` opens (if `smartMatch` fields move too),
     - a hub page needs English card descriptions (or keep a small card-summary source).
3. **Full merged export for Node/build/tests**
   - Keep `TOOL_ROUTE_META` (merged manifest + SEO) for `vite.config.ts` prerendering and unit tests only.

## What Would Break (and How to Keep It Safe)

| Area | What breaks if split naively | Safe handling |
| --- | --- | --- |
| **Prerender & sitemap (`vite.config.ts`)** | Missing `<title>`, meta, JSON-LD, tool headings, or changed `sitemap.xml` order | Keep `vite.config.ts` importing the full merged `TOOL_ROUTE_META` and `STATIC_PAGE_SEO` (exact same order). Verify all 278 HTML files and `sitemap.xml` match after build. |
| **Hub pages, `HomePage`, `RelatedTools`, `ToolGroupList`** | English cards read `tool.description` directly (`hubSeo` falls back to it when locale is `en`) | Pass short descriptions via a lazy chunk on hub pages, or wait for `seoFull` / keep card blurbs aligned with `hubToolLabels`. Note `HomePage` is eager, so check its description source before removing `description` from eager meta. |
| **Search (`src/lib/toolSearch.ts`)** | Needs `keywords`, `description`, `seoTitle`, `seoDescription`, and `STATIC_PAGE_SEO` | `ToolSearchDialog` is already lazy — import full metadata inside the search module only. |
| **`smartMatch` (`src/lib/smartMatch.ts`)** | Needs `accepts`, `inputMode`, `minFiles`, `smartDropRank`, `keywords`, `title`, `description` | `ToolPickerDialog` is already lazy — import full metadata inside `ToolPickerDialog` (or keep the 4 small matching fields in `manifest.ts` for `+292 B` gz). |
| **Client-side `<head>` SEO (`App.tsx` / `routes.tsx`)** | `getSeoForPath` is currently synchronous | Follow the `/guides` pattern: lazily load SEO meta per route and pass `null` to `useSeo` until resolved (prerendered HTML already has the exact `<head>` for crawlers and initial loads). |
| **Tests** | `seoTitles.test.ts`, `i18n/seo.test.ts`, `hubSeo.test.ts`, `smartMatch.test.ts` import `TOOL_ROUTE_META` | Keep those tests pointed at the full merged export and add a test confirming manifest and SEO keys stay 1:1. |

## Risk Level: **Medium–High**

- **Why:** Touches routing, client-side SEO, `HomePage`, all 7 hub pages, `RelatedTools`, search, `smartMatch`, `vite.config.ts`, and 4 test files.
- **Mitigation:** Do it in small steps (Step 1: split files + keep tests & prerender on merged export + verify 278 HTML & `sitemap.xml` byte-identical; Step 2: move `App`/`routes` SEO to async; Step 3: switch `HomePage` / hub pages / `RelatedTools` / search / `smartMatch`).
- **Alternative lower-risk win:** Keeping `HomePage` + `hubSeo` descriptions untouched in a slim chunk still avoids breaking card text on first paint while cutting almost all of the ~25 kB gz.
