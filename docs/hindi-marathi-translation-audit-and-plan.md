# Hindi & Marathi Translation Audit and Completion Plan

**Initial audit date:** 2026-12-26  
**Re-audit date:** 2026-12-27 (verified against source tree, `npm test`, `npm run lint`, and built `dist/`)  
**Scope:** Full codebase verification across routes (`src/routes.tsx`, `src/routeMeta/`), SEO registries (`src/i18n/hiSeo.ts`, `src/i18n/mrSeo.ts`), modular dictionaries (`src/i18n/{en,hi,mr}.ts`, `src/i18n/dicts/{en,hi,mr}/*.ts`), hub metadata (`src/lib/hubSeo.ts`, `src/lib/hubToolLabels.ts`), tool guide content (`src/features/{pdf/pdfToolContent,image/imageToolContent}/`), interactive tool UIs (`src/features/**/*.tsx`), shared components (`src/components/*.tsx`), error helper (`src/lib/errors.ts`), guides (`src/guides/`), prerender config (`vite.config.ts`), review docs (`docs/translations/`), and built output (`dist/sitemap.xml`, `dist/{hi,mr}/**/index.html`).  
**Governing rules:** `docs/rules/06-translation.md` (`TR-1`–`TR-10`), `docs/rules/05-seo.md` (`SEO-1`–`SEO-13`), `docs/rules/07-writing-style.md` (`WRITE-1`–`WRITE-10`), `docs/rules/03-code-structure.md` (`CODE-1`–`CODE-12`), `docs/rules/01-gemini-working.md` (`GEM-1`–`GEM-11`), `docs/rules/09-testing-release.md` (`TEST-1`–`TEST-12`).

---

## 1. Re-Audit Executive Summary (2026-12-27 — With Proof)

**Status:** Every phase (Phase 0 through Phase 4 Batch 4B) is **applied and verified in code and in `dist/`**. Remaining items are **non-blocking governance, consistency polish, and manual QA** (see Section 5).

| Surface | Total in English | Hindi (`hi`) Done | Marathi (`mr`) Done | Remaining | Verified Proof / Evidence |
| --- | ---: | ---: | ---: | ---: | --- |
| **Indexable URLs in `dist/sitemap.xml`** | **91** | **91** (100%) | **91** (100%) | **0** | `dist/sitemap.xml`: **273** `<loc>` (273 unique; 91 `en`, 91 `hi`, 91 `mr`; zero path diffs) |
| **Core static pages (`/`, `/about`, `/privacy`)** | **3** | **3** (100%) | **3** (100%) | **0** (+ `/not-found` UI) | `hiSeo.ts`/`mrSeo.ts` (91 routes each) + prerendered HTML verified |
| **Hub pages (7 hubs) + `/guides` index — UI & SEO** | **8** | **8** (100%) | **8** (100%) | **0** | `hiSeo.ts`/`mrSeo.ts`, `src/lib/hubSeo.ts`, `GuidesPage.tsx`, `dist/{hi,mr}/**/index.html` |
| **Guides (`src/guides/meta.ts` + articles)** | **13** | **13** (100%) | **13** (100%) | **0** | All 13 `src/guides/articles/{hi,mr}/*.ts` exist, registered in `guideContent.ts` & `loadGuide.ts`; `toolLinks.ts` handles Unicode/Devanagari inline links & `secondaryLinks` localization |
| **Tools — Hub card summary (`HUB_TOOL_LABELS`)** | **67** | **67** (100%) | **67** (100%) | **0** | Verified all 67 `TOOL_ROUTE_META` paths present in `hi` & `mr` |
| **Tools — SEO + H1 + `ToolInfoSection` (`steps/privacy/FAQs`)** | **67** | **67** (100%) | **67** (100%) | **0** | All 67 tools have `hiSeo`/`mrSeo`, `routeMeta.{hi,mr}` (`heading` + `staticDescription`), and `3` steps / `2` privacy lines / `3` FAQs in `PDF_TOOL_CONTENT` + `IMAGE_TOOL_CONTENT` |
| **Tools — Interactive Tool UI (`useI18n()` / `t()`)** | **67** | **67** (100%) | **67** (100%) | **0** | 60 `*Tool.tsx` screens call `useI18n()` directly; remaining 7 are thin wrappers delegating to localized views (`IdCardMergerToolView`, `PassportPhotoSheetToolView`, `ScreenshotSplitterToolView`, `ImageOcrTool`, `ScannedPdfToTextTool`) |
| **Tools — All 3 layers complete** | **67** | **67** (100%) | **67** (100%) | **0** | Verified across `hiSeo`/`mrSeo`, `routeMeta`, `ToolGuideContent`, and interactive UI/errors |
| **Dictionaries (`src/i18n/{en,hi,mr}.ts` + `dicts/`)** | **2,401 keys** | **2,401 keys** (100%) | **2,401 keys** (100%) | **0 missing** | 87 namespaces, 0 missing/extra keys, 88 intentionally identical brand/code/format/unit/placeholder/preset tokens (`TR-5`) |
| **Shared UI / Chrome (`src/components/*.tsx`)** | **32 TSX** | **32** (100%) | **32** (100%) | **0** | All 32 components in `src/components/` use `useI18n()` / `locale` / `t()`; `src/lib/errors.ts` routes all `ToolkitErrorCode` messages through `src/i18n/runtime.ts`; `vite.config.ts` `renderPrerenderNavbar` uses active locale dictionary |
| **Prerendered localized HTML (`dist/{hi,mr}/**/index.html`)** | **91 × 2 = 182** | **91** (100%) | **91** (100%) | **0 issues** | All 182 HTML files verified: Devanagari `title` (≤ 60 chars), `description` (≤ 155 chars), `h1`, `og:locale` (`hi_IN`/`mr_IN`), `canonical`, no `noindex`, `hreflang` (`en-IN,hi-IN,mr-IN,x-default`), no `>Related tools<` leak |
| **Automated tests & build** | **101 tests** | **101 pass** | **101 pass** | **0 fail** | `npm test` (101/101), `tsc --noEmit` (0 errors), `npm run build` (pass) |

*Baseline comparison (2026-12-26 initial audit → 2026-12-27 re-audit):* Indexable `hi`/`mr` URLs rose from **36 → 91** per locale (**163 → 273** total sitemap URLs); end-to-end translated tools rose from **7 / 67 (10.4%) → 67 / 67 (100%)**; translated guides rose from **3 / 13 (23.1%) → 13 / 13 (100%)**; dictionary keys grew from **411 → 2,401**; localized `src/components/*.tsx` rose from **13 → 32 / 32 (100%)**.

---

## 2. Verified Coverage Proof

### 2.1 Category-by-Category Tool Matrix (67 Tools)

| Category | Total Tools | `HUB_TOOL_LABELS` | `routeMeta` `hi`/`mr` | `hiSeo` & `mrSeo` | `ToolInfoSection` (`3/2/3`) | Interactive UI (`useI18n`/`t`) |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| **PDF** (`/pdf/*`) | 27 | 27 | 27 | 27 | 27 | **27** |
| **Convert** (`/convert/*`, `category: 'pdf'`) | 3 | 3 | 3 | 3 | 3 | **3** |
| **Image** (`/image/*`) | 16 | 16 | 16 | 16 | 16 | **16** |
| **QR** (`/qr/*`) | 6 | 6 | 6 | 6 | 6 | **6** |
| **Utilities** (`/utilities/*`) | 4 | 4 | 4 | 4 | 4 | **4** |
| **Developer** (`/developer/*`) | 6 | 6 | 6 | 6 | 6 | **6** |
| **Privacy** (`/private/*`) | 5 | 5 | 5 | 5 | 5 | **5** |
| **TOTAL** | **67** | **67 (100%)** | **67 (100%)** | **67 (100%)** | **67 (100%)** | **67 (100%)** |

*Thin wrapper verification:* The 7 `*Tool.tsx` files without direct `useI18n` imports are pure pass-through wrappers whose rendered implementations are fully localized:
- `src/features/image/IdCardMergerTool.tsx` → `idCardMerger/IdCardMergerToolView.tsx` (+ panels & hook)
- `src/features/image/PassportPhotoSheetTool.tsx` → `passportSheet/PassportPhotoSheetToolView.tsx` (+ panels & hook)
- `src/features/image/ScreenshotSplitterTool.tsx` → `screenshotSplitter/ScreenshotSplitterToolView.tsx` (+ preview)
- `src/features/image/ImageHindiOcrTool.tsx` & `ImageMarathiOcrTool.tsx` → `ImageOcrTool.tsx`
- `src/features/pdf/HindiPdfOcrTool.tsx` & `MarathiPdfOcrTool.tsx` → `ScannedPdfToTextTool.tsx`

### 2.2 Dictionary Verification (`src/i18n/{en,hi,mr}.ts` + `src/i18n/dicts/`)
- **Parity:** `en` = **2,401**, `hi` = **2,401**, `mr` = **2,401** (`0` missing, `0` extra, `87` namespaces).
- **Identical across all 3 locales (88 keys):** Verified brand names, URLs, format/unit/code tokens, filename placeholders, keyboard/preset abbreviations, and quick-start scannable titles (`brand.name`, `notFound.code`, `*.outputFilenamePlaceholder`, `*.pageSize.a4`/`letter`, `barcode.format.*`, `timestamp.zone.*`, `home.quickStart.*.label`, etc.) per `TR-5`.
- **Modular slices (`CODE-1`):** Every file inside `src/i18n/dicts/{en,hi,mr}/*.ts` is **≤ 400 lines**.

### 2.3 Guides & Linker Verification (`src/guides/`)
- **All 13 / 13 guides translated** across `src/guides/articles/{hi,mr}/*.ts`, registered in `src/guides/guideContent.ts` & `src/guides/loadGuide.ts`, indexed in `src/i18n/hiSeo.ts` & `src/i18n/mrSeo.ts`, and carrying Devanagari metadata + romanized/Hinglish/Marathi search `keywords` in `src/guides/meta.ts`.
- **Guide linker (`src/guides/toolLinks.ts`):** Uses Unicode/Devanagari word-boundary matching (without lookbehind for older iOS Safari compatibility), reuses `HUB_TOOL_LABELS` titles (plus stripped trailing-parenthetical aliases and English tool-name aliases), and localizes `secondaryLinks` labels automatically via `getLocalizedGuideMeta()` (with optional explicit `localized.secondaryLinks` overrides).
- **Callers verified:** Both `src/components/GuideArticlePage.tsx` and `vite.config.ts` pass active `locale` into `splitGuideTextWithToolLinks()`.

### 2.4 Shared Components, Errors & Prerender Verification
- All **32 / 32** files in `src/components/*.tsx` use `useI18n()` / `locale` / `t()`.
- `src/lib/errors.ts` maps all `ToolkitErrorCode` values to translation keys via `src/i18n/runtime.ts`.
- `vite.config.ts` (`renderPrerenderNavbar`) renders nav labels from the active locale dictionary (`nav.home`, `nav.pdf`, `nav.image`, `nav.convert`, `nav.qr`, `nav.private`, `nav.more`, `nav.ariaLabel`).
- All 182 localized prerendered HTML files (`dist/hi/**`, `dist/mr/**`) have **0** English `>Related tools<` leaks, valid `og:locale`, canonical URLs, Devanagari `title`/`description`/`<h1>`, and `hreflang` sets (`en-IN`, `hi-IN`, `mr-IN`, `x-default`).

---

## 3. Completed Phase Checklist

### Phase 0 — Structural Prep, Indexing Quick Wins & Shared Infrastructure
1. **[x] Modularize dictionaries (`CODE-1`, `CODE-7`, `TR-10`) — Done:** Split `src/i18n/{en,hi,mr}.ts` into domain modules under `src/i18n/dicts/{en,hi,mr}/`, keeping thin re-export barrels and duplicate-key guards in `src/i18n/keys.test.ts`.
2. **[x] Unlock indexing for 8 already-translated pages + 1 UI-done tool — Done:** Added `hiSeo.ts`/`mrSeo.ts` entries for all 7 hubs (`/pdf`, `/convert`, `/image`, `/qr`, `/utilities`, `/developer`, `/private`), `/guides`, and `/image/heic-converter` (`src/routeMeta/image.ts` + `imageToolContent`). *(Note: see Section 5 regarding `docs/translations/phase-0-step-2.md`.)*
3. **[x] Localize shared components & helpers (`TR-9`, `CODE-4`) — Done:** Added React-free `src/i18n/runtime.ts`; localized `RelatedTools`, `OcrOfflineCard`, `ProcessingStatus`, `RouteFallback`, `ErrorBoundary`, `ToolSearchBar`, `ToolSearchDialog`, `HighlightedText`, `src/lib/toolSearch*`, `src/lib/errors.ts`, `vite.config.ts` (`renderPrerenderNavbar` & `renderRelatedToolsHtml`), and localized `BreadcrumbList` JSON-LD labels/URLs. *(Note: see Section 5 regarding `docs/translations/phase-0-step-3.md`.)*

### Phase 1 — Finish All 23 "SEO-Done / English-UI" Tools
- **[x] Batch 1A (8 tools) — Done:** `/pdf/rotate`, `/pdf/delete-pages`, `/pdf/images-to-pdf`, `/pdf/to-images`, `/pdf/watermark`, `/pdf/sign`, `/pdf/lock`, `/pdf/unlock` (+276 keys in `pdfOrganize.ts`, `pdfSecuritySign.ts`). *(Note: see Section 5 regarding `docs/translations/phase-1-a.md`.)*
- **[x] Batch 1B (7 tools) — Done:** `/convert/pdf-to-word`, `/convert/word-to-pdf`, `/pdf/ocr`, `/pdf/hindi-ocr`, `/pdf/marathi-ocr`, `/image/ocr`, `/image/remove-background` (+160 keys in `convert.ts`, `ocrAndBg.ts`; `docs/translations/phase-1-b.md`).
- **[x] Batch 1C (8 tools) — Done:** `/image/convert`, `/image/editor`, `/image/metadata`, `/image/blur`, `/utilities/zip`, `/utilities/word-counter`, `/utilities/age-calculator`, `/developer/json-formatter` (+238 keys in `imageEdit.ts`, `utilities.ts`, `developer.ts`; `docs/translations/phase-1-c.md`).

### Phase 2 — High-Priority Public Tools Not Yet Translated (19 Tools)
- **[x] Batch 2A (10 tools) — Done:** `/pdf/redact`, `/pdf/editor`, `/image/id-card-merger`, `/image/passport-photo-sheet`, `/image/watermark`, `/image/screenshot-splitter`, `/qr/qr-reader`, `/qr/wifi-qr`, `/qr/contact-qr`, `/qr/barcode-generator` (+352 keys; `docs/translations/phase-2-a.md`).
- **[x] Batch 2B (5 Privacy tools) — Done:** `/private/password-generator`, `/private/sha256`, `/private/clean-url`, `/private/lock-file`, `/private/email-header` (+274 keys; `docs/translations/phase-2-b.md`).
- **[x] Batch 2C (4 Convert / Image OCR / Favicon tools) — Done:** `/convert/markdown-to-pdf`, `/image/hindi-ocr`, `/image/marathi-ocr`, `/image/favicon` (+82 keys; `docs/translations/phase-2-c.md`).

### Phase 3 — Long-Tail PDF & Developer Tools (17 Tools)
- **[x] Batch 3A (11 PDF tools) — Done:** `/pdf/extract`, `/pdf/reorder`, `/pdf/duplicate-pages`, `/pdf/reverse`, `/pdf/page-tools`, `/pdf/crop`, `/pdf/to-text`, `/pdf/text-to-pdf`, `/pdf/metadata`, `/pdf/compare`, `/pdf/bookmarks` (+351 keys; `docs/translations/phase-3-a.md`).
- **[x] Batch 3B (6 Utilities & Developer tools) — Done:** `/utilities/diff-checker`, `/developer/base64`, `/developer/csv-json`, `/developer/jwt-decoder`, `/developer/uuid-ulid`, `/developer/timestamp-converter` (+220 keys in `devDiffAndBase64.ts`, `devCsvJwtIdTime.ts`; `docs/translations/phase-3-b.md`).

### Phase 4 — Guide Linker Localization & Remaining 10 Guides
1. **[x] Localize `src/guides/meta.ts` — Done:** Extracted locale-aware linking into `src/guides/toolLinks.ts` (Unicode/Devanagari boundaries, `HUB_TOOL_LABELS` + stripped-paren & English aliases), localized `secondaryLinks` in `getLocalizedGuideMeta()`, updated `GuideArticlePage.tsx` and `vite.config.ts`, added `src/guides/meta.test.ts`.
2. **[x] Batch 4A (5 guides) — Done:** `resize-signature-image-exam-forms`, `hindi-ocr-pdf-and-images`, `marathi-ocr-pdf-and-images`, `is-it-safe-to-use-online-pdf-tools`, `compress-pdf-privately` (`docs/translations/phase-4-a.md`; 8/13 guides; 263 sitemap URLs).
3. **[x] Batch 4B (5 guides) — Done:** `merge-pdfs-without-uploading`, `remove-photo-location-gps`, `convert-word-to-pdf-offline`, `remove-background-from-photo`, `create-and-scan-qr-codes-privately` (`docs/translations/phase-4-b.md`; 13/13 guides; 273 sitemap URLs).

---

## 4. Glossary & Live Consistency Audit (`TR-3`, `TR-4`, `TR-5`)

| Concept | English | Hindi (`hi`) | Marathi (`mr`) | Re-Audit Result (2026-12-27) |
| --- | --- | --- | --- | --- |
| Brand | Private Toolkit | Private Toolkit | Private Toolkit | Consistent (`TR-5`) |
| Device | device | `डिवाइस` (60) | `डिवाइस` (60) | **Unified** (`0` occurrences of `डिव्हाइस` in either locale) |
| Background | background | `बैकग्राउंड` (24) / `background` (6) | `बॅकग्राउंड` (16) / `background` (13) / `बैकग्राउंड` (2) | **Minor drift** — see Section 5 item 4 |
| Reset | Reset | रीसेट | रीसेट | Consistent (`TR-4`) |
| Drag and drop | Drag and drop | खींचकर छोड़ें | ड्रॅग करून सोडा | Consistent (`TR-4`) |
| Draw signature | Draw signature | साइन बनाएँ | सही काढा | Consistent (`TR-4`) |
| Technical terms | PDF, JPG, PNG, WebP, OCR, QR, UPI, ZIP, browser, file, KB, MB, ₹ / Rs | Natural mixed script | Natural mixed script | Consistent (`TR-3`, `TR-5`) |

---

## 5. Open Follow-Ups Found in Re-Audit (Non-Blocking Polish & Sign-Off)

None of the items below break builds, tests, SEO indexing, or runtime translations, but they should be tracked to close out `/docs/rules` cleanly:

1. **Native Marathi reader review (`TR-2`):** All Marathi (`mr`) dictionary keys, SEO entries, tool guides, and 13 guide articles remain queued for review by a native Marathi reader.
2. **Manual browser & responsive layout QA (`TR-8`, `TEST-7`):** Automated checks cannot verify visual wrapping/clipping; manually check longer Hindi/Marathi buttons, tabs, and headers at **320 px**, **768 px**, and **1280 px+** in Chrome/Safari (desktop & mobile).
3. **Missing historical draft tables in `docs/translations/` (`TR-2` audit trail):** 9 review markdown files currently exist on disk (`phase-1-b.md`, `phase-1-c.md`, `phase-2-a.md`, `phase-2-b.md`, `phase-2-c.md`, `phase-3-a.md`, `phase-3-b.md`, `phase-4-a.md`, `phase-4-b.md`). The earlier references to `phase-0-step-2.md`, `phase-0-step-3.md`, and `phase-1-a.md` are **not present** in `docs/translations/`.
4. **Normalize `background` spelling drift (`TR-4`):**
   - Fix the 2 Marathi occurrences using Hindi `बैकग्राउंड` instead of Marathi `बॅकग्राउंड` / `background`:
     - `src/i18n/dicts/mr/image.ts:72`
     - `src/features/image/imageToolContent/optimizeAndEdit.ts:299`
   - Optionally standardize on one spelling per locale across the remaining `background` vs `बैकग्राउंड` (Hindi: 6 vs 24) and `background` vs `बॅकग्राउंड` (Marathi: 13 vs 16).
5. **Files over ~400 lines (`CODE-1`):** All modular `src/i18n/dicts/{en,hi,mr}/*.ts` slices are cleanly ≤ 400 lines, but 4 data/registry files exceed 400 lines and could be split later if desired:
   - `src/guides/meta.ts` (751 lines)
   - `src/lib/hubToolLabels.ts` (696 lines)
   - `src/i18n/hiSeo.ts` (462 lines)
   - `src/i18n/mrSeo.ts` (462 lines)
