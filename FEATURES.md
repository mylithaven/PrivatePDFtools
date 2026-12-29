# Features & Limits

## Home Smart Drop & Quick Actions

- **Smart Drop Zone** (`/`): Drag files or folders, paste images with `Ctrl+V`, or choose files from your device right in the hero area. Identifies real file formats locally via magic bytes and extensions (`PDF`, `Image`, `ZIP`, `Word`, `Excel`, `PowerPoint`, `Text`, `Audio`, `Video`, `Other`), accepts up to 100 files per drop, and warns above 50 MB per file or 200 MB total.
- **Local Suggestions (Hints)**: Lazily scans up to the first 20 dropped files inside your browser to surface quick suggestions for locked PDFs (`Unlock PDF`), scanned PDFs without a text layer (`OCR`, checking up to the first 3 pages), photos with GPS/EXIF location data (`Remove Photo Location & Info`), HEIC images (`HEIC, AVIF & SVG Converter`), large PDFs/images (`Compress`), and duplicate files.
- **Matching Tool Picker & Memory Handoff**: Groups matching tools under `Popular`, `Edit`, `Convert`, `Secure`, and `Other` tabs per file kind (showing **Merge PDF** only when 2 or more PDFs are loaded, and letting you choose one file for single-file tools). Opens the chosen tool cleanly via the in-memory `handoffStore` (never `localStorage` or `IndexedDB`).
- **Quick Actions & Chaining**: Run image actions (**Compress to target size**, **Convert image format** to JPG/PNG/WebP, **Resize images**, **Remove location data**, **Combine into one PDF**) and PDF actions (**Merge into one PDF**, **Compress PDF**, **Split into pages**) inside the picker in local Web Workers, one file at a time, with progress, cancel, filename suffix, before/after sizes, ZIP output (**Download ZIP**, **Extract here** directly in memory without re-uploading, and **Use result in another tool**), or separate downloads (with per-file checkmarks and phone browser warning).
- **ZIP Extraction in Smart Drop**: Drop an unencrypted `.zip` file to browse its collapsible folder tree, search entries, view sizes, kind badges, and file counts, extract selected files straight into the Smart Drop file list, send images to image tools or PDFs to PDF tools, open it in **Edit ZIP Online** via `handoffStore`, or save selected files as a new ZIP. Everything stays in memory and clears when the dialog closes.

## PDF Tools

- **Merge PDF** (`/pdf/merge`): Combine multiple PDFs, preview page 1 thumbnails, reorder files, and unlock password-protected inputs.
- **Split PDF** (`/pdf/split`): Split by custom page ranges or split every page into its own PDF, with single-file download, per-part download buttons, and ZIP or separate-file downloads for multiple outputs.
- **Extract PDF Pages** (`/pdf/extract`): Select pages by thumbnail and save as a combined PDF or separate PDFs (with per-page download buttons and ZIP or separate-file download options).
- **Rotate PDF** (`/pdf/rotate`): Turn individual pages or all pages 90° left, 90° right, or 180°.
- **Delete PDF Pages** (`/pdf/delete-pages`): Remove unwanted pages by clicking previews or entering page numbers/ranges.
- **Reorder PDF Pages** (`/pdf/reorder`): Drag pages or use arrow controls to arrange PDF pages in any order.
- **Duplicate PDF Pages** (`/pdf/duplicate-pages`): Insert extra copies of any page inside a PDF.
- **Reverse PDF Pages** (`/pdf/reverse`): Flip one or multiple PDFs backwards sequentially so the last page becomes page 1 (with single-file page-order preview, per-file password unlock, cancel support, and single-file, per-file, ZIP, or separate-file downloads); keeps vector pages intact on unencrypted PDFs without adding target-size lossy re-compression.
- **Edit PDF Pages (All-in-One)** (`/pdf/editor`): Delete, duplicate, rotate (individual or all), reorder, reverse, and restore pages in one view.
- **Add Blank Pages & Resize** (`/pdf/page-tools`): Insert blank pages (at start, before/after a page, or at end, with count and size options) and resize pages to A4 or Letter using `pdf-lib`.
- **Crop PDF** (`/pdf/crop`): Trim page margins visually by dragging a crop box on all pages or a chosen range.
- **Compare PDFs** (`/pdf/compare`): Compare two PDFs page by page using `pdf.js` and the shared diff helper, showing added and removed text lines and a side-by-side page preview rendered one page at a time, with a warning above 50 pages and password prompt support.
- **PDF Bookmarks (Outline)** (`/pdf/bookmarks`): Read existing bookmarks with `pdf.js`, import and edit the list (title with Unicode/Devanagari UTF-16BE support, page number, and indent level), and save a new PDF with the bookmark tree replaced and `PageMode` set to `UseOutlines`.
- **Photos & Images to PDF** (`/pdf/images-to-pdf`): Combine multiple images into one PDF with `Fit`, `A4`, or `Letter` page size, margins, custom filename, and an optional target final PDF size (`KB`/`MB`) with an honest fallback notice if the floor exceeds the requested size.
- **PDF to Images** (`/pdf/to-images`): Batch-convert one or more PDFs (with per-file password unlock) page by page into JPG, PNG, or WebP at 72–300 DPI or a target KB/MB size per image (JPG/WebP), and download individually, separately, or as a ZIP archive.
- **View or Remove PDF Info** (`/pdf/metadata`): Inspect title, author, subject, creator, producer, creation/modification dates, and page counts across one or more PDFs (with per-file password unlock), clear selected Info dictionary fields sequentially with cancel support, and download cleaned copies individually, separately, or as a ZIP (no target-size flattening so text remains selectable).
- **Watermark & Page Numbers** (`/pdf/watermark`): Add text watermarks (opacity, size, rotation, position) and page numbers (position, start number, format) with a page range selector across one or multiple PDFs sequentially (with per-file password unlock, cancel support, and single-file, per-file, ZIP, or separate-file downloads).
- **Sign PDF** (`/pdf/sign`): Draw a signature, add text or today’s date, place and resize it on any page, and save.
- **Redact PDF** (`/pdf/redact`): Black out sensitive details permanently. Every page is flattened into a fresh image on export (with black boxes burned into pixels), so hidden text, shared resources, links, comments, and interactive form fields cannot carry over; text is no longer selectable on any page.
- **Lock PDF** (`/pdf/lock`): Batch password-protect one or more PDFs sequentially (with per-file current-password unlock for already-encrypted files, cancel support, and single-file, per-file, ZIP, or separate-file downloads) using one shared in-memory password (never saved or logged), 256-bit AES encryption, and optional print, copy, or edit permissions via local `qpdf-wasm` (~1.3 MB); text, fonts, and links stay selectable.
- **Unlock PDF** (`/pdf/unlock`): Batch-remove password protection sequentially from one or more PDFs you know the password for (with one shared password cleared from memory immediately after unlocking, inline per-file prompts for files with a different password, cancel support, and single-file, per-file, ZIP, or separate-file downloads) via local `qpdf-wasm` (~1.3 MB); text, fonts, and links stay selectable.
- **Text to PDF** (`/pdf/text-to-pdf`): Paste text or queue one or more `.txt` files sequentially (with per-file queue cards, error/status display, cancel support, and single-file, per-file, ZIP, or separate-file PDF downloads), set font size, margins, and A4/Letter size with automatic line wrapping and page breaks (standard Helvetica font).
- **PDF to Text** (`/pdf/to-text`): Extract selectable text page by page sequentially from one or more PDFs with `pdf.js` (with per-file password unlock, cancel support, and optional page headers), then copy or download one `.txt` per PDF (single file, per-file buttons, ZIP, or separate downloads) or one combined `.txt` with a heading per file. Scanned PDFs have no text layer and link to OCR.
- **Compress PDF** (`/pdf/compress`): Re-render one or multiple PDFs page by page using chosen DPI and JPEG quality or a target file size (KB/MB), compare sizes, and download files separately or as a ZIP archive (or keep the original if output is larger).
- **Scanned PDF to Text (OCR)** (`/pdf/ocr`): Render pages one at a time with `pdf.js` and run local English OCR (`tesseract.js`) at 150, 200, or 300 DPI with page progress, cancel support, and copy or `.txt` download.
- **Hindi PDF OCR (हिन्दी)** (`/pdf/hindi-ocr`): Dedicated Hindi (Devanagari) scanned PDF OCR using locally bundled `tesseract.js` assets.
- **Marathi PDF OCR (मराठी)** (`/pdf/marathi-ocr`): Dedicated Marathi (Devanagari) scanned PDF OCR using locally bundled `tesseract.js` assets.

## Convert Tools

- **PDF to Word** (`/convert/pdf-to-word`): Extract selectable text from one or more PDFs sequentially (with per-file password unlock, cancel support, and single-file, per-file, ZIP, or separate-file downloads) into `.docx` files locally using `pdf.js` and `docx` (text only; layout and images are not preserved; scanned PDFs have no text layer).
- **Word to PDF** (`/convert/word-to-pdf`): Convert one or more `.docx` Word documents sequentially to individual PDFs locally using `mammoth` and `pdf-lib` (with per-file queue cards, cancel support, and single-file, per-file, ZIP, or separate-file downloads; basic layout and standard Helvetica font).
- **Markdown to PDF** (`/convert/markdown-to-pdf`): Paste Markdown with live preview or queue one or more `.md` files sequentially (with per-file queue cards, cancel support, and single-file, per-file, ZIP, or separate-file PDF downloads), exporting PDFs with basic layout and clickable links (`http`/`https`/`mailto`).

## Image Tools

- **Compress Image** (`/image/compress`): Single or batch compression (one image at a time in a Web Worker with `OffscreenCanvas`, main-thread fallback, and cancel support) to JPG or WebP using either a quality slider or target file size (binary search on quality), with single-file download, per-file downloads, and ZIP or separate-file downloads for batches.
- **Resize Image** (`/image/resize`): Resize one or multiple images (sequentially in a Web Worker with cancel support) by pixel dimensions (with aspect ratio lock), percentage, or presets (profile, social, thumbnail) to JPG, PNG, or WebP, with optional target KB/MB size for JPG/WebP (and an honest notice if the target cannot be reached at those dimensions) plus plain single-file download or batch ZIP / separate-file downloads.
- **Convert Image Format** (`/image/convert`): Convert one or multiple images (sequentially in a Web Worker with cancel support) between JPG, PNG, WebP, and 24-bit BMP, with transparency detection and flattening warning, optional target KB/MB size for JPG and WebP (with an honest notice when full resolution cannot reach the target), and single-file, per-file, ZIP, or separate-file downloads.
- **HEIC, AVIF & SVG to JPG/PNG** (`/image/heic-converter`): Convert iPhone HEIC/HEIF photos, AVIF pictures, and SVG graphics to JPG, PNG, or WebP with quality slider or target KB/MB size (for JPG and WebP, with an honest notice when full resolution cannot reach the target), white background fill for JPG, cancel support, plain single-file download or batch ZIP / separate-file downloads, and a warning above 50 MP. Uses native `createImageBitmap` first and lazily loads a self-hosted `libheif-js` WebAssembly decoder (`/heif/libheif.wasm`) when needed; SVGs load strictly via detached `<img>` elements.
- **Crop & Edit Image** (`/image/editor`): Live preview crop (aspect presets and bounds), rotate, flip horizontal/vertical, and brightness, contrast, and grayscale adjustments.
- **Watermark Image** (`/image/watermark`): Add a text or logo watermark with position, size, opacity, rotation, optional target KB/MB size for JPG and WebP outputs (with an honest notice if full resolution cannot reach the target), cancel support, and single-file, per-file, ZIP, or separate-file downloads.
- **Favicon Generator** (`/image/favicon`): Create 16, 32, 180, 192, and 512 px PNG favicons—downloadable individually, all separately, or in a ZIP—with an HTML snippet.
- **ID Card Merger** (`/image/id-card-merger`): Place front and back photos of an ID card (Aadhaar, driving licence, voter ID, or PAN) onto a single A4 page—stacked or side by side—at actual 85.6 × 54 mm card size or fitted to page, with margins and an optional purpose line, exported as PDF or PNG.
- **Passport Photo Sheet** (`/image/passport-photo-sheet`): Crop and position one photo inside a passport frame (`35×45 mm`, `2×2 inch`, `35×35 mm`, `25×35 mm`, or custom mm) and tile 6, 8, or 12 copies on a 300 DPI `4×6 inch` or A4 sheet with optional cut guides, exported as PDF or PNG.
- **Screenshot Splitter** (`/image/screenshot-splitter`): Split tall scrolling screenshots or wide panoramic images into equal vertical or horizontal tiles by number of parts or exact pixel height/width, exported as individual PNG/JPG tiles (downloadable per tile, all separately, or in a ZIP) or a multi-page A4 PDF (with cancel support).
- **Remove Background** (`/image/remove-background`): Remove backgrounds locally with `Xenova/modnet` (quantized, 6.3 MB) and local ONNX Runtime, exporting a transparent PNG.
- **Remove Photo Location & Info** (`/image/metadata`): Inspect EXIF/camera/capture/GPS tags across one or multiple JPG, PNG, and WebP files and remove metadata sequentially (with cancel support) by re-encoding through a browser canvas, exporting a single clean file or batch ZIP / separate-file downloads.
- **Blur & Redact Image** (`/image/blur`): Draw rectangles to blur, pixelate, or black out faces, text, or private info with undo and full-resolution export.
- **Image to Text (OCR)** (`/image/ocr`): Extract English text from one or more images sequentially using one reused local `tesseract.js` Web Worker (terminated at completion or cancel, no CDN), with per-image progress, cancel, accuracy warning, copy, one `.txt` per image (single, per-image, ZIP, or separate downloads) or one combined `.txt` with a heading per image, and Cache API caching for `/tesseract/` files.
- **Hindi Image to Text (OCR)** (`/image/hindi-ocr`): Dedicated Hindi (Devanagari) multi-image OCR sharing the same reused-worker batch queue, progress, cancel, accuracy warning, and separate/ZIP/combined `.txt` export options.
- **Marathi Image to Text (OCR)** (`/image/marathi-ocr`): Dedicated Marathi (Devanagari) multi-image OCR sharing the same reused-worker batch queue, progress, cancel, accuracy warning, and separate/ZIP/combined `.txt` export options.

## QR Tools

- **QR Code Generator** (`/qr/qr-generator`): Create downloadable static PNG QR codes locally using `qrcode` (256, 512, 768, or 1024 px; error correction L/M/Q/H; custom colors and quiet margin; no tracking redirects).
- **QR Code Reader** (`/qr/qr-reader`): Scan and decode QR codes from uploaded images or live camera frames using the browser's built-in `BarcodeDetector` API.
- **UPI QR Code Generator** (`/qr/upi-qr`): Create a static `upi://pay` PNG QR code from a UPI ID, payee name, optional INR amount, and note.
- **Wi-Fi QR Code Generator** (`/qr/wifi-qr`): Generate a scannable `WIFI:` PNG QR code for WPA/WPA2/WPA3, WEP, or open networks (with hidden-network toggle).
- **Contact QR Code Generator (vCard)** (`/qr/contact-qr`): Generate a vCard 3.0 PNG QR code with name, phone, email, and postal address.
- **Barcode Generator (Code 128 & EAN-13)** (`/qr/barcode-generator`): Generate Code 128 and EAN-13 barcodes via dynamically imported `JsBarcode`, validate the EAN-13 check digit (with one-click fix), and download as PNG or SVG.

## Utilities

- **ZIP Create & Extract** (`/utilities/zip`): Pack multiple files into a downloadable ZIP archive or open an unencrypted `.zip` to list and download individual files using `JSZip`.
- **Edit ZIP Online** (`/utilities/zip-editor`): Open an unencrypted `.zip` as a collapsible folder tree, search entries, quick-select by size threshold, glob pattern, or the 10 largest files, save personal removal rules in `localStorage` (patterns only, never filenames or ZIP contents), add files or folders into a chosen path with replace confirmation, undo removals, review the changes list before export, and download `<name>-edited.zip` with a chosen compression level (warns above 300 MB for device memory).
- **Word & Character Counter** (`/utilities/word-counter`): Live counts for words, characters, sentences, paragraphs, lines, and reading time (Unicode/Devanagari aware), plus UPPER/lower/Title case conversion, extra-space cleanup, and common form-limit meters.
- **Age Calculator** (`/utilities/age-calculator`): Exact age in years, months, and days on any cutoff date with leap-year handling and optional min/max age checks for exam or job forms.
- **Text Diff Checker** (`/utilities/diff-checker`): Line and inline word-level diff with ignore-case and ignore-whitespace toggles.

## Developer Tools (`/developer`)

- **Base64 Encoder & Decoder** (`/developer/base64`): Encode and decode UTF-8 text (including Hindi, Marathi, and emoji) or files/images to Base64/data URIs and back, with URL-safe mode.
- **JSON Formatter & Validator** (`/developer/json-formatter`): Format, minify, validate (using `JSON.parse` only, never `eval`), recursively sort keys, copy/download `.json`, and show exact error line and column.
- **CSV ↔ JSON Converter** (`/developer/csv-json`): Convert CSV/TSV to JSON and JSON to CSV locally with auto delimiter detection (comma, semicolon, tab, pipe), optional header/type parsing, nested object flattening, table preview, and `.json`/`.csv` download.
- **JWT Decoder** (`/developer/jwt-decoder`): Decode JWT headers and payloads locally and read `exp`, `iat`, and `nbf` claims in IST and UTC (does not verify signatures).
- **UUID / ULID Generator** (`/developer/uuid-ulid`): Generate 1 to 500 RFC 4122 UUID v4 or monotonically sortable ULID strings locally using `crypto.getRandomValues`.
- **Timestamp Converter** (`/developer/timestamp-converter`): Convert Unix epoch seconds or milliseconds to readable dates and back across IST, UTC, and device time.

## Privacy Tools

- **Password Generator** (`/private/password-generator`): Generate unbiased random passwords or multi-word passphrases in memory using `crypto.getRandomValues` (never saved, logged, or sent).
- **SHA-256 Hash Generator & Verifier** (`/private/sha256`): Compute SHA-256 checksums for files or UTF-8 text using Web Crypto (`crypto.subtle.digest`) and verify against an expected hash; warns before hashing files over 250 MB with a **Continue anyway** option and catches memory errors cleanly.
- **Clean URL (Remove Tracking)** (`/private/clean-url`): Parse URLs purely as text (never fetched or opened), strip tracking parameters (`utm_*`, `fbclid`, `gclid`, `msclkid`, `igshid`, `mc_cid`, `mc_eid`, and others), keep original parameter encoding, order, and `#fragment` intact, and toggle individual parameters back on.
- **Lock & Unlock Any File** (`/private/lock-file`): Encrypt and password-protect any file type (Word, Excel, PDF, photos, ZIP, text) locally using Web Crypto AES-256-GCM (600,000 PBKDF2-SHA256 iterations) into a `.locked` file with encrypted filename/MIME metadata, and decrypt back to the exact original file.
- **Email Header Analyser** (`/private/email-header`): Paste raw email headers or open a `.eml` file locally to view `Received` hops in chronological order, inspect `From`, `Reply-To`, and `Return-Path`, and read SPF, DKIM, and DMARC entries recorded in `Authentication-Results` (does not verify signatures itself).

## App & Safeguards

- Dedicated `/guides` walkthrough pages (13 lazy-loaded articles) covering privacy verification, file-size limits, OCR (English, Hindi, and Marathi), and QR tools.
- Lazy-loaded tool info copy (grouped by category), lazy-loaded Hindi (`hi`) and Marathi (`mr`) UI dictionaries, and split search keyword lists.
- Pure-logic and redaction unit tests runnable via `npm test` (`tsx --test "src/**/*.test.ts"`).
- File size warnings above 50 MB per file and 200 MB total (with **Continue anyway**), plus a warning above 50 megapixels for decoded images and 250 MB for SHA-256 hashing.
- `public/_headers` with strict CSP (`'wasm-unsafe-eval'` included for local WebAssembly), `X-Content-Type-Options: nosniff`, `Referrer-Policy: no-referrer`, and `Permissions-Policy`.
- `public/manifest.json`, icons, `public/sw.js` (registered in production builds), and an online/offline status indicator.

## Known Limits

- **No recovering forgotten PDF passwords:** Locking and unlocking PDFs via local `qpdf-wasm` (256-bit AES) keeps text, fonts, and links selectable, but passwords are never saved or logged and forgotten passwords cannot be recovered or bypassed.
- **Basic document conversions:** Word to PDF and Markdown to PDF produce basic layouts; complex formatting, fonts, headers, and footers may differ. PDF to Word keeps text only. PowerPoint and Excel conversions are not supported.
- **Metadata removal is not guaranteed complete:** Clearing PDF Info fields does not strip metadata embedded elsewhere in the PDF structure (such as XMP streams or object metadata). Image metadata removal re-encodes pixels through a canvas, which re-compresses lossy formats and bakes in EXIF orientation.
- **Redact PDF flattening:** Every page is converted to a fresh image on export (not just pages with black boxes) so hidden text and shared PDF resources cannot carry over into the saved file. Text is no longer selectable on any page, and links, comments, and interactive form fields are removed.
- **Device memory limits:** Very large files, long PDFs, or high-DPI / high-megapixel images can fail or run slowly depending on browser and device RAM.
- **OCR limits:** OCR supports **English (`eng`), Hindi (`hin`), and Marathi (`mar`)** via dedicated PDF and Image OCR tools; other languages are not supported yet. Accuracy depends on scan quality, contrast, and font clarity (especially for Devanagari matras and conjuncts). First use downloads the local worker, WASM cores, and that tool's language data from `/tesseract/` on the app host (~13–14 MB total offline cache per language; trained data is ~2.9 MB EN, ~1.4 MB HI, ~1.9 MB MR).
- **Background removal limits:** Works best on people and portraits, downloads the local AI model and ONNX Runtime on first use, and may be slow on phones.
- **HEIC/AVIF/SVG converter limits:** Live Photos and multi-image HEIC containers convert only the primary still image. Browsers without native HEIC support download the self-hosted 1.4 MB `libheif.wasm` decoder on first use (`libheif-js`, `libheif`, `libde265`: LGPL-3.0; see `THIRD_PARTY_LICENSES.md`). Images above 50 MP show a warning and may use significant memory.
- **Compare PDFs limits:** Text comparison works only on PDFs with a selectable text layer. Scanned PDFs without a text layer cannot be compared by text (use OCR first or inspect side-by-side page previews visually). Comparisons above 50 pages show a warning and may feel slow on phones.
- **PDF Bookmarks limits:** Saving replaces the entire outline tree (dropping non-page actions such as external links from old bookmarks) and invalidates existing digital signatures. Password-protected PDFs should be unlocked first with Unlock PDF to keep selectable text.
- **QR Code Reader browser support:** Relies on the browser's built-in `BarcodeDetector` API, which is not supported in every browser (for example, desktop Firefox).
- **Barcode Generator limits:** Printed barcodes do not give you a registered retail product number (GS1), and scanning depends on print quality and contrast.
- **ZIP limits:** Password-protected or encrypted ZIP archives are not supported. Smart Drop ZIP extraction stops above 2,000 entries or 1 GB unpacked, warns above 300 MB unpacked, and lists nested ZIPs as single files without opening them. Very large ZIP files remain bounded by browser and device memory (Edit ZIP Online also warns above 300 MB).
- **Base64 is not encryption:** Anyone can decode Base64 immediately; do not use it to hide passwords or secrets.
- **Clean URL limits:** Shortened links (like `bit.ly`) cannot be unwrapped without a network request and are not supported.
- **SHA-256 limits:** Files are read into browser memory (files over 250 MB trigger a warning and may fail on phones). A hash match is meaningful only if the expected hash came from a trusted source.
- **Email Header Analyser limits:** Displays recorded `Authentication-Results` values only; it cannot perform DNS lookups or cryptographically verify SPF, DKIM, or DMARC signatures locally.
- **Passport Photo Sheet notice:** Always verify the exact photo dimensions, background, and sheet layout required by your official form before printing.
- **Age Calculator notice:** Always verify exact cutoff dates, leap-day rules, and relaxations against the official exam or job notification.
- **Text to PDF / Sign PDF / Word to PDF font:** Uses `pdf-lib`'s standard Helvetica (WinAnsi encoding); unsupported characters (such as non-Latin scripts or emojis) are replaced with `?`.
- **Smart Drop & Quick Actions limits:** Accepts up to 100 files at once; local hint detection inspects only the first 20 files and checks up to the first 3 pages for scanned PDFs. PowerPoint (`.pptx`), Excel (`.xlsx`), audio, and video have no local editors or converters here (universal file tools such as Lock File, ZIP, SHA-256, and Base64 still work). Mobile browsers may block multiple separate downloads, so ZIP download is recommended on phones.
- **Untested deployment features:** Live host headers (`public/_headers`) and full offline / airplane-mode behavior require verification on the deployed host.
