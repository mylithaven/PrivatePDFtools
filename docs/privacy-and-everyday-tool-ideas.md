# Privacy & Everyday Tool Ideas — Private Toolkit

High-demand tool ideas for everyday and privacy-conscious users. Every tool listed below can run **100% locally in browser memory** with no file uploads, no backend, and no external APIs.

> **Status:** **9 ADDED** · **7 LEFT**

---

## 1. Privacy & Security Tools (`/private`)

- **`[ADDED]`** (`/private/lock-file`, file + text mode) **Client-Side File & Text Encryption (AES-GCM)** — Encrypt sensitive files (Aadhaar/PAN scans, tax returns, salary slips) or private notes with a passphrase before sharing over email, WhatsApp, or cloud storage, using the browser's built-in Web Crypto API (`PBKDF2` + `AES-256-GCM`; zero extra dependencies).
- **`[LEFT]`** **Sensitive Info / PII Redactor for Text** — Automatically detect and mask phone numbers, email addresses, Aadhaar/PAN/card-like numbers, IP addresses, and UPI IDs (plus custom words or regex) before pasting logs, emails, or drafts elsewhere (pure TypeScript; zero extra dependencies).
- **`[ADDED]`** (`/private/email-header`) **Email Header & `.eml` Inspector** — Parse pasted email headers or local `.eml` files to inspect SPF/DKIM/DMARC authentication results and `Received` routing hops without uploading private emails to third-party sites (pure TypeScript; zero extra dependencies).
- **`[ADDED]`** (`/private/sha256`, "Compare two files" mode) **File Integrity Compare (Two-File SHA-256 Match)** — Compare two local files side-by-side by file size and Web Crypto `SHA-256` hash to verify whether backups, downloads, or documents are byte-for-byte identical.

---

## 2. Photo & Media Privacy Tools (`/image` or `/media`)

- **`[ADDED]`** (`/image/passport-photo-sheet`) **Passport Photo Sheet / Print Layout Maker** — Tile a passport-size photo onto a printable 4×6 or A4 sheet (6, 8, or 12 copies with optional cut guides) for home or shop printing (reuses Canvas API + `pdf-lib`).
- **`[ADDED]`** (`/image/id-card-merger`) **ID Card Front & Back Merger (Single Page)** — Place the front and back of an ID card (Aadhaar, Driving Licence, Voter ID, Insurance card) neatly side-by-side or stacked onto a single A4 PDF or image without uploading IDs (reuses Canvas API + `pdf-lib`).
- **`[LEFT]`** **Strip Audio / Video Metadata (or Mute Video Locally)** — Remove camera/device metadata or strip sensitive background audio from short video clips locally using browser `MediaRecorder` / WebCodecs (with clear format/browser limits).
- **`[LEFT]`** *(research saved in `docs/heic-decoder-notes.md`)* **HEIC / AVIF / SVG to JPG/PNG Converter** — Convert incompatible `.avif`/`.svg` (via Canvas) or `.heic` photos (with a small client decoder) into `.jpg` or `.png` for strict government, banking, and exam portals.

---

## 3. Everyday Document & Form Tools (`/pdf` / `/utilities`)

- **`[LEFT]`** **PDF Compare / Visual Page Diff** — Compare two versions of a contract, offer letter, or agreement locally using `pdf.js` page text diff and side-by-side canvas comparison.
- **`[LEFT]`** **Invoice / Receipt / Rent Receipt PDF Generator** — Generate clean invoices or HRA rent receipt PDFs from a local form using `pdf-lib` with zero accounts, tracking, or stored client/salary data.
- **`[LEFT]`** **Add / Edit PDF Bookmarks (Table of Contents)** — Add clickable chapter bookmarks or inspect document outline structure on merged study notes, ebooks, or manuals.
- **`[ADDED]`** (`/image/screenshot-splitter`) **Long Screenshot & Image Grid Splitter** — Slice tall webpage/chat screenshots, receipts, or wide images into equal tiles or a clean multi-page A4 PDF (reuses Canvas API + `pdf-lib`).

---

## 4. Everyday & Developer Utilities (`/utilities`)

- **`[ADDED]`** (`/utilities/jwt-decoder`) **JWT Decoder & Inspector** — Decode JWT headers and payloads locally (pure Base64URL in TypeScript, zero network requests) and display readable `exp`/`iat`/`nbf` timestamps so staging or production tokens are never leaked to external sites.
- **`[ADDED]`** (`/utilities/uuid-ulid`) **UUID / ULID Generator & Bulk ID Generator** — Generate cryptographically random v4 UUIDs and sortable ULIDs in memory using `crypto.getRandomValues`.
- **`[ADDED]`** (`/utilities/timestamp-converter`) **Timestamp / Epoch ↔ Date & Timezone Converter (IST / UTC)** — Convert Unix seconds/milliseconds and ISO dates across IST, UTC, and local device time instantaneously.
- **`[LEFT]`** *(only `/convert/markdown-to-pdf` exists)* **Markdown Editor & Rich-Text HTML Cleaner** — Strip hidden tracking tags and messy inline formatting from copied emails or web text, or convert clean HTML snippets to Markdown and back locally.

---

## Suggested Zero-Bloat Picks to Start With

1. **`[ADDED]`** (`/image/id-card-merger`) **ID Card Front & Back Merger (Single Page PDF/Image)** — massive everyday demand on sensitive IDs; reuses Canvas + `pdf-lib`.
2. **`[ADDED]`** (`/image/passport-photo-sheet`) **Passport Photo Sheet Maker (4×6 / A4 Grid)** — high everyday demand for forms and printing; reuses Canvas + `pdf-lib`.
3. **`[ADDED]`** (`/private/lock-file`) **File & Text Encryption (`AES-256-GCM`)** — flagship privacy tool; zero dependencies (Web Crypto API).
4. **`[ADDED]`** (`/utilities/jwt-decoder`) **JWT Decoder** / **`[LEFT]`** **Sensitive Info / PII Redactor for Text** — widely searched privacy utilities; zero dependencies (pure TypeScript).
