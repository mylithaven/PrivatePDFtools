# Utilities Ideas — Private Toolkit

Potential features and tools to add under **Utilities** (`/utilities`). All ideas below run **100% in the browser** with no file uploads, no backend, and no external APIs.

*(Currently available: **QR Code Generator** and **QR Code Reader**.)*

---

## 1. High value for everyday Indian users

- **UPI QR Code Generator** — Enter a UPI ID, payee name, and optional amount to create a ready-to-print payment QR code (reuses the existing `qrcode` library; no payment API or tracking).
- **Wi-Fi QR Code Generator** — Create a scannable QR code so guests or customers can connect without typing the Wi-Fi password.
- **vCard / Contact QR Code** — Save a name, phone number, email, and shop/office address into a scannable QR code for visiting cards or counters.
- **Barcode Generator** — Generate Code 128 or EAN-13 barcodes for small shops, inventory labels, and parcels, downloadable as PNG or SVG.

---

## 2. Privacy and security helpers

- **Password Generator** — Create strong random passwords and passphrases using `crypto.getRandomValues` (generated in memory only, never saved or sent).
- **File Hash / Checksum Checker (SHA-256)** — Verify that downloaded files have not been tampered with, using the browser's built-in Web Crypto API.
- **Clean URL / Remove Tracking Params** — Strip `utm_*`, `fbclid`, `gclid`, and similar tracking parameters from links before sharing.
- **Text Redactor / Find & Mask** — Mask emails, phone numbers, or Aadhaar/PAN-style patterns before pasting text into emails or support tickets (with an honest reminder to double-check manually).

---

## 3. Text, office, and developer tools

- **Word / Character Counter & Case Converter** — Helpful for online forms with strict character limits, plus `UPPERCASE`, `Title Case`, and extra-space/line-break cleanup.
- **Diff Checker (Compare Two Texts)** — Highlight line or word differences between two text drafts locally.
- **JSON Formatter / Validator & CSV ↔ JSON Converter** — Quick everyday data formatting and conversion.
- **Base64 Encode / Decode (and Image ↔ Base64)** — Lightweight converter with zero extra packages.
- **Date / Age Calculator** — Useful for exam and job form age-eligibility checks using local date math.
- **ZIP Creator / Extractor** — Reuses the already-installed `jszip` library to bundle multiple files into a `.zip` or inspect and extract a `.zip` in browser memory (honest limit: password-protected ZIPs are not supported without an extra library).

---

## Suggested zero-bloat picks to start with

1. **UPI / Wi-Fi / Contact QR presets** (extends existing `qrcode` setup)
2. **ZIP Creator / Extractor** (reuses existing `jszip` dependency)
3. **Password Generator** (zero dependencies, Web Crypto API)
4. **Word / Character Counter & Case Converter** (zero dependencies, plain TypeScript)
