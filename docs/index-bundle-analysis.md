# Main Index Bundle Analysis

Date: 2026-12-28
Rules referenced: `PERF-1`, `CODE-5`
Code changed: None

## Current Build Output

- Entry chunk: `dist/assets/index-_JSNXxQc.js`
- Size: **395.22 kB** (`391,328` bytes raw JS, **92.50 kB** gzip)
- Pre-minify module total: **`433,976` bytes** across **136** modules

Heavy libraries (`pdf-lib`, `pdfjs-dist`, `jszip`, `qpdf`, `libheif`, `@huggingface/transformers`, and `hi`/`mr` translation dictionaries) are already properly split into lazy chunks or Web Workers and are **not** inside `index`.

## Breakdown by Area (pre-minify `renderedLength`)

| Area | Bytes | Share of `index` |
| --- | ---: | ---: |
| `src/routeMeta/*` + `src/routeMeta.ts` | 102,107 | 23.5% |
| `src/components/*` (app shell, Home, Navbar, Footer) | 77,484 | 17.9% |
| `src/features/smartdrop/*` + `src/lib/fileKind*` | 53,999 | 12.4% |
| `src/guides/*` | 42,437 | 9.8% |
| `src/lib/hubSeo.ts` + `src/lib/hubToolLabels/*` | 41,828 | 9.6% |
| `src/lib/toolSearch*` | 36,319 | 8.4% |
| `lucide-react` (icons) | 27,817 | 6.4% |
| `src/routes.tsx` + `src/App.tsx` | 29,428 | 6.8% |

## Top 3 Biggest Causes & Fixes

### 1. Eager Route Metadata & Hub SEO/Labels — 143.9 KB (33.2%)
- **Contents:** `src/routeMeta/*` + `src/routeMeta.ts` (102,107 B — led by `pdf.ts` at 34,251 B and `image.ts` at 22,055 B), `src/lib/hubSeo.ts` (22,600 B), and `src/lib/hubToolLabels/*` (19,080 B).
- **Why it is in `index`:** `App.tsx`, `routes.tsx`, `HomePage.tsx`, `RelatedTools.tsx`, and `ToolGroupList.tsx` statically import `routeMeta`, `hubSeo`, and `TOOL_ROUTES`.
- **Fix:** Split `routeMeta` into a minimal eager manifest (`path`, `icon`, `section`, short title) and dynamically `import()` full SEO descriptions, `hubSeo`, and `hubToolLabels` only when a tool or hub route opens.

### 2. Eager Smart Drop Zone & File-Signature Detection — 54.0 KB (12.4%)
- **Contents:** `SmartDropFileList.tsx` (13,503 B), `SmartDropZone.tsx` (11,802 B), `useSmartDropZone.ts` (7,929 B), `smartDropUtils.ts` (5,696 B), `fileKindSignatures.ts` (10,247 B), and `fileKinds.ts` (4,822 B).
- **Why it is in `index`:** Statically imported by `HomePage.tsx`.
- **Fix:** Render a lightweight static drop-zone shell on Home and lazy-load the drop handler, file list, and signature detector on first drag, paste, or file selection.

### 3. Eager Guides Metadata & Loader at App Root — 42.4 KB (9.8%)
- **Contents:** `guides/meta/formsOcrAndQr.ts` (14,804 B), `guides/meta/corePrivacyAndWorkflows.ts` (12,043 B), `guides/loadGuide.ts` (8,221 B), and `guides/toolLinks.ts` (4,459 B).
- **Why it is in `index`:** Statically imported by `src/App.tsx` and `src/routes.tsx` even on non-guide routes.
- **Fix:** Move `guides/meta` and `guides/loadGuide` behind dynamic `import()` triggered only when the route starts with `/guides` (or when search opens).

## Close #4 (Barrel Re-export Leak)

- `src/lib/toolSearch*` adds **36.3 KB (8.4%)** (`toolSearchKeywords.ts` 18,887 B, `toolSearch.ts` 7,969 B, `toolSearchLocalizedKeywords.ts` 5,694 B, plus helpers).
- **Why it is in `index`:** `src/App.tsx` imports `useSeo` from the `src/lib/index.ts` barrel, which re-exports `toolSearch.ts` even though `ToolSearchDialog` is lazy-loaded.
- **Fix:** Import `useSeo` directly from `./lib/seo` (and `getFriendlyErrorMessage` directly from `../lib/errors` in `OcrOfflineCard.tsx`).
