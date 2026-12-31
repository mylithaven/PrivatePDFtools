# File Rename & Editable Download Audit (All 68 Tools + SmartDrop)

> **Scope:** Read-only code audit (`No code change`). Supersedes the outdated draft of this document (which missed `DownloadButton editableName`, `BatchDownloadControls`, and batch upgrades across PDF, Convert, Image, Developer, and Private tools).
> **Target Standard Requested:**
> 1. Default output name follows **`{originalBase}-{action}.{ext}`** (example: input `images` + Merge PDF → **`images-merged.pdf`**).
> 2. Users can **edit/rename the file before downloading** via one shared download UI component and shared naming helper.
> 3. **60-character limit** enforced consistently across UI inputs and naming helpers.
> 4. **SmartDrop Quick Actions** use the **exact same** rename/download experience as the rest of the site (not a separate pre-run suffix-only field).

---

## 1. Executive Summary

| Finding | Current State |
| --- | --- |
| **Is there a shared naming/download helper across every tool?** | **Partially — yes, but bypassed in many places.** `src/lib/fileNames.ts` (`getBaseName`, `splitFilenameParts`, `buildEditableDownloadFilename`), `src/lib/batchNames.ts` (`buildSuffixedFilename`, `dedupeOutputFilenames`), `src/components/DownloadButton.tsx` (`editableName`), and `src/components/BatchDownloadControls.tsx` (`editableName`) already exist, but **not every tool uses them**. Several tools still use bespoke local sanitizers (`sanitizePdfFilename`, `sanitizeZipFilename`, `sanitizeFilenamePart`, `sanitizeOcrFilename`, `sanitizePdfOcrFilename`, `buildCombinedTxtFilename`, `buildOutputFilename`, `sanitizeBulkFilenameSlug`, `quickActionNaming.ts`). |
| **60-character limit enforced?** | **No — 0 of 68 tools enforce a 60-char filename limit.** The only `maxLength` attribute anywhere in `src/` is `maxLength={90}` on the ID Card Merger *purpose text* field (`src/features/image/idCardMerger/IdCardSettingsPanel.tsx:215`). Neither `buildEditableDownloadFilename`, `buildSuffixedFilename`, nor `DownloadButton` clamps filename length (only `sanitizeFilenamePart` in barcodes and `sanitizeBulkFilenameSlug` in bulk QR/barcodes slice slugs to `40` chars). |
| **Default `{originalBase}-{action}.{ext}` pattern?** | **Inconsistent.** Most single-file PDF/Image tools follow it (e.g., `-compressed`, `-rotated`, `-cropped`, `-signed`, `-redacted`, `-locked`, `-unlocked`, `-cleaned`, `-bookmarked`, `-no-bg`, `-blurred`, `-clean`). Key exceptions: **Merge PDF** defaults to `merged.pdf` instead of `{firstBase}-merged.pdf`; **Images to PDF** defaults to `images.pdf`; **PDF ↔ Word** & **Image Convert** & **Image Watermark** & **CSV ↔ JSON** omit an action suffix; **Lock File** appends `.locked` directly (`archive.zip.locked`). |
| **SmartDrop Quick Actions rename UX?** | **Different from every other tool.** `ToolPickerQuickActionView.tsx` shows a **pre-run `Filename suffix` input** (no `maxLength`, disappears after running), renders custom raw `<button onClick={() => downloadBlob(...)}>` controls instead of `DownloadButton`/`BatchDownloadControls`, re-implements `splitNameParts` and `dedupeOutputNames` inside `quickActionNaming.ts`, and defaults `outputChoice` to `'zip'` even when only **1** file is produced (e.g., `pdf-merge` / `combine-pdf`). |

---

## 2. Shared Helpers vs Duplicated Helpers Inventory

### 2.1 Existing Shared Modules (Source of Truth)
- **`src/lib/fileNames.ts`**
  - `getBaseName(filename, options)` — strips extension, optional sanitization of `<>:"/\|?*\x00-\x1f`, fallback `'file'`.
  - `splitFilenameParts(filename)` — splits `{ base, extension }` preserving dotfiles.
  - `buildEditableDownloadFilename(editedBase, automaticFilename)` — keeps extension fixed, falls back to `automaticFilename` if empty/`.`/`..`. **Missing:** 60-character length cap.
- **`src/lib/batchNames.ts`**
  - `buildSuffixedFilename(inputName, suffix, extension?, fallback)` — builds `${base}${suffix}${ext}`. **Missing:** 60-character length cap.
  - `dedupeOutputFilenames(inputNames, buildName)` — case-insensitive `-2`, `-3` collision suffixing.
- **`src/components/DownloadButton.tsx`**
  - Opt-in `editableName?: boolean` prop renders an inline base-name `<input>` with the fixed extension badge (`.pdf`, `.png`, `.zip`, etc.) right beside the download button. **Missing:** `maxLength={60}`, live truncation/hint, and optional `onNameChange` callback for callers that want to reuse the edited name.
- **`src/components/BatchDownloadControls.tsx`**
  - Forwards `editableName` to the single-item `DownloadButton` (when `items.length === 1 && !zipBlob`) **and** to the ZIP `DownloadButton` (when `zipBlob` is present).
  - **Gap:** When downloading **multiple files separately**, per-file rows in `*FileList.tsx` / `ResultList.tsx` render `<DownloadButton>` **without** `editableName`, so users cannot rename individual batch items.
- **`src/lib/download.ts`**
  - `downloadBlob(blob, filename)` and `downloadFilesSequentially(items, delayMs, trigger)`.

### 2.2 Duplicated / Bespoke Naming Helpers Found
| File | Helper(s) | Problem |
| --- | --- | --- |
| `src/features/smartdrop/quickActionNaming.ts` | `normalizeSuffix`, `splitNameParts`, `dedupeOutputNames`, `buildSingleOutputFilename`, `buildItemDisplayFilename`, `buildQuickActionZipName` | Duplicates `splitFilenameParts` and `dedupeOutputFilenames`; uses a suffix-only naming flow; no 60-char cap. |
| `src/features/pdf/merge/mergePdfHelpers.ts` | `sanitizePdfFilename` | Local sanitizer; hardcodes `'merged.pdf'` fallback instead of `{firstBase}-merged.pdf`. |
| `src/services/pdf/imagesToPdfTarget.ts` | `sanitizePdfFilename` | Duplicate name + logic of merge helper; hardcodes `'images.pdf'`. |
| `src/features/pdf/bookmarks/bookmarksHelpers.ts` | `buildOutputFilename` | Regex `.replace(/\.pdf$/i, '')` instead of `buildSuffixedFilename`; omits invalid-char sanitization. |
| `src/features/pdf/ocr/scannedPdfOcrConfig.ts` | `sanitizePdfOcrFilename`, `buildBatchPdfOcrFilenames` | Feature-local sanitizer instead of shared helper. |
| `src/features/image/ocr/ocrOutputHelpers.ts` | `sanitizeOcrFilename`, `buildBatchOcrFilenames` | Feature-local sanitizer instead of shared helper. |
| `src/features/pdf/toText/textFormatting.ts` | `buildCombinedTxtFilename` | Local trim/regex before calling `getBaseName`. |
| `src/features/utilities/zip/zipHelpers.ts` | `sanitizeZipFilename`, `getSafeEntryDownloadName`, `getUniqueEntryName` | Re-implements collision deduping using ` (2)` instead of `-2` and bespoke sanitization. |
| `src/features/utilities/csvJson/csvJsonBatchHelpers.ts` | `toCsvJsonOutputFilename`, `buildBatchCsvJsonFileNames` | Re-implements stem stripping instead of `buildSuffixedFilename`. |
| `src/features/utilities/base64/base64BatchHelpers.ts` | `buildBatchBase64FileNames` | Manual regex strip + `.b64.txt` append. |
| `src/features/utilities/barcode/barcodeLogic.ts` | `sanitizeFilenamePart` | Only allows `[a-zA-Z0-9_-]`, caps at 40 chars (not 60). |
| `src/features/utilities/qrBulk/bulkCodeHelpers.ts` | `sanitizeBulkFilenameSlug` | ASCII-only slug, caps at 40 chars (not 60). |
| `src/services/screenshotSplitterService.ts` | `sanitizeBaseName` | Local wrapper around `getBaseName`. |
| `src/services/watermarkImageService.ts` | `uniqueFilename` (internal) | Local deduper instead of `dedupeOutputFilenames`. |
| `src/services/lockFile/lockFileHelpers.ts` | `buildLockedFileName`, `sanitizeRestoredFileName` | Appends `.locked` to full original name (`archive.zip.locked`); no 60-char cap. |
| `src/features/utilities/QrCodeCanvasPanel.tsx` | Inline `useMemo` `downloadFilename` | Local regex sanitize + `.png` append; no 60-char cap. |

---

## 3. Complete Tool-by-Tool Audit (All 68 Tools)

Legend for **Rename Mechanism**:
- **DB-Edit**: Uses shared `<DownloadButton editableName />` (post-run inline base-name rename before download).
- **BDC-Edit**: Uses shared `<BatchDownloadControls editableName />` (inline rename on single output or ZIP output).
- **BDC-Single**: `editableName` enabled **only** when output count is 1 (ZIP name is NOT editable).
- **Pre-Input**: Has a pre-run output filename `<input>` field (in settings/before clicking action).
- **None**: No editable filename input before download (downloads fixed/auto name).
- **Row-NoEdit**: Per-file batch row download buttons do **not** pass `editableName`.
- **N/A**: Display/copy-only tool with no file download.

> **60-char limit:** **NO** on every single row below.

### 3.1 PDF Tools (27 Tools)

| Route | Tool | Input Mode | Current Default Output Name | Rename UI Today | Gap vs Target Standard |
| --- | --- | --- | --- | --- | --- |
| `/pdf/merge` | Merge PDF | multiple | `merged.pdf` | Pre-Input (`MergePdfFilenameField`, default `'merged'`) + `DownloadButton` (**no `editableName`**) | Should default to **`{firstBase}-merged.pdf`** (e.g. `images-merged.pdf`); enable `DB-Edit`; add 60-char limit. |
| `/pdf/split` | Split PDF | single | `{base}-page-N.pdf` / `{base}-split.zip` | `BDC-Single` (`editableName={outputFiles.length === 1}`) | Enable `editableName` for ZIP too; add 60-char limit; per-item edit if desired. |
| `/pdf/extract` | Extract PDF Pages | single | `{base}-extracted.pdf` / `{base}-pages.zip` | `BDC-Single` (`editableName={outputFiles.length === 1}`) | Enable `editableName` for ZIP too; add 60-char limit. |
| `/pdf/rotate` | Rotate PDF | multiple | Single: `{base}-rotated.pdf` · Batch: `rotated-pdfs.zip` | Single: Pre-Input (`usePdfPagesLoader`) + `DB` (**no `editableName`**) · Batch: `BDC-Edit` + `Row-NoEdit` | Enable `DB-Edit` on single mode; standardize batch ZIP name optionally `{firstBase}-rotated.zip` or keep `rotated-pdfs.zip`; add 60-char limit. |
| `/pdf/delete-pages` | Delete PDF Pages | single | `{base}-pages-removed.pdf` | Pre-Input (`usePdfPagesLoader`) + `DB` (**no `editableName`**) | Enable `DB-Edit` (or unify on `DownloadButton editableName`); add 60-char limit. |
| `/pdf/reorder` | Reorder PDF Pages | single | `{base}-reordered.pdf` | Pre-Input (`usePdfPagesLoader`) + `DB` (**no `editableName`**) | Enable `DB-Edit`; add 60-char limit. |
| `/pdf/duplicate-pages` | Duplicate PDF Pages | single | `{base}-duplicated.pdf` | Pre-Input (`usePdfPagesLoader`) + `DB` (**no `editableName`**) | Enable `DB-Edit`; add 60-char limit. |
| `/pdf/reverse` | Reverse PDF Pages | multiple | `{base}-reversed.pdf` / `reversed-pdfs.zip` | `BDC-Edit` + `Row-NoEdit` | Add 60-char limit; optional per-row edit. |
| `/pdf/editor` | Edit PDF Pages (All-in-One) | single | `{base}-edited.pdf` | Pre-Input (`PageEditorFilenameField`) + `DB-Edit` | Add 60-char limit; check duplication between pre-run & post-run fields. |
| `/pdf/page-tools` | Add Blank Pages & Resize | multiple | Blank: `{base}-pages.pdf` · Resize: `{base}-a4.pdf` / `{base}-letter.pdf` / `resized-pdfs.zip` | `BDC-Edit` + `Row-NoEdit` | Add 60-char limit; verify blank-page suffix (`-blank-pages` or `-pages`). |
| `/pdf/crop` | Crop PDF | single | `{base}-cropped.pdf` | Pre-Input + `DB-Edit` | Add 60-char limit. |
| `/pdf/images-to-pdf` | Photos & Images to PDF | multiple | `images.pdf` | Pre-Input (`ImagesToPdfSettingsPanel`, default `'images'`) + `DB-Edit` | Default should follow **`{firstBase}-images-to-pdf.pdf`** or **`{firstBase}-pdf.pdf`** (if confirmed); replace duplicate `sanitizePdfFilename`; add 60-char limit. |
| `/pdf/to-images` | PDF to Images | multiple | `{base}-page-N.{ext}` / `{zipBase}-{ext}-{dpi}dpi.zip` | `BDC-Edit` | Add 60-char limit. |
| `/pdf/compress` | Compress PDF | multiple | `{base}-compressed.pdf` / `compressed-pdfs.zip` | **Custom raw buttons** in `CompressPdfResultPanel` + `DB` (**no `editableName`**, no `BDC`!) | **High gap:** switch to `BDC-Edit` / `DB-Edit`; add 60-char limit. |
| `/pdf/watermark` | Watermark & Page Numbers | multiple | `{base}-stamped.pdf` / `watermarked-pdfs.zip` | `BDC-Edit` + `Row-NoEdit` | Add 60-char limit. |
| `/pdf/sign` | Sign PDF | single | `{base}-signed.pdf` | Pre-Input + `DB-Edit` | Add 60-char limit. |
| `/pdf/redact` | Redact PDF | single | `{base}-redacted.pdf` | Pre-Input + `DB-Edit` | Add 60-char limit. |
| `/pdf/lock` | Lock PDF | multiple | `{base}-locked.pdf` / `locked-pdfs.zip` | Pre-Input (when 1 file) + `BDC-Edit` + `Row-NoEdit` | Add 60-char limit. |
| `/pdf/unlock` | Unlock PDF | multiple | `{base}-unlocked.pdf` / `unlocked-pdfs.zip` | Pre-Input (when 1 file) + `BDC-Edit` + `Row-NoEdit` | Add 60-char limit. |
| `/pdf/to-text` | PDF to Text | multiple | `{base}.txt` / `combined-text.txt` / `pdf-to-text.zip` | Pre-Input (combined name) + `BDC-Edit` + `Row-NoEdit` | Standardize suffix (`-text.txt` if desired); add 60-char limit. |
| `/pdf/ocr` | Scanned PDF to Text (OCR) | multiple | `{base}.txt` / `scanned-pdf-ocr-text.zip` | Pre-Input + `BDC-Single` (`editableName={isSingleDownload}`) + `Row-NoEdit` | Enable ZIP edit too; replace local `sanitizePdfOcrFilename`; add 60-char limit. |
| `/pdf/hindi-ocr` | Hindi PDF OCR | multiple | `{base}.txt` / `hindi-pdf-ocr-text.zip` | Same as `/pdf/ocr` | Same as `/pdf/ocr`. |
| `/pdf/marathi-ocr` | Marathi PDF OCR | multiple | `{base}.txt` / `marathi-pdf-ocr-text.zip` | Same as `/pdf/ocr` | Same as `/pdf/ocr`. |
| `/pdf/text-to-pdf` | Text to PDF | multiple | `{base}.pdf` / `text-to-pdf.zip` | Pre-Input + `BDC-Edit` + `Row-NoEdit` | Add 60-char limit. |
| `/pdf/metadata` | View or Remove PDF Info | multiple | `{base}-cleaned.pdf` / `cleaned-pdfs.zip` | `BDC-Edit` + `Row-NoEdit` | Add 60-char limit. |
| `/pdf/compare` | Compare PDFs | two | — | N/A (on-screen diff only) | No download. |
| `/pdf/bookmarks` | PDF Bookmarks (Outline) | single | `{base}-bookmarked.pdf` | `DB-Edit` | Replace local `buildOutputFilename` with `buildSuffixedFilename`; add 60-char limit. |

### 3.2 Convert Tools (3 Tools)

| Route | Tool | Input Mode | Current Default Output Name | Rename UI Today | Gap vs Target Standard |
| --- | --- | --- | --- | --- | --- |
| `/convert/pdf-to-word` | PDF to Word | multiple | `{base}.docx` / `pdf-to-word.zip` | Pre-Input (single, rebuilds on blur) + `BDC-Edit` + `Row-NoEdit` | Add 60-char limit; decide if `-word` suffix is wanted (note extension changes `.pdf` → `.docx`). |
| `/convert/word-to-pdf` | Word to PDF | multiple | `{base}.pdf` / `word-to-pdf.zip` | Pre-Input + `BDC-Edit` + `Row-NoEdit` | Add 60-char limit. |
| `/convert/markdown-to-pdf` | Markdown to PDF | multiple | `{base}.pdf` / `markdown-pdfs.zip` | Pre-Input + `BDC-Edit` + `Row-NoEdit` | Add 60-char limit. |

### 3.3 Image Tools (16 Tools)

| Route | Tool | Input Mode | Current Default Output Name | Rename UI Today | Gap vs Target Standard |
| --- | --- | --- | --- | --- | --- |
| `/image/compress` | Compress Image | multiple | `{base}-compressed.{ext}` / `compressed-images.zip` | `BDC` (**no `editableName`**) + `Row-NoEdit` | **High gap:** pass `editableName` to `BatchDownloadControls`; add 60-char limit. |
| `/image/resize` | Resize Image | multiple | `{base}-{w}x{h}.{ext}` / `resized-images-{ext}.zip` | `BDC` (**no `editableName`**) + `Row-NoEdit` | **High gap:** pass `editableName` to `BatchDownloadControls`; add 60-char limit. |
| `/image/convert` | Convert Image Format | multiple | `{base}.{ext}` / `converted-images-{ext}.zip` | `BDC` (**no `editableName`**) + `Row-NoEdit` | **High gap:** pass `editableName` to `BatchDownloadControls`; add 60-char limit; consider `-converted` suffix. |
| `/image/heic-converter` | HEIC, AVIF & SVG to JPG/PNG | multiple | `{base}.{ext}` / `converted-{ext}.zip` | `BDC-Single` (`editableName={results.length === 1}`) + `Row-NoEdit` | Enable ZIP edit too; add 60-char limit. |
| `/image/editor` | Crop & Edit Image | single | `{base}-edited.{ext}` | `DB` (**no `editableName`**) | **High gap:** add `editableName` to `DownloadButton`; add 60-char limit. |
| `/image/watermark` | Watermark Image | multiple | `{base}.{ext}` (no suffix!) / `watermarked-images.zip` | `BDC-Single` (`editableName={items.length === 1}`) + `Row-NoEdit` | Add `-watermarked` suffix; replace local `uniqueFilename`; enable ZIP edit; add 60-char limit. |
| `/image/favicon` | Favicon Generator | single | `apple-touch-icon.png` etc. / `favicons.zip` | `BDC` (**no `editableName`**) + `Row-NoEdit` | Enable `editableName` on ZIP; add 60-char limit. |
| `/image/id-card-merger` | ID Card Merger | two | `{frontBase}-a4-merged.{png|pdf}` | `DB-Edit` | Add 60-char limit. |
| `/image/passport-photo-sheet` | Passport Photo Sheet | single | `{base}-{n}x-{sheet}-300dpi.{png|pdf}` | `DB-Edit` | Add 60-char limit. |
| `/image/screenshot-splitter` | Screenshot Splitter | single | `{base}-part-01.{ext}` / `{base}-tiles.zip` | `BDC-Single` (`editableName={tiles.length <= 1}`) + `DB-Edit` (PDF mode) | Enable ZIP edit too; replace local `sanitizeBaseName`; add 60-char limit. |
| `/image/remove-background` | Remove Background | multiple | `{base}-no-bg.png` / `transparent-portraits.zip` | Single: `RemoveBgPreview` `DB` (**no `editableName`**) · Batch: `BDC` (**no `editableName`**) + `Row-NoEdit` | **High gap:** enable `editableName` on both `RemoveBgPreview` and `BatchDownloadControls`; add 60-char limit. |
| `/image/metadata` | Remove Photo Location & Info | multiple | `{base}-clean.{ext}` / `cleaned-images-{ext}.zip` | `BDC` (**no `editableName`**) + `Row-NoEdit` | **High gap:** pass `editableName` to `BatchDownloadControls`; add 60-char limit. |
| `/image/blur` | Blur & Redact Image | single | `{base}-blurred.{ext}` | Pre-Input (`BlurSettingsPanel`) + `DB-Edit` | Add 60-char limit. |
| `/image/ocr` | Image to Text (OCR) | multiple | `{base}.txt` / ZIP | Pre-Input + `BDC-Edit` + `Row-NoEdit` | Replace local `sanitizeOcrFilename`; add 60-char limit. |
| `/image/hindi-ocr` | Hindi Image to Text (OCR) | multiple | `{base}.txt` / ZIP | Pre-Input + `BDC-Edit` + `Row-NoEdit` | Same as `/image/ocr`. |
| `/image/marathi-ocr` | Marathi Image to Text (OCR) | multiple | `{base}.txt` / ZIP | Pre-Input + `BDC-Edit` + `Row-NoEdit` | Same as `/image/ocr`. |

### 3.4 QR & Barcode Tools (6 Tools)

| Route | Tool | Input Mode | Current Default Output Name | Rename UI Today | Gap vs Target Standard |
| --- | --- | --- | --- | --- | --- |
| `/qr/qr-generator` | QR Code Generator | text | `{default}.png` (Bulk: `qr-{slug}.png` / `qr-codes.zip`) | Single: Pre-Input (`QrCodeCanvasPanel`) + `DB` (**no `editableName`**) · Bulk: `BDC` (**no `editableName`**) | Replace inline sanitizer; add `editableName` to `DB`/`BDC`; align 60-char limit (bulk currently 40). |
| `/qr/qr-reader` | QR Code Reader | multiple | `qr-results.txt`, `qr-results.csv` | `DB` (**no `editableName`**) | Add `editableName` on TXT/CSV `DownloadButton`s; add 60-char limit. |
| `/qr/upi-qr` | UPI QR Code Generator | text | `{default}.png` | Same `QrCodeCanvasPanel` as `/qr/qr-generator` | Same as `/qr/qr-generator`. |
| `/qr/wifi-qr` | Wi-Fi QR Code Generator | text | `{default}.png` | Same `QrCodeCanvasPanel` as `/qr/qr-generator` | Same as `/qr/qr-generator`. |
| `/qr/contact-qr` | Contact QR Code Generator | text | `{default}.png` | Same `QrCodeCanvasPanel` as `/qr/qr-generator` | Same as `/qr/qr-generator`. |
| `/qr/barcode-generator` | Barcode Generator | text | `{format}-{slug}.png`/`.svg` (Bulk: `barcodes-{format}.zip`) | Single: `DB` (**no `editableName`**) · Bulk: `BDC` (**no `editableName`**) | Add `editableName` on PNG/SVG/ZIP downloads; align 60-char limit (currently 40). |

### 3.5 Utilities Tools (5 Tools)

| Route | Tool | Input Mode | Current Default Output Name | Rename UI Today | Gap vs Target Standard |
| --- | --- | --- | --- | --- | --- |
| `/utilities/zip` | ZIP Create & Extract | multiple | Create: `archive.zip` · Extract: original entry names | Create: Pre-Input + `DB` (**no `editableName`**) · Extract: direct save | Enable `DB-Edit` on created ZIP; replace `sanitizeZipFilename` with shared helper; add 60-char limit. |
| `/utilities/zip-editor` | Edit ZIP Online | single | `{base}-edited.zip` | Pre-Input (`ZipEditorResultPanel`) | Switch export button to shared `DB-Edit` (or keep synced); add 60-char limit. |
| `/utilities/word-counter` | Word & Character Counter | text | — | N/A | No file download. |
| `/utilities/age-calculator` | Age Calculator | text | — | N/A | No file download. |
| `/utilities/diff-checker` | Text Diff Checker | text | — | N/A | No file download. |

### 3.6 Developer Tools (6 Tools)

| Route | Tool | Input Mode | Current Default Output Name | Rename UI Today | Gap vs Target Standard |
| --- | --- | --- | --- | --- | --- |
| `/developer/base64` | Base64 Encoder & Decoder | multiple | Encode: `{name}.b64.txt` / `base64-encoded.zip` · Decode: user input | Decode: Pre-Input + `DB` (**no `editableName`**) · Encode: `DB`/`BDC` (**no `editableName`**) | Enable `editableName` on `DB`/`BDC`; reuse shared helper; add 60-char limit. |
| `/developer/json-formatter` | JSON Formatter & Validator | multiple | Text: `formatted.json` · Batch: `{base}-formatted.json` or `-minified.json` / `formatted-json.zip` or `minified-json.zip` | Text: `DB` (**no `editableName`**) · Batch: `BDC` (**no `editableName`**) + `Row-NoEdit` | Enable `editableName` on both Text and Batch `DB`/`BDC`; add 60-char limit. |
| `/developer/csv-json` | CSV ↔ JSON Converter | multiple | `{base}.{json|csv}` / `converted-{json|csv}.zip` | Single: `DB` (**no `editableName`**) · Batch: `BDC` (**no `editableName`**) + `Row-NoEdit` | Enable `editableName` on both; reuse `buildSuffixedFilename`; add 60-char limit. |
| `/developer/jwt-decoder` | JWT Decoder | text | — | N/A | No file download. |
| `/developer/uuid-ulid` | UUID / ULID Generator | text | — | N/A | No file download. |
| `/developer/timestamp-converter` | Timestamp Converter | text | — | N/A | No file download. |

### 3.7 Private Tools (5 Tools)

| Route | Tool | Input Mode | Current Default Output Name | Rename UI Today | Gap vs Target Standard |
| --- | --- | --- | --- | --- | --- |
| `/private/password-generator` | Password Generator | text | — | N/A | No file download. |
| `/private/sha256` | SHA-256 Hash Generator & Verifier | multiple | `checksums.sha256` | Direct `downloadBlob` in `useSha256BatchState.ts:337` | Switch to `DB-Edit` (or keep fixed `checksums.sha256` with optional rename + 60-char cap). |
| `/private/clean-url` | Clean URL (Remove Tracking) | text | — | N/A | No file download. |
| `/private/lock-file` | Lock & Unlock Files or Text | multiple | Lock: `{originalName}.locked` / `locked-files.zip` · Unlock: restored original name / `unlocked-files.zip` | Pre-Input (`LockFileFields`, single) + `BDC-Single` (`editableName={downloadItems.length === 1}`) + `Row-NoEdit` | Enable ZIP edit too; add 60-char limit. |
| `/private/email-header` | Email Header Analyser | multiple | Single: `{base}.txt`, `{base}.json` · Batch: `email-headers-report.{txt|json}` | `DB` (**no `editableName`**) | Enable `editableName` on both report `DownloadButton`s; add 60-char limit. |

---

## 4. SmartDrop Quick Actions Audit (Why It Feels Different)

Files audited:
- `src/features/smartdrop/ToolPickerQuickActionView.tsx`
- `src/features/smartdrop/QuickActionResultsPanel.tsx`
- `src/features/smartdrop/quickActionNaming.ts`
- `src/features/smartdrop/quickActionResults/QuickActionOutputSelector.tsx`
- `src/features/smartdrop/quickActionResults/QuickActionActionsBar.tsx`
- `src/features/smartdrop/quickActionResults/QuickActionItemsList.tsx`
- `src/features/smartdrop/quickActionResults/useQuickActionResultsState.ts`

### Exact Differences vs Regular Tools
1. **Pre-run suffix-only input instead of post-run base-name edit:**
   - Regular tools let you edit the full base filename (`images-merged`) with a fixed extension badge (`.pdf`) right next to the **Download** button via `<DownloadButton editableName />`.
   - SmartDrop only shows a **Filename suffix** input *before* clicking Run (`ToolPickerQuickActionView.tsx:194-219`), and **hides it** once results are ready (`!result && ...`).
   - Users **cannot** rename `images-merged.pdf` to `my-final-report.pdf` in SmartDrop at all — only change `-merged` before running.
2. **Bypasses `DownloadButton` and `BatchDownloadControls` completely:**
   - `QuickActionActionsBar.tsx` renders a raw `<button onClick={onDownloadAll}>`.
   - `QuickActionItemsList.tsx` renders raw `<button onClick={() => downloadBlob(item.blob, finalName)}>`.
   - Because neither uses `DownloadButton` (`editableName`), SmartDrop misses the unified rename input, extension badge, size display, and accessibility behavior.
3. **Defaults to ZIP even for single-file outputs:**
   - `useQuickActionResultsState.ts:32` initializes `outputChoice` to `'zip'`, so even `pdf-merge` and `combine-pdf` (which output **1** PDF like `images-merged.pdf`) show a ZIP download flow (`quick-pdfs-merged.zip`) by default instead of a single editable PDF download button.
4. **Duplicates shared naming helpers:**
   - `quickActionNaming.ts` re-implements `splitNameParts` and `dedupeOutputNames` instead of importing `splitFilenameParts` and `dedupeOutputFilenames` from `src/lib/fileNames.ts` and `src/lib/batchNames.ts`.
   - No 60-character limit on suffix or final output base name.
5. **Default suffixes across all 8 SmartDrop Quick Actions:**
   - `pdf-merge` → `{firstStem}-merged.pdf` *(already matches the user's `images-merged.pdf` example!)*
   - `combine-pdf` → `{firstStem}-combined.pdf`
   - `pdf-compress` → `{stem}-compressed.pdf`
   - `pdf-split` → `{stem}-page-01.pdf`
   - `compress-target` → `{stem}-compressed.{ext}`
   - `convert` → `{stem}.{ext}` *(empty default suffix `''`)*
   - `resize` → `{stem}-resized.{ext}`
   - `strip-location` → `{stem}-clean.{ext}`

---

## 5. Recommended Implementation Plan

### Phase 1 — Strengthen the Shared Naming & Download Core (Single Source of Truth)
1. ~~Add `export const MAX_OUTPUT_FILENAME_BASE_LENGTH = 60;` in `src/lib/fileNames.ts`.~~ **(Done)**
2. ~~Add a shared helper `clampFilenameBase(base, maxLength = MAX_OUTPUT_FILENAME_BASE_LENGTH)` and apply it inside:~~ **(Done)**
   - ~~`buildEditableDownloadFilename` (keep extension fixed, clamp base to 60 chars, strip invalid chars & trailing dots/spaces).~~
   - ~~`buildSuffixedFilename` in `src/lib/batchNames.ts` (keep the `-{action}` suffix intact and truncate the **original base** so `{truncatedBase}-{action}` stays ≤ 60 chars — e.g., never chop off `-merged`!).~~
3. ~~Update `src/components/DownloadButton.tsx`:~~ **(Done)**
   - ~~Enforce `maxLength={MAX_OUTPUT_FILENAME_BASE_LENGTH}` on the editable `<input>` (plus show a subtle `count / 60` indicator only when approaching/hitting the limit, or always muted if preferred).~~
   - ~~Optional `onEditedNameChange?: (resolvedFilename: string) => void` prop for tools that also display the resolved filename in summary text.~~
4. ~~Update `src/components/BatchDownloadControls.tsx`:~~ **(Done)**
   - ~~Consider defaulting `editableName = true` (or passing it explicitly at every call site) so **every** single-file and ZIP download offers rename out of the box.~~
5. ~~Add unit tests in `src/lib/fileNames.test.ts` and `src/lib/batchNames.test.ts` verifying 60-char clamping while preserving action suffixes (`-merged`, `-compressed`, etc.) and fixed extensions.~~ **(Done)**

### Phase 2 — Fix Default `{originalBase}-{action}.{ext}` Naming Gaps
- ~~**Merge PDF** (`/pdf/merge`): change default `outputName` from `'merged'` to `buildSuffixedFilename(firstFile.name, '-merged', '.pdf', 'merged')` (e.g., `images.pdf` / `images.png` → **`images-merged.pdf`**). Update when the first file changes *only if* the user hasn't manually edited the name.~~ **(Done)**
- ~~**Image Watermark** (`/image/watermark`): add `-watermarked` suffix and replace internal `uniqueFilename` with `dedupeOutputFilenames`.~~ **(Done — switched to shared `buildSuffixedFilename` + `dedupeOutputFilenames`; `-watermarked` suffix was already present)**
- **Optional consistency pass (confirm before changing):**
  - `/pdf/images-to-pdf`: keep `images.pdf` or switch to `{firstBase}-pdf.pdf`.
  - `/image/convert` & SmartDrop `convert`: keep `{base}.{ext}` or switch to `{base}-converted.{ext}`.
  - `/pdf/to-text` & OCR tools: keep `{base}.txt` or switch to `{base}-text.txt` / `{base}-ocr.txt`.

### Phase 3 — Roll Out `editableName` + 60-Char Cap to Missing Tools
Priority order (highest impact first):
1. ~~**Missing `editableName` on high-traffic PDF & Image tools:**~~ **(Done)**
   - ~~`/pdf/compress` (replace raw buttons in `CompressPdfResultPanel` with `BatchDownloadControls editableName` / `DownloadButton editableName`)~~
   - ~~`/pdf/merge`, `/pdf/rotate` (single), `/pdf/delete-pages`, `/pdf/reorder`, `/pdf/duplicate-pages`~~
   - ~~`/image/compress`, `/image/resize`, `/image/convert`, `/image/editor`, `/image/remove-background` (both single preview & batch), `/image/metadata`, `/image/favicon`~~
2. ~~**ZIP downloads currently blocked by `length === 1` conditions:**~~ **(Done)**
   - ~~`/pdf/split`, `/pdf/extract`, `/pdf/ocr`, `/pdf/hindi-ocr`, `/pdf/marathi-ocr`, `/image/heic-converter`, `/image/watermark`, `/image/screenshot-splitter`, `/private/lock-file` → change `editableName={count === 1}` to `editableName`.~~
3. ~~**QR, Utilities, Developer, and Private tools:**~~ **(Done)**
   - ~~`/qr/qr-generator`, `/qr/upi-qr`, `/qr/wifi-qr`, `/qr/contact-qr`, `/qr/barcode-generator` (single + bulk), `/qr/qr-reader`~~
   - ~~`/utilities/zip`, `/utilities/zip-editor`~~
   - ~~`/developer/base64`, `/developer/json-formatter` (text + batch), `/developer/csv-json` (single + batch)~~
   - ~~`/private/email-header`, `/private/sha256`~~
4. ~~**Replace duplicate local sanitizers** (`mergePdfHelpers.ts`, `imagesToPdfTarget.ts`, `bookmarksHelpers.ts`, `ocrOutputHelpers.ts`, `scannedPdfOcrConfig.ts`, `zipHelpers.ts`, `csvJsonBatchHelpers.ts`, `base64BatchHelpers.ts`, `screenshotSplitterService.ts`, `QrCodeCanvasPanel.tsx`, `barcodeLogic.ts`, `bulkCodeHelpers.ts`) with imports from `src/lib/fileNames.ts` and `src/lib/batchNames.ts`.~~ **(Done)**

### Phase 4 — Unify SmartDrop Quick Actions With the Same Rename UI
1. ~~**Replace the pre-run `Filename suffix` input** in `ToolPickerQuickActionView.tsx` with the exact same post-run **`DownloadButton editableName`** / **`BatchDownloadControls editableName`** pattern used by regular tools:~~ **(Done)**
   - ~~Single-output actions (`pdf-merge`, `combine-pdf`, single-file `pdf-compress` / `compress-target` / `resize` / `convert` / `strip-location`) default to **direct single-file download** (NOT zipped!) with the inline base-name `<input maxLength={60}>` + fixed extension badge (e.g., `images-merged` | `.pdf`).~~
   - ~~Multi-output actions use `BatchDownloadControls` with `editableName` for the ZIP archive (e.g., `quick-pdfs-compressed` | `.zip` or `{firstBase}-compressed` | `.zip`), while keeping SmartDrop's **Extract here** and **Use result in another tool** buttons right beside it.~~
2. ~~**Refactor `src/features/smartdrop/quickActionNaming.ts`:**~~ **(Done)**
   - ~~Delete duplicate `splitNameParts` and `dedupeOutputNames` and reuse `splitFilenameParts`, `buildSuffixedFilename`, `dedupeOutputFilenames`, and `MAX_OUTPUT_FILENAME_BASE_LENGTH` from `src/lib/`.~~
   - ~~Keep `pdf-merge` default as `{firstBase}-merged.pdf` (`images` → `images-merged.pdf`), matching the requested standard.~~
3. ~~**Update `src/features/smartdrop/quickActionNaming.test.ts`** and keep i18n parity (`en`, `hi`, `mr`) if any obsolete suffix labels are removed.~~ **(Done)**

### Phase 5 — Verification Checklist (When Implementing)
- ~~Unit tests: `npm test` (including new 60-char clamping, suffix preservation, and SmartDrop naming tests).~~ **(Done — 309/309 passed)**
- ~~i18n parity & SEO checks: `npx tsx --test src/i18n/*.test.ts`.~~ **(Done — 9/9 passed)**
- ~~Type-check & build: `lint_applet` (`tsc --noEmit`) and `compile_applet`.~~ **(Done — passed)**
- Spot-check in browser *(not tested in browser — please hand-check)*: `/pdf/merge`, `/pdf/compress`, `/image/compress`, `/image/remove-background`, `/private/lock-file`, and SmartDrop `pdf-merge` (verify `images-merged.pdf` default, inline edit, and 60-char cap).

---

*Note: Phases 1–4 and all automated checks in Phase 5 are complete. Browser spot-checks remain for manual testing.*
