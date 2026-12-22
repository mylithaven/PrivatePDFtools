# Features & Limits

## PDF Tools

- **Merge PDF** (`/pdf/merge`): Combine multiple PDFs, preview page 1 thumbnails, reorder files, and unlock password-protected inputs.
- **Split PDF** (`/pdf/split`): Split by custom page ranges or split every page into its own PDF (bundled as a ZIP when multiple files are produced).
- **Extract PDF Pages** (`/pdf/extract`): Select pages by thumbnail and save as a single PDF or ZIP.
- **Rotate PDF** (`/pdf/rotate`): Turn individual pages or all pages 90° left, 90° right, or 180°.
- **Delete PDF Pages** (`/pdf/delete-pages`): Remove unwanted pages by clicking previews or entering page numbers/ranges.
- **Reorder PDF Pages** (`/pdf/reorder`): Drag pages or use arrow controls to arrange PDF pages in any order.
- **Duplicate PDF Pages** (`/pdf/duplicate-pages`): Insert extra copies of any page inside a PDF.
- **Reverse PDF Pages** (`/pdf/reverse`): Flip a PDF backwards so the last page becomes page 1.
- **Edit PDF Pages (All-in-One)** (`/pdf/editor`): Delete, duplicate, rotate (individual or all), reorder, reverse, and restore pages in one view.
- **Add Blank Pages & Resize** (`/pdf/page-tools`): Insert blank pages (at start, before/after a page, or at end, with count and size options) and resize pages to A4 or Letter using `pdf-lib`.
- **Crop PDF** (`/pdf/crop`): Trim page margins visually by dragging a crop box on all pages or a chosen range.
- **Photos & Images to PDF** (`/pdf/images-to-pdf`): Combine multiple images into one PDF with `Fit`, `A4`, or `Letter` page size, margins, and custom filename.
- **PDF to Images** (`/pdf/to-images`): Export pages one at a time as JPG, PNG, or WebP at 72, 150, 200, or 300 DPI (ZIP for multi-page documents).
- **View or Remove PDF Info** (`/pdf/metadata`): View title, author, subject, creator, producer, creation/modification dates, and page count; clear selected Info dictionary fields.
- **Watermark & Page Numbers** (`/pdf/watermark`): Add text watermarks (opacity, size, rotation, position) and page numbers (position, start number, format) with a page range selector.
- **Sign PDF** (`/pdf/sign`): Draw a signature, add text or today’s date, place it on any page, and save.
- **Redact PDF** (`/pdf/redact`): Black out sensitive details permanently. Redacted pages are flattened into images so hidden text is removed; untouched pages stay as they are.
- **Unlock PDF** (`/pdf/unlock`): Remove password protection from a PDF you know the password for using local `qpdf-wasm` (~1.3 MB); text, fonts, and links stay selectable.
- **Text to PDF** (`/pdf/text-to-pdf`): Paste text or upload a `.txt` file, set font size, margins, and A4/Letter size with automatic line wrapping and page breaks.
- **PDF to Text** (`/pdf/to-text`): Extract selectable text with `pdf.js`, toggle page headers, and copy or download `.txt`.
- **Compress PDF** (`/pdf/compress`): Re-render pages one at a time as JPEG at a chosen DPI and quality into a new PDF, compare sizes, and download the original if the output is larger.
- **Scanned PDF to Text (OCR)** (`/pdf/ocr`): Render pages one at a time with `pdf.js` and run local English OCR (`tesseract.js`) at 150, 200, or 300 DPI with page progress, cancel support, and copy or `.txt` download.
- **Hindi PDF OCR (हिन्दी)** (`/pdf/hindi-ocr`): Dedicated Hindi (Devanagari) scanned PDF OCR using locally bundled `tesseract.js` assets.
- **Marathi PDF OCR (मराठी)** (`/pdf/marathi-ocr`): Dedicated Marathi (Devanagari) scanned PDF OCR using locally bundled `tesseract.js` assets.

## Convert Tools

- **Word to PDF** (`/convert/word-to-pdf`): Convert `.docx` Word documents to PDF locally using `mammoth` and `pdf-lib` (basic layout; standard Helvetica font).
- **PDF to Word** (`/convert/pdf-to-word`): Extract text from a PDF into a `.docx` file locally using `pdf.js` and `docx` (text only; layout and images are not preserved).
- **Markdown to PDF** (`/convert/markdown-to-pdf`): Paste Markdown or upload a `.md` file, preview it live, and export a PDF with basic layout.

## Image Tools

- **Compress Image** (`/image/compress`): Single or batch compression to JPG or WebP via Web Worker (`OffscreenCanvas`, with main-thread fallback) using either a quality slider or target file size (binary search on quality), plus ZIP download for batches.
- **Resize Image** (`/image/resize`): Resize by pixel dimensions (with aspect ratio lock), percentage, or presets (profile, social, thumbnail) to JPG, PNG, or WebP.
- **Convert Image Format** (`/image/convert`): Convert between JPG, PNG, WebP, and 24-bit BMP, with transparency detection and a warning when alpha transparency will be flattened.
- **Crop & Edit Image** (`/image/editor`): Live preview crop (aspect presets and bounds), rotate, flip horizontal/vertical, and brightness, contrast, and grayscale adjustments.
- **Watermark Image** (`/image/watermark`): Add a text or logo watermark with position, size, opacity, and batch ZIP export.
- **Favicon Generator** (`/image/favicon`): Create 16, 32, 180, 192, and 512 px PNG favicons in a ZIP with an HTML snippet.
- **Remove Background** (`/image/remove-background`): Remove backgrounds locally with `Xenova/modnet` (quantized, 6.3 MB) and local ONNX Runtime, exporting a transparent PNG.
- **Remove Photo Location & Info** (`/image/metadata`): Inspect EXIF/camera/capture/GPS tags in JPG, PNG, and WebP files and remove metadata by re-encoding through a browser canvas.
- **Blur & Redact Image** (`/image/blur`): Draw rectangles to blur, pixelate, or black out faces, text, or private info with undo and full-resolution export.
- **Image to Text (OCR)** (`/image/ocr`): Extract English text in a Web Worker using locally bundled `tesseract.js` assets (no CDN), with cancel, copy, `.txt` download, and Cache API caching for `/tesseract/` files.
- **Hindi Image to Text (OCR)** (`/image/hindi-ocr`): Dedicated Hindi (Devanagari) image OCR using locally bundled `tesseract.js` assets.
- **Marathi Image to Text (OCR)** (`/image/marathi-ocr`): Dedicated Marathi (Devanagari) image OCR using locally bundled `tesseract.js` assets.

## QR Tools

- **QR Code Generator** (`/qr/qr-generator`): Create downloadable static PNG QR codes locally using `qrcode` (256, 512, 768, or 1024 px; error correction L/M/Q/H; custom colors and quiet margin; no tracking redirects).
- **QR Code Reader** (`/qr/qr-reader`): Scan and decode QR codes from uploaded images or live camera frames using the browser's built-in `BarcodeDetector` API.

## App & Safeguards

- Dedicated `/guides` walkthrough pages covering privacy verification, file-size limits, OCR (English, Hindi, and Marathi), and QR tools.
- File size warnings above 50 MB per file and 200 MB total (with **Continue anyway**), plus a warning above 50 megapixels for decoded images.
- `public/_headers` with strict CSP (`'wasm-unsafe-eval'` included for local WebAssembly), `X-Content-Type-Options: nosniff`, `Referrer-Policy: no-referrer`, and `Permissions-Policy`.
- `public/manifest.json`, icons, `public/sw.js` (registered in production builds), and an online/offline status indicator.

## Known Limits

- **No adding passwords to PDFs:** Password-protecting/encrypting an output PDF is not supported in the browser version. Unlocking an encrypted PDF uses local `qpdf-wasm` and keeps text, fonts, and links selectable.
- **Basic document conversions:** Word to PDF and Markdown to PDF produce basic layouts; complex formatting, fonts, headers, and footers may differ. PDF to Word keeps text only. PowerPoint and Excel conversions are not supported.
- **Metadata removal is not guaranteed complete:** Clearing PDF Info fields does not strip metadata embedded elsewhere in the PDF structure (such as XMP streams or object metadata). Image metadata removal re-encodes pixels through a canvas, which re-compresses lossy formats and bakes in EXIF orientation.
- **Redact PDF flattening:** Redacted pages are converted to images so hidden text is permanently removed (text cannot be selected on those pages); untouched pages remain unchanged.
- **Device memory limits:** Very large files, long PDFs, or high-DPI / high-megapixel images can fail or run slowly depending on browser and device RAM.
- **OCR limits:** OCR supports **English (`eng`), Hindi (`hin`), and Marathi (`mar`)** via dedicated PDF and Image OCR tools; other languages are not supported yet. Accuracy depends on scan quality, contrast, and font clarity (especially for Devanagari matras and conjuncts). First use downloads the local worker, WASM cores, and that tool's language data from `/tesseract/` on the app host (~13–14 MB total offline cache per language; trained data is ~2.9 MB EN, ~1.4 MB HI, ~1.9 MB MR).
- **Background removal limits:** Works best on people and portraits, downloads the local AI model and ONNX Runtime on first use, and may be slow on phones.
- **QR Code Reader browser support:** Relies on the browser's built-in `BarcodeDetector` API, which is not supported in every browser (for example, desktop Firefox).
- **Text to PDF / Sign PDF / Word to PDF font:** Uses `pdf-lib`'s standard Helvetica (WinAnsi encoding); unsupported characters (such as non-Latin scripts or emojis) are replaced with `?`.
- **Untested deployment features:** Live host headers (`public/_headers`) and full offline / airplane-mode behavior require verification on the deployed host.
