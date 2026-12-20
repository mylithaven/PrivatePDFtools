# Privacy

Private Toolkit processes every file locally inside your browser.

## What happens to your files

- **Read in browser memory:** Selected or dropped files are read directly by your browser and processed on your device with client-side libraries (`pdf-lib`, `pdf.js`, `JSZip`, `tesseract.js`, and the browser Canvas API).
- **No uploads or backend:** The app has no file upload endpoints, no server-side processing, no user accounts, and no database.
- **No file-content tracking:** No analytics or telemetry scripts inspect your files or tool actions.
- **Local object URLs & memory:** Previews and download links use browser `blob:` URLs that are revoked after use. Closing the tab or resetting a tool clears the working data from memory.
- **Passwords:** When you enter a password to unlock an encrypted PDF, it is kept only in memory for that action and is never stored or logged.
- **OCR assets:** The Image OCR and Scanned PDF to Text tools load their worker, WebAssembly core, and English language data from `/tesseract/` on the same origin—no third-party CDN is used. On the Image OCR page, clicking **Make OCR available offline** stores those local `/tesseract/` files in the browser Cache API.

## What the host serves

The static host only serves application files (HTML, CSS, JavaScript chunks, local worker/WASM/language assets, manifest, and icons). Like any web host, standard HTTP access logs at the hosting provider may record normal page/asset requests (such as IP address, timestamp, and requested static asset URLs), though file contents are never sent.
