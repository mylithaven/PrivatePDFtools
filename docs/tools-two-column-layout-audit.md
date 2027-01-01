# All-Tools Two-Column Layout Audit (Compared Against `/smartdrop`)

**Audit date:** 2027-01-01  
**Scope:** All **68** unique tool routes in `src/routes.tsx` (`TOOL_ROUTE_META` / `src/routeMeta.ts`) + shared layout components (`src/components/ToolLayout.tsx`, `ToolInfoSection.tsx`, `RelatedTools.tsx`, `src/App.tsx`, `src/styles/tokens.css`)  
**Reference design:** `/smartdrop` (`src/features/smartdrop/SmartDropPage.tsx`, `SmartDropQueuePanel.tsx`, `SmartDropWorkspace.tsx`, `SmartDropEmptyState.tsx`)  
**Status:** Report only (**no code changes made**)

---

## 1. Executive Summary

Yes — **most tools in Private Toolkit can benefit strongly from adopting `/smartdrop`'s responsive two-column architecture**, because right now **every single one of the 68 tools** is locked inside `ToolLayout.tsx`'s narrow centered container (`max-w-2xl` = `672px`), followed by `<ToolInfoSection />` and `<RelatedTools />` also locked to `max-w-2xl`.

However, **two columns should not be applied blindly to every tool**:
- **30 tools (`44%`) — Strong Yes (High Impact):** Interactive canvases, multi-page PDF thumbnail grids, ZIP tree editing, and side-by-side editor/converter/QR studios. Several of these *already try* to put two columns inside `672px` (`MarkdownEditorPanel`, `DiffCheckerTool`, `ComparePdfsTool`, `IdCardMergerToolView`, `TimestampConverterTool`), squeezing each pane to ~`300px`. Widening to `--container-max` (`1280px`) immediately unlocks real workspace usability.
- **26 tools (`38%`) — Conditional / Good Fit (Medium Impact):** Batch file-queue + settings tools and dual-pane text/security utilities. These map nicely to `/smartdrop`'s **single-column when empty → 2-column when files/input are active** transition (`360px` queue + `1fr` settings/results), though they are lower priority than the studio/canvas tools.
- **12 tools (`18%`) — Keep Single-Column (`max-w-2xl`):** Linear or sparse-settings workflows (`Merge PDF`, `Reverse PDF`, `Unlock PDF`, `Age Calculator`, `Lock & Unlock Files`, `QR Reader`, etc.) where a right-hand column would sit mostly empty or separate inline per-file prompts from actions.

---

## 2. What Makes `/smartdrop`'s Two-Column Pattern Work

From `src/features/smartdrop/SmartDropPage.tsx` and `SmartDropQueuePanel.tsx`:

1. **Container width:** Uses `max-w-[var(--container-max)]` (`1280px` in `src/styles/tokens.css:52`) instead of `max-w-2xl` (`672px`).
2. **Smart empty-state transition (`!hasFiles`):** Renders a calm, centered single-column dropzone (`SmartDropEmptyState.tsx`) when no files are loaded — avoiding an awkward empty right column on first visit.
3. **Asymmetric desktop grid (`lg:` ≥ `1024px`):**
   ```txt
   lg:grid-cols-[minmax(280px,360px)_minmax(0,1fr)] lg:items-start lg:gap-[var(--space-5)]
   ```
   - **Left rail (`280px–360px`):** Sticky (`lg:sticky lg:top-[calc(var(--nav-height)+var(--space-4))]`) file queue, summary counts, warnings, and quick actions.
   - **Right main pane (`minmax(0, 1fr)`):** Spacious workspace (`~840px` at `1280px` container) with `min-w-0` to prevent horizontal overflow.
4. **Mobile & tablet degradation (`< 1024px`):** Collapses cleanly to `grid-cols-1` (tablet/mobile stacked flow) with `44px` tap targets and zero focus-trap modals.

---

## 3. Current Shared Architectural Bottlenecks

Inspecting the shared wrapper components reveals why tools feel cramped today:

| Component | Current Constraint | Impact on Adopting Two Columns |
| --- | --- | --- |
| `src/components/ToolLayout.tsx:37` | Hard-coded `max-w-2xl` (`672px`) and single vertical stack (`dropzone` → `settings` → `actions` → `result`). | Prevents any tool from expanding to `1280px` or placing `settings`/`actions` beside `canvas`/`preview`/`result`. |
| `src/components/ToolInfoSection.tsx:39` | Hard-coded `max-w-2xl` (`672px`). | Would look visually misaligned under a `1280px` two-column tool unless widened or paired with `RelatedTools`. |
| `src/components/RelatedTools.tsx:33` | Hard-coded `max-w-2xl` (`672px`). | Same as above; on wide tool pages, `ToolInfoSection` (`1fr`) + `RelatedTools` (`360px`) can mirror `HubPageLayout.tsx`. |
| Existing internal `grid-cols-2` inside tools | `MarkdownEditorPanel`, `DiffCheckerTool`, `ComparePdfsTool`, `IdCardMergerToolView`, `TimestampConverterTool`, `CsvJsonTool` split inside `672px`. | Panes shrink to ~`295px–310px` each on desktop, causing line wrapping, cramped tables, and narrow previews despite `1440px` screens. |

---

## 4. Three Desktop Two-Column Archetypes (Don't Force One Split on All Tools)

`/smartdrop` uses **Narrow Left Rail + Wide Right Workspace**, which fits batch tools and studios, but several tools work better with **Wide Left + Sticky Right** or **50/50 Split**:

| Pattern | Tailwind Grid (`lg:` ≥ `1024px`) | When to Use |
| --- | --- | --- |
| **A. Sticky Controls Rail + Wide Canvas / Grid** *(like `/smartdrop`, or controls-left / preview-right)* | `lg:grid-cols-[minmax(300px,380px)_minmax(0,1fr)]` | Visual editors, crop/blur/sign/redact canvases, passport/ID/screenshot studios, multi-page PDF thumbnail grids (`4–5` thumbnails per row instead of `2–3`), ZIP folder tree, bookmark table. |
| **B. Balanced Live Studio (`50/50` or `45/55`)** | `lg:grid-cols-2` or `lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)]` | Side-by-side comparison (`Compare PDFs`, `Text Diff`), live input ↔ output (`Markdown → PDF`, `JSON`, `CSV ↔ JSON`, `JWT`, `Timestamp`), form + live QR/barcode studio. Often active immediately without waiting for file upload. |
| **C. Conditional Batch Queue + Settings** *(exact `/smartdrop` model)* | `max-w-2xl` when empty → `lg:grid-cols-[minmax(280px,360px)_minmax(0,1fr)]` once files exist | Batch converters, compressors, OCR queues, watermarks, PDF split/page tools where sticky file list stays visible while tuning settings and reading results. |

---

## 5. Complete Tool-by-Tool Audit (All 68 Unique Tools)

### Summary Counts

| Verdict | Count | Share | Guidance |
| --- | ---: | ---: | --- |
| **Strong Yes (Tier 1)** | **30** | 44% | High UX upgrade; eliminates heavy vertical scrolling and unlocks wide canvases/grids/tables. |
| **Good / Optional Fit (Tier 2)** | **26** | 38% | Clean `/smartdrop`-style queue+settings upgrade once `ToolLayout` supports a `workspace` mode. |
| **Keep Single-Column (Tier 3)** | **12** | 18% | Best kept focused in `max-w-2xl`; two columns add whitespace or break inline flows. |
| **Total Unique Tools** | **68** | 100% | *(Matches all 68 routes in `src/routes.tsx`; 14 routes cross-listed on `/convert` inherit their target tool's layout.)* |

---

### 5.1 PDF & Convert Tools (30 Tools)

| # | Route | Tool | Current Layout Issue / Observation | Verdict | Recommended Desktop Two-Column Design |
| ---: | --- | --- | --- | --- | --- |
| 1 | `/pdf/sign` | Sign PDF | Signature pad + text/date panel + tall `PlacementCanvas` stack deeply inside `672px`. | **Strong Yes (Tier 1)** | **Pattern A (Conditional):** Sticky left rail (PDF file card, signature pad, text/date inputs, Save button); wide right `PlacementCanvas` (`~840px`) + page nav. |
| 2 | `/pdf/redact` | Redact PDF | `RedactCanvas`, `RedactionList`, DPI & filename stack vertically. | **Strong Yes (Tier 1)** | **Pattern A (Conditional):** Left rail (warning, file card, `RedactionList` page summary, DPI/filename, Apply button); wide right `RedactCanvas`. |
| 3 | `/pdf/crop` | Crop PDF | Presets + large `CropCanvas` + margin controls + preview stack vertically. | **Strong Yes (Tier 1)** | **Pattern A (Conditional):** Left rail (file card, presets, manual margin fields, Apply/Download); wide right `CropCanvas`. |
| 4 | `/pdf/editor` | Edit PDF Pages (All-in-One) | `PageEditorGrid` capped at `672px` (`max 3 cols`); toolbar/filename scroll out of view on long PDFs. | **Strong Yes (Tier 1)** | **Pattern A (Conditional):** Sticky left rail (dropzone, toolbar actions, filename, Save); wide right `PageEditorGrid` (`4–5 cols`). |
| 5 | `/pdf/rotate` | Rotate PDF | Single mode thumbnail grid cramped in `672px`; Batch mode mixes queue + angle controls. | **Strong Yes (Tier 1)** | **Pattern A (Conditional):** Single mode: sticky left (dropzone, filename, Save) + wide right `RotateSingleGrid`. Batch mode: left queue + right angle/download. |
| 6 | `/pdf/reorder` | Reorder PDF Pages | `grid-cols-3` thumbnail grid in `672px`; users scroll up/down to save/reverse. | **Strong Yes (Tier 1)** | **Pattern A (Conditional):** Sticky left rail (dropzone, Reverse/Reset buttons, filename, Save); wide right drag-and-drop page grid (`4–5 cols`). |
| 7 | `/pdf/delete-pages` | Delete PDF Pages | `grid-cols-3` thumbnail grid + page selection summary stacked vertically. | **Strong Yes (Tier 1)** | **Pattern A (Conditional):** Sticky left rail (selection counter, range helper, Save); wide right clickable thumbnail grid. |
| 8 | `/pdf/duplicate-pages` | Duplicate PDF Pages | Same `grid-cols-3` page grid cramped in `672px`. | **Strong Yes (Tier 1)** | **Pattern A (Conditional):** Sticky left rail (controls, output filename, Save); wide right thumbnail grid. |
| 9 | `/pdf/extract` | Extract PDF Pages | `ExtractPagesGrid` (`md:grid-cols-4` forced into `672px` = tiny ~`130px` cards!). | **Strong Yes (Tier 1)** | **Pattern A (Conditional):** Sticky left rail (selection summary, extract mode, Save); wide right `ExtractPagesGrid` (gives thumbnails ~`180–200px` width). |
| 10 | `/pdf/bookmarks` | PDF Bookmarks (Outline) | `ExistingBookmarksCard` + `EditableBookmarksCard` rows (title + page + indent) squeeze in `672px`. | **Strong Yes (Tier 1)** | **Pattern A (Conditional):** Left rail (honest limits, PDF card, `ExistingBookmarksCard` import, Save); wide right `EditableBookmarksCard`. |
| 11 | `/pdf/compare` | Compare PDFs | Already renders 2-up `ComparePdfsPreviewGrid` + text diff inside `672px`! | **Strong Yes (Tier 1)** | **Pattern B:** Expand container to `1280px`; top compact dropzone bar (or left controls) + wide side-by-side page previews & unified/split diff below. |
| 12 | `/convert/markdown-to-pdf` | Markdown to PDF | `MarkdownEditorPanel` already forces `sm:grid-cols-2` inside `672px` (`~300px` editor + `~300px` preview). | **Strong Yes (Tier 1)** | **Pattern B (Always active in write mode):** Expand to `1280px` so Markdown textarea (`left`) + rendered HTML preview & page options (`right`) each get ~`580px`. |
| 13 | `/pdf/compress` | Compress PDF | Dropzone + PDF queue + DPI/quality/target settings + results panel. | **Good Fit (Tier 2)** | **Pattern C (Conditional):** Sticky left dropzone + `CompressPdfFileList`; right `CompressPdfSettings` + Compress button + `CompressPdfResultPanel`. |
| 14 | `/pdf/images-to-pdf` | Photos & Images to PDF | Image dropzone + reorderable list + page/margin/target settings. | **Good Fit (Tier 2)** | **Pattern C (Conditional):** Sticky left dropzone + reorderable `ImagesToPdfList`; right `ImagesToPdfSettingsPanel` + Build button + result. |
| 15 | `/pdf/to-images` | PDF to Images | Dropzone + PDF queue + format/DPI/target KB settings + image outputs. | **Good Fit (Tier 2)** | **Pattern C (Conditional):** Left dropzone + `PdfToImagesFileList`; right `PdfToImagesSettingsPanel` + Convert button + output ZIP/images. |
| 16 | `/pdf/watermark` | Watermark & Page Numbers | Long stack: queue + `PageRangeField` + `WatermarkSettingsPanel` + `PageNumberSettingsPanel`. | **Good Fit (Tier 2)** | **Pattern C (Conditional):** Sticky left dropzone + `WatermarkFileList` + range; right watermark + page-number settings + Apply/results. |
| 17 | `/pdf/split` | Split PDF | Single PDF preview card + split range/every settings + split output files. | **Good Fit (Tier 2)** | **Pattern C (Conditional):** Sticky left PDF thumbnail card + replace dropzone; right `SplitPdfSettingsPanel` + `SplitPdfResultPanel`. |
| 18 | `/pdf/page-tools` | Add Blank Pages & Resize | Single PDF card + insert-page & resize-to-A4/Letter settings. | **Good Fit (Tier 2)** | **Pattern C (Conditional):** Sticky left PDF card + dropzone; right `PageToolsSettingsPanel` + actions/results. |
| 19 | `/pdf/text-to-pdf` | Text to PDF | Large textarea (or `.txt` queue) stacked above typography/margin/page-size settings. | **Good Fit (Tier 2)** | **Pattern B/C:** Left text input / `.txt` batch queue; right `TextToPdfSettingsPanel` + Build PDF + result. |
| 20 | `/pdf/to-text` | PDF to Text | Queue + options + scrollable `previewText` box stacked vertically. | **Good Fit (Tier 2)** | **Pattern C (Conditional):** Left dropzone + `PdfToTextFileList`; right settings + live `previewText` + `.txt`/ZIP downloads. |
| 21 | `/pdf/ocr` | Scanned PDF to Text (OCR) | Offline model card + PDF queue + DPI/mode settings + `previewText`. | **Good Fit (Tier 2)** | **Pattern C (Conditional):** Left `OcrOfflineCard` + dropzone + queue; right DPI/mode settings + Run + `ScannedPdfResultPanel` & text preview. |
| 22 | `/pdf/hindi-ocr` | Hindi PDF OCR | Shares `ScannedPdfToTextTool` architecture (`language="hin"`). | **Good Fit (Tier 2)** | Same as `/pdf/ocr` automatically if `ScannedPdfToTextTool` adopts Pattern C. |
| 23 | `/pdf/marathi-ocr` | Marathi PDF OCR | Shares `ScannedPdfToTextTool` architecture (`language="mar"`). | **Good Fit (Tier 2)** | Same as `/pdf/ocr` automatically if `ScannedPdfToTextTool` adopts Pattern C. |
| 24 | `/convert/word-to-pdf` | Word to PDF | Notice + `.docx` queue + page/font/margin settings + results. | **Good Fit (Tier 2)** | **Pattern C (Conditional):** Left notice + dropzone + `WordToPdfFileList`; right `WordToPdfSettingsPanel` + Convert + results. |
| 25 | `/convert/pdf-to-word` | PDF to Word | Notices + PDF queue + page-break/label settings + results. | **Good Fit (Tier 2)** | **Pattern C (Conditional):** Left notices + dropzone + `PdfToWordFileList`; right `PdfToWordSettingsPanel` + Convert + results. |
| 26 | `/pdf/merge` | Merge PDF | Only 1 setting (`outputName`) below the drag-reorderable file list. | **Keep 1-Column (Tier 3)** | Right column would contain just one filename box and a button; `max-w-2xl` is cleaner and faster to scan. |
| 27 | `/pdf/reverse` | Reverse PDF Pages | Zero complex settings (batch queue + Reverse button + result). | **Keep 1-Column (Tier 3)** | Right column would be mostly empty; single column fits naturally. |
| 28 | `/pdf/lock` | Lock PDF | Queue + shared password + permissions (`print/copy/edit`). | **Keep 1-Column (Tier 3)** | Compact linear security form; keeping file list and password warning together reduces misconfiguration. |
| 29 | `/pdf/unlock` | Unlock PDF | Password prompts appear *inline inside each file card* + single shared password fallback. | **Keep 1-Column (Tier 3)** | Inline per-file unlock fields need full horizontal width; single column works better. |
| 30 | `/pdf/metadata` | View or Remove PDF Info | File list + checkbox group (`Title`, `Author`, etc.) + Clear button. | **Keep 1-Column (Tier 3)** | Lightweight 2-step flow; 1-column feels crisp without extra sidebars. |

---

### 5.2 Image Tools (16 Tools)

| # | Route | Tool | Current Layout Issue / Observation | Verdict | Recommended Desktop Two-Column Design |
| ---: | --- | --- | --- | --- | --- |
| 31 | `/image/editor` | Crop & Edit Image | `EditorPreview` sits inside `dropzone` above tabbed `EditorSettingsPanel` (`Crop`/`Adjust`/`Export`) — user must scroll constantly to see adjustments! | **Strong Yes (Tier 1)** | **Pattern A (Conditional):** Sticky left `EditorSettingsPanel` + Save/Reset; wide right `EditorPreview` (`~800px`) with live brightness/contrast/crop feedback! |
| 32 | `/image/blur` | Blur & Redact Image | Security warning + `BlurEffectControls` + `BlurCanvas` + `BlurSettingsPanel` stack deeply. | **Strong Yes (Tier 1)** | **Pattern A (Conditional):** Left rail (mode `Blur`/`Pixelate`/`Black`, strength, regions, format, Save); wide right `BlurCanvas` for accurate drawing! |
| 33 | `/image/watermark` | Watermark Image | Text/Logo mode + 9-point grid + sliders sit above live preview canvas. | **Strong Yes (Tier 1)** | **Pattern A (Conditional):** Sticky left controls (`Text/Logo`, `PositionGrid`, sliders, target size); wide right live preview canvas + Apply/results. |
| 34 | `/image/id-card-merger` | ID Card Merger | Front/back dropzones + layout/margin/purpose settings stack above `IdCardPreviewCanvas`. | **Strong Yes (Tier 1)** | **Pattern A (Conditional):** Left rail (Front/Back uploaders, `IdCardSettingsPanel`, Generate button); right sticky live A4 `IdCardPreviewCanvas` + download. |
| 35 | `/image/passport-photo-sheet` | Passport Photo Sheet | `PassportCropper` + `PassportSettingsPanel` + `PassportSheetPreview` stack vertically (very long page!). | **Strong Yes (Tier 1)** | **Pattern A (Conditional):** Left rail (`PassportCropper` + `PassportSettingsPanel`); sticky right live 300 DPI `PassportSheetPreview` + Generate/download! |
| 36 | `/image/screenshot-splitter` | Screenshot Splitter | Tall vertical screenshot preview pushes split settings & export button far down the page. | **Strong Yes (Tier 1)** | **Pattern A (Conditional):** Sticky left settings (`direction`, `parts`/`px`, ZIP/PDF options, Export); wide/tall right `ScreenshotSplitterPreview` with slice lines. |
| 37 | `/image/favicon` | Favicon Generator | Options (`fit`, bg, padding, radius) stack above 5-size icon grid + browser tab mockup + `<head>` snippet. | **Strong Yes (Tier 1)** | **Pattern A (Conditional):** Left dropzone + `FaviconOptionsPanel` + Generate; right `FaviconPreviewPanel` (live icon matrix + tab mockup + snippet) + results. |
| 38 | `/image/compress` | Compress Image | Dropzone + image list (with live before/after KB) + format/quality/target KB settings. | **Good Fit (Tier 2)** | **Pattern C (Conditional):** Sticky left dropzone + `ImageCompressFileList`; right `ImageCompressSettings` + Compress + `ImageCompressResultPanel`. |
| 39 | `/image/resize` | Resize Image | Dropzone + image list + px/%/preset settings + results. | **Good Fit (Tier 2)** | **Pattern C (Conditional):** Left dropzone + `ImageResizeFileList`; right `ImageResizeSettings` + Resize + results. |
| 40 | `/image/convert` | Convert Image Format | Dropzone + image list + format (`JPG/PNG/WebP/BMP`) + target KB settings. | **Good Fit (Tier 2)** | **Pattern C (Conditional):** Left dropzone + `ImageConvertFileList`; right conversion settings + Convert + results. |
| 41 | `/image/heic-converter` | HEIC, AVIF & SVG Converter | Queue + format/quality settings + 2-column thumbnail `HeicResultPanel`. | **Good Fit (Tier 2)** | **Pattern C (Conditional):** Left dropzone + HEIC queue; right format/target settings + spacious preview `HeicResultPanel`. |
| 42 | `/image/remove-background` | Remove Background | `RemoveBgModelCard` + warnings + up to 20 portrait thumbnails + result previews. | **Good Fit (Tier 2)** | **Pattern C (Conditional):** Left `RemoveBgModelCard` + dropzone + queue; right progress + transparent PNG comparison grid (`2–3 cols`). |
| 43 | `/image/ocr` | Image to Text (OCR) | `OcrOfflineCard` + image queue + settings + extracted text preview. | **Good Fit (Tier 2)** | **Pattern C (Conditional):** Left `OcrOfflineCard` + dropzone + `ImageOcrFileList`; right settings + live `.txt` preview & downloads. |
| 44 | `/image/hindi-ocr` | Hindi Image to Text (OCR) | Shares `ImageOcrTool` (`language="hin"`). | **Good Fit (Tier 2)** | Same as `/image/ocr` automatically. |
| 45 | `/image/marathi-ocr` | Marathi Image to Text (OCR) | Shares `ImageOcrTool` (`language="mar"`). | **Good Fit (Tier 2)** | Same as `/image/ocr` automatically. |
| 46 | `/image/metadata` | Remove Photo Location & Info | Image thumbnails + click-to-inspect EXIF/GPS card + format/quality strip settings. | **Keep 1-Column (Tier 3)** *(borderline Tier 2)* | Works cleanly as a focused 1-col privacy inspection flow; optional Tier 2 if multi-photo EXIF comparison becomes common. |

---

### 5.3 QR & Barcode Tools (6 Tools)

| # | Route | Tool | Current Layout Issue / Observation | Verdict | Recommended Desktop Two-Column Design |
| ---: | --- | --- | --- | --- | --- |
| 47 | `/qr/qr-generator` | QR Code Generator | Single mode stacks payload + `QrCodeCanvasPanel` (size/colors/canvas/download); Bulk mode stacks lines + options. | **Strong Yes (Tier 1)** | **Pattern B (Always active):** Left payload textarea + customization controls (size, error correction, colors); sticky right live QR canvas preview + download! |
| 48 | `/qr/upi-qr` | UPI QR Code Generator | Warning + 4 form inputs sit above live UPI QR preview + encoded URI string. | **Strong Yes (Tier 1)** | **Pattern B (Always active):** Left warning + UPI fields (`UPI ID`, `Name`, `Amount`, `Note`) + style options; sticky right scannable QR preview + URI + download. |
| 49 | `/qr/wifi-qr` | Wi-Fi QR Code Generator | SSID/security/password/hidden fields sit above QR preview. | **Strong Yes (Tier 1)** | **Pattern B (Always active):** Left Wi-Fi credentials form + customization; sticky right live QR canvas + download. |
| 50 | `/qr/contact-qr` | Contact QR Code Generator (vCard) | Long vCard form (Name, Org, Phone, Email, Website, Address) pushes live QR off screen! | **Strong Yes (Tier 1)** | **Pattern B (Always active):** Left vCard form; sticky right live QR preview + vCard payload + download (huge usability improvement!). |
| 51 | `/qr/barcode-generator` | Barcode Generator | Format/value + `BarcodePreviewPanel` + `BarcodeOptionsPanel` stack vertically; bulk mode stacks similarly. | **Strong Yes (Tier 1)** | **Pattern B (Always active):** Left value/format + bar width/height/color options; sticky right live SVG/Canvas `BarcodePreviewPanel` + PNG/SVG download. |
| 52 | `/qr/qr-reader` | QR Code Reader | Camera / image dropzone → decoded results list + `.txt`/`.csv` export. | **Keep 1-Column (Tier 3)** | Linear scan-then-read flow; camera viewport & decoded results table stay clearest in 1 column. |

---

### 5.4 More Tools / Utilities (5 Tools)

| # | Route | Tool | Current Layout Issue / Observation | Verdict | Recommended Desktop Two-Column Design |
| ---: | --- | --- | --- | --- | --- |
| 53 | `/utilities/zip-editor` | Edit ZIP Online | `ZipEditorSettingsPanel` stacks 6 dense panels vertically (`QuickSelect`, `SavedPatterns`, `AddFiles`, `ZipTreeView`, `ChangesPanel`, `Compression`) inside `672px`! | **Strong Yes (Tier 1)** | **Pattern A (Conditional):** Sticky left/right split once ZIP opens — One rail (`360px`) for Quick Select, Saved Patterns, Add Files, Staged Changes & Export; wide `1fr` pane for `ZipTreeView`! |
| 54 | `/utilities/diff-checker` | Text Diff Checker | Already forces `md:grid-cols-2` inside `672px` (`~295px` textareas + split diff view). | **Strong Yes (Tier 1)** | **Pattern B (Always active):** Widen container to `1280px` so Original vs Modified textareas and side-by-side diff lines get full desktop width (~`590px` each). |
| 55 | `/utilities/word-counter` | Word & Character Counter | Textarea + toolbar sit above stats & `COMMON_FORM_LIMITS` progress bars (user scrolls away from text to check limits!). | **Good Fit (Tier 2)** | **Pattern B (Always active):** Left editor + case/space cleanup buttons; sticky right live metrics (`Words`, `Chars`, `Reading time`) + form/essay limit bars! |
| 56 | `/utilities/zip` | ZIP Create & Extract | 3-tab shell (`Create` / `Open` / `Extract`), simple file list or entry table. | **Keep 1-Column (Tier 3)** | Deliberately lightweight sibling to `/utilities/zip-editor`; single column keeps each tab straightforward. |
| 57 | `/utilities/age-calculator` | Age Calculator | 2 date inputs + optional min/max age inputs + 1 result card. | **Keep 1-Column (Tier 3)** | Very compact calculator; stretching across `1280px` would add visual emptiness. |

---

### 5.5 Developer Tools (6 Tools)

| # | Route | Tool | Current Layout Issue / Observation | Verdict | Recommended Desktop Two-Column Design |
| ---: | --- | --- | --- | --- | --- |
| 58 | `/developer/json-formatter` | JSON Formatter & Validator | Text mode stacks input textarea, format/minify toolbar, and output textarea vertically inside `672px`. | **Strong Yes (Tier 1)** | **Pattern B (Always active in text mode):** Left raw JSON input + error pointer; right formatted/minified JSON + Sort Keys/Indent + Copy/Download! |
| 59 | `/developer/csv-json` | CSV ↔ JSON Converter | Wide CSV/JSON code and HTML `<table>` preview are constrained to `672px`. | **Strong Yes (Tier 1)** | **Pattern B (Always active in text mode):** Left CSV/JSON input + delimiter/header options; right wide `Code | Table` output preview (~`650px+` wide). |
| 60 | `/developer/jwt-decoder` | JWT Decoder | Token textarea + security alert + Timestamps card + Header JSON + Payload JSON + Signature stack deeply. | **Strong Yes (Tier 1)** | **Pattern B (Always active):** Left JWT input + mandatory signature/secret warning + Copy/Demo; right readable Timestamps (`exp/iat/nbf`) + Header + Payload! |
| 61 | `/developer/timestamp-converter` | Timestamp Converter | Already packs live clock + `Unix → Date` + `Date → Unix` with `sm:grid-cols-2` inside `672px`. | **Good Fit (Tier 2)** | **Pattern B (Always active):** Top live clock bar across full width (`1280px`), then `Unix → Date` (`left`) beside `Date → Unix` (`right`) cleanly! |
| 62 | `/developer/base64` | Base64 Encoder & Decoder | Text mode is compact; File mode handles single/batch file-to-Base64 & data URI preview. | **Keep 1-Column (Tier 3)** *(optional Tier 2 in Text mode)* | File mode is linear upload → `.b64.txt`/ZIP download; keeping single column avoids jumping between Text and File layouts. |
| 63 | `/developer/uuid-ulid` | UUID / ULID Generator | Small preset count + 2 toggles + generated list of short IDs (`36` or `26` chars). | **Keep 1-Column (Tier 3)** | Fixed short strings fit comfortably in `max-w-2xl`; 2 columns optional only if bulk settings expand later. |

---

### 5.6 Privacy Tools (5 Tools)

| # | Route | Tool | Current Layout Issue / Observation | Verdict | Recommended Desktop Two-Column Design |
| ---: | --- | --- | --- | --- | --- |
| 64 | `/private/email-header` | Email Header Analyser | Raw header paste / `.eml` list stacks above wide `Received` hops timeline + SPF/DKIM/DMARC cards. | **Strong Yes (Tier 1)** | **Pattern A/B (Conditional or Always active):** Left rail (`.eml` queue + raw header textarea + sample button); wide right hops trace & authentication breakdown! |
| 65 | `/private/password-generator` | Password Generator | Privacy banner + output card + password/passphrase sliders & toggles stack vertically. | **Good Fit (Tier 2)** | **Pattern B (Always active):** Left generator controls (`length`, charsets / word count, separator); sticky right generated password card + entropy & strength meter. |
| 66 | `/private/clean-url` | Clean URL (Remove Tracking) | URL textarea sits above Cleaned URL box + `Removed` vs `Kept` parameter toggles grid. | **Good Fit (Tier 2)** | **Pattern B (Always active):** Left URL input + shortener/privacy warnings; right cleaned URL + interactive Kept/Removed query-param toggles. |
| 67 | `/private/sha256` | SHA-256 Hash Generator & Verifier | Compare-two-files & multi-file checksum tables work better wider, while single-file/text stays compact. | **Good Fit (Tier 2)** | **Pattern B/C:** Left mode tabs + file/text input; right computed SHA-256 output + paste-to-verify matcher (or multi-file table at `1280px` width). |
| 68 | `/private/lock-file` | Lock & Unlock Files or Text | Encryption notice + `File | Text` tabs + `Lock | Unlock` tabs + queue + password + no-recovery warning. | **Keep 1-Column (Tier 3)** | High-stakes encryption flow: keeping the file queue, password confirmation, and bold *"no password recovery"* warning in one vertical reading path reduces user mistakes. |

---

## 6. Recommended Rollout Path (When Approved for Implementation)

Do **not** rewrite all 56 eligible tools at once. Extend the shared shell cleanly so tools opt in safely with zero regressions on the remaining tools:

1. **Phase 1 — Shared Shell Support (Zero Breaking Changes):**
   - Update `src/components/ToolLayout.tsx` to support optional layout props while keeping existing `max-w-2xl` single-column as the default:
     - `layout?: 'single' | 'sidebar-main' | 'split'`
     - `collapseToSingleWhenEmpty?: boolean` (keeps dropzone centered before files load, mirroring `SmartDropEmptyState`)
     - Explicit `sidebar` / `main` slots (or smart placement of `dropzone`/`settings`/`actions` vs `result`) + `lg:sticky` rail using `tokens.css` variables.
   - Update `ToolInfoSection.tsx` + `RelatedTools.tsx` (or a thin grid wrapper in `src/App.tsx`) so tools using `layout !== 'single'` pair `ToolInfoSection` (`1fr`) + `RelatedTools` (`360px`) at `--container-max` (`1280px`) instead of shrinking back to `672px` below the workspace.
2. **Phase 2 — Quickest High-Impact Wins (5 tools that already split internally inside `672px`):**
   - `/convert/markdown-to-pdf`, `/utilities/diff-checker`, `/pdf/compare`, `/developer/csv-json`, `/developer/timestamp-converter` (widening container alone fixes cramped panes immediately!).
3. **Phase 3 — Interactive Visual Studios & PDF Page Grids (Top UX upgrades):**
   - PDF visual tools: `/pdf/sign`, `/pdf/redact`, `/pdf/crop`, `/pdf/editor`, `/pdf/extract`, `/pdf/reorder`, `/pdf/rotate`, `/pdf/delete-pages`, `/pdf/duplicate-pages`, `/pdf/bookmarks`.
   - Image visual tools: `/image/editor`, `/image/blur`, `/image/watermark`, `/image/id-card-merger`, `/image/passport-photo-sheet`, `/image/screenshot-splitter`, `/image/favicon`.
4. **Phase 4 — Live Developer, QR & Complex Utility Studios:**
   - `/qr/qr-generator`, `/qr/upi-qr`, `/qr/wifi-qr`, `/qr/contact-qr`, `/qr/barcode-generator`, `/developer/json-formatter`, `/developer/jwt-decoder`, `/utilities/zip-editor`, `/private/email-header`.
5. **Phase 5 — Conditional Batch Queue Tools (Tier 2):**
   - Roll out Pattern C across the 20 PDF/Image/OCR/Convert batch tools (`Compress PDF`, `Images to PDF`, `Compress Image`, `Resize Image`, `Remove Background`, `OCR`, etc.) so `/smartdrop` and individual tool pages feel like one cohesive desktop suite.

---

## 7. Guardrails Check (`PRIV-*`, `UI-*`, `TR-*`, `CODE-*`)

- **Zero storage / zero network:** Layout-only props add zero state persistence and zero network calls.
- **320px / 375px / 768px safety:** Every two-column grid MUST stay `grid-cols-1` below `lg` (`1024px`) — or carefully tested at `md:` — with `min-w-0` on both columns so Hindi/Marathi labels, long filenames, JSON strings, and canvases never cause horizontal scroll.
- **Light & Dark + Reduced Motion:** Reuse `src/styles/tokens.css` variables (`--container-max`, `--nav-height`, `--color-surface`, `--color-border`, `--space-*`) — zero new CSS files or packages needed.
- **Security notices stay prominent:** Mandatory warnings (e.g., Redact PDF permanence, Blur vs Redact, JWT signature warning, UPI test warning) must remain immediately above or inside the primary interaction column rather than hidden in a collapsed sidebar.
