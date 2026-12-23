# QR Tools Ideas — Private Toolkit

Potential features and tools to add under **QR Tools** (`/qr`). All ideas below run **100% in the browser** with no file uploads, no backend, and no external APIs.

*(Note: Built QR tools live under `/qr`, privacy helpers under `/private`, and text/office/developer utilities under `/utilities`.)*

---

## 1. High value for everyday Indian users

- **DONE** — **UPI QR Code Generator** (`/qr/upi-qr`) — Enter a UPI ID, payee name, and optional amount to create a ready-to-print payment QR code (reuses the existing `qrcode` library; no payment API or tracking).
- **DONE** — **Wi-Fi QR Code Generator** (`/qr/wifi-qr`) — Create a scannable QR code so guests or customers can connect without typing the Wi-Fi password.
- **DONE** — **vCard / Contact QR Code** (`/qr/contact-qr`) — Save a name, phone number, email, and shop/office address into a scannable QR code for visiting cards or counters.
- **DONE** — **Barcode Generator** (`/qr/barcode-generator`) — Generate Code 128 or EAN-13 barcodes for small shops, inventory labels, and parcels, downloadable as PNG or SVG.

---

## 2. Privacy and security helpers

- **DONE** — **Password Generator** (`/private/password-generator`) — Create strong random passwords and passphrases using `crypto.getRandomValues` (generated in memory only, never saved or sent).
- **DONE** — **File Hash / Checksum Checker (SHA-256)** (`/private/sha256`) — Verify that downloaded files have not been tampered with, using the browser's built-in Web Crypto API.
- **DONE** — **Clean URL / Remove Tracking Params** (`/private/clean-url`) — Strip `utm_*`, `fbclid`, `gclid`, and similar tracking parameters from links before sharing.

---

## 3. Text, office, and developer tools

- **DONE** — **Word / Character Counter & Case Converter** (`/utilities/word-counter`) — Helpful for online forms with strict character limits, plus `UPPERCASE`, `Title Case`, and extra-space/line-break cleanup.
- **DONE** — **Diff Checker (Compare Two Texts)** (`/utilities/diff-checker`) — Highlight line or word differences between two text drafts locally.
- **DONE** — **JSON Formatter / Validator** (`/utilities/json-formatter`) & **CSV ↔ JSON Converter** (`/utilities/csv-json`) — Quick everyday data formatting and conversion.
- **DONE** — **Base64 Encode / Decode (and Image ↔ Base64)** (`/utilities/base64`) — Lightweight converter with zero extra packages.
- **DONE** — **Date / Age Calculator** (`/utilities/age-calculator`) — Useful for exam and job form age-eligibility checks using local date math.
- **DONE** — **ZIP Creator / Extractor** (`/utilities/zip`) — Reuses the already-installed `jszip` library to bundle multiple files into a `.zip` or inspect and extract a `.zip` in browser memory (honest limit: password-protected ZIPs are not supported without an extra library).

---

## Suggested zero-bloat picks to start with

1. **DONE** — **UPI / Wi-Fi / Contact QR presets** (extends existing `qrcode` setup)
2. **DONE** — **ZIP Creator / Extractor** (reuses existing `jszip` dependency)
3. **DONE** — **Password Generator** (zero dependencies, Web Crypto API)
4. **DONE** — **Word / Character Counter & Case Converter** (zero dependencies, plain TypeScript)
