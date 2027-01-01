# Verification Report: `docs/tools-two-column-layout-audit.md`

**Verified date:** 2027-01-01  
**Target report:** `docs/tools-two-column-layout-audit.md`  
**Status:** Read-only verification (**no app code or target audit file modified**)

---

## Summary

The audit's **counts, route coverage, and core shared-shell bottleneck findings are accurate**, but it contains **several factual errors about existing tool layouts** (most notably missing tools that *already* render two-column grids inside `672px`) and **two rollout-count inconsistencies**.

---

## 1. Verified Accurate

- **Route parity & totals:** Exact 1:1 match with `TOOL_COMPONENTS` in `src/routes.tsx` (**68 routes, 68 unique, 0 missing, 0 extra, 0 duplicates**).
- **Section counts (Section 5):** `30` (PDF & Convert) / `16` (Image) / `6` (QR & Barcode) / `5` (Utilities) / `6` (Developer) / `5` (Privacy) = **68**.
- **Verdict counts (Section 1 & Section 5):** **30 Tier 1 (`44%`)**, **26 Tier 2 (`38%`)**, **12 Tier 3 (`18%`)**.
- **`/convert` cross-list count:** Exactly **14** (`3` in `src/routeMeta/convert.ts` + `7` in `src/routeMeta/pdf/convertAndOptimize.ts` + `4` in `IMAGE_CONVERT_PATHS` in `src/lib/hubSeo/hubContent.ts`).
- **Shared shell constraints:**
  - `src/components/ToolLayout.tsx:37` — `max-w-2xl` (`672px`).
  - `src/components/ToolInfoSection.tsx:39` — `max-w-2xl`.
  - `src/components/RelatedTools.tsx:33` — `max-w-2xl`.
  - `src/styles/tokens.css:52` — `--container-max: 1280px`.
- **`/smartdrop` reference classes:**
  - `src/features/smartdrop/SmartDropPage.tsx:143` — `max-w-[var(--container-max)]`.
  - `src/features/smartdrop/SmartDropPage.tsx:259` — `grid-cols-1 gap-[var(--space-4)] lg:grid-cols-[minmax(280px,360px)_minmax(0,1fr)] lg:items-start lg:gap-[var(--space-5)]`.
  - `src/features/smartdrop/SmartDropQueuePanel.tsx:159` — `lg:sticky lg:top-[calc(var(--nav-height)+var(--space-4))]`.
- **Confirmed stacked/cramped tool descriptions:**
  - `src/features/utilities/zipEditor/ZipEditorSettingsPanel.tsx` — stacks all 6 panels (`ZipQuickSelectBar`, `ZipSavedPatterns`, `ZipAddFilesPanel`, `ZipTreeView`, `ZipChangesPanel`, compression selector).
  - `src/features/utilities/BarcodeGeneratorTool.tsx:92-129` — stacks `BarcodeValueField`, `BarcodePreviewPanel`, and `BarcodeOptionsPanel` vertically.
  - `src/features/convert/markdownToPdf/MarkdownEditorPanel.tsx:86` — `sm:grid-cols-2`.
  - `src/features/pdf/compare/ComparePdfsPreviewGrid.tsx:20` — `sm:grid-cols-2`.
  - `src/features/pdf/extract/ExtractPagesGrid.tsx:61` — `md:grid-cols-4`.
  - `src/features/pdf/pageEditor/PageEditorGrid.tsx:55`, `src/features/pdf/rotate/RotateSingleGrid.tsx:92`, `src/features/pdf/DeletePdfPagesTool.tsx:207`, `src/features/pdf/DuplicatePdfPagesTool.tsx:155`, `src/features/pdf/ReorderPdfPagesTool.tsx:135` — `md:grid-cols-3` thumbnail grids.
  - `src/features/image/idCardMerger/IdCardMergerToolView.tsx:67` — `sm:grid-cols-2`.

---

## 2. Factual Errors & Inaccuracies Found

| # | Area / Report Ref | Report Claim | Actual Code Behavior |
| ---: | --- | --- | --- |
| 1 | **QR tools** (Rows **#47–#50**, Section 3) | Form sits above / pushes live QR off screen; omitted from Section 3 existing-grid list. | **Already two-column:** `src/features/utilities/QrCodeCanvasPanel.tsx:161` uses `grid-cols-1 gap-[var(--space-6)] md:grid-cols-12` (`md:col-span-7` controls at line `162`, `md:col-span-5` live QR preview at line `340`), squeezed inside `672px`. |
| 2 | **`/pdf/crop`** (Row **#3**, Section 3) | Canvas and preview stack vertically; omitted from Section 3 existing-grid list. | **Already two-column:** `src/features/pdf/crop/CropCanvas.tsx:107` uses `grid-cols-1 gap-[var(--space-5)] lg:grid-cols-12` (`lg:col-span-7` Before/crop stage at line `108`, `lg:col-span-5` After preview at line `275`) inside `672px`. |
| 3 | **`DiffCheckerTool`** (Row **#54**, line `153`) | Describes `"split diff view"` / `"side-by-side diff lines"`. | Only the **two input textareas** use `md:grid-cols-2` (`src/features/utilities/DiffCheckerTool.tsx:63`). The **diff output** (`lines 216–265`) is a single-column **unified** list. *(Note: `src/features/pdf/compare/ComparePdfsDiffPanel.tsx:51-69` is also unified-only.)* |
| 4 | **`CsvJsonTool`** (Section 3, Phase 2, Row **#59**) | Grouped with tools that already split internally inside `672px` so widening alone fixes cramped panes. | `src/features/utilities/csvJson/CsvJsonSinglePanel.tsx` stacks input above `CsvJsonOutputPanel` vertically. The only `grid-cols-2` in the output panel is the `Code \| Table` toggle (`src/features/utilities/CsvJsonOutputPanel.tsx:79`). Side-by-side input/output requires a new split layout. |
| 5 | **`TimestampConverterTool`** (Section 3, Row **#61**) | Implies `Unix → Date` and `Date → Unix` already sit in `sm:grid-cols-2`. | `src/features/utilities/TimestampConverterTool.tsx:145` and `:362` only put the small **Seconds / Milliseconds** readouts in `sm:grid-cols-2`. The two converters themselves stack vertically. |
| 6 | **`WordCounterTool`** (Row **#55**) | Says `"Textarea + toolbar sit above stats & COMMON_FORM_LIMITS progress bars"`. | Layout order is reversed for stats: the live stats row sits **above** the textarea (`src/features/utilities/WordCounterTool.tsx:156`, `lg:grid-cols-7` squeezed inside `672px`), while `COMMON_FORM_LIMITS` (`line 289`, `lg:grid-cols-3`) sits below the toolbar. |
| 7 | **Omitted existing internal 2-column grids** | Not listed in Section 3 (and Row #52 describes QR Reader as a linear 1-column flow). | - `src/features/utilities/QrReaderTool.tsx:225`: `md:grid-cols-2` (file dropzone beside camera panel).<br>- `src/features/private/cleanUrl/CleanUrlParamsGrid.tsx:21`: `md:grid-cols-2` (Removed vs Kept params inside `672px`).<br>- `src/features/private/sha256/CompareTwoFilesPanel.tsx:343`: `md:grid-cols-2` (File A vs File B inside `672px`). |

---

## 3. Minor & Rollout Count Mismatches

- **`HubPageLayout.tsx:25` width:** Uses `md:grid-cols-[minmax(0,1fr)_20rem]` (`320px`) and `lg:grid-cols-[minmax(0,1fr)_23rem]` (`368px`), not `360px` (Section 3, line `45`).
- **`SmartDropEmptyState.tsx:82,88`:** Centered empty-state container uses `max-w-3xl` inside `SmartDropPage.tsx`'s `max-w-[var(--container-max)]`.
- **Phase 2–4 total is `31`, not `30`:** Section 6 lists `5` (Phase 2) + `17` (Phase 3) + `9` (Phase 4) = **31** routes because Phase 2 includes `/developer/timestamp-converter`, which is classified as **Tier 2** in Section 5.
- **Phase 5 count (`20`):** Section 6 says `"20 PDF/Image/OCR/Convert batch tools"`, whereas **25** Tier 2 tools remain outside Phase 2 (`21` PDF/Image/OCR/Convert tools plus `word-counter`, `password-generator`, `clean-url`, and `sha256`).
