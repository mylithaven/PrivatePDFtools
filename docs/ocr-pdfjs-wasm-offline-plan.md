# Plan: Save `/pdfjs-wasm/` in `"Make OCR available offline"`

Rules followed: `PERF-4`, `PRIV-4`, `TR-1`, `TR-2`, `TR-7`, `TR-10`, `GEM-1`.

## Goal

Ensure clicking **"Make OCR available offline"** caches the runtime decoder files in `/pdfjs-wasm/` alongside `/tesseract/` inside the persistent `toolkit-ocr-v1` cache so scanned PDFs still render offline and survive service-worker updates.

## Planned Changes

1. **Add `/pdfjs-wasm/` runtime assets to `getOcrOfflineAssets` (`src/services/ocr/ocrConfig.ts`, `src/services/ocr/ocrCache.ts`):**
   - Include the 7 runtime files from `public/pdfjs-wasm/` (~1.34 MB total; excluding static `LICENSE_*` text files):
     - `/pdfjs-wasm/openjpeg.wasm` (~216 KB)
     - `/pdfjs-wasm/openjpeg_nowasm_fallback.js` (~331 KB)
     - `/pdfjs-wasm/jbig2.wasm` (~102 KB)
     - `/pdfjs-wasm/jbig2_nowasm_fallback.js` (~130 KB)
     - `/pdfjs-wasm/qcms_bg.wasm` (~95 KB)
     - `/pdfjs-wasm/quickjs-eval.wasm` (~459 KB)
     - `/pdfjs-wasm/quickjs-eval.js` (~6.1 KB)
   - Keep saving only on explicit user click into `OCR_CACHE_NAME` (`toolkit-ocr-v1`), never automatically on page load (`PERF-4`, `PRIV-4`).
   - Update `totalOfflineSizeLabel` in `OCR_LANGUAGES` to reflect the ~1.3 MB addition (`~15 MB` for English and Marathi, `~14 MB` for Hindi).

2. **Serve `/pdfjs-wasm/` from `toolkit-ocr-v1` in the service worker (`public/sw.js`):**
   - Update fetch handling for `/pdfjs-wasm/` to check `toolkit-ocr-v1` first, then fall back to `CACHE_NAME` (`private-toolkit-*`) or network, so explicitly saved PDF decoders are never deleted during app-shell cache upgrades (`PERF-4`).
   - Do not precache `/pdfjs-wasm/` in `PRECACHE_URLS` (`PERF-4`).

3. **Tests & honest copy (`src/services/ocr/ocrConfig.test.ts`, `src/i18n/`, `docs/translations/`, `FEATURES.md`):**
   - Update `src/services/ocr/ocrConfig.test.ts` to assert all `/pdfjs-wasm/` runtime URLs are included in `getOcrOfflineAssets`.
   - Update `ocrOffline.readyDesc` and `ocrOffline.notReadyDesc` in `src/i18n/dicts/en/common.ts` to mention PDF WASM decoders honestly, keep English fallbacks in `hi`/`mr` with draft translations in `docs/translations/`, update `FEATURES.md`, and run `npm run lint`, `npm test`, and `npm run build`.
