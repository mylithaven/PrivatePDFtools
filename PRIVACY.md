# Privacy

Private Toolkit processes every file locally inside your browser.

## What happens to your files

- **Read in browser memory:** Selected or dropped files are read directly by your browser and processed on your device with client-side libraries (`pdf-lib`, `pdf.js`, `qpdf-wasm`, `JSZip`, `tesseract.js`, ONNX Runtime / Transformers.js, `mammoth`, `docx`, `qrcode`, the browser `BarcodeDetector` API, and the browser Canvas API).
- **No uploads or backend:** The app has no file upload endpoints, no server-side processing, no user accounts, and no database.
- **No file-content tracking:** No analytics or telemetry scripts inspect your files or tool actions.
- **Local object URLs & memory:** Previews and download links use browser `blob:` URLs that are revoked after use. Closing the tab or resetting a tool clears the working data from memory.
- **Passwords:** When you enter a password to unlock an encrypted PDF, it is kept only in memory for that action (`qpdf-wasm` console output is suppressed) and is never stored or logged.
- **Smart Drop & in-memory handoff:** Inspecting dropped files for local suggestions (locked PDFs, scanned pages, GPS EXIF, HEIC, duplicates) runs strictly in browser memory on at most the first 20 files, and handing files to a tool passes them through a temporary in-memory store (`handoffStore`, never `localStorage` or `IndexedDB`).
- **OCR assets:** The PDF and Image OCR tools support **English, Hindi, and Marathi** via dedicated tools. Each loads its worker, WebAssembly cores, and that tool's language data from `/tesseract/` on the same origin—no third-party CDN is used. Clicking **Make OCR available offline** on any OCR tool stores those local `/tesseract/` files in the browser Cache API.
- **Background removal & Unlock PDF assets:** Background removal downloads its self-hosted MODNet model and ONNX Runtime once on first use and caches them locally (you can remove the cached model anytime). Unlock PDF caches the local `qpdf-wasm` runtime on first use.
- **QR tools:** QR codes are generated locally with no tracking redirects. QR Code Reader uses the browser's built-in `BarcodeDetector` API so uploaded images and live camera frames stay on your device.

## What the host serves

The static host only serves application files (HTML, CSS, JavaScript chunks, local worker/WASM/model/language assets, manifest, and icons). Like any web host, standard HTTP access logs at the hosting provider may record normal page/asset requests (such as IP address, timestamp, and requested static asset URLs), though file contents are never sent.
