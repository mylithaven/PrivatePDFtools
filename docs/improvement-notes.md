# Improvement Notes

Date: 2026-12-26
Scope: Read-only audit notes. No application code was changed.

## 1. Fix camera blocking for QR Code Reader (production bug)

- `public/_headers` sets `Permissions-Policy: camera=()` on `/*`.
- `src/features/utilities/QrReaderTool.tsx` uses `navigator.mediaDevices.getUserMedia` for live camera scanning at `/qr/qr-reader`.
- On Cloudflare Pages / Netlify hosts that apply `public/_headers`, `camera=()` will block camera access site-wide and break live QR scanning.
- **Suggested fix:** Override `Permissions-Policy` to allow `camera=(self)` on `/qr/qr-reader` (and `/hi/qr/qr-reader`, `/mr/qr/qr-reader`), or allow `camera=(self)` if you prefer a single rule.

## 2. Shrink the main startup bundle (~575 KB raw / ~154 KB gzip)

See also `docs/bundle-and-cleanup-notes.md` for full byte breakdowns.

- Split React (`react`, `react-dom`, `scheduler`) into a separate `vendor-react` chunk in `vite.config.ts` (`build.rollupOptions.output.manualChunks`) so app updates do not invalidate React's cache.
- Lazy-load `IMAGE_TOOL_CONTENT` in `src/App.tsx` (matching how `PDF_TOOL_CONTENT` is already lazy-loaded via `src/features/pdf/pdfToolContent/loader.ts`).
- Lazy-load secondary pages (`AboutPage`, `PrivacyPage`, `GuidesPage`, `GuideArticlePage`, `ToolSearchDialog`), plus `hiSeo.ts`, `mrSeo.ts`, `hubToolLabels.ts`, and `toolSearchKeywords.ts`.

## 3. Finish Hindi/Marathi polish in prerendered HTML

- In `vite.config.ts`, `renderRelatedToolsHtml` still renders `tool.description` in English on Hindi and Marathi pages.
- Guide article markup in `vite.config.ts` hardcodes `"All guides"` in English, and guide articles themselves are currently English-only.

## 4. Docs and repository housekeeping

- `FEATURES.md` is missing live tools present in `src/routeMeta/`:
  - `JWT Decoder` (`/utilities/jwt-decoder`)
  - `UUID / ULID Generator` (`/utilities/uuid-ulid`)
  - `Timestamp Converter` (`/utilities/timestamp-converter`)
  - `Email Header Analyser` (`/private/email-header`)
  - `ID Card Merger` (`/image/id-card-merger`)
  - `Passport Photo Sheet` (`/image/passport-photo-sheet`)
  - `Screenshot Splitter` (`/image/screenshot-splitter`)
- Both `package-lock.json` and `bun.lock` are present at the repo root. Since scripts and docs use `npm`, removing the unused `bun.lock` avoids lockfile drift.

## 5. Clearer separation of developer vs. everyday tools

Consider grouping developer-specific utilities separately so everyday PDF, photo, and QR tools are easier for non-technical visitors to scan:

- **Clearly developer-specific:**
  - `JWT Decoder` (`/utilities/jwt-decoder`)
  - `UUID / ULID Generator` (`/utilities/uuid-ulid`)
  - `Timestamp Converter` (`/utilities/timestamp-converter`)
  - `JSON Formatter & Validator` (`/utilities/json-formatter`)
  - `CSV ↔ JSON Converter` (`/utilities/csv-json`)
  - `Base64 Encoder & Decoder` (`/utilities/base64`)
  - `Favicon Generator` (`/image/favicon`)
  - `Markdown to PDF` (`/convert/markdown-to-pdf`)
- **Borderline / technical:**
  - `SHA-256 Hash Generator & Verifier` (`/private/sha256`)
  - `Email Header Analyser` (`/private/email-header`)
  - `Text Diff Checker` (`/utilities/diff-checker`)

## 6. Live-host verification

- Verify `public/_headers` on the deployed host (CSP with `'wasm-unsafe-eval'`, inline style handling, and camera access on `/qr/qr-reader`).
- Test offline / airplane-mode caching for the app shell, OCR packs, background-removal model, and `qpdf-wasm` on the deployed host.
