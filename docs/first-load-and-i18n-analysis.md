# First-Load Bundle & `runtime` Preload Analysis (`/`)

- **Date:** 2026-12-30
- **Rules referenced:** `PERF-1`, `PERF-9`
- **Code changed:** None (measurement & proposal only; waiting for decision)
- **Source:** Built `dist/index.html` and `dist/assets/*`

> **Build note:** Current `dist/assets/*.js` chunks are emitted **unminified** (with `// src/...` comments and indentation — e.g. `runtime-BOlH-fNZ.js` is 3,344 lines, `index-CcuzwyoE.js` is 9,277 lines, `vendor-react-CwFb0EWw.js` is 11,432 lines). Raw byte numbers below reflect the exact files on disk; gzip (level 9) and brotli numbers reflect wire transfer sizes.

---

## 1. First-Load Assets of `/` (`dist/index.html`)

| Kind | File | Raw | Gzip (L9) | Brotli |
| --- | --- | ---: | ---: | ---: |
| Entry JS | `index-CcuzwyoE.js` | 414,016 B (404.3 KiB) | 86,877 B (84.8 KiB) | 67,935 B (66.3 KiB) |
| Modulepreload | `vendor-react-CwFb0EWw.js` | 564,136 B (550.9 KiB) | 106,256 B (103.8 KiB) | 85,840 B (83.8 KiB) |
| Modulepreload | `runtime-BOlH-fNZ.js` | **209,155 B (204.3 KiB)** | **52,065 B (50.8 KiB)** | **43,242 B (42.2 KiB)** |
| Modulepreload | `seo-8v-pZh3H.js` | 5,794 B (5.7 KiB) | 1,991 B (1.9 KiB) | 1,685 B (1.6 KiB) |
| Modulepreload | `preload-helper-DCCMlpyX.js` | 3,567 B (3.5 KiB) | 1,344 B (1.3 KiB) | 1,168 B (1.1 KiB) |
| Modulepreload | `errors-Dmn5OMMQ.js` | 3,116 B (3.0 KiB) | 1,014 B (1.0 KiB) | 863 B (0.8 KiB) |
| Modulepreload | `createLucideIcon-D8O9ln_y.js` | 2,951 B (2.9 KiB) | 1,095 B (1.1 KiB) | 946 B (0.9 KiB) |
| Modulepreload | `rolldown-runtime-D1lExIVv.js` | 2,633 B (2.6 KiB) | 1,121 B (1.1 KiB) | 989 B (1.0 KiB) |
| Modulepreload | `zipService-D68jEbm9.js` | 1,228 B (1.2 KiB) | 681 B (0.7 KiB) | 593 B (0.6 KiB) |
| Modulepreload | `arrow-left-right--KWdf6qv.js` | 544 B (0.5 KiB) | 331 B (0.3 KiB) | 279 B (0.3 KiB) |
| Modulepreload | `archive-BZsaKP5m.js` | 538 B (0.5 KiB) | 341 B (0.3 KiB) | 279 B (0.3 KiB) |
| Modulepreload | `format-CtOurpJr.js` | 497 B (0.5 KiB) | 309 B (0.3 KiB) | 258 B (0.3 KiB) |
| **JS Subtotal** | **12 files** | **1,208,175 B (1,179.9 KiB)** | **253,425 B (247.5 KiB)** | **204,077 B (199.3 KiB)** |
| Stylesheet | `index-BEaGpgwJ.css` | 77,796 B (76.0 KiB) | 12,422 B (12.1 KiB) | 10,195 B (10.0 KiB) |
| **Total First Load** | **13 files** | **1,285,971 B (1,255.8 KiB)** | **265,847 B (259.6 KiB)** | **214,272 B (209.3 KiB)** |

**Not loaded on `/` (already lazy / separate):**
- Heavy libraries (`pdf-lib`, `pdfjs-dist`, `jszip`, `qpdf`, `libheif`, `@huggingface/transformers`, `tesseract.js`, `docx`, `mammoth`, `jsbarcode`) are not referenced in `dist/index.html`.
- Non-English dictionaries are already lazy:
  - `hi-8ur_rZ7D.js`: 396,068 B raw | 69,892 B gzip | 54,675 B brotli
  - `mr-BnkJQYbG.js`: 398,440 B raw | 69,713 B gzip | 54,987 B brotli

*(Note: In the unminified build, whitespace/comment stripping alone only trims `runtime-BOlH-fNZ.js` from 209,155 B to ~197,903 B raw, and gzip/brotli barely change: 52.1 KB → 51.3 KB gzip.)*

---

## 2. Why `runtime-BOlH-fNZ.js` Is ~209 KB Raw (~52 KB gzip)

`src/i18n/runtime.ts` synchronously imports **the entire English dictionary** via `src/i18n/en.ts`, which spreads **all 25 English dict files** into a single `en` object so `t(key)` can always return a string synchronously and fall back to English when a locale isn't loaded yet.

As a result, the Home page `/` downloads every tool's English UI copy (PDF, OCR, Remove BG, Lock/Unlock, Email Header, QR, Barcode, CSV/JSON, JWT, Diff, ZIP Editor, etc.) up front.

### Breakdown of `runtime-BOlH-fNZ.js` (27 source sections)

| Module | Raw bytes in bundle | Group |
| --- | ---: | --- |
| `dicts/en/pages.ts` | 14,689 | Home / shared |
| `dicts/en/smartDrop.ts` | 7,992 | Home / shared |
| `dicts/en/common.ts` | 6,628 | Home / shared |
| `dicts/en/quickActions.ts` | 4,469 | Home / shared |
| `runtime.ts` + `en.ts` | 1,916 | Home / shared |
| **Home / shared subtotal** | **35,694 B (34.9 KiB)** | *(10,701 B gzip / 9,144 B brotli)* |
| `dicts/en/privateLockAndEmail.ts` | 14,032 | Tool-only |
| `dicts/en/ocrAndBg.ts` | 13,551 | Tool-only |
| `dicts/en/pdfSecuritySign.ts` | 13,135 | Tool-only |
| `dicts/en/pdfCropAndText.ts` | 11,348 | Tool-only |
| `dicts/en/qr.ts` | 11,230 | Tool-only |
| `dicts/en/devCsvJwtIdTime.ts` | 9,560 | Tool-only |
| `dicts/en/private.ts` | 9,508 | Tool-only |
| `dicts/en/convert.ts` | 9,318 | Tool-only |
| `dicts/en/imageEdit.ts` | 8,776 | Tool-only |
| `dicts/en/image.ts` | 8,497 | Tool-only |
| `dicts/en/pdfPagesMore.ts` | 7,887 | Tool-only |
| `dicts/en/utilities.ts` | 6,903 | Tool-only |
| `dicts/en/pdfOrganize.ts` | 6,852 | Tool-only |
| `dicts/en/imageWatermarkAndSplit.ts` | 6,734 | Tool-only |
| `dicts/en/pdfCompareAndBookmarks.ts` | 6,505 | Tool-only |
| `dicts/en/pdf.ts` | 6,359 | Tool-only |
| `dicts/en/imageCardsAndSheets.ts` | 6,091 | Tool-only |
| `dicts/en/zipEditor.ts` | 5,751 | Tool-only |
| `dicts/en/devDiffAndBase64.ts` | 4,573 | Tool-only |
| `dicts/en/pdfRedactAndEditor.ts` | 4,135 | Tool-only |
| `dicts/en/developer.ts` | 1,594 | Tool-only |
| **Tool-only subtotal (21 files)** | **172,339 B (168.3 KiB)** | *(41,767 B gzip / 35,118 B brotli)* |

*(Note: `common`, `pages`, `smartDrop`, and `quickActions` already hold nearly all Home/shared keys; a quick check found `zipTool.*` in `utilities.ts` used by SmartDrop's `ZipExtractView`, which is already lazy.)*

---

## 3. Estimated Savings of Per-Tool Lazy Loading

If `/` kept only the shared/home English dicts (`common`, `pages`, `smartDrop`, `quickActions`, plus `runtime` & `en` types/registry) and loaded each tool's dict chunk on demand when that tool opens:

| Metric | Current `runtime` | Projected `runtime` | Estimated Saving | Share of total `/` first load |
| --- | ---: | ---: | ---: | ---: |
| Raw | 209.2 KiB | ~34.9 KiB | **~172.3 KiB (−82%)** | **−13.4%** of 1,255.8 KiB |
| Gzip | 50.8 KiB | ~10.5 KiB | **~40.8 KiB (−80%)** | **−15.3%** of 259.6 KiB |
| Brotli | 42.2 KiB | ~8.9 KiB | **~34.3 KiB (−81%)** | **−16.0%** of 209.3 KiB |

*(Optional follow-on: the same split for `hi` and `mr` would cut ~55–60 KiB gzip off the initial Hindi/Marathi dictionary download when switching languages.)*

**Context:** Even bigger first-load items exist outside `runtime` (see `docs/index-bundle-analysis.md`):
- `vendor-react`: 550.9 KiB raw / 103.8 KiB gzip (fixed React 19 cost; unminified in current `dist/`).
- `index-CcuzwyoE.js`: 404.3 KiB raw / 84.8 KiB gzip (eager `routeMeta`, `hubSeo`, `SmartDropZone`, `guides/meta`, and `toolSearch` barrel leak).

---

## 4. Risks & Trade-Offs of Lazy-Loading Tool Text

Because `t()` is currently synchronous and imported across **363 files** (including **14 non-React files** in `src/services/` and `src/lib/errors.ts`, plus **228 calls** across services/lib/workers/routeMeta/guides/smartdrop):

1. **Key-missing / raw-key flash risk (Medium–High):** If a tool renders or throws an error *before* its dictionary namespace resolves, synchronous `t('someKey')` would return `undefined` or the raw key unless gated by a Suspense/namespace loader.
2. **Non-React callers (High):** Services (`pdf/text.ts`, `pdf/convert.ts`, `pdf/compare.ts`, `pdf/pages.ts`, `pdf/split.ts`, `pdf/metadata.ts`, `pdf/bookmarks.ts`, `markdownToPdf.ts`, `faviconService.ts`, `lockFile/*`, `cropPdfService.ts`) and `lib/errors.ts` call `t()` directly without hooks. Every service namespace must be loaded before its tool runs (or error/status text moved to keys resolved in UI).
3. **Offline / SW caching risk (Medium):** Today the service worker precaches the single `runtime` chunk so every tool's text works immediately after one visit. Splitting into 21+ tiny chunks requires ensuring each tool's dict chunk loads inside the same route loader (`lazyWithReload`) so a tool opened online caches its JS + text together; otherwise an offline open could fail mid-load.
4. **Type safety & test surface (Low–Medium):** `TranslationKey` (`keyof typeof en`) and `src/i18n/keys.test.ts` (en/hi/mr parity check) would need to stay backed by type-only imports / full-dict test aggregation so parity checks aren't weakened.
5. **Maintenance overhead (Low–Medium):** Mapping every route (and shared cross-tool dialogs/panels) to one or more dict namespaces can drift when a component reuses a key from another namespace (e.g. `CompareTwoFilesPanel` or `SmartDrop` reusing `zipTool.*`).
6. **Modest real-world gain vs effort (Key trade-off):** On the wire, the saving is **~34–41 KB compressed** (gzip/brotli) — helpful, though smaller than fixing the eager `index-CcuzwyoE.js` leaks (already documented in `docs/index-bundle-analysis.md`) or verifying production minification.

---

## Decision Options (Waiting for Your Choice)

1. **Keep `en` synchronous for now (recommended if minimizing risk):** Tackle the lower-risk `index-CcuzwyoE.js` trims from `docs/index-bundle-analysis.md` first (direct imports to break barrel leaks, lazy `guides/meta`, slim `routeMeta`), leaving `t()` untouched.
2. **Route-gated namespace preloading (balanced):** Keep `t()` synchronous, split `en` into `core` (`common`, `pages`, `smartDrop`, `quickActions`) + ~5–6 **group** chunks (`pdf`, `image`, `convert`, `qr`, `private`, `utilities/dev`), and `Promise.all([importTool(), loadEnNamespace(group)])` inside `lazyWithReload` in `src/routes.tsx`. Avoids raw-key flashes while keeping `t()` synchronous for all 363 callers (just requires keeping `core` loaded for shared `lib/errors.ts` and ensuring group mapping tests pass).
3. **Full per-tool lazy dicts (maximum split, highest risk):** Split all 21 tool dict files individually and gate every route + `hi`/`mr` namespace. Highest maintenance and cross-namespace drift risk for a relatively small extra saving over option 2.
