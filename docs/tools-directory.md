# Complete Tools Directory

**Audit date:** 2026-12-30  
**Source of truth:** `src/routeMeta.ts` (`TOOL_ROUTE_META` and `src/routeMeta/*.ts`)  
**Total unique tools:** **68** (plus 14 cross-listed on `/convert`)

> All tools run locally inside the browser. Hindi (`/hi/...`) and Marathi (`/mr/...`) URLs mirror the same paths with the locale prefix.

## Summary by Hub

| Hub | Route | Tools | Groups |
| --- | --- | ---: | --- |
| PDF Tools | `/pdf` | 30 | Organize (8), Edit (5), Secure (6), Optimize (1), To PDF (4), From PDF (6) |
| Image Tools | `/image` | 16 | Compress & Resize (2), Convert (5), Edit (7), Privacy (2) |
| QR Tools | `/qr` | 6 | QR Tools (6) |
| More Tools (Utilities) | `/utilities` | 5 | Utilities (5) |
| Developer Tools | `/developer` | 6 | Developer Tools (6) |
| Privacy Tools | `/private` | 5 | Privacy Tools (5) |
| Convert Files *(cross-list)* | `/convert` | 14 | 10 PDF (`To PDF` / `From PDF`) + 4 Image (`Convert`) |

---

## 1. PDF Tools (`/pdf` — 30 tools)

| # | Group | Tool | Link | What it does |
| ---: | --- | --- | --- | --- |
| 1 | Organize | Merge PDF | `/pdf/merge` | Combine multiple PDF documents into a single file and drag or move them into order before saving. Runs locally in your browser with no file uploads. |
| 2 | Organize | Split PDF | `/pdf/split` | Split a PDF by page ranges or save every page separately—download individual PDFs, all files at once, or a ZIP archive. |
| 3 | Organize | Extract PDF Pages | `/pdf/extract` | Browse page previews and pick the exact pages to keep as one combined PDF, separate PDFs, or a ZIP archive. |
| 4 | Organize | Delete PDF Pages | `/pdf/delete-pages` | Click pages you do not need or type page numbers to remove them from your PDF; only kept pages are saved. |
| 5 | Organize | Reorder PDF Pages | `/pdf/reorder` | Drag page previews or use arrow buttons to move PDF pages into the exact sequence you want. |
| 6 | Organize | Duplicate PDF Pages | `/pdf/duplicate-pages` | Repeat or insert extra copies of any page inside your PDF document with a click. |
| 7 | Organize | Reverse PDF Pages | `/pdf/reverse` | Flip the page order of one or more PDFs backwards so the last page becomes page 1; download separately or as a ZIP. |
| 8 | Organize | Compare PDFs | `/pdf/compare` | Compare two PDFs by extracting selectable text page by page, highlighting added/removed lines, and showing side-by-side page previews. |
| 9 | Edit | Rotate PDF | `/pdf/rotate` | Rotate individual pages (90° left, 90° right, 180°) with previews, or batch-rotate all pages across multiple PDFs with per-file password prompts and ZIP/separate downloads. |
| 10 | Edit | Edit PDF Pages (All-in-One) | `/pdf/editor` | Reorder, rotate, copy, delete, or reverse PDF pages visually in a single combined view. |
| 11 | Edit | Add Blank Pages & Resize | `/pdf/page-tools` | Insert blank pages at the start, end, or around a specific page, and resize existing PDF pages to A4 or Letter. |
| 12 | Edit | Crop PDF | `/pdf/crop` | Trim white borders and margins by dragging a crop box over a thumbnail with live before/after previews (`pdf-lib` `setCropBox`). |
| 13 | Edit | PDF Bookmarks (Outline) | `/pdf/bookmarks` | Read existing PDF bookmarks, edit titles, page numbers, and indent levels (including Hindi and Marathi via UTF-16BE), and save with `UseOutlines`. Saving breaks existing digital signatures. |
| 14 | Optimize | Compress PDF | `/pdf/compress` | Compress one or multiple PDFs by DPI/JPEG quality or target file size (KB/MB) with before/after comparison and separate or ZIP downloads. |
| 15 | Secure | Watermark & Page Numbers | `/pdf/watermark` | Stamp custom text watermarks and page numbers onto all or selected pages of one or more PDFs; download individually or as a ZIP. |
| 16 | Secure | Sign PDF | `/pdf/sign` | Draw a signature on a touch-friendly pad, place/resize it on any PDF page, add typed text or today's date, and save a new PDF locally. |
| 17 | Secure | Redact PDF | `/pdf/redact` | Draw solid black boxes on PDF pages. Export re-renders every page as a fresh image with boxes burned in so hidden text, links, comments, and form fields cannot carry over. |
| 18 | Secure | Lock PDF | `/pdf/lock` | Add a password and optional print/copy/edit permissions to one or more PDFs using 256-bit encryption while keeping text selectable. |
| 19 | Secure | Unlock PDF | `/pdf/unlock` | Remove password protection from one or more PDFs you know the password for using a shared or per-file password; text stays selectable. |
| 20 | Secure | View or Remove PDF Info | `/pdf/metadata` | Inspect or clear hidden document metadata (author, title, subject, creator, creation date) across one or more PDFs. |
| 21 | To PDF | Photos & Images to PDF | `/pdf/images-to-pdf` | Combine JPG, PNG, and WebP photos into one PDF with page size, margins, and optional target PDF size (KB/MB). |
| 22 | To PDF | Word to PDF | `/convert/word-to-pdf` | Convert one or more `.docx` Word files into PDFs (or ZIP) with headings, paragraphs, lists, tables, and embedded images. Basic layout conversion. |
| 23 | To PDF | Markdown to PDF | `/convert/markdown-to-pdf` | Paste Markdown or upload `.md` files with live preview and export A4/Letter PDFs (headings, bold/italic, lists, code blocks, clickable links). |
| 24 | To PDF | Text to PDF | `/pdf/text-to-pdf` | Convert pasted plain text or `.txt` files into A4/Letter PDFs with customizable font size and margins (Latin/WinAnsi font today). |
| 25 | From PDF | PDF to Images | `/pdf/to-images` | Convert one or more PDFs page by page into JPG, PNG, or WebP at 72/150/200/300 DPI or target KB/MB size per image. |
| 26 | From PDF | PDF to Word | `/convert/pdf-to-word` | Extract selectable text from one or more PDFs into `.docx` Word files (text only; layout/images not preserved; no OCR for scans). |
| 27 | From PDF | PDF to Text | `/pdf/to-text` | Pull embedded selectable text from one or more PDFs page by page to copy or download as `.txt` files, ZIP, or one combined `.txt`. |
| 28 | From PDF | Scanned PDF to Text (OCR) | `/pdf/ocr` | Run local English OCR across a queue of scanned PDFs and download per-file or combined `.txt` results. |
| 29 | From PDF | Hindi PDF OCR (हिन्दी) | `/pdf/hindi-ocr` | Run local Devanagari (Hindi) OCR on scanned Hindi PDFs and download per-file or combined `.txt` results. |
| 30 | From PDF | Marathi PDF OCR (मराठी) | `/pdf/marathi-ocr` | Run local Devanagari (Marathi) OCR on scanned Marathi PDFs and download per-file or combined `.txt` results. |

---

## 2. Image Tools (`/image` — 16 tools)

| # | Group | Tool | Link | What it does |
| ---: | --- | --- | --- | --- |
| 1 | Compress & Resize | Compress Image | `/image/compress` | Shrink JPG and WebP images with a quality slider or automatic target file size limit. |
| 2 | Compress & Resize | Resize Image | `/image/resize` | Resize one or more images by exact pixels, percentage scale, or presets, with optional target KB/MB size for JPG/WebP and ZIP/separate downloads. |
| 3 | Convert | Convert Image Format | `/image/convert` | Convert one or more images between JPG, PNG, WebP, and 24-bit BMP with optional target KB/MB size for JPG/WebP. |
| 4 | Convert | HEIC, AVIF & SVG to JPG/PNG | `/image/heic-converter` | Convert iPhone HEIC/HEIF photos, AVIF pictures, and SVG graphics to JPG, PNG, or WebP with optional target KB/MB size. *(Note: not currently cross-listed on `/convert`.)* |
| 5 | Convert | Image to Text (OCR) | `/image/ocr` | Extract English text from one or more images, photos, and screenshots into `.txt` files (ZIP, separate, or combined). |
| 6 | Convert | Hindi Image to Text (OCR) | `/image/hindi-ocr` | Extract Hindi (हिन्दी / Devanagari) text from photos, scans, and screenshots into `.txt` files. |
| 7 | Convert | Marathi Image to Text (OCR) | `/image/marathi-ocr` | Extract Marathi (मराठी / Devanagari) text from photos, scans, and screenshots into `.txt` files. |
| 8 | Edit | Crop & Edit Image | `/image/editor` | Crop, rotate, flip, and adjust brightness, contrast, or black-and-white with live preview and optional target KB/MB size for JPG/WebP. |
| 9 | Edit | Watermark Image | `/image/watermark` | Stamp a text or logo watermark across one or more photos with 9-point placement, tiling, size, opacity, rotation, and optional target size. |
| 10 | Edit | Favicon Generator | `/image/favicon` | Generate 16×16, 32×32, 180×180, 192×192, and 512×512 PNG icons from one logo/image with an HTML `<head>` snippet and ZIP download. |
| 11 | Edit | ID Card Merger | `/image/id-card-merger` | Place front and back ID card photos (Aadhaar, driving licence, voter ID, PAN) onto one A4 page at 85.6 × 54 mm or fitted, with margins and optional purpose line (PDF or PNG). |
| 12 | Edit | Passport Photo Sheet | `/image/passport-photo-sheet` | Crop one photo to a passport frame (35×45 mm, 2×2 in, 35×35 mm, 25×35 mm, or custom mm) and fill a 4×6 in or A4 sheet with 6, 8, or 12 copies at 300 DPI with optional cut guides. |
| 13 | Edit | Screenshot Splitter | `/image/screenshot-splitter` | Split tall screenshots or wide panoramas into equal vertical/horizontal tiles by part count or pixel size (PNG/JPG, ZIP, or A4 PDF). |
| 14 | Edit | Remove Background | `/image/remove-background` | Remove backgrounds from up to 20 portrait photos using a locally cached MODNet model (max 1024 px) and export transparent PNGs. |
| 15 | Privacy | Remove Photo Location & Info | `/image/metadata` | Inspect camera EXIF and GPS location metadata in one or more photos and strip it locally via Canvas. |
| 16 | Privacy | Blur & Redact Image | `/image/blur` | Draw rectangles to blur, pixelate, or solid-black redact parts of an image with undo and full-resolution export. |

---

## 3. Convert Files (`/convert` — 14 cross-listed tools)

`/convert` displays 10 PDF conversion tools and 4 Image conversion tools using `isConvertHubTool` (`src/lib/hubSeo.ts`). No separate tools live exclusively here beyond the `/convert/...` routes listed under PDF Tools.

- **PDF (`To PDF` & `From PDF`, 10):** `/pdf/images-to-pdf`, `/pdf/to-images`, `/convert/pdf-to-word`, `/pdf/to-text`, `/pdf/ocr`, `/pdf/hindi-ocr`, `/pdf/marathi-ocr`, `/convert/word-to-pdf`, `/convert/markdown-to-pdf`, `/pdf/text-to-pdf`
- **Image (`Convert`, 4):** `/image/convert`, `/image/ocr`, `/image/hindi-ocr`, `/image/marathi-ocr`

---

## 4. QR Tools (`/qr` — 6 tools)

| # | Group | Tool | Link | What it does |
| ---: | --- | --- | --- | --- |
| 1 | QR Tools | QR Code Generator | `/qr/qr-generator` | Create single or bulk PNG QR codes (up to 200 lines) with customizable size, colours, quiet margin, and error correction; export as ZIP or separate PNGs (UPI stays single-only). |
| 2 | QR Tools | QR Code Reader | `/qr/qr-reader` | Scan QR codes from one or more uploaded images or your live camera (`BarcodeDetector` where supported). Shows plain text first, never auto-opens links, and exports `.txt` or `.csv`. |
| 3 | QR Tools | UPI QR Code Generator | `/qr/upi-qr` | Build a scannable UPI payment QR code from UPI ID, payee name, and optional INR amount (test with ₹1; does not process payments). |
| 4 | QR Tools | Wi-Fi QR Code Generator | `/qr/wifi-qr` | Create a scannable Wi-Fi QR code from SSID, security type, and password locally so guests can connect without uploading credentials. |
| 5 | QR Tools | Contact QR Code Generator (vCard) | `/qr/contact-qr` | Generate a scannable vCard 3.0 contact QR code with name, phone, email, and postal address locally. |
| 6 | QR Tools | Barcode Generator (Code 128 & EAN-13) | `/qr/barcode-generator` | Create single Code 128 / EAN-13 barcodes (PNG/SVG) or bulk batches up to 200 lines with EAN-13 check-digit validation (`JsBarcode`). |

---

## 5. More Tools / Utilities (`/utilities` — 5 tools)

| # | Group | Tool | Link | What it does |
| ---: | --- | --- | --- | --- |
| 1 | Utilities | ZIP Create & Extract | `/utilities/zip` | Pack multiple files into a ZIP archive or open an existing ZIP to browse and extract individual files (encrypted ZIPs not supported). |
| 2 | Utilities | Edit ZIP Online | `/utilities/zip-editor` | Browse a ZIP as a folder tree, search, quick-select large/pattern files, save removal rules locally, add files/folders, undo removals, review changes, and export `<name>-edited.zip` (warns >300 MB; encrypted ZIPs not supported). |
| 3 | Utilities | Word & Character Counter | `/utilities/word-counter` | Count words, characters (with/without spaces), sentences, paragraphs, and reading time, with case conversion, extra-space cleanup, and form-limit meters. |
| 4 | Utilities | Age Calculator | `/utilities/age-calculator` | Calculate exact age in years, months, and days between DOB and an "age as on" cutoff date, handling leap years and optional min/max eligibility checks. |
| 5 | Utilities | Text Diff Checker | `/utilities/diff-checker` | Compare original and modified text to highlight added/removed lines and word-level changes, with ignore-case and ignore-whitespace options. |

---

## 6. Developer Tools (`/developer` — 6 tools)

| # | Group | Tool | Link | What it does |
| ---: | --- | --- | --- | --- |
| 1 | Developer Tools | Base64 Encoder & Decoder | `/developer/base64` | Encode/decode UTF-8 text and convert multiple files/images to Base64 or data URIs with ZIP or separate `.b64.txt` downloads. (Not encryption.) |
| 2 | Developer Tools | JSON Formatter & Validator | `/developer/json-formatter` | Format, minify, and validate JSON via `JSON.parse` with error line/column pointers, recursive key sorting, copy, and `.json` download. |
| 3 | Developer Tools | CSV ↔ JSON Converter | `/developer/csv-json` | Convert pasted text or multiple CSV/TSV and JSON files with delimiter detection, nested object flattening, table preview, per-file errors, and ZIP/separate downloads. |
| 4 | Developer Tools | JWT Decoder | `/developer/jwt-decoder` | Decode a JWT header and payload locally and show `exp`, `iat`, and `nbf` as IST and UTC dates. Does not verify signatures. |
| 5 | Developer Tools | UUID / ULID Generator | `/developer/uuid-ulid` | Generate 1–500 RFC 4122 UUID v4 or monotonic ULID strings via `crypto.getRandomValues` with uppercase, hyphen-free, and copy options. |
| 6 | Developer Tools | Timestamp Converter | `/developer/timestamp-converter` | Convert Unix epoch timestamps (seconds or milliseconds) to readable dates and back across IST (UTC+5:30), UTC, and device time zone. |

---

## 7. Privacy Tools (`/private` — 5 tools)

| # | Group | Tool | Link | What it does |
| ---: | --- | --- | --- | --- |
| 1 | Privacy Tools | Password Generator | `/private/password-generator` | Generate random passwords (custom length, symbols, ambiguous-character filter) or readable passphrases with `crypto.getRandomValues` strictly in memory. |
| 2 | Privacy Tools | SHA-256 Hash Generator & Verifier | `/private/sha256` | Compute SHA-256 checksums for single/multiple files (table, `checksums.sha256`, verify pasted list) or text, and compare two files side by side (loads full file into memory; warns >250 MB). |
| 3 | Privacy Tools | Clean URL (Remove Tracking) | `/private/clean-url` | Strip tracking parameters from URLs locally as plain text with toggles to keep chosen params; never opens or fetches links (cannot unwrap shorteners). |
| 4 | Privacy Tools | Lock & Unlock Files or Text | `/private/lock-file` | Encrypt/decrypt multiple files of any type or pasted text in memory using password-based encryption with a fresh random salt/IV per file; passwords cannot be recovered if forgotten. |
| 5 | Privacy Tools | Email Header Analyser | `/private/email-header` | Paste raw email headers or open a `.eml` file to trace `Received` hops chronologically, inspect `From`/`Reply-To`/`Return-Path`, and read SPF/DKIM/DMARC entries in `Authentication-Results`. Does not verify signatures itself. |
