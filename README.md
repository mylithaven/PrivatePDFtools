# Private Toolkit

**Your files. Your device. Your privacy.**

Private Toolkit is a free set of PDF and image tools that run **entirely in your web browser**. Your files are never uploaded to any server. There is no login, no account and no tracking of your files.

🌐 **Live site:** https://privatepdfs.ai.studio

---

## Why this exists

Most online PDF and photo tools ask you to upload your file to their server. Once uploaded, you cannot see what happens to your file. It may be stored, leaked, or used for other purposes. Documents like Aadhaar, PAN, bank statements, marksheets and resumes contain very personal details.

Private Toolkit works differently. Your file is opened and changed inside your own browser, using your own phone or computer. The file does not leave your device.

## What it can do

**Smart Drop & Quick Actions (Home page)**
- Drop files or folders, or paste with `Ctrl+V`, to detect file types locally and run in-browser quick actions (compress to target size, convert, resize, remove GPS/EXIF location, combine to PDF, merge, compress, or split PDFs) without leaving the Home page
- Inspect local suggestions on the first 20 files (locked PDFs, scanned PDFs, GPS photos, HEIC images, oversized files, duplicates) or pass matching files straight to any tool in browser memory
- Drop an unencrypted ZIP file (or click **Extract here** on Quick Action ZIP results) to search folders, inspect counts and sizes, extract selected files into Smart Drop, send images or PDFs straight to matching tools, edit in **Edit ZIP Online**, or save selected files as a new ZIP

**PDF tools**
- Merge, split, extract pages
- Delete, duplicate, rotate, reorder and reverse pages
- Add blank pages, resize pages, crop pages
- Compare two PDFs (text diff and side-by-side page preview)
- View and replace PDF bookmarks (outlines, with Hindi and Marathi support)
- Add watermarks and page numbers
- Sign a PDF (draw your signature)
- Redact (permanently hide) content
- View and clear metadata
- Compress PDF
- Lock a PDF with a 256-bit AES password, or unlock one when you know its password (keeps text selectable)
- Text to PDF, PDF to text, PDF to images, images to PDF
- OCR for scanned PDFs (English, Hindi and Marathi as separate tools)

**Convert tools**
- Word to PDF (basic layout)
- PDF to Word (text only)
- Markdown to PDF (basic layout)

**Image tools**
- Compress (quality or target KB size, batch ZIP), resize, convert, edit (crop, rotate, flip, brightness, contrast)
- HEIC, AVIF and SVG to JPG/PNG
- ID card merger (front & back on A4), Passport photo sheet (300 DPI), Screenshot splitter
- Blur or hide parts of an image
- Add a watermark, make favicons
- View and remove metadata (such as GPS location)
- OCR (English, Hindi and Marathi as separate tools)
- Remove background (best for people and portraits)

**QR tools**
- QR code generator and reader
- UPI, Wi-Fi and Contact (vCard) QR generators
- Barcode generator (Code 128 and EAN-13)

**Utilities**
- ZIP create and extract
- Edit ZIP online (folder tree, remove or add files, undo and export)
- Word and character counter
- Age calculator
- Text diff checker

**Developer tools**
- Base64 encoder and decoder
- JSON formatter and validator
- CSV ↔ JSON converter
- JWT decoder (does not verify signatures)
- UUID / ULID generator
- Timestamp converter

**Privacy tools**
- Password generator
- SHA-256 hash generator and verifier
- Clean URL (remove tracking parameters)
- Lock and unlock any file (AES-256-GCM)
- Email header analyser (local `.eml` / raw header inspection)

See [FEATURES.md](FEATURES.md) for details and known limits.

## Known limits (please read)

- **Word to PDF and Markdown to PDF are basic.** Complex layouts, fonts, headers and footers may look different.
- **PDF to Word keeps text only.** Layout and images are not kept.
- **PowerPoint or Excel to PDF is not supported.** Doing it properly would need uploading your file to a server, which this project does not do.
- **Forgotten PDF passwords cannot be recovered or bypassed.** Lock PDF adds a 256-bit AES password and Unlock PDF removes an existing password when you know it (keeping text selectable), but passwords are never saved.
- **OCR supports English, Hindi and Marathi** via dedicated PDF and image OCR tools; other languages are not supported yet.
- **Background removal works best on portraits** and may be slow on phones.
- **QR Code Reader** relies on the browser's built-in `BarcodeDetector` API, which is not supported in every browser (for example, desktop Firefox).
- **Redact PDF turns every page into an image**, so hidden text and shared PDF details cannot remain in the output; text is no longer selectable on any page.
- **Very large files** may fail on older phones with little memory.
- **Smart Drop & ZIP limits:** Accepts up to 100 files at once; local hint detection inspects only the first 20 files. Audio, video, PowerPoint (`.pptx`), and Excel (`.xlsx`) files have no local converters here (only universal file tools such as Lock File, ZIP, SHA-256, and Base64). ZIP extraction supports unencrypted archives only, stops above 2,000 entries or 1 GB unpacked (warns above 300 MB), and lists nested ZIPs without opening them.
- Some tools may keep metadata that cannot be fully cleaned from the file.

## How the privacy works

- All processing happens in your browser using JavaScript, WebAssembly, Web Workers and the Canvas API.
- There is no backend, no database, no login and no file upload.
- No analytics, ads or tracking scripts.
- OCR and background-removal files are hosted on this site itself and are not loaded from any third-party server.
- Files are held only in browser memory while you work and are not saved.
- A browser setting called a service worker may keep the app's own code (and, if you choose, OCR or model files) on your device so the app loads faster and can work offline. Your documents are never stored there.

Read more in [PRIVACY.md](PRIVACY.md).

### Check it yourself

You do not have to trust this promise. You can test it:

1. Open the site in Chrome or Edge and press `F12`.
2. Go to the **Network** tab and click the clear button.
3. Use any tool with a file.
4. You should see requests only to this site's own address, and none that carry your file.

If you find anything different, please open an issue.

## Built with

- React, TypeScript, Vite, Tailwind CSS
- [pdf-lib](https://pdf-lib.js.org/) and [PDF.js](https://mozilla.github.io/pdf.js/) for PDF work
- [qpdf-wasm](https://github.com/neslinesli93/qpdf-wasm) for locking and unlocking PDFs
- [Tesseract.js](https://tesseract.projectnaptha.com/) for OCR
- [Transformers.js](https://github.com/huggingface/transformers.js) with the MODNet model for background removal
- [mammoth](https://github.com/mwilliamson/mammoth.js) and [docx](https://docx.js.org/) for Word files
- [JSZip](https://stuk.github.io/jszip/) and [qrcode](https://github.com/soldair/node-qrcode)

Each library has its own licence. Please check them if you reuse this project, especially the MODNet model files.

## Run it on your computer

You need Node.js 20 or newer.

```bash
npm install
npm run dev
```

The app opens at `http://localhost:3000`.

To build and preview the production version:

```bash
npm run build
npm run preview
```

To check the code for TypeScript errors:

```bash
npm run lint
```

## Project structure

```text
src/
  components/   shared screens and layout (Home, About, search, splash)
  features/     one folder per tool group (smartdrop, pdf, image, convert, utilities, private)
  services/     the processing code for each tool (including in-memory handoffStore)
  workers/      Web Workers for heavy tasks (images, PDF quick actions, OCR, background removal)
  lib/          shared helpers (errors, search, SEO, fileKinds, smartMatch, file utilities)
public/         static files, OCR data, model files, service worker
```

New tools are added by creating a tool component and registering it in `src/routeMeta.ts` and `src/routes.tsx`.

## Deploying

The build output is a static site in the `dist/` folder. It can be hosted on any static host. No server code is needed.

## Contributing

Bug reports and suggestions are welcome. Please open an issue and describe the tool, your browser and device. **Never attach real personal documents** to an issue.

One rule for all contributions: **no feature may upload user files or contact any server with file data.**
