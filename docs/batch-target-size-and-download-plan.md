# Rollout Plan: Multiple Files, Target Size & Separate/ZIP Downloads Across All Tools

**Date:** 2026-12-27  
**Status:** Proposed plan (no source code changes made)  
**Scope:** All **68 tools** registered in `src/routeMeta/` and `src/routes.tsx`  
**Reference implementation:** `Compress PDF` (`/pdf/compress`)

---

## 1. Objective & Reference Pattern

Replicate the three upgrades completed in **Compress PDF** (`/pdf/compress`) across every tool on the website **where each capability is technically sound and honest**:

1. **Multiple files (batch queue):** Replace single-file input (`multiple={false}`, `files.slice(0, 1)`) with a multi-file queue featuring per-file cards, individual `X` removal, per-file password unlock prompts (for PDF tools), per-file error/status handling, and sequential memory-safe processing (`PERF-2`).
2. **Target file size (`KB` / `MB`):** Offer a `Quality / Standard` vs `Target file size` mode with a numeric input + `KB`/`MB` segmented toggle and honest fallback notice when a file cannot shrink below the requested ceiling (`WRITE-3`).
3. **Download separately or as ZIP:** Replace ZIP-only multi-file outputs with a consistent **Download mode** preference (`ZIP archive` vs `Separate files`), an action bar offering both **Download all separately** (staggered browser downloads) and **Download ZIP**, plus per-file download buttons in the file list.

---

## 2. Compliance With `/docs/rules`

Every implementation wave must follow all rules in `/docs/rules/`:

- **Privacy & Security (`PRIV-1` to `PRIV-13`):**
  - Zero network calls, backend routes, telemetry, or external assets (`PRIV-1`, `PRIV-3`, `PRIV-12`).
  - Process files strictly in browser memory / Web Workers (`PRIV-2`). Never save filenames, passwords, passphrases, or file contents in `localStorage`/`IndexedDB` (`PRIV-4`, `PRIV-5`).
  - Revoke `URL.createObjectURL` handles, zero out temporary `<canvas>` dimensions, and destroy `pdf.js` loading tasks after **each** file in a batch (`PRIV-6`, `PERF-2`).
  - Never expose filenames or file contents inside error messages (`PRIV-7`).
  - Honest security guarantees (`PRIV-9`, `TOOL-7`): security tools such as **Redact PDF** and **Blur & Redact Image** will NOT blindly compress to aggressive KB targets that blur/degrade redaction integrity or bypass interactive per-page review.
- **Code Structure (`CODE-1` to `CODE-12`):**
  - Keep every file **under ~400 lines** (`CODE-1`). Split multi-file hooks (`useBatchTool.ts`) and view panels cleanly (`CODE-3`). Note: several existing tools (`ImageCompressTool.tsx`, `SplitPdfTool.tsx`, `PdfToImagesTool.tsx`, `ScreenshotSplitterToolView.tsx`, `ImageResizeTool.tsx`, `ImageMetadataTool.tsx`) are already >400 lines and will be refactored during their respective waves.
  - Reuse shared helpers (`CODE-4`): `getBaseName`, `downloadBlob`, `formatFileSize`, `checkFileSizeLimits`, `checkMegapixelLimit`, `ToolkitError`, `ToolLayout`, `FileDropzone`, `DownloadButton`, `PdfPasswordPrompt`.
  - Keep thin re-export files (`src/services/pdfService.ts`, `src/services/index.ts`, `src/routeMeta.ts`) working (`CODE-7`).
  - No `any`, no `@ts-ignore` (`CODE-6`), no `console.log`, no empty `catch` blocks (`CODE-12`).
  - No new npm libraries (`GEM-5`); reuse bundled `JSZip`, `pdf-lib`, `pdfjs-dist`, `qpdf-wasm`, `tesseract.js`, `docx`, `mammoth`, `libheif-js`, and `qrcode`.
- **Adding / Updating Tools & Route Metadata (`TOOL-1` to `TOOL-8`, `04-adding-a-tool.md`):**
  - Update `inputMode` (`'single'` → `'multiple'`) in `src/routeMeta/<category>.ts` whenever a tool gains multi-file support so `src/lib/smartMatch.ts` ranks it accurately and clears `singleFileOnly`.
  - Ensure every PDF batch tool supports per-file inline `PdfPasswordPrompt` (`TOOL-6`).
  - Keep `ToolLayout` structure (`UI-4`), all 5 states (`UI-5`: empty, loading+progress+cancel, success, error, disabled), `320px` mobile width (`UI-1`), `>= 44px` touch targets (`UI-2`), `tokens.css` variables + light/dark themes (`UI-3`), no `alert()`/`confirm()` (`UI-10`).
- **Writing Style, Translation & SEO (`WRITE-1..10`, `TR-1..10`, `SEO-1..13`):**
  - Simple Indian English with British spellings (`colour`, `organise`, `licence`), plain limits, short verb-first button labels (`WRITE-1`, `WRITE-3`, `WRITE-5`).
  - Add new keys in `src/i18n/dicts/en/*.ts` first (`TR-1`), author draft tables in `docs/translations/` (`TR-2`), keep `en`, `hi`, and `mr` key-identical (`TR-10` / `src/i18n/keys.test.ts`), update `seoTitle`/`seoDescription`/`staticDescription` (`en`, `hi`, `mr`) and `src/i18n/hiSeo.ts` + `mrSeo.ts` (`TR-6`, `TR-7`).
  - Verify built HTML under `dist/<path>/index.html` after SEO updates (`SEO-13`).
- **Performance & Memory (`PERF-1` to `PERF-9`):**
  - Run batches **one file (and one page) at a time** sequentially rather than `Promise.all` over multiple large PDFs/images (`PERF-2`).
  - Use `AbortController` / `AbortSignal` so users can cancel long batches cleanly (`PERF-3`).
  - Respect `FILE_SIZE_WARNING_BYTES` (`50 MB`) and `TOTAL_SIZE_WARNING_BYTES` (`200 MB`) already enforced in `FileDropzone` (`src/lib/limits.ts`), plus `MEGAPIXEL_WARNING_THRESHOLD` (`50 MP`) per image.
- **Testing & Release (`TEST-1` to `TEST-12`):**
  - Add `*.test.ts` unit tests for all new pure batch/target-size/filename helpers (`TEST-2`).
  - Update `src/lib/smartMatch.test.ts`, `src/i18n/keys.test.ts`, and `FEATURES.md` (`TEST-9`, `TEST-11`).
  - Run `npm run lint`, `npm test`, and `npm run build` at every wave and mark browser-only flows honestly until hand-tested (`GEM-4`, `GEM-6`, `GEM-10`, `TEST-4`).

---

## 3. Honest Applicability Policy (Why Not Every Feature Applies to Every Tool)

Applying all 3 features mechanically to tools where they do not fit would break guarantees or degrade output (`WRITE-3`, `PRIV-9`). Each of the 68 tools falls into one of four clear categories:

| Category | Multi-File Input | Target Size (`KB`/`MB`) | ZIP / Separate Output | Where Applied |
| :--- | :--- | :--- | :--- | :--- |
| **Type A — Lossy Compression / Rescaled Binary Output** | Yes | **Yes** (JPG / WebP / re-rendered PDF) | Yes | `Compress PDF` (done), `Compress Image`, `Resize Image`, `Convert Image`, `HEIC/AVIF/SVG Converter`, `Watermark Image`, `Crop & Edit Image` (single input + target KB), `PDF to Images`, `Photos & Images to PDF` (target PDF KB/MB) |
| **Type B — Unattended Lossless / Conversion / Extraction Batch** | Yes | **No** *(lossless structural edits, encryption, or deterministic text/DOCX/JSON/hash output cannot hit arbitrary KB ceilings without destroying text layers or integrity)* | Yes (outputs + manifests) | `Rotate PDF` (quick batch), `Reverse PDF`, `Add Blank Pages & Resize` (resize mode), `Watermark PDF`, `Lock PDF`, `Unlock PDF`, `PDF Metadata`, `PDF to Text`, `PDF OCR` (EN/HI/MR), `Text to PDF`, `PDF to Word`, `Word to PDF`, `Markdown to PDF`, `Remove Background`, `Remove Photo Metadata`, `Image OCR` (EN/HI/MR), `QR Reader`, `Base64`, `CSV↔JSON`, `JSON Formatter`, `Lock & Unlock Files`, `SHA-256`, `Email Header` |
| **Type C — Single-Input Multi-Output (Dual Download Upgrade)** | Single *(interactive range/tile/asset selector)* | Optional / N/A | **Yes** *(add Separate + ZIP alongside existing ZIP)* | `Split PDF`, `Extract PDF Pages`, `Favicon Generator`, `Screenshot Splitter`, `ZIP Create & Extract` (Extract tab: "Download all separately") |
| **Type D — Inherently Single-Item / Fixed Pair / Pure Form/Text Utility** | No *(fixed `two` files, live interactive canvas per file, or no file input)* | No | No | `Merge PDF` (N→1), `Compare PDFs` (`two`), `ID Card Merger` (`two`), `Redact PDF` (`PRIV-9`), `Sign PDF`, `Crop PDF`, `Delete/Reorder/Duplicate/Page Editor/Bookmarks` (per-page interactive), `Blur & Redact Image` (`PRIV-9`), `Passport Photo Sheet`, `ZIP Editor`, `Password Generator` (`PRIV-5`), `Clean URL` (`PRIV-10`), `Word Counter`, `Age Calculator`, `Diff Checker`, `JWT Decoder`, `UUID/ULID`, `Timestamp`, `UPI / Wi-Fi / Contact QR`, `QR Generator`*, `Barcode Generator`* |

*\*Optional enhancement in Wave 6: bulk line-by-line / CSV generation of plain QR Codes and Code 128/EAN-13 Barcodes into ZIP or separate PNGs.*

---

## 4. Shared Architecture & Reusable Modules (`Wave 1`)

Before modifying individual tools, extract shared primitives so 40+ batch tools do not duplicate identical code (`CODE-1`, `CODE-3`, `CODE-4`, `UI-3`):

```
src/lib/download.ts              ──▶ downloadBlob() + downloadFilesSequentially(items, delayMs=180)
src/lib/targetSize.ts            ──▶ parseTargetSizeBytes(), formatTargetLabel(), TargetUnit ('kb' | 'mb')
src/lib/batchNames.ts            ──▶ dedupeOutputFilenames(names, suffixFn) (generalized from compressTarget.ts)
src/lib/batchRunner.ts           ──▶ runSequentialBatch(items, fn, signal, onProgress) [1 item at a time, PERF-2]

src/components/
  ├── TargetSizeControl.tsx      ──▶ Mode toggle (Quality vs Target size) + numeric input + KB/MB switch
  ├── BatchDownloadControls.tsx  ──▶ ZIP vs Separate toggle + "Download all separately" + "Download ZIP"
  └── BatchResultSummary.tsx     ──▶ Compact 3-stat or N-file summary + warning banner (targetMet / isLarger)

src/services/image/
  └── encodeTargetSize.ts        ──▶ Reusable binary-search JPEG/WebP canvas encoder to hit targetBytes
```

### Shared Rules for All Batch UIs (`UI-1` to `UI-10`)
- **Single-file fast path:** If the user selects only **1 file**, the result area renders the clean single-file **Download** button (no unnecessary ZIP wrapper), matching `CompressPdfResultPanel.tsx` and `ImageWatermarkTool`.
- **Multi-file export (`>= 2` outputs):** Always builds `results[]` + ZIP archive (or builds ZIP on demand when large) and renders `BatchDownloadControls` with:
  - Setting toggle: **Download as: `ZIP archive` | `Separate files`** (promotes user's preferred button to `variant="primary"` and keeps the other as `variant="secondary"` so both remain 1 click away).
  - Individual per-file **Download** button inside each file card (plus **Download original** if compressed output became larger).
- **Cancel & Cleanup:** Long batches expose a **Cancel** button wired to `AbortController`; cancelling aborts remaining items, cleans up canvas/PDF tasks (`PRIV-6`), and resets cleanly to `'idle'`.
- **Name collisions:** `dedupeOutputFilenames` guarantees no duplicate names inside ZIP archives (e.g., `scan.pdf` in two different folders → `scan-compressed.pdf`, `scan-compressed-2.pdf`).

---

## 5. Complete Tool-by-Tool Audit & Plan (All 68 Tools)

### 5.1 PDF Tools (`src/routeMeta/pdf.ts` — 27 tools)

| # | Route & Tool | Current State | Planned Changes | Wave | Notes & Honest Limits |
| :-: | :--- | :--- | :--- | :-: | :--- |
| 1 | `/pdf/compress` **Compress PDF** | **Done** (`multiple`, target KB/MB, ZIP/separate) | None (reference implementation) | — | Completed. Target size applies per PDF. |
| 2 | `/pdf/to-images` **PDF to Images** | `single`, JPG/PNG/WebP + DPI/quality, ZIP-only when >1 page | **Multi-PDF** queue + **Target KB/MB** per image (JPG/WebP) + **ZIP / Separate** download (`Zip` of folders/renamed images + `Download all separately`) | W3 | Sequential page-by-page rendering (`PERF-2`) with per-file `PdfPasswordPrompt` & cancel. |
| 3 | `/pdf/split` **Split PDF** | `single`, multi-output ZIP-only when >1 file | Keep single interactive PDF input; add **ZIP / Separate** download toggle + per-part file list + **Download all separately** | W2 | Split ranges differ per PDF so multi-PDF batch isn't intuitive; dual download solves multi-output friction cleanly. |
| 4 | `/pdf/extract` **Extract PDF Pages** | `single`, combined PDF or ZIP-only when >1 file | Keep single thumbnail selector; add **ZIP / Separate** toggle + per-page file list + **Download all separately** | W2 | Interactive page-selection tool. |
| 5 | `/pdf/reverse` **Reverse PDF Pages** | `single`, 1 PDF output | Add **Multi-PDF** batch + per-file `PdfPasswordPrompt` + **ZIP / Separate** download (`*-reversed.pdf`) | W3 | Lossless `pdf-lib` page copy; Target size N/A (would destroy text layer). |
| 6 | `/pdf/watermark` **Watermark & Page Numbers** | `single`, 1 PDF output | Add **Multi-PDF** batch (stamp same watermark/page-numbers across all selected PDFs) + `PdfPasswordPrompt` + **ZIP / Separate** | W3 | Page-range option applies cleanly when set to `All pages` or validated per file. Target size N/A. |
| 7 | `/pdf/lock` **Lock PDF** | `single`, `qpdf-wasm` AES-256 | Add **Multi-PDF** batch (encrypt selected PDFs with shared user/owner passwords & permissions) + **ZIP / Separate** | W3 | Warn if any PDF is already locked (`PdfPasswordPrompt` unlock before re-lock). Target size N/A. |
| 8 | `/pdf/unlock` **Unlock PDF** | `single`, `qpdf-wasm` | Add **Multi-PDF** batch ("Try one password on all locked files" + per-file `PdfPasswordPrompt` fallback) + **ZIP / Separate** | W3 | Passwords stay strictly in memory (`PRIV-5`). Target size N/A. |
| 9 | `/pdf/metadata` **View or Remove PDF Info** | `single`, 1 PDF output | Add **Multi-PDF** batch ("Inspect single or clear Info dictionary across all selected PDFs") + `PdfPasswordPrompt` + **ZIP / Separate** | W3 | Preserve honest `PRIV-9` limit note (Info dictionary only, not XMP). |
| 10 | `/pdf/page-tools` **Add Blank Pages & Resize** | `single`, blank insert + resize A4/Letter | Add **Multi-PDF** batch when using **Resize all pages to A4 / Letter** + **ZIP / Separate** (single-file for positional blank page insert) | W3 | Clear UI mode split (`Batch Resize` vs `Insert Blank Pages`). |
| 11 | `/pdf/rotate` **Rotate PDF** | `single`, per-page thumbnail grid | Add optional **Batch Rotate All Pages (90° L / 90° R / 180°)** mode for **Multi-PDF** + **ZIP / Separate**, keeping visual per-page mode for 1 PDF | W5 | Preserves existing thumbnail grid when 1 PDF is loaded. |
| 12 | `/pdf/images-to-pdf` **Photos & Images to PDF** | `multiple`, outputs 1 PDF | Already `multiple` → 1 PDF; add optional **Target PDF size (`KB`/`MB`)** mode (re-encodes embedded images at calibrated JPEG quality to fit PDF budget) | W3 | Great fit for Indian exam/admission upload portals! Target-not-met warning if image count exceeds minimum floor. |
| 13 | `/pdf/to-text` **PDF to Text** | `single`, copies or downloads 1 `.txt` | Add **Multi-PDF** batch + `PdfPasswordPrompt` + per-file `.txt` download / **ZIP** (`*.txt`) / Combined `.txt` view | W4 | No target size (plain text). |
| 14 | `/pdf/ocr` **Scanned PDF to Text (OCR)** | `single`, English `tesseract.js` | Add **Multi-PDF** queue (one PDF & one page at a time, worker reused across queue, cancel supported) + **ZIP / Separate** `.txt` exports | W4 | Strict memory cleanup between files (`PERF-2`). |
| 15 | `/pdf/hindi-ocr` **Hindi PDF OCR** | `single`, Hindi `tesseract.js` | Same multi-PDF queue + **ZIP / Separate** `.txt` exports (shared OCR PDF batch helper) | W4 | Reuse batch hook with `/pdf/ocr`. |
| 16 | `/pdf/marathi-ocr` **Marathi PDF OCR** | `single`, Marathi `tesseract.js` | Same multi-PDF queue + **ZIP / Separate** `.txt` exports | W4 | Reuse batch hook with `/pdf/ocr`. |
| 17 | `/pdf/text-to-pdf` **Text to PDF** | `single` (paste or 1 `.txt`) | Add **Multi-`.txt`** batch conversion (paste tab stays 1; file upload tab supports N `.txt` files) + **ZIP / Separate** PDFs | W4 | Shared Helvetica WinAnsi limits notice (`FEATURES.md`). |
| 18 | `/pdf/merge` **Merge PDF** | `multiple`, outputs 1 merged PDF | Already `multiple`; intentionally produces **1 merged PDF** (target size N/A for lossless merge; link to Compress PDF after merge) | — | Add helpful post-merge suggestion link to `/pdf/compress`? Optional, no bloat. |
| 19 | `/pdf/delete-pages` **Delete PDF Pages** | `single`, visual page clicks | Keep single-document interactive (`inputMode: 'single'`) — page numbers are file-specific | — | Excluded from batch (`single`). |
| 20 | `/pdf/reorder` **Reorder PDF Pages** | `single`, drag/arrow grid | Keep single-document interactive (`inputMode: 'single'`) | — | Excluded from batch (`single`). |
| 21 | `/pdf/duplicate-pages` **Duplicate PDF Pages** | `single`, per-page clone | Keep single-document interactive (`inputMode: 'single'`) | — | Excluded from batch (`single`). |
| 22 | `/pdf/editor` **Edit PDF Pages (All-in-One)** | `single`, visual workspace | Keep single-document interactive (`inputMode: 'single'`) | — | Excluded from batch (`single`). |
| 23 | `/pdf/crop` **Crop PDF** | `single`, interactive visual crop box | Keep single-document interactive (`inputMode: 'single'`); optional numeric-margin batch crop could be considered later | — | Visual crop box coordinates vary per document aspect/layout. |
| 24 | `/pdf/sign` **Sign PDF** | `single`, interactive signature placement | Keep single-document interactive (`inputMode: 'single'`) | — | Placing signatures blindly across arbitrary PDFs is unsafe UX. |
| 25 | `/pdf/redact` **Redact PDF** | `single`, visual box redaction + flatten | Keep single-document interactive (`inputMode: 'single'`), NO lossy target KB slider (`PRIV-9`) | — | Security-critical (`PRIV-9`): every page requires human review & readable flattening. |
| 26 | `/pdf/compare` **Compare PDFs** | `two` (File A vs File B) | Keep `inputMode: 'two'` fixed pair; add `.txt` / diff report download? Not requested; stays pair diff | — | Inherently 2-file diff. |
| 27 | `/pdf/bookmarks` **PDF Bookmarks (Outline)** | `single`, interactive outline tree | Keep single-document interactive (`inputMode: 'single'`) | — | Outlines are document-specific. |

---

### 5.2 Convert Tools (`src/routeMeta/convert.ts` — 3 tools)

| # | Route & Tool | Current State | Planned Changes | Wave | Notes & Honest Limits |
| :-: | :--- | :--- | :--- | :-: | :--- |
| 28 | `/convert/pdf-to-word` **PDF to Word** | `single`, `.pdf` → `.docx` | Add **Multi-PDF** batch + `PdfPasswordPrompt` + **ZIP / Separate** `.docx` downloads | W4 | Keep text-only notice (`TOOL-4`). Target size N/A (`.docx` XML). |
| 29 | `/convert/word-to-pdf` **Word to PDF** | `single`, `.docx` → `.pdf` | Add **Multi-`.docx`** batch + **ZIP / Separate** PDF downloads | W4 | Keep basic-layout / Helvetica notice (`TOOL-4`). Target size N/A. |
| 30 | `/convert/markdown-to-pdf` **Markdown to PDF** | `single` (paste or 1 `.md`) | Add **Multi-`.md`** batch mode alongside live paste/single preview + **ZIP / Separate** PDF downloads | W4 | Keep paste-and-live-preview tab intact for single text input. |

---

### 5.3 Image Tools (`src/routeMeta/image.ts` — 16 tools)

| # | Route & Tool | Current State | Planned Changes | Wave | Notes & Honest Limits |
| :-: | :--- | :--- | :--- | :-: | :--- |
| 31 | `/image/compress` **Compress Image** | `multiple`, target KB/MB, ZIP-only for >1 file | Add **Download mode (`ZIP` vs `Separate`)** + **Download all separately** + per-item **Download** buttons + refactor `<400` lines | W2 | Already has target size & worker; brings parity with `Compress PDF`. |
| 32 | `/image/resize` **Resize Image** | `single`, px/%/preset → JPG/PNG/WebP | Add **Multi-Image** batch (re-encode all at chosen % / width / height / preset) + **Target KB/MB** (when JPG/WebP) + **ZIP / Separate** | W2 | Lock aspect / fit-within dimensions works cleanly across heterogeneous photo batches! |
| 33 | `/image/convert` **Convert Image Format** | `single`, JPG/PNG/WebP/BMP | Add **Multi-Image** batch + **Target KB/MB** (when target is JPG or WebP) + **ZIP / Separate** | W2 | Honest note: Target KB hidden/disabled for lossless PNG and BMP (`WRITE-3`). |
| 34 | `/image/heic-converter` **HEIC, AVIF & SVG to JPG/PNG** | `multiple`, ZIP + per-item button, quality slider | Add **Target KB/MB** when output is JPG + **Download mode (`ZIP` / `Separate`)** + **Download all separately** button | W2 | Native / local `libheif.wasm` decoding stays sequential & zero-CDN (`PRIV-3`). |
| 35 | `/image/watermark` **Watermark Image** | `multiple`, ZIP + per-item buttons, JPG/PNG/WebP | Add **Target KB/MB** (when output is JPG/WebP) + **Download mode (`ZIP` / `Separate`)** + **Download all separately** button | W2 | Already uses shared `Watermark` batch architecture. |
| 36 | `/image/metadata` **Remove Photo Location & Info** | `single`, inspect EXIF + clean 1 image | Add **Multi-Image** batch (show tag summary per photo & strip EXIF/GPS across all) + **ZIP / Separate** | W2 | Preserves honest `PRIV-9` canvas re-encoding note. |
| 37 | `/image/favicon` **Favicon Generator** | `single` logo → 5 PNG sizes in ZIP + per-icon buttons | Keep 1 input logo; add **Download mode (`ZIP` / `Separate`)** + **Download all separately** button | W2 | All 5 PNG outputs downloadable at once without ZIP if preferred. |
| 38 | `/image/screenshot-splitter` **Screenshot Splitter** | `single` tall/wide image → ZIP of tiles or A4 PDF | Keep single input; add **Separate tile downloads** (`Download all separately` + individual tile list) alongside ZIP & A4 PDF | W2 | Also refactor `ScreenshotSplitterToolView.tsx` (<400 lines, `CODE-1`). |
| 39 | `/image/editor` **Crop & Edit Image** | `single`, interactive crop/rotate/adjustments | Keep single interactive crop canvas; add optional **Target KB/MB** export when saving JPG/WebP | W6 | Interactive crop coordinates are specific to 1 photo. |
| 40 | `/image/remove-background` **Remove Background** | `single`, MODNet Worker → transparent PNG | Add **Multi-Image** batch queue (processes 1 portrait at a time in Worker, releases buffers `PERF-2`) + **ZIP / Separate** transparent PNGs | W4 | Warn cleanly on phones above 5–10 images or large dimensions (`PERF-2`). Target KB N/A (PNG cutout). |
| 41 | `/image/ocr` **Image to Text (OCR)** | `single`, English `tesseract.js` Worker | Add **Multi-Image** batch queue (sequential OCR, cancel button) + per-image `.txt` / Combined `.txt` / **ZIP / Separate** | W4 | Reuses existing single Tesseract Worker across queue. |
| 42 | `/image/hindi-ocr` **Hindi Image to Text (OCR)** | `single`, Hindi `tesseract.js` Worker | Same multi-image queue + Combined / **ZIP / Separate** `.txt` exports | W4 | Same shared batch hook. |
| 43 | `/image/marathi-ocr` **Marathi Image to Text (OCR)** | `single`, Marathi `tesseract.js` Worker | Same multi-image queue + Combined / **ZIP / Separate** `.txt` exports | W4 | Same shared batch hook. |
| 44 | `/image/blur` **Blur & Redact Image** | `single`, interactive rectangle drawing | Keep single-image interactive (`inputMode: 'single'`); NO lossy target KB slider (`PRIV-9`) | — | Redaction areas require human placement (`PRIV-9`). |
| 45 | `/image/id-card-merger` **ID Card Merger** | `two` (Front + Back) → A4 PDF or PNG | Keep fixed `two`-file front/back layout (`inputMode: 'two'`); optional target KB for PNG/JPG not needed | — | Specific 2-sided ID workflow. |
| 46 | `/image/passport-photo-sheet` **Passport Photo Sheet** | `single` → 300 DPI `4×6` / `A4` print sheet | Keep `single` interactive crop & exact 300 DPI print sizing (`WRITE-3` print accuracy) | — | Lowering resolution/quality arbitrarily would ruin form/print DPI. |

---

### 5.4 QR & Barcode Tools (`src/routeMeta/qr.ts` — 6 tools)

| # | Route & Tool | Current State | Planned Changes | Wave | Notes & Honest Limits |
| :-: | :--- | :--- | :--- | :-: | :--- |
| 47 | `/qr/qr-reader` **QR Code Reader** | `single` image or live camera | Add **Multi-Image** upload queue (scan multiple QR screenshots in one pass, copy all results or export `.txt`/`.csv`) | W5 | Live camera tab stays single stream; image dropzone accepts `multiple`. |
| 48 | `/qr/qr-generator` **QR Code Generator** | `text`, 1 URL/text → 1 PNG | Optional **Bulk mode** (one URL/text per line or `.txt` → generate N PNGs with **ZIP / Separate** download) | W6 | Pure generator; target KB N/A (crisp PNG QR scannability). |
| 49 | `/qr/barcode-generator` **Barcode Generator** | `text`, 1 value → PNG/SVG | Optional **Bulk mode** (one value per line → validate check digits per item, export N PNGs/SVGs as **ZIP / Separate**) | W6 | Keep GS1 disclaimer (`TOOL-4`, `FEATURES.md`). |
| 50 | `/qr/upi-qr` **UPI QR Code Generator** | `text` form (`TOOL-7` Rs 1 safety notice) | **Excluded** from multi-file / target KB / ZIP | — | Financial payment QR requires manual verification of single UPI ID (`TOOL-7`). |
| 51 | `/qr/wifi-qr` **Wi-Fi QR Code Generator** | `text` form | **Excluded** (single SSID/password form) | — | Pure form generator (`inputMode: 'text'`). |
| 52 | `/qr/contact-qr` **Contact QR Code Generator (vCard)** | `text` form | **Excluded** (single vCard form) | — | Pure form generator (`inputMode: 'text'`). |

---

### 5.5 Utilities (`src/routeMeta/utilities.ts` — 5 tools)

| # | Route & Tool | Current State | Planned Changes | Wave | Notes & Honest Limits |
| :-: | :--- | :--- | :--- | :-: | :--- |
| 53 | `/utilities/zip` **ZIP Create & Extract** | `multiple` in Create mode; `single` ZIP in Extract mode (1-by-1 file download) | In **Extract** mode: add **Download all separately** + checkboxes to **Download selected separately or as a filtered ZIP** | W5 | Multi-file creation already outputs ZIP. Target size N/A (deflate level already adjustable). |
| 54 | `/utilities/zip-editor` **Edit ZIP Online** | `single` `.zip`, folder tree, add files/folder, rules, export `<name>-edited.zip` | Keep single archive editing (`inputMode: 'single'`); compression level already supported (`0–9`), add optional **Export selected folder/files**? Low priority | — | Multi-file add inside ZIP already implemented cleanly. |
| 55 | `/utilities/word-counter` **Word & Character Counter** | `text` only | **Excluded** (live text editor utility) | — | No binary output / target KB. |
| 56 | `/utilities/age-calculator` **Age Calculator** | `text`/date inputs | **Excluded** (date calculator) | — | Interactive form calculator. |
| 57 | `/utilities/diff-checker` **Text Diff Checker** | `text` (two textareas) | **Excluded** (interactive 2-pane diff) | — | Pure text diff. |

---

### 5.6 Developer Tools (`src/routeMeta/developer.ts` — 6 tools)

| # | Route & Tool | Current State | Planned Changes | Wave | Notes & Honest Limits |
| :-: | :--- | :--- | :--- | :-: | :--- |
| 58 | `/developer/base64` **Base64 Encoder & Decoder** | `single` file or UTF-8 text | In File tab: accept **Multiple files** (batch File → Base64 `.txt`/JSON bundle) + **ZIP / Separate** `.txt` exports | W5 | Preserve Base64-is-not-encryption note. |
| 59 | `/developer/csv-json` **CSV ↔ JSON Converter** | `single` file or pasted text | Add **Multi-file** CSV/JSON batch conversion tab/mode + **ZIP / Separate** (`.json` / `.csv`) downloads | W5 | Keep live preview table for single/pasted input. |
| 60 | `/developer/json-formatter` **JSON Formatter & Validator** | `text` only | Optional **Multi-`.json`** file dropzone tab (format/minify/validate N JSON files with per-file pass/error) + **ZIP / Separate** | W5 | Uses `JSON.parse` only (`PRIV-11`). |
| 61 | `/developer/jwt-decoder` **JWT Decoder** | `text` only (`TOOL-7` token secret note) | **Excluded** (tokens are secrets; never batch export to disk) | — | `TOOL-7` / `PRIV-5`. |
| 62 | `/developer/uuid-ulid` **UUID / ULID Generator** | `text` (already generates 1–500 bulk) | **Excluded** from multi-file/target-size/ZIP (optionally `.txt` download already covers bulk copy) | — | Pure generator. |
| 63 | `/developer/timestamp-converter` **Timestamp Converter** | `text` input | **Excluded** (live epoch converter) | — | Pure text/date converter. |

---

### 5.7 Privacy Tools (`src/routeMeta/private.ts` — 5 tools)

| # | Route & Tool | Current State | Planned Changes | Wave | Notes & Honest Limits |
| :-: | :--- | :--- | :--- | :-: | :--- |
| 64 | `/private/lock-file` **Lock & Unlock Files or Text** | `single` file or text (Web Crypto AES-256-GCM + PBKDF2 600k) | Add **Multi-File** lock/unlock batch (encrypt/decrypt N files with shared in-memory passphrase, fresh random salt/IV per file `PRIV-8`) + **ZIP / Separate** downloads | W5 | Crucial: NEVER persist passphrase (`PRIV-5`), show per-file `.locked`/restored status & lost-passphrase warning (`TOOL-7`). Target size N/A (encryption). |
| 65 | `/private/sha256` **SHA-256 Hash Generator & Verifier** | `single` file/text hash + `two`-file compare | Add **Multi-File** checksum mode (sequential streaming/chunked hash table for N files + verify against pasted `.sha256` list + copy/download `checksums.sha256`) | W5 | Keep 250 MB file warning (`src/features/private/sha256/`). Target size N/A. |
| 66 | `/private/email-header` **Email Header Analyser** | `single` `.eml` or pasted header | Add **Multi-`.eml`** batch summary list (switch between files to inspect hops & SPF/DKIM/DMARC, optional `.json`/`.txt` export) | W5 | No target size; display-only (`PRIV-9` cannot verify DNS/DKIM). |
| 67 | `/private/password-generator` **Password Generator** | `text` in memory only | **Excluded** (`PRIV-5`: passwords stay in memory only; never bundle/save to ZIP) | — | Privacy protection (`PRIV-5`). |
| 68 | `/private/clean-url` **Clean URL (Remove Tracking)** | `text` only (`PRIV-10`) | **Excluded** from file/ZIP/target-size (text-only multi-line URL cleaning optional) | — | Never fetches links (`PRIV-10`). |

---

## 6. Summary Counts Across the 68 Tools

| Scope | Count | Tools |
| :--- | :-: | :--- |
| **Already Complete (Reference)** | **1** | `/pdf/compress` |
| **Upgraded with Target Size + Multi-File + ZIP/Separate** | **9** | `/image/compress`, `/image/resize`, `/image/convert`, `/image/heic-converter`, `/image/watermark`, `/pdf/to-images`, `/pdf/images-to-pdf` (multi-image → target PDF size), plus `/image/editor` (single interactive + target KB) |
| **Upgraded with Multi-File + ZIP/Separate (Target Size N/A)** | **25** | `/pdf/reverse`, `/pdf/watermark`, `/pdf/lock`, `/pdf/unlock`, `/pdf/metadata`, `/pdf/page-tools` (resize), `/pdf/rotate` (batch all), `/pdf/to-text`, `/pdf/ocr`, `/pdf/hindi-ocr`, `/pdf/marathi-ocr`, `/pdf/text-to-pdf`, `/convert/pdf-to-word`, `/convert/word-to-pdf`, `/convert/markdown-to-pdf`, `/image/metadata`, `/image/remove-background`, `/image/ocr`, `/image/hindi-ocr`, `/image/marathi-ocr`, `/qr/qr-reader`, `/developer/base64`, `/developer/csv-json`, `/developer/json-formatter`, `/private/lock-file`, `/private/sha256`, `/private/email-header` *(27 tools if counting optional JSON/rotate/email)* |
| **Upgraded with Dual Download Only (ZIP + Separate)** | **5** | `/pdf/split`, `/pdf/extract`, `/image/favicon`, `/image/screenshot-splitter`, `/utilities/zip` (extract mode) |
| **Optional Generator Bulk Mode (Wave 6)** | **2** | `/qr/qr-generator`, `/qr/barcode-generator` |
| **Intentionally Unchanged (with Honest Justification)** | **24** | Single interactive PDF editors (`delete`, `reorder`, `duplicate`, `editor`, `crop`, `sign`, `redact`, `bookmarks`), fixed `two`-file diffs (`pdf/compare`, `id-card-merger`), `merge` (N→1), `image/blur`, `passport-photo-sheet`, `zip-editor`, and text/security-restricted utilities (`upi-qr`, `wifi-qr`, `contact-qr`, `word-counter`, `age-calculator`, `diff-checker`, `jwt-decoder`, `uuid-ulid`, `timestamp-converter`, `password-generator`, `clean-url`) |

---

## 7. Phased Implementation Roadmap

### Wave 1 — Shared Primitives & UI Controls *(No Tool Behaviour Changes Yet)*
1. Add `downloadFilesSequentially` to `src/lib/download.ts`.
2. Create `src/lib/targetSize.ts` (move/generalize `parseTargetSizeBytes` cleanly; keep re-export in `compressTarget.ts` per `CODE-7`).
3. Create `src/lib/batchNames.ts` + `src/lib/batchRunner.ts` with pure unit tests (`TEST-2`).
4. Create `src/services/image/encodeTargetSize.ts` (reusable binary search for JPG/WebP target byte limit).
5. Create `src/components/TargetSizeControl.tsx`, `src/components/BatchDownloadControls.tsx`, and `src/components/BatchResultSummary.tsx` following `tokens.css` (`UI-1`–`UI-6`, `>= 44px` targets).
6. Refactor `/pdf/compress` UI settings/results lightly ONLY if desired to consume the shared components without changing behavior.

### Wave 2 — Image Pipeline & Single-Input Multi-Output Tools *(Highest Daily Value)*
1. Upgrade `/image/compress` with `BatchDownloadControls` (ZIP + Separate + per-file buttons) and split into `src/features/image/compress/` (`< 400` lines, `CODE-1`).
2. Upgrade `/image/resize`, `/image/convert`, and `/image/metadata` to **Multi-Image** + **ZIP/Separate** + **Target KB/MB** (JPG/WebP on resize & convert).
3. Upgrade `/image/heic-converter` and `/image/watermark` to **Target KB/MB** (JPG/WebP) + `BatchDownloadControls` (**ZIP / Separate** + **Download all separately**).
4. Add **ZIP / Separate** + **Download all separately** to multi-output single-input tools: `/pdf/split`, `/pdf/extract`, `/image/favicon`, `/image/screenshot-splitter` (and split `SplitPdfTool.tsx` / `ScreenshotSplitterToolView.tsx` `< 400` lines, `CODE-1`).
5. Update `src/routeMeta/image.ts`, `src/lib/smartMatch.test.ts`, EN/HI/MR translations, and `FEATURES.md`.

### Wave 3 — Unattended PDF Batch & Target Size Tools
1. Upgrade `/pdf/to-images` (Multi-PDF + Target KB/MB per JPG/WebP + ZIP/Separate, splitting oversized file `< 400` lines).
2. Upgrade `/pdf/images-to-pdf` with optional **Target final PDF size (`KB`/`MB`)** mode.
3. Upgrade lossless & `qpdf-wasm` batch PDF tools with sequential runner + per-file `PdfPasswordPrompt` + `BatchDownloadControls`:
   - `/pdf/reverse`
   - `/pdf/watermark`
   - `/pdf/metadata`
   - `/pdf/lock`
   - `/pdf/unlock`
   - `/pdf/page-tools` (Resize to A4/Letter batch mode)
4. Update `src/routeMeta/pdf.ts`, `src/lib/smartMatch.test.ts`, EN/HI/MR translations, and `FEATURES.md`.

### Wave 4 — Document Conversion, Text Extraction, OCR & Background Removal
1. Upgrade `/convert/pdf-to-word`, `/convert/word-to-pdf`, `/convert/markdown-to-pdf`, and `/pdf/text-to-pdf` with multi-file batch queues + `BatchDownloadControls`.
2. Upgrade `/pdf/to-text`, `/pdf/ocr`, `/pdf/hindi-ocr`, `/pdf/marathi-ocr`, `/image/ocr`, `/image/hindi-ocr`, and `/image/marathi-ocr` via shared batch OCR/text hooks (reusing one Tesseract Worker cleanly across the queue, `PERF-2`, `PRIV-6`).
3. Upgrade `/image/remove-background` with sequential batch queue + transparent PNG **ZIP / Separate** download (`PERF-2`).
4. Update `src/routeMeta/convert.ts`, `pdf.ts`, `image.ts`, `smartMatch.test.ts`, EN/HI/MR translations, and `FEATURES.md`.

### Wave 5 — Privacy, Developer, Utilities & QR Reader Batch Tools
1. Upgrade `/private/lock-file` (Web Crypto AES-256-GCM batch lock/unlock, in-memory passphrase only `PRIV-5`, fresh salt/IV per file `PRIV-8`) + `BatchDownloadControls`.
2. Upgrade `/private/sha256` (multi-file hash list + `.sha256` verification & download) and `/private/email-header` (multi-`.eml` switcher + report export).
3. Upgrade `/utilities/zip` (Extract tab: **Download all separately** + multi-select export).
4. Upgrade `/developer/base64`, `/developer/csv-json`, `/developer/json-formatter` (optional `.json` batch), `/qr/qr-reader` (multi-image scan), and `/pdf/rotate` (optional "rotate all pages across multiple PDFs" batch mode).
5. Update `src/routeMeta/{private,developer,utilities,qr,pdf}.ts`, `smartMatch.test.ts`, EN/HI/MR translations, and `FEATURES.md`.

### Wave 6 — Optional Interactive/Generator Enhancements & Full Release Audit
1. Add optional **Target KB/MB** (JPG/WebP export) on `/image/editor`.
2. Add optional **Bulk list → ZIP/Separate PNG** mode on `/qr/qr-generator` and `/qr/barcode-generator`.
3. Run complete release audit (`TEST-11`):
   - `en` / `hi` / `mr` key parity (`TR-10`), draft tables in `docs/translations/` (`TR-2`), `hiSeo.ts` / `mrSeo.ts` (`TR-6`), built `dist/<path>/index.html` checks (`SEO-13`).
   - File line-count audit (`< 400` lines, `CODE-1`).
   - `npm run lint`, `npm test`, `npm run build` (`TEST-1`).
   - DevTools Network & mobile (`320px` + Android Chrome + iOS Safari) hand-test checklist (`PRIV-12`, `TEST-5`–`TEST-8`).

---

## 8. Per-Wave Verification Checklist (`TEST-1` to `TEST-12`)

For **every** wave before marking it done:

1. **Translation Workflow (`TR-1`, `TR-2`, `TR-10`):**
   - Add new English keys in `src/i18n/dicts/en/*.ts`.
   - Record translation draft tables (`key | English | Hindi | Marathi`) in `docs/translations/` for review before loading into `hi/` and `mr/`.
   - Update `src/i18n/keys.test.ts` key count & verify zero missing/extra keys across EN/HI/MR.
2. **Metadata, Search & Guides (`TOOL-2`, `SEO-1`, `UI-11`):**
   - Update `inputMode` (`'single'` → `'multiple'`), descriptions, keywords, `toolContent`, `hiSeo.ts`/`mrSeo.ts`, `smartMatch.test.ts`, and `FEATURES.md`.
3. **Automated Checks (`TEST-1`, `TEST-2`):**
   - `npm run lint` (`tsc --noEmit`) passes cleanly.
   - `npm test` (`tsx --test "src/**/*.test.ts"`) passes cleanly with new unit tests for batch helpers, deduplication, target size parsing/selection, and `smartMatch`.
   - `npm run build` succeeds without bundle bloat on `/` (`PERF-1`, `CODE-5`).
4. **Manual Browser Verification List (`GEM-3`, `GEM-10`, `TEST-3`–`TEST-7`):**
   - Test with 1 small file, 3–5 mixed files (including >50 MB warning trigger), and wrong-password / corrupt file error cases.
   - Verify **Download as ZIP** extracts cleanly in OS file manager and **Download all separately** downloads all files without silent drops or duplicate filenames.
   - Verify `320px` mobile layout (zero horizontal scroll, `44px` buttons) in EN, HI, and MR, both light and dark modes, and confirm zero external requests in DevTools Network (`PRIV-12`).
