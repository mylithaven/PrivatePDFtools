# Release Audit (`TEST-11` — Wave 6 Step 3)

**Date:** 2026-12-29  
**Code changes made during audit:** None (read-only inspection + report).

## Summary Pass / Fail

| Check | Result | Details |
| :--- | :---: | :--- |
| TypeScript check (`npm run lint`) | **PASS** | `tsc --noEmit` exited 0 with no errors. |
| Unit tests (`npm test`) | **PASS** | **288 / 288** passed, 0 failed, 0 skipped. |
| Production build & prerender | **PASS** | Built **276** HTML pages under `dist/`. |
| `en` / `hi` / `mr` key parity (`TR-10`) | **PASS** | **3,196** keys in each locale; 0 missing, 0 extra, 0 duplicates. |
| HI / MR translation completeness | **WARN / PENDING REVIEW** | **431** keys in `hi` and **431** keys in `mr` are still identical to English (intentional English fallbacks pending native-speaker review of **29** draft files in `docs/translations/`). |
| `hiSeo.ts` / `mrSeo.ts` tool coverage | **PASS** | **68 / 68** tools covered (**92** total paths in each file, 0 missing). |
| File line counts (`< 400` lines, `CODE-1`) | **FAIL** | **15** of 836 source files under `src/` exceed 400 lines (listed below). |
| Built HTML SEO audit (`SEO-13`) | **PASS** | **276 / 276** pages have valid title (29–60 chars), meta description (102–160 chars), canonical link, H1, and valid JSON-LD. |
| Sitemap count & alignment | **PASS** | **276** unique `<loc>` entries (**92** EN, **92** HI, **92** MR); 0 missing in `dist/`, 0 extra in `dist/`. |
| External network calls (`PRIV-1`, `PRIV-12`) | **PASS** | 0 external `fetch`/XHR/WS/Beacon calls, 0 external HTML asset refs, `connect-src 'self'` in `dist/_headers`. |
| `localStorage` / `sessionStorage` (`PRIV-4`, `PRIV-5`) | **PASS** | 1 `localStorage` key (ZIP removal patterns only), 1 `sessionStorage` key (chunk-reload guard). No filenames, passwords, or file contents persisted. |
| Main bundle & CSS sizes | **INFO** | Main entry JS: **412,736 B** (**87,099 B** gzip). Main CSS: **77,796 B** (**12,547 B** gzip). React vendor preload: **564,136 B** (**106,637 B** gzip). |
| Browser / mobile / device hand tests | **PENDING** | Automated tests pass; browser/device checks below remain outstanding. |

---

## 1. `en` / `hi` / `mr` Key Parity & Identical-to-English Count

- **Total keys:** `en`: **3,196**, `hi`: **3,196**, `mr`: **3,196** (**PASS** — 0 missing, 0 extra).
- **Identical to English:** `hi`: **431** keys, `mr`: **431** keys (13.5% of total keys).
- **Note:** Most identical keys are unreviewed Wave 2–6 fallback strings whose draft Hindi/Marathi translations are saved in `docs/translations/` (29 files) waiting for native-speaker review before loading into `src/i18n/dicts/{hi,mr}/`.

### Identical-to-English Breakdown by Prefix (`hi` and `mr` match)

| Prefix | Count | Prefix | Count | Prefix | Count |
| :--- | :-: | :--- | :-: | :--- | :-: |
| `pdfOcr` | 34 | `textToPdf` | 15 | `imagesToPdf` | 2 |
| `pdfToText` | 32 | `base64` | 13 | `redactPdf` | 2 |
| `sha256` | 32 | `zipTool` | 9 | `qrGenerator` | 2 |
| `lockFile` | 31 | `home` | 6 | `upiQr` | 2 |
| `imageOcr` | 30 | `smartDrop` | 6 | `contactQr` | 2 |
| `qrBulk` | 22 | `watermarkPdf` | 5 | `barcode` | 2 |
| `rotatePdf` | 21 | `passportSheet` | 5 | `quickActions` | 2 |
| `pdfToWord` | 21 | `toolPicker` | 5 | `jwtDecoder` | 2 |
| `removeBg` | 20 | `timestamp` | 5 | `brand` / `dropzone` / `notFound` / `ocrOffline` / `cropPdf` / `pageEditor` / `favicon` / `imageBlur` / `screenshotSplitter` / `zipEditor` / `cleanUrl` | 1 each (11) |
| `markdownToPdf` | 17 | `about` | 4 | | |
| `wordToPdf` | 16 | `privacy` | 4 | | |
| `qrReader` | 16 | `heicConverter` | 4 | | |
| `csvJson` | 16 | `imageWatermark` | 4 | | |
| | | `imageEditor` / `wifiQr` / `wordCounter` | 3 each (9) | | |

---

## 2. File Line Counts (`CODE-1`: target `< 400` lines)

- **Result:** **FAIL** — **15** of **836** source files under `src/` (`.ts`, `.tsx`, `.css`, `.js`, `.jsx`, `.mjs`) exceed 400 lines:

| Lines | File |
| ---: | :--- |
| 488 | `src/features/private/EmailHeaderTool.tsx` |
| 475 | `src/features/smartdrop/QuickActionResultsPanel.tsx` |
| 473 | `src/features/utilities/AgeCalculatorTool.tsx` |
| 471 | `src/features/smartdrop/ToolPickerDialog.tsx` |
| 471 | `src/features/utilities/JsonFormatterTool.tsx` |
| 463 | `src/features/smartdrop/ZipExtractView.tsx` |
| 455 | `src/features/pdf/pdfToolContent/editAndSecure.ts` |
| 455 | `src/features/pdf/pdfToolContent/qr.ts` |
| 455 | `src/services/idCardMergerService.ts` |
| 435 | `src/services/pdf/pages.ts` |
| 434 | `src/index.css` |
| 431 | `src/services/signPdfService.ts` |
| 422 | `src/features/utilities/TimestampConverterTool.tsx` |
| 406 | `src/services/blurImageService.ts` |
| 402 | `src/features/private/sha256/CompareTwoFilesPanel.tsx` |

---

## 3. Sitemap Count

- **Result:** **PASS**
- **File:** `dist/sitemap.xml`
- **Total `<loc>` entries:** **276** (all unique)
  - English (`en`): **92**
  - Hindi (`hi`): **92**
  - Marathi (`mr`): **92**
- **Alignment with `dist/` HTML pages:** 0 missing in `dist/`, 0 built HTML pages omitted from sitemap.

---

## 4. Main Chunk & CSS Sizes

- **Total JS/CSS asset files in `dist/assets/`:** 223 (**11,578,424 B** raw total)
- **Entry & preloaded bundles loaded on `/`:**

| Asset | Role | Raw (B) | Gzip (B) |
| :--- | :--- | ---: | ---: |
| `/assets/index-DdwPQpUf.js` | Main entry JS | 412,736 | 87,099 |
| `/assets/index-BEaGpgwJ.css` | Main CSS | 77,796 | 12,547 |
| `/assets/vendor-react-CwFb0EWw.js` | Modulepreload | 564,136 | 106,637 |
| `/assets/runtime-3XoY2Exa.js` | Modulepreload | 209,427 | 52,354 |
| `/assets/seo-8v-pZh3H.js` | Modulepreload | 5,794 | 1,992 |
| `/assets/preload-helper-DCCMlpyX.js` | Modulepreload | 3,567 | 1,346 |
| `/assets/errors-B5oyBPk9.js` | Modulepreload | 3,116 | 1,015 |
| `/assets/createLucideIcon-D8O9ln_y.js` | Modulepreload | 2,951 | 1,095 |
| `/assets/rolldown-runtime-D1lExIVv.js` | Modulepreload | 2,633 | 1,121 |
| `/assets/zipService-DQ7z21co.js` | Modulepreload | 1,228 | 681 |
| `/assets/arrow-left-right--KWdf6qv.js` | Modulepreload | 544 | 331 |
| `/assets/archive-BZsaKP5m.js` | Modulepreload | 538 | 341 |
| `/assets/format-CtOurpJr.js` | Modulepreload | 497 | 309 |

- **Top 10 largest JS/CSS files in `dist/assets/` (lazy-loaded on demand):**

| Asset | Raw (B) | Gzip (B) |
| :--- | ---: | ---: |
| `/assets/removeBg.worker-Bf2sjx3q.js` | 1,246,837 | 253,256 |
| `/assets/dist-BtO1HjWS.js` | 1,068,981 | 243,626 |
| `/assets/pdfQuick.worker-DSVBWNuv.js` | 976,775 | 257,970 |
| `/assets/es-B8E27gNX.js` | 907,159 | 253,189 |
| `/assets/pdf-Da2hRdzu.js` | 792,910 | 177,144 |
| `/assets/vendor-react-CwFb0EWw.js` | 564,136 | 106,637 |
| `/assets/lib-2acadSQh.js` | 444,981 | 98,438 |
| `/assets/index-DdwPQpUf.js` | 412,736 | 87,099 |
| `/assets/mr-DSPgXQ1C.js` | 381,296 | 70,717 |
| `/assets/hi-B09Sxc5v.js` | 380,015 | 70,715 |

*(Note: `removeBg`, `tesseract`, `pdfjs`, `heic`, and `hi`/`mr` dictionaries are lazy-loaded only when needed.)*

---

## 5. External Network Calls Audit

- **Result:** **PASS**
- **CSP in `dist/_headers`:** `default-src 'self'; script-src 'self' 'wasm-unsafe-eval'; style-src 'self'; img-src 'self' blob: data:; font-src 'self'; worker-src 'self' blob:; connect-src 'self'; object-src 'none'; base-uri 'self'; form-action 'self'; frame-ancestors 'none'`
- **Built HTML external resource tags (`<script>`, `<link>`, `<img>`, `<iframe>`):** **0** external URLs outside `https://privatepdfs.ai.studio`.
- **`fetch()` calls in `src/` and `public/sw.js`:** all strictly same-origin:
  - `src/services/ocr/ocrCache.ts:62` — fetches only `/tesseract/*` paths from `ocrConfig.ts`.
  - `src/services/heicWasmDecoder.ts:36` — fetches `/heif/libheif.wasm`.
  - `src/services/backgroundRemovalConfig.ts:127` — fetches only `/models/Xenova/modnet/*` and `/ort/*`.
  - `public/sw.js:71,82,92,125` — service worker cache/fetch of same-origin requests.
- **`XMLHttpRequest`, `EventSource`, `WebSocket`, `sendBeacon`, `importScripts`:** **0** occurrences in `src/` or `public/sw.js`.
- **Out-of-site hyperlinks (user-clicked only):** `https://github.com/mylithaven/PrivatePDFtools` on About/Privacy pages.
- **Main JS bundle URLs:** only `https://privatepdfs.ai.studio` and `https://schema.org`.

---

## 6. `localStorage` and `sessionStorage` Uses

- **Result:** **PASS**
- **`localStorage`:**
  - `src/features/utilities/zipEditor/zipAddAndPatterns.ts` — key `'private-toolkit:zip-removal-patterns:v1'`. Stores only validated user-defined glob removal patterns; never stores ZIP filenames or file contents.
- **`sessionStorage`:**
  - `src/lib/chunkReload.ts` — key `'private-toolkit-chunk-reload'`. Stores `'1'` temporarily as a one-time reload loop guard when a lazy chunk fails to load.
- **`indexedDB`:** **0** uses in `src/`.
- **File handoff (`src/services/handoffStore.ts`):** strictly in-memory variables only.

---

## 7. Built HTML Audit (All 276 Pages)

- **Result:** **PASS** — **0** pages with issues.
  - Title lengths: **29–60** chars (0 over 60).
  - Meta description lengths: **102–160** chars (0 outside 70–160).
  - Canonical links: **276 / 276** present.
  - `<h1>` headings: **276 / 276** present.
  - JSON-LD: **276 / 276** present and valid JSON.

| Path | Title (len) | Desc len | Canonical | H1 | JSON-LD Types |
| :--- | :--- | ---: | :---: | :---: | :--- |
| `/about/` | About Our Local Tools \| Private Toolkit (39) | 122 | Yes | Yes | AboutPage |
| `/convert/` | Convert PDF, Image & Text - No Upload \| Private Toolkit (55) | 150 | Yes | Yes | CollectionPage, ItemList |
| `/convert/markdown-to-pdf/` | Markdown to PDF (.md) - No Upload \| Private Toolkit (51) | 159 | Yes | Yes | WebApplication, BreadcrumbList |
| `/convert/pdf-to-word/` | PDF to Word (.docx) - No Upload \| Private Toolkit (49) | 148 | Yes | Yes | WebApplication, BreadcrumbList |
| `/convert/word-to-pdf/` | Word to PDF (.docx) - No Upload \| Private Toolkit (49) | 150 | Yes | Yes | WebApplication, BreadcrumbList |
| `/developer/base64/` | Base64 Encoder & Decoder - No Upload \| Private Toolkit (54) | 145 | Yes | Yes | WebApplication, BreadcrumbList |
| `/developer/csv-json/` | CSV & JSON Converter \| Private Toolkit (38) | 148 | Yes | Yes | WebApplication, BreadcrumbList |
| `/developer/` | Developer Tools – JSON, JWT & Base64 \| Private Toolkit (54) | 153 | Yes | Yes | CollectionPage, ItemList |
| `/developer/json-formatter/` | JSON Formatter, Minifier & Validator \| Private Toolkit (54) | 144 | Yes | Yes | WebApplication, BreadcrumbList |
| `/developer/jwt-decoder/` | JWT Decoder (No Upload, IST & UTC) \| Private Toolkit (52) | 146 | Yes | Yes | WebApplication, BreadcrumbList |
| `/developer/timestamp-converter/` | Unix Timestamp Converter \| Private Toolkit (42) | 151 | Yes | Yes | WebApplication, BreadcrumbList |
| `/developer/uuid-ulid/` | UUID v4 & ULID Generator \| Private Toolkit (42) | 146 | Yes | Yes | WebApplication, BreadcrumbList |
| `/guides/compress-pdf-privately/` | How to Compress a PDF Privately \| Private Toolkit (49) | 133 | Yes | Yes | Article, BreadcrumbList |
| `/guides/convert-word-to-pdf-offline/` | How to Convert Word to PDF Offline \| Private Toolkit (52) | 129 | Yes | Yes | Article, BreadcrumbList |
| `/guides/create-and-scan-qr-codes-privately/` | Create and Scan QR Codes Privately \| Private Toolkit (52) | 109 | Yes | Yes | Article, BreadcrumbList |
| `/guides/hindi-ocr-pdf-and-images/` | Hindi OCR for Scanned PDFs and Images \| Private Toolkit (55) | 112 | Yes | Yes | Article, BreadcrumbList |
| `/guides/` | Privacy Guides for PDF & Image Tasks \| Private Toolkit (54) | 138 | Yes | Yes | BreadcrumbList |
| `/guides/is-it-safe-to-use-online-pdf-tools/` | Is It Safe to Use Online PDF Tools? \| Private Toolkit (53) | 141 | Yes | Yes | Article, BreadcrumbList |
| `/guides/join-pdfs-for-job-application/` | How to Join PDFs for a Job Application \| Private Toolkit (56) | 131 | Yes | Yes | Article, BreadcrumbList |
| `/guides/marathi-ocr-pdf-and-images/` | Marathi OCR for Scanned PDFs and Images \| Private Toolkit (57) | 125 | Yes | Yes | Article, BreadcrumbList |
| `/guides/merge-pdfs-without-uploading/` | How to Merge PDFs Without Uploading \| Private Toolkit (53) | 136 | Yes | Yes | Article, BreadcrumbList |
| `/guides/reduce-pdf-under-200kb/` | How to Reduce a PDF to Under 200 KB \| Private Toolkit (53) | 129 | Yes | Yes | Article, BreadcrumbList |
| `/guides/reduce-photo-size-to-50kb/` | Reduce Photo Size to 50 KB for Forms \| Private Toolkit (54) | 127 | Yes | Yes | Article, BreadcrumbList |
| `/guides/remove-background-from-photo/` | How to Remove Photo Background Locally \| Private Toolkit (56) | 136 | Yes | Yes | Article, BreadcrumbList |
| `/guides/remove-photo-location-gps/` | How to Remove Photo GPS Location Data \| Private Toolkit (55) | 124 | Yes | Yes | Article, BreadcrumbList |
| `/guides/resize-signature-image-exam-forms/` | Resize a Signature Image for Exam Forms \| Private Toolkit (57) | 131 | Yes | Yes | Article, BreadcrumbList |
| `/hi/about/` | हमारे बारे में \| Private Toolkit (32) | 135 | Yes | Yes | AboutPage |
| `/hi/convert/` | फ़ाइल कन्वर्ट – PDF, Word व फ़ोटो \| Private Toolkit (51) | 128 | Yes | Yes | CollectionPage, ItemList |
| `/hi/convert/markdown-to-pdf/` | Markdown से PDF (.md) – फ़्री \| Private Toolkit (47) | 136 | Yes | Yes | WebApplication, BreadcrumbList |
| `/hi/convert/pdf-to-word/` | PDF से Word बनाएँ (.docx) \| Private Toolkit (43) | 124 | Yes | Yes | WebApplication, BreadcrumbList |
| `/hi/convert/word-to-pdf/` | Word से PDF बनाएँ (.docx) \| Private Toolkit (43) | 124 | Yes | Yes | WebApplication, BreadcrumbList |
| `/hi/developer/base64/` | Base64 एनकोड और डिकोड \| Private Toolkit (39) | 123 | Yes | Yes | WebApplication, BreadcrumbList |
| `/hi/developer/csv-json/` | CSV ↔ JSON कन्वर्टर टूल \| Private Toolkit (41) | 130 | Yes | Yes | WebApplication, BreadcrumbList |
| `/hi/developer/` | डेवलपर टूल्स – JSON, JWT व Base64 \| Private Toolkit (51) | 121 | Yes | Yes | CollectionPage, ItemList |
| `/hi/developer/json-formatter/` | JSON फ़ॉर्मेट और जाँच टूल \| Private Toolkit (43) | 124 | Yes | Yes | WebApplication, BreadcrumbList |
| `/hi/developer/jwt-decoder/` | JWT डिकोडर (IST और UTC) \| Private Toolkit (41) | 132 | Yes | Yes | WebApplication, BreadcrumbList |
| `/hi/developer/timestamp-converter/` | Unix टाइमस्टैम्प कन्वर्टर \| Private Toolkit (43) | 119 | Yes | Yes | WebApplication, BreadcrumbList |
| `/hi/developer/uuid-ulid/` | UUID v4 व ULID जनरेटर \| Private Toolkit (39) | 120 | Yes | Yes | WebApplication, BreadcrumbList |
| `/hi/guides/compress-pdf-privately/` | PDF को बिना अपलोड किए छोटा करें \| Private Toolkit (49) | 139 | Yes | Yes | Article, BreadcrumbList |
| `/hi/guides/convert-word-to-pdf-offline/` | Word को PDF में ऑफ़लाइन बदलें \| Private Toolkit (47) | 123 | Yes | Yes | Article, BreadcrumbList |
| `/hi/guides/create-and-scan-qr-codes-privately/` | निजी तौर पर QR कोड बनाएँ व स्कैन करें \| Private Toolkit (55) | 106 | Yes | Yes | Article, BreadcrumbList |
| `/hi/guides/hindi-ocr-pdf-and-images/` | स्कैन PDF व फ़ोटो से हिंदी text निकालें \| Private Toolkit (57) | 133 | Yes | Yes | Article, BreadcrumbList |
| `/hi/guides/` | PDF और फ़ोटो गाइड्स \| Private Toolkit (37) | 119 | Yes | Yes | BreadcrumbList |
| `/hi/guides/is-it-safe-to-use-online-pdf-tools/` | क्या Online PDF टूल सुरक्षित हैं? \| Private Toolkit (51) | 126 | Yes | Yes | Article, BreadcrumbList |
| `/hi/guides/join-pdfs-for-job-application/` | जॉब एप्लिकेशन के लिए PDF कैसे जोड़ें \| Private Toolkit (54) | 126 | Yes | Yes | Article, BreadcrumbList |
| `/hi/guides/marathi-ocr-pdf-and-images/` | स्कैन PDF व फ़ोटो से मराठी text निकालें \| Private Toolkit (57) | 122 | Yes | Yes | Article, BreadcrumbList |
| `/hi/guides/merge-pdfs-without-uploading/` | बिना अपलोड किए PDF कैसे जोड़ें \| Private Toolkit (48) | 122 | Yes | Yes | Article, BreadcrumbList |
| `/hi/guides/reduce-pdf-under-200kb/` | PDF का साइज़ 200 KB से कम कैसे करें \| Private Toolkit (53) | 114 | Yes | Yes | Article, BreadcrumbList |
| `/hi/guides/reduce-photo-size-to-50kb/` | फ़ोटो का साइज़ 50 KB से कम कैसे करें \| Private Toolkit (54) | 127 | Yes | Yes | Article, BreadcrumbList |
| `/hi/guides/remove-background-from-photo/` | फ़ोटो का बैकग्राउंड लोकल हटाएँ \| Private Toolkit (48) | 126 | Yes | Yes | Article, BreadcrumbList |
| `/hi/guides/remove-photo-location-gps/` | फ़ोटो की GPS लोकेशन कैसे हटाएँ \| Private Toolkit (48) | 120 | Yes | Yes | Article, BreadcrumbList |
| `/hi/guides/resize-signature-image-exam-forms/` | एग्जाम फॉर्म के लिए साइन रीसाइज़ करें \| Private Toolkit (55) | 130 | Yes | Yes | Article, BreadcrumbList |
| `/hi/image/blur/` | फ़ोटो ब्लर या ब्लैकआउट करें \| Private Toolkit (45) | 137 | Yes | Yes | WebApplication, BreadcrumbList |
| `/hi/image/compress/` | फ़ोटो छोटा करें – साइज़ कम करें \| Private Toolkit (49) | 120 | Yes | Yes | WebApplication, BreadcrumbList |
| `/hi/image/convert/` | फ़ोटो फ़ॉर्मेट बदलें (JPG, PNG) \| Private Toolkit (49) | 120 | Yes | Yes | WebApplication, BreadcrumbList |
| `/hi/image/editor/` | फ़ोटो क्रॉप और एडिट करें \| Private Toolkit (42) | 124 | Yes | Yes | WebApplication, BreadcrumbList |
| `/hi/image/favicon/` | फ़ेविकॉन जनरेटर (PNG व ZIP) \| Private Toolkit (45) | 132 | Yes | Yes | WebApplication, BreadcrumbList |
| `/hi/image/heic-converter/` | HEIC, AVIF और SVG से JPG/PNG \| Private Toolkit (46) | 123 | Yes | Yes | WebApplication, BreadcrumbList |
| `/hi/image/hindi-ocr/` | हिंदी फ़ोटो से text निकालें (OCR) \| Private Toolkit (51) | 135 | Yes | Yes | WebApplication, BreadcrumbList |
| `/hi/image/id-card-merger/` | ID कार्ड मर्जर (आगे-पीछे A4) \| Private Toolkit (46) | 129 | Yes | Yes | WebApplication, BreadcrumbList |
| `/hi/image/` | फ़ोटो टूल्स – छोटा, रीसाइज़ व एडिट \| Private Toolkit (52) | 117 | Yes | Yes | CollectionPage, ItemList |
| `/hi/image/marathi-ocr/` | मराठी फ़ोटो से text निकालें (OCR) \| Private Toolkit (51) | 135 | Yes | Yes | WebApplication, BreadcrumbList |
| `/hi/image/metadata/` | फ़ोटो की location और EXIF हटाएँ \| Private Toolkit (49) | 127 | Yes | Yes | WebApplication, BreadcrumbList |
| `/hi/image/ocr/` | फ़ोटो से text निकालें (OCR) \| Private Toolkit (45) | 130 | Yes | Yes | WebApplication, BreadcrumbList |
| `/hi/image/passport-photo-sheet/` | पासपोर्ट फ़ोटो शीट मेकर (300 DPI) \| Private Toolkit (51) | 132 | Yes | Yes | WebApplication, BreadcrumbList |
| `/hi/image/remove-background/` | फ़ोटो का बैकग्राउंड हटाएँ – PNG \| Private Toolkit (49) | 118 | Yes | Yes | WebApplication, BreadcrumbList |
| `/hi/image/resize/` | फ़ोटो का साइज़ बदलें (Resize) \| Private Toolkit (47) | 126 | Yes | Yes | WebApplication, BreadcrumbList |
| `/hi/image/screenshot-splitter/` | स्क्रीनशॉट स्प्लिटर (ZIP/PDF) \| Private Toolkit (47) | 137 | Yes | Yes | WebApplication, BreadcrumbList |
| `/hi/image/watermark/` | फ़ोटो पर वॉटरमार्क (Text व लोगो) \| Private Toolkit (50) | 134 | Yes | Yes | WebApplication, BreadcrumbList |
| `/hi/` | Private Toolkit – फ़्री, बिना अपलोड PDF और फ़ोटो टूल्स (54) | 130 | Yes | Yes | WebSite, SoftwareApplication |
| `/hi/pdf/bookmarks/` | PDF बुकमार्क (Outline) बदलें \| Private Toolkit (46) | 125 | Yes | Yes | WebApplication, BreadcrumbList |
| `/hi/pdf/compare/` | दो PDF की तुलना करें (Compare) \| Private Toolkit (48) | 123 | Yes | Yes | WebApplication, BreadcrumbList |
| `/hi/pdf/compress/` | PDF छोटा करें – साइज़ कम करें \| Private Toolkit (47) | 124 | Yes | Yes | WebApplication, BreadcrumbList |
| `/hi/pdf/crop/` | PDF क्रॉप करें – मार्जिन काटें \| Private Toolkit (48) | 129 | Yes | Yes | WebApplication, BreadcrumbList |
| `/hi/pdf/delete-pages/` | PDF पेज हटाएँ – फ़ालतू पेज निकालें \| Private Toolkit (52) | 130 | Yes | Yes | WebApplication, BreadcrumbList |
| `/hi/pdf/duplicate-pages/` | PDF पेज कॉपी (Duplicate) करें \| Private Toolkit (47) | 120 | Yes | Yes | WebApplication, BreadcrumbList |
| `/hi/pdf/editor/` | PDF पेज एडिटर – हटाएँ, घुमाएँ \| Private Toolkit (47) | 131 | Yes | Yes | WebApplication, BreadcrumbList |
| `/hi/pdf/extract/` | PDF से पेज निकालें (Extract) \| Private Toolkit (46) | 127 | Yes | Yes | WebApplication, BreadcrumbList |
| `/hi/pdf/hindi-ocr/` | हिंदी PDF OCR – स्कैन PDF से text \| Private Toolkit (51) | 133 | Yes | Yes | WebApplication, BreadcrumbList |
| `/hi/pdf/images-to-pdf/` | फ़ोटो से PDF बनाएँ (JPG, PNG) \| Private Toolkit (47) | 121 | Yes | Yes | WebApplication, BreadcrumbList |
| `/hi/pdf/` | PDF टूल्स – मर्ज, स्प्लिट, लॉक और OCR \| Private Toolkit (55) | 125 | Yes | Yes | CollectionPage, ItemList |
| `/hi/pdf/lock/` | PDF लॉक करें – पासवर्ड लगाएँ \| Private Toolkit (46) | 135 | Yes | Yes | WebApplication, BreadcrumbList |
| `/hi/pdf/marathi-ocr/` | मराठी PDF OCR – स्कैन PDF से text \| Private Toolkit (51) | 133 | Yes | Yes | WebApplication, BreadcrumbList |
| `/hi/pdf/merge/` | PDF मर्ज करें – कई PDF जोड़ें \| Private Toolkit (47) | 131 | Yes | Yes | WebApplication, BreadcrumbList |
| `/hi/pdf/metadata/` | PDF जानकारी देखें व हटाएँ \| Private Toolkit (43) | 127 | Yes | Yes | WebApplication, BreadcrumbList |
| `/hi/pdf/ocr/` | स्कैन PDF से text (OCR) \| Private Toolkit (41) | 123 | Yes | Yes | WebApplication, BreadcrumbList |
| `/hi/pdf/page-tools/` | PDF में खाली पेज व साइज़ बदलें \| Private Toolkit (48) | 122 | Yes | Yes | WebApplication, BreadcrumbList |
| `/hi/pdf/redact/` | PDF रिडैक्ट करें – काला बॉक्स \| Private Toolkit (47) | 121 | Yes | Yes | WebApplication, BreadcrumbList |
| `/hi/pdf/reorder/` | PDF पेज का क्रम बदलें \| Private Toolkit (39) | 123 | Yes | Yes | WebApplication, BreadcrumbList |
| `/hi/pdf/reverse/` | PDF पेज उल्टा (Reverse) करें \| Private Toolkit (46) | 123 | Yes | Yes | WebApplication, BreadcrumbList |
| `/hi/pdf/rotate/` | PDF घुमाएँ – पेज सीधा करें \| Private Toolkit (44) | 121 | Yes | Yes | WebApplication, BreadcrumbList |
| `/hi/pdf/sign/` | PDF पर साइन करें – डिजिटल हस्ताक्षर \| Private Toolkit (53) | 119 | Yes | Yes | WebApplication, BreadcrumbList |
| `/hi/pdf/split/` | PDF स्प्लिट करें – पेज अलग करें \| Private Toolkit (49) | 114 | Yes | Yes | WebApplication, BreadcrumbList |
| `/hi/pdf/text-to-pdf/` | Text से PDF बनाएँ (.txt) \| Private Toolkit (42) | 121 | Yes | Yes | WebApplication, BreadcrumbList |
| `/hi/pdf/to-images/` | PDF से JPG, PNG फ़ोटो बनाएँ \| Private Toolkit (45) | 118 | Yes | Yes | WebApplication, BreadcrumbList |
| `/hi/pdf/to-text/` | PDF से text निकालें (.txt) \| Private Toolkit (44) | 124 | Yes | Yes | WebApplication, BreadcrumbList |
| `/hi/pdf/unlock/` | PDF अनलॉक करें – पासवर्ड हटाएँ \| Private Toolkit (48) | 141 | Yes | Yes | WebApplication, BreadcrumbList |
| `/hi/pdf/watermark/` | PDF वॉटरमार्क और पेज नंबर जोड़ें \| Private Toolkit (50) | 130 | Yes | Yes | WebApplication, BreadcrumbList |
| `/hi/privacy/` | प्राइवेसी और सीमाएँ \| Private Toolkit (37) | 146 | Yes | Yes | WebPage |
| `/hi/private/clean-url/` | लिंक साफ़ करें (Tracking हटाएँ) \| Private Toolkit (49) | 140 | Yes | Yes | WebApplication, BreadcrumbList |
| `/hi/private/email-header/` | ईमेल हेडर जाँच टूल (.eml) \| Private Toolkit (43) | 141 | Yes | Yes | WebApplication, BreadcrumbList |
| `/hi/private/` | प्राइवेसी टूल्स – पासवर्ड व File लॉक \| Private Toolkit (54) | 122 | Yes | Yes | CollectionPage, ItemList |
| `/hi/private/lock-file/` | फ़ाइल व टेक्स्ट लॉक (AES-256) \| Private Toolkit (47) | 134 | Yes | Yes | WebApplication, BreadcrumbList |
| `/hi/private/password-generator/` | पासवर्ड व पासफ़्रेज़ जनरेटर \| Private Toolkit (45) | 136 | Yes | Yes | WebApplication, BreadcrumbList |
| `/hi/private/sha256/` | SHA-256 हैश व दो फ़ाइल तुलना \| Private Toolkit (46) | 140 | Yes | Yes | WebApplication, BreadcrumbList |
| `/hi/qr/barcode-generator/` | बारकोड जनरेटर (EAN/Code 128) \| Private Toolkit (46) | 120 | Yes | Yes | WebApplication, BreadcrumbList |
| `/hi/qr/contact-qr/` | कॉन्टैक्ट (vCard) QR कोड बनाएँ \| Private Toolkit (48) | 120 | Yes | Yes | WebApplication, BreadcrumbList |
| `/hi/qr/` | QR और बारकोड टूल्स – जनरेटर व स्कैनर \| Private Toolkit (54) | 117 | Yes | Yes | CollectionPage, ItemList |
| `/hi/qr/qr-generator/` | QR कोड बनाएँ – फ़्री PNG \| Private Toolkit (42) | 115 | Yes | Yes | WebApplication, BreadcrumbList |
| `/hi/qr/qr-reader/` | QR कोड रीडर व स्कैनर – फ़्री \| Private Toolkit (46) | 142 | Yes | Yes | WebApplication, BreadcrumbList |
| `/hi/qr/upi-qr/` | UPI QR कोड बनाएँ – फ़्री PNG \| Private Toolkit (46) | 132 | Yes | Yes | WebApplication, BreadcrumbList |
| `/hi/qr/wifi-qr/` | Wi-Fi QR कोड बनाएँ – फ़्री \| Private Toolkit (44) | 120 | Yes | Yes | WebApplication, BreadcrumbList |
| `/hi/utilities/age-calculator/` | उम्र कैलकुलेटर (साल, महीने, दिन) \| Private Toolkit (50) | 131 | Yes | Yes | WebApplication, BreadcrumbList |
| `/hi/utilities/diff-checker/` | Text तुलना टूल (Diff Checker) \| Private Toolkit (47) | 134 | Yes | Yes | WebApplication, BreadcrumbList |
| `/hi/utilities/` | अन्य टूल्स – ZIP, शब्द व उम्र गिनती \| Private Toolkit (53) | 123 | Yes | Yes | CollectionPage, ItemList |
| `/hi/utilities/word-counter/` | शब्द और अक्षर गिनें (Word Counter) \| Private Toolkit (52) | 127 | Yes | Yes | WebApplication, BreadcrumbList |
| `/hi/utilities/zip-editor/` | ZIP ऑनलाइन एडिट करें – बिना खोले \| Private Toolkit (50) | 142 | Yes | Yes | WebApplication, BreadcrumbList |
| `/hi/utilities/zip/` | ZIP file बनाएँ और खोलें \| Private Toolkit (41) | 120 | Yes | Yes | WebApplication, BreadcrumbList |
| `/image/blur/` | Blur & Black Out Image - No Upload \| Private Toolkit (52) | 147 | Yes | Yes | WebApplication, BreadcrumbList |
| `/image/compress/` | Compress Image Online - Free, No Upload \| Private Toolkit (57) | 117 | Yes | Yes | WebApplication, BreadcrumbList |
| `/image/convert/` | Convert Image Online - Free, No Upload \| Private Toolkit (56) | 120 | Yes | Yes | WebApplication, BreadcrumbList |
| `/image/editor/` | Crop & Edit Image Online - Free, No Upload \| Private Toolkit (60) | 137 | Yes | Yes | WebApplication, BreadcrumbList |
| `/image/favicon/` | Favicon Generator (PNG & ZIP) \| Private Toolkit (47) | 143 | Yes | Yes | WebApplication, BreadcrumbList |
| `/image/heic-converter/` | HEIC, AVIF & SVG to JPG/PNG \| Private Toolkit (45) | 144 | Yes | Yes | WebApplication, BreadcrumbList |
| `/image/hindi-ocr/` | Hindi Image OCR (हिन्दी) \| Private Toolkit (42) | 143 | Yes | Yes | WebApplication, BreadcrumbList |
| `/image/id-card-merger/` | ID Card Front & Back Merger \| Private Toolkit (45) | 149 | Yes | Yes | WebApplication, BreadcrumbList |
| `/image/` | Image Tools Online - Free, No Upload \| Private Toolkit (54) | 148 | Yes | Yes | CollectionPage, ItemList |
| `/image/marathi-ocr/` | Marathi Image OCR (मराठी) \| Private Toolkit (43) | 145 | Yes | Yes | WebApplication, BreadcrumbList |
| `/image/metadata/` | Remove Photo GPS & EXIF Data - Free \| Private Toolkit (53) | 117 | Yes | Yes | WebApplication, BreadcrumbList |
| `/image/ocr/` | Image to Text (English OCR) - Free \| Private Toolkit (52) | 148 | Yes | Yes | WebApplication, BreadcrumbList |
| `/image/passport-photo-sheet/` | Passport Photo Sheet Maker \| Private Toolkit (44) | 144 | Yes | Yes | WebApplication, BreadcrumbList |
| `/image/remove-background/` | Remove Portrait Background \| Private Toolkit (44) | 152 | Yes | Yes | WebApplication, BreadcrumbList |
| `/image/resize/` | Resize Image Online - Free, No Upload \| Private Toolkit (55) | 129 | Yes | Yes | WebApplication, BreadcrumbList |
| `/image/screenshot-splitter/` | Screenshot Splitter (ZIP/PDF) \| Private Toolkit (47) | 152 | Yes | Yes | WebApplication, BreadcrumbList |
| `/image/watermark/` | Watermark Image (Text & Logo) \| Private Toolkit (47) | 138 | Yes | Yes | WebApplication, BreadcrumbList |
| `/` | Private Toolkit – Free, No-Upload PDF & Image Tools (51) | 123 | Yes | Yes | WebSite, SoftwareApplication |
| `/mr/about/` | आमच्याबद्दल \| Private Toolkit (29) | 131 | Yes | Yes | AboutPage |
| `/mr/convert/` | फाइल्स कन्व्हर्ट – PDF, Word व फोटो \| Private Toolkit (53) | 116 | Yes | Yes | CollectionPage, ItemList |
| `/mr/convert/markdown-to-pdf/` | Markdown मधून PDF (.md) \| Private Toolkit (41) | 131 | Yes | Yes | WebApplication, BreadcrumbList |
| `/mr/convert/pdf-to-word/` | PDF मधून Word बनवा (.docx) \| Private Toolkit (44) | 121 | Yes | Yes | WebApplication, BreadcrumbList |
| `/mr/convert/word-to-pdf/` | Word मधून PDF बनवा (.docx) \| Private Toolkit (44) | 117 | Yes | Yes | WebApplication, BreadcrumbList |
| `/mr/developer/base64/` | Base64 एनकोड आणि डिकोड \| Private Toolkit (40) | 116 | Yes | Yes | WebApplication, BreadcrumbList |
| `/mr/developer/csv-json/` | CSV ↔ JSON कन्व्हर्टर टूल \| Private Toolkit (43) | 129 | Yes | Yes | WebApplication, BreadcrumbList |
| `/mr/developer/` | डेव्हलपर टूल्स – JSON, JWT व Base64 \| Private Toolkit (53) | 111 | Yes | Yes | CollectionPage, ItemList |
| `/mr/developer/json-formatter/` | JSON फॉरमॅट आणि तपासणी टूल \| Private Toolkit (44) | 118 | Yes | Yes | WebApplication, BreadcrumbList |
| `/mr/developer/jwt-decoder/` | JWT डिकोडर (IST आणि UTC) \| Private Toolkit (42) | 134 | Yes | Yes | WebApplication, BreadcrumbList |
| `/mr/developer/timestamp-converter/` | Unix टाइमस्टॅम्प कन्व्हर्टर \| Private Toolkit (45) | 116 | Yes | Yes | WebApplication, BreadcrumbList |
| `/mr/developer/uuid-ulid/` | UUID v4 व ULID जनरेटर \| Private Toolkit (39) | 121 | Yes | Yes | WebApplication, BreadcrumbList |
| `/mr/guides/compress-pdf-privately/` | PDF अपलोड न करता लहान करा \| Private Toolkit (43) | 133 | Yes | Yes | Article, BreadcrumbList |
| `/mr/guides/convert-word-to-pdf-offline/` | Word चे PDF मध्ये ऑफलाइन रूपांतर \| Private Toolkit (50) | 116 | Yes | Yes | Article, BreadcrumbList |
| `/mr/guides/create-and-scan-qr-codes-privately/` | खाजगीपणे QR कोड बनवा व स्कॅन करा \| Private Toolkit (50) | 105 | Yes | Yes | Article, BreadcrumbList |
| `/mr/guides/hindi-ocr-pdf-and-images/` | स्कॅन PDF व फोटोतून हिंदी text काढा \| Private Toolkit (53) | 128 | Yes | Yes | Article, BreadcrumbList |
| `/mr/guides/` | PDF आणि फोटो गाइड्स \| Private Toolkit (37) | 106 | Yes | Yes | BreadcrumbList |
| `/mr/guides/is-it-safe-to-use-online-pdf-tools/` | Online PDF टूल सुरक्षित आहेत का? \| Private Toolkit (50) | 125 | Yes | Yes | Article, BreadcrumbList |
| `/mr/guides/join-pdfs-for-job-application/` | नोकरी अर्जासाठी PDF कशा जोडाव्यात \| Private Toolkit (51) | 127 | Yes | Yes | Article, BreadcrumbList |
| `/mr/guides/marathi-ocr-pdf-and-images/` | स्कॅन PDF व फोटोतून मराठी text काढा \| Private Toolkit (53) | 130 | Yes | Yes | Article, BreadcrumbList |
| `/mr/guides/merge-pdfs-without-uploading/` | अपलोड न करता PDF कशा जोडाव्यात \| Private Toolkit (48) | 126 | Yes | Yes | Article, BreadcrumbList |
| `/mr/guides/reduce-pdf-under-200kb/` | PDF चा साइज 200 KB पेक्षा कमी करा \| Private Toolkit (51) | 129 | Yes | Yes | Article, BreadcrumbList |
| `/mr/guides/reduce-photo-size-to-50kb/` | फोटोचा साइज 50 KB पेक्षा कमी करा \| Private Toolkit (50) | 128 | Yes | Yes | Article, BreadcrumbList |
| `/mr/guides/remove-background-from-photo/` | फोटोचा बॅकग्राउंड लोकल काढा \| Private Toolkit (45) | 128 | Yes | Yes | Article, BreadcrumbList |
| `/mr/guides/remove-photo-location-gps/` | फोटोची GPS लोकेशन कशी काढावी \| Private Toolkit (46) | 116 | Yes | Yes | Article, BreadcrumbList |
| `/mr/guides/resize-signature-image-exam-forms/` | परीक्षा फॉर्मसाठी सही रिसाइज करा \| Private Toolkit (50) | 126 | Yes | Yes | Article, BreadcrumbList |
| `/mr/image/blur/` | फोटो ब्लर किंवा ब्लॅकआउट करा \| Private Toolkit (46) | 125 | Yes | Yes | WebApplication, BreadcrumbList |
| `/mr/image/compress/` | फोटो साइज कमी करा – मोफत \| Private Toolkit (42) | 108 | Yes | Yes | WebApplication, BreadcrumbList |
| `/mr/image/convert/` | फोटो फॉरमॅट बदला (JPG, PNG) \| Private Toolkit (45) | 118 | Yes | Yes | WebApplication, BreadcrumbList |
| `/mr/image/editor/` | फोटो क्रॉप आणि एडिट करा \| Private Toolkit (41) | 125 | Yes | Yes | WebApplication, BreadcrumbList |
| `/mr/image/favicon/` | फेव्हिकॉन जनरेटर (PNG व ZIP) \| Private Toolkit (46) | 125 | Yes | Yes | WebApplication, BreadcrumbList |
| `/mr/image/heic-converter/` | HEIC, AVIF आणि SVG ते JPG/PNG \| Private Toolkit (47) | 116 | Yes | Yes | WebApplication, BreadcrumbList |
| `/mr/image/hindi-ocr/` | हिंदी फोटो OCR – text काढा \| Private Toolkit (44) | 126 | Yes | Yes | WebApplication, BreadcrumbList |
| `/mr/image/id-card-merger/` | ID कार्ड मर्जर (दोन्ही बाजू A4) \| Private Toolkit (49) | 134 | Yes | Yes | WebApplication, BreadcrumbList |
| `/mr/image/` | फोटो टूल्स – लहान, रिसाइज व एडिट \| Private Toolkit (50) | 115 | Yes | Yes | CollectionPage, ItemList |
| `/mr/image/marathi-ocr/` | मराठी फोटो OCR – text काढा \| Private Toolkit (44) | 126 | Yes | Yes | WebApplication, BreadcrumbList |
| `/mr/image/metadata/` | फोटोची location आणि EXIF काढा \| Private Toolkit (47) | 116 | Yes | Yes | WebApplication, BreadcrumbList |
| `/mr/image/ocr/` | फोटोमधून text काढा (OCR) \| Private Toolkit (42) | 128 | Yes | Yes | WebApplication, BreadcrumbList |
| `/mr/image/passport-photo-sheet/` | पासपोर्ट फोटो शीट मेकर (300 DPI) \| Private Toolkit (50) | 141 | Yes | Yes | WebApplication, BreadcrumbList |
| `/mr/image/remove-background/` | फोटोचा बॅकग्राउंड काढा – PNG \| Private Toolkit (46) | 119 | Yes | Yes | WebApplication, BreadcrumbList |
| `/mr/image/resize/` | फोटोचा आकार बदला (Resize) \| Private Toolkit (43) | 124 | Yes | Yes | WebApplication, BreadcrumbList |
| `/mr/image/screenshot-splitter/` | स्क्रीनशॉट स्प्लिटर (ZIP/PDF) \| Private Toolkit (47) | 135 | Yes | Yes | WebApplication, BreadcrumbList |
| `/mr/image/watermark/` | फोटोवर वॉटरमार्क (Text व लोगो) \| Private Toolkit (48) | 134 | Yes | Yes | WebApplication, BreadcrumbList |
| `/mr/` | Private Toolkit – मोफत, अपलोडशिवाय PDF आणि फोटो टूल्स (53) | 124 | Yes | Yes | WebSite, SoftwareApplication |
| `/mr/pdf/bookmarks/` | PDF बुकमार्क (Outline) बदला \| Private Toolkit (45) | 122 | Yes | Yes | WebApplication, BreadcrumbList |
| `/mr/pdf/compare/` | दोन PDF ची तुलना करा (Compare) \| Private Toolkit (48) | 123 | Yes | Yes | WebApplication, BreadcrumbList |
| `/mr/pdf/compress/` | PDF साइज कमी करा – मोफत \| Private Toolkit (41) | 124 | Yes | Yes | WebApplication, BreadcrumbList |
| `/mr/pdf/crop/` | PDF क्रॉप करा – मार्जिन कापा \| Private Toolkit (46) | 120 | Yes | Yes | WebApplication, BreadcrumbList |
| `/mr/pdf/delete-pages/` | PDF ची पानं काढा – नको असलेली पानं \| Private Toolkit (52) | 132 | Yes | Yes | WebApplication, BreadcrumbList |
| `/mr/pdf/duplicate-pages/` | PDF पानं कॉपी (Duplicate) करा \| Private Toolkit (47) | 122 | Yes | Yes | WebApplication, BreadcrumbList |
| `/mr/pdf/editor/` | PDF पान एडिटर – काढा, फिरवा \| Private Toolkit (45) | 125 | Yes | Yes | WebApplication, BreadcrumbList |
| `/mr/pdf/extract/` | PDF मधून पानं काढा (Extract) \| Private Toolkit (46) | 131 | Yes | Yes | WebApplication, BreadcrumbList |
| `/mr/pdf/hindi-ocr/` | हिंदी PDF OCR – स्कॅन PDF मधून text \| Private Toolkit (53) | 130 | Yes | Yes | WebApplication, BreadcrumbList |
| `/mr/pdf/images-to-pdf/` | फोटोमधून PDF बनवा (JPG, PNG) \| Private Toolkit (46) | 125 | Yes | Yes | WebApplication, BreadcrumbList |
| `/mr/pdf/` | PDF टूल्स – जोडा, वेगळी व लॉक करा \| Private Toolkit (51) | 121 | Yes | Yes | CollectionPage, ItemList |
| `/mr/pdf/lock/` | PDF लॉक करा – पासवर्ड लावा \| Private Toolkit (44) | 134 | Yes | Yes | WebApplication, BreadcrumbList |
| `/mr/pdf/marathi-ocr/` | मराठी PDF OCR – स्कॅन PDF मधून text \| Private Toolkit (53) | 130 | Yes | Yes | WebApplication, BreadcrumbList |
| `/mr/pdf/merge/` | PDF जोडा – अनेक PDF एकत्र करा \| Private Toolkit (47) | 130 | Yes | Yes | WebApplication, BreadcrumbList |
| `/mr/pdf/metadata/` | PDF माहिती पहा आणि काढा \| Private Toolkit (41) | 117 | Yes | Yes | WebApplication, BreadcrumbList |
| `/mr/pdf/ocr/` | स्कॅन PDF मधून text (OCR) \| Private Toolkit (43) | 128 | Yes | Yes | WebApplication, BreadcrumbList |
| `/mr/pdf/page-tools/` | PDF मध्ये रिकामी पानं व साइज बदला \| Private Toolkit (51) | 120 | Yes | Yes | WebApplication, BreadcrumbList |
| `/mr/pdf/redact/` | PDF रिडॅक्ट करा – काळा बॉक्स \| Private Toolkit (46) | 129 | Yes | Yes | WebApplication, BreadcrumbList |
| `/mr/pdf/reorder/` | PDF पानांचा क्रम बदला \| Private Toolkit (39) | 128 | Yes | Yes | WebApplication, BreadcrumbList |
| `/mr/pdf/reverse/` | PDF पानं उलटी (Reverse) करा \| Private Toolkit (45) | 112 | Yes | Yes | WebApplication, BreadcrumbList |
| `/mr/pdf/rotate/` | PDF फिरवा – पानं सरळ करा \| Private Toolkit (42) | 122 | Yes | Yes | WebApplication, BreadcrumbList |
| `/mr/pdf/sign/` | PDF वर सही करा – स्वाक्षरी जोडा \| Private Toolkit (49) | 127 | Yes | Yes | WebApplication, BreadcrumbList |
| `/mr/pdf/split/` | PDF वेगळी करा – पानं वेगळी करा \| Private Toolkit (48) | 127 | Yes | Yes | WebApplication, BreadcrumbList |
| `/mr/pdf/text-to-pdf/` | Text मधून PDF बनवा (.txt) \| Private Toolkit (43) | 127 | Yes | Yes | WebApplication, BreadcrumbList |
| `/mr/pdf/to-images/` | PDF मधून JPG, PNG फोटो बनवा \| Private Toolkit (45) | 127 | Yes | Yes | WebApplication, BreadcrumbList |
| `/mr/pdf/to-text/` | PDF मधून text काढा (.txt) \| Private Toolkit (43) | 116 | Yes | Yes | WebApplication, BreadcrumbList |
| `/mr/pdf/unlock/` | PDF अनलॉक करा – पासवर्ड काढा \| Private Toolkit (46) | 131 | Yes | Yes | WebApplication, BreadcrumbList |
| `/mr/pdf/watermark/` | PDF वर वॉटरमार्क आणि पान क्रमांक \| Private Toolkit (50) | 122 | Yes | Yes | WebApplication, BreadcrumbList |
| `/mr/privacy/` | प्रायव्हसी आणि मर्यादा \| Private Toolkit (40) | 142 | Yes | Yes | WebPage |
| `/mr/private/clean-url/` | लिंक स्वच्छ करा (Tracking काढा) \| Private Toolkit (49) | 135 | Yes | Yes | WebApplication, BreadcrumbList |
| `/mr/private/email-header/` | ईमेल हेडर तपासणी टूल (.eml) \| Private Toolkit (45) | 147 | Yes | Yes | WebApplication, BreadcrumbList |
| `/mr/private/` | प्रायव्हसी टूल्स – पासवर्ड व File लॉक \| Private Toolkit (55) | 116 | Yes | Yes | CollectionPage, ItemList |
| `/mr/private/lock-file/` | फाइल व मजकूर लॉक (AES-256) \| Private Toolkit (44) | 139 | Yes | Yes | WebApplication, BreadcrumbList |
| `/mr/private/password-generator/` | पासवर्ड व पासफ्रेज जनरेटर \| Private Toolkit (43) | 135 | Yes | Yes | WebApplication, BreadcrumbList |
| `/mr/private/sha256/` | SHA-256 हॅश व दोन फाइल तुलना \| Private Toolkit (46) | 135 | Yes | Yes | WebApplication, BreadcrumbList |
| `/mr/qr/barcode-generator/` | बारकोड जनरेटर (EAN/Code 128) \| Private Toolkit (46) | 120 | Yes | Yes | WebApplication, BreadcrumbList |
| `/mr/qr/contact-qr/` | कॉन्टॅक्ट (vCard) QR कोड बनवा \| Private Toolkit (47) | 121 | Yes | Yes | WebApplication, BreadcrumbList |
| `/mr/qr/` | QR आणि बारकोड टूल्स – जनरेटर व रीडर \| Private Toolkit (53) | 109 | Yes | Yes | CollectionPage, ItemList |
| `/mr/qr/qr-generator/` | QR कोड बनवा – मोफत PNG \| Private Toolkit (40) | 119 | Yes | Yes | WebApplication, BreadcrumbList |
| `/mr/qr/qr-reader/` | QR कोड रीडर आणि स्कॅनर – मोफत \| Private Toolkit (47) | 145 | Yes | Yes | WebApplication, BreadcrumbList |
| `/mr/qr/upi-qr/` | UPI QR कोड बनवा – मोफत PNG \| Private Toolkit (44) | 138 | Yes | Yes | WebApplication, BreadcrumbList |
| `/mr/qr/wifi-qr/` | Wi-Fi QR कोड बनवा – मोफत \| Private Toolkit (42) | 122 | Yes | Yes | WebApplication, BreadcrumbList |
| `/mr/utilities/age-calculator/` | वय मोजणी टूल (वर्षे, महिने, दिवस) \| Private Toolkit (51) | 135 | Yes | Yes | WebApplication, BreadcrumbList |
| `/mr/utilities/diff-checker/` | Text तुलना टूल (Diff Checker) \| Private Toolkit (47) | 122 | Yes | Yes | WebApplication, BreadcrumbList |
| `/mr/utilities/` | इतर टूल्स – ZIP, शब्द व वय मोजणी \| Private Toolkit (50) | 117 | Yes | Yes | CollectionPage, ItemList |
| `/mr/utilities/word-counter/` | शब्द आणि अक्षर मोजा (Word Counter) \| Private Toolkit (52) | 126 | Yes | Yes | WebApplication, BreadcrumbList |
| `/mr/utilities/zip-editor/` | ZIP ऑनलाइन एडिट करा – न काढता \| Private Toolkit (47) | 131 | Yes | Yes | WebApplication, BreadcrumbList |
| `/mr/utilities/zip/` | ZIP file बनवा आणि उघडा \| Private Toolkit (40) | 127 | Yes | Yes | WebApplication, BreadcrumbList |
| `/pdf/bookmarks/` | PDF Bookmarks Editor Offline \| Private Toolkit (46) | 147 | Yes | Yes | WebApplication, BreadcrumbList |
| `/pdf/compare/` | Compare Two PDFs Offline \| Private Toolkit (42) | 133 | Yes | Yes | WebApplication, BreadcrumbList |
| `/pdf/compress/` | Compress PDF Online - Free, No Upload \| Private Toolkit (55) | 128 | Yes | Yes | WebApplication, BreadcrumbList |
| `/pdf/crop/` | Crop PDF Pages Online - Free, No Upload \| Private Toolkit (57) | 151 | Yes | Yes | WebApplication, BreadcrumbList |
| `/pdf/delete-pages/` | Delete PDF Pages Online - Free, No Upload \| Private Toolkit (59) | 124 | Yes | Yes | WebApplication, BreadcrumbList |
| `/pdf/duplicate-pages/` | Duplicate PDF Pages - Free, No Upload \| Private Toolkit (55) | 121 | Yes | Yes | WebApplication, BreadcrumbList |
| `/pdf/editor/` | PDF Page Editor Online - Free, No Upload \| Private Toolkit (58) | 120 | Yes | Yes | WebApplication, BreadcrumbList |
| `/pdf/extract/` | Extract PDF Pages Online - Free, No Upload \| Private Toolkit (60) | 127 | Yes | Yes | WebApplication, BreadcrumbList |
| `/pdf/hindi-ocr/` | Hindi PDF OCR (हिन्दी) \| Private Toolkit (40) | 160 | Yes | Yes | WebApplication, BreadcrumbList |
| `/pdf/images-to-pdf/` | Images to PDF Online - Free, No Upload \| Private Toolkit (56) | 151 | Yes | Yes | WebApplication, BreadcrumbList |
| `/pdf/` | PDF Tools Online - Free, No Upload \| Private Toolkit (52) | 149 | Yes | Yes | CollectionPage, ItemList |
| `/pdf/lock/` | Lock PDF - Add Password Protection \| Private Toolkit (52) | 152 | Yes | Yes | WebApplication, BreadcrumbList |
| `/pdf/marathi-ocr/` | Marathi PDF OCR (मराठी) \| Private Toolkit (41) | 149 | Yes | Yes | WebApplication, BreadcrumbList |
| `/pdf/merge/` | Merge PDF Online - Free, No Upload \| Private Toolkit (52) | 141 | Yes | Yes | WebApplication, BreadcrumbList |
| `/pdf/metadata/` | PDF Metadata Viewer & Remover \| Private Toolkit (47) | 147 | Yes | Yes | WebApplication, BreadcrumbList |
| `/pdf/ocr/` | Scanned PDF to Text (English OCR) \| Private Toolkit (51) | 159 | Yes | Yes | WebApplication, BreadcrumbList |
| `/pdf/page-tools/` | Add Blank Pages & Resize PDF \| Private Toolkit (46) | 121 | Yes | Yes | WebApplication, BreadcrumbList |
| `/pdf/redact/` | Redact PDF Permanently - No Upload \| Private Toolkit (52) | 145 | Yes | Yes | WebApplication, BreadcrumbList |
| `/pdf/reorder/` | Reorder PDF Pages Online - Free, No Upload \| Private Toolkit (60) | 126 | Yes | Yes | WebApplication, BreadcrumbList |
| `/pdf/reverse/` | Reverse PDF Pages Online - Free, No Upload \| Private Toolkit (60) | 140 | Yes | Yes | WebApplication, BreadcrumbList |
| `/pdf/rotate/` | Rotate PDF Pages Online - Free, No Upload \| Private Toolkit (59) | 150 | Yes | Yes | WebApplication, BreadcrumbList |
| `/pdf/sign/` | Sign PDF Online - Free, No Upload \| Private Toolkit (51) | 141 | Yes | Yes | WebApplication, BreadcrumbList |
| `/pdf/split/` | Split PDF Online - Free, No Upload \| Private Toolkit (52) | 114 | Yes | Yes | WebApplication, BreadcrumbList |
| `/pdf/text-to-pdf/` | Text to PDF Online - Free, No Upload \| Private Toolkit (54) | 121 | Yes | Yes | WebApplication, BreadcrumbList |
| `/pdf/to-images/` | PDF to Images Online - Free, No Upload \| Private Toolkit (56) | 148 | Yes | Yes | WebApplication, BreadcrumbList |
| `/pdf/to-text/` | PDF to Text Online - Free, No Upload \| Private Toolkit (54) | 150 | Yes | Yes | WebApplication, BreadcrumbList |
| `/pdf/unlock/` | Unlock PDF - Remove Password \| Private Toolkit (46) | 146 | Yes | Yes | WebApplication, BreadcrumbList |
| `/pdf/watermark/` | Watermark & Number PDF - No Upload \| Private Toolkit (52) | 102 | Yes | Yes | WebApplication, BreadcrumbList |
| `/privacy/` | Privacy & Limits \| Private Toolkit (34) | 125 | Yes | Yes | WebPage |
| `/private/clean-url/` | Clean URL – Remove Tracking \| Private Toolkit (45) | 141 | Yes | Yes | WebApplication, BreadcrumbList |
| `/private/email-header/` | Email Header Analyser \| Private Toolkit (39) | 154 | Yes | Yes | WebApplication, BreadcrumbList |
| `/private/` | Privacy Tools – File Locker & Passwords \| Private Toolkit (57) | 141 | Yes | Yes | CollectionPage, ItemList |
| `/private/lock-file/` | Lock Files & Encrypt Text (AES-256) \| Private Toolkit (53) | 140 | Yes | Yes | WebApplication, BreadcrumbList |
| `/private/password-generator/` | Password & Passphrase Generator \| Private Toolkit (49) | 139 | Yes | Yes | WebApplication, BreadcrumbList |
| `/private/sha256/` | SHA-256 Hash & File Compare \| Private Toolkit (45) | 144 | Yes | Yes | WebApplication, BreadcrumbList |
| `/qr/barcode-generator/` | Barcode Generator (EAN/128) \| Private Toolkit (45) | 143 | Yes | Yes | WebApplication, BreadcrumbList |
| `/qr/contact-qr/` | Contact (vCard) QR Generator \| Private Toolkit (46) | 146 | Yes | Yes | WebApplication, BreadcrumbList |
| `/qr/` | QR Tools – Generator, UPI, Wi-Fi & Scanner \| Private Toolkit (60) | 150 | Yes | Yes | CollectionPage, ItemList |
| `/qr/qr-generator/` | QR Code Generator Online - Free, No Upload \| Private Toolkit (60) | 142 | Yes | Yes | WebApplication, BreadcrumbList |
| `/qr/qr-reader/` | QR Code Reader & Scanner - Free \| Private Toolkit (49) | 142 | Yes | Yes | WebApplication, BreadcrumbList |
| `/qr/upi-qr/` | UPI QR Code Generator - No Upload \| Private Toolkit (51) | 138 | Yes | Yes | WebApplication, BreadcrumbList |
| `/qr/wifi-qr/` | Wi-Fi QR Code Generator - Free \| Private Toolkit (48) | 150 | Yes | Yes | WebApplication, BreadcrumbList |
| `/utilities/age-calculator/` | Age Calculator (Exact Age) \| Private Toolkit (44) | 142 | Yes | Yes | WebApplication, BreadcrumbList |
| `/utilities/diff-checker/` | Text Diff Checker (Line & Word Diff) \| Private Toolkit (54) | 155 | Yes | Yes | WebApplication, BreadcrumbList |
| `/utilities/` | More Tools – ZIP, Word Counter & Utilities \| Private Toolkit (60) | 146 | Yes | Yes | CollectionPage, ItemList |
| `/utilities/word-counter/` | Word & Character Counter \| Private Toolkit (42) | 146 | Yes | Yes | WebApplication, BreadcrumbList |
| `/utilities/zip-editor/` | Edit ZIP Online - No Upload \| Private Toolkit (45) | 147 | Yes | Yes | WebApplication, BreadcrumbList |
| `/utilities/zip/` | ZIP Creator & Extractor - No Upload \| Private Toolkit (53) | 144 | Yes | Yes | WebApplication, BreadcrumbList |

---

## 8. Outstanding Hand Tests (Cannot Be Verified in Node)

Automated unit tests, TypeScript checks, and static HTML prerender checks pass, but the following **manual browser & device tests** are still outstanding:

1. **DevTools Network & CSP (`PRIV-12`, `TEST-5`):** Load `/`, run OCR (EN/HI/MR), Remove Background, HEIC converter, PDF Lock/Unlock, and QR Reader in production preview; confirm 0 external requests, 0 CSP errors, and offline reload via Service Worker.
2. **Mobile layout & touch targets (`UI-1`, `UI-2`, `TEST-6`):** Verify **320 px** width (zero horizontal scroll, `>= 44 px` tap targets) in EN, HI, and MR, both **light and dark** themes, on Android Chrome and iOS Safari.
3. **Batch queues & dual downloads (Waves 1–5):** Test 1 file, 3–5 mixed files, >50 MB warning trigger, cancel mid-batch, per-file `PdfPasswordPrompt` (wrong & right passwords), corrupt files, **Download ZIP** extraction in OS file managers, and **Download all separately** staggered downloads on mobile & desktop browsers.
4. **Heavy WASM / Worker memory on phones (Wave 4):** Test batch OCR (>30 pages PDF, multi-image) and Remove Background (up to 20 images, 1024 px cap) on a real mid-range phone for memory stability and cancel cleanup.
5. **Wave 5 privacy & utility flows:**
   - `/private/lock-file`: lock/unlock 3 files in browser, wrong passphrase error per file, verify restored filenames.
   - `/private/sha256`: multi-file hash, download `checksums.sha256`, verify pasted list (Match / Different).
   - `/utilities/zip`: Extract tab (select subset, Save as new ZIP, Download selected separately, Send to a tool).
   - `/developer/base64` & `/developer/csv-json`: multi-file queues, per-file errors, ZIP/separate downloads.
   - `/qr/qr-reader`: multi-image scan, Copy all, `.txt`/`.csv` download, live camera scan, confirm links never auto-open.
   - `/pdf/rotate`: batch rotate all pages (90/180/270°), per-file password prompt, ZIP/separate downloads, and single interactive mode.
6. **Wave 6 additions:**
   - `/image/editor`: JPG/WebP export with reachable target size (confirm `q=…%`), tiny unreachable target (confirm honest warning), PNG hides target control, Quality mode unchanged.
   - `/qr/qr-generator` & `/qr/barcode-generator`: bulk mode up to 200 lines, duplicate URL/text collision-free filenames in ZIP & separate downloads, >200-line error, EAN-13 per-line check-digit errors & one-click fix, confirm `/qr/upi-qr` stays single-only.
7. **Translation review (`TR-2`):** Native-speaker review of the 29 draft files in `docs/translations/` before replacing the **431** English-fallback keys in `src/i18n/dicts/{hi,mr}/`.
