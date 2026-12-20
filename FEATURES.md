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
- **Photos & Images to PDF** (`/pdf/images-to-pdf`): Combine multiple images into one PDF with `Fit`, `A4`, or `Letter` page size, margins, and custom filename.
- **PDF to Images** (`/pdf/to-images`): Export pages one at a time as JPG, PNG, or WebP at 72, 150, 200, or 300 DPI (ZIP for multi-page documents).
- **View or Remove PDF Info** (`/pdf/metadata`): View title, author, subject, creator, producer, creation/modification dates, and page count; clear selected Info dictionary fields.
- **Watermark & Page Numbers** (`/pdf/watermark`): Add text watermarks (opacity, size, rotation, position) and page numbers (position, start number, format) with a page range selector.
- **Text to PDF** (`/pdf/text-to-pdf`): Paste text or upload a `.txt` file, set font size, margins, and A4/Letter size with automatic line wrapping and page breaks.
- **PDF to Text** (`/pdf/to-text`): Extract selectable text with `pdf.js`, toggle page headers, and copy or download `.txt`.
- **Compress PDF** (`/pdf/compress`): Re-render pages one at a time as JPEG at a chosen DPI and quality into a new PDF, compare sizes, and download the original if the output is larger.
- **Scanned PDF to Text (OCR)** (`/pdf/ocr`): Render pages one at a time with `pdf.js` and run local English OCR (`tesseract.js`) with page progress, cancel support, and copy or `.txt` download.

## Image Tools

- **Image Compress** (`/image/compress`): Single or batch compression to JPG or WebP via Web Worker (`OffscreenCanvas`, with main-thread fallback) using either a quality slider or target file size (binary search on quality), plus ZIP download for batches.
- **Image Resize** (`/image/resize`): Resize by pixel dimensions (with aspect ratio lock), percentage, or presets (profile, social, thumbnail) to JPG, PNG, or WebP.
- **Image Convert** (`/image/convert`): Convert between JPG, PNG, WebP, and 24-bit BMP, with transparency detection and a warning when alpha transparency will be flattened.
- **Image Editor** (`/image/editor`): Live preview crop (aspect presets and bounds), rotate, flip horizontal/vertical, and brightness, contrast, and grayscale adjustments.
- **Image Metadata** (`/image/metadata`): Inspect EXIF/camera/capture/GPS tags in JPG, PNG, and WebP files and remove metadata by re-encoding through a browser canvas.
- **Image OCR** (`/image/ocr`): Extract English text in a Web Worker using locally bundled `tesseract.js` assets (no CDN), with cancel, copy, `.txt` download, and Cache API caching for `/tesseract/` files.

## App & Safeguards

- File size warnings above 50 MB per file and 200 MB total (with **Continue anyway**), plus a warning around ~50 megapixels for decoded images.
- `public/_headers` with strict CSP (`'wasm-unsafe-eval'` included for local Tesseract WebAssembly), `X-Content-Type-Options: nosniff`, `Referrer-Policy: no-referrer`, and `Permissions-Policy`.
- `public/manifest.json`, icons, `public/sw.js` (registered in production builds), and an online/offline status indicator.

## Known Limits

- **No adding passwords to PDFs:** Password-protecting/encrypting an output PDF is not supported in the browser version. Unlocking an encrypted PDF via `pdf.js` rebuilds pages as rendered images (text and links are flattened).
- **Metadata removal is not guaranteed complete:** Clearing PDF Info fields does not strip metadata embedded elsewhere in the PDF structure (such as XMP streams or object metadata). Image metadata removal re-encodes pixels through a canvas, which re-compresses lossy formats and bakes in EXIF orientation.
- **Device memory limits:** Very large files, long PDFs, or high-DPI / high-megapixel images can fail or run slowly depending on browser and device RAM.
- **OCR limits:** OCR supports English only (`eng`), accuracy depends on image quality and contrast, and initial load downloads ~6–15 MB of local WASM/language assets from the app host.
- **Text to PDF font:** Uses `pdf-lib`'s standard Helvetica (WinAnsi encoding); unsupported characters are replaced with `?`.
- **Untested deployment features:** Live host headers (`public/_headers`) and full offline / airplane-mode behavior require verification on the deployed host.
