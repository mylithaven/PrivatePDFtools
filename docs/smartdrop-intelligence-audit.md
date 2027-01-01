# SmartDrop Intelligence Audit

**Date:** 2026-12-31  
**Scope:** Local file detection, tool ranking/matching, proactive hints, inline quick actions, search, and UX flow on `/smartdrop` (zero-upload, browser-memory-only model).  
**Status:** All P0 (1–6), P1 (7–13), and P2 steps 14–16 implemented; remaining P2 items (steps 17–19) open.

---

## 1. Executive Summary

SmartDrop already has a **strong, privacy-safe foundation** — noticeably smarter than a typical extension-based drop zone:
- Magic-byte inspection + ZIP/OOXML container sniffing (`src/lib/fileKinds.ts`, `src/lib/fileKindSignatures.ts`).
- Lazy, sequential, abortable content inspection for up to 20 files (`src/features/smartdrop/smartDropHints.ts`) detecting locked PDFs, scanned PDFs, GPS photos, HEIC images, >50 MB files, and exact SHA-256 duplicates.
- 8 inline quick actions (5 image, 3 PDF), ZIP tree inspection/extraction, and chained results without leaving `/smartdrop`.

However, SmartDrop's **ranking and decision layer is currently mostly blind to what detection already knows**:
1. It **throws away `subtype` and `extensionMatchesKind`** when matching tools (`src/lib/smartMatch.ts`).
2. It **does not recognize this app's own locked file format (`PTLOCK01`)**.
3. It **never re-ranks the `Popular` cards** when hints discover an urgent issue (e.g., locked PDF, GPS photo, HEIC photo).
4. It **only matches one active tab at a time**, missing cross-kind workflows and multi-file count rules (`minFiles: 2` is missing on both `inputMode: 'two'` tools).

**Overall current intelligence score:** **6.5 / 10** — *Strong local perception, basic static routing.*  
With the P0–P1 upgrades below (all 100% local, zero servers, zero ML downloads), it can realistically reach **9 / 10** while staying fast and memory-safe.

---

## 2. Current Capabilities (Verified in Code)

| Area | File(s) | What Works Well Today |
| --- | --- | --- |
| **File-type detection** | `src/lib/fileKinds.ts` (269 lines), `src/lib/fileKindSignatures.ts` (314 lines) | Reads first 16 bytes for PDF, PNG, JPG, GIF, WebP, BMP, AVIF, HEIC/HEIF, SVG, HTML, XML, MP3, AAC, FLAC, OGG, WAV, MIDI, AIFF, MKV/WebM, FLV, MPEG, ZIP; inspects ZIP entries for renamed `docx`/`xlsx`/`pptx`; detects BOM-prefixed UTF-8 text. |
| **Tool catalog & ranking** | `src/lib/smartMatch.ts` (217 lines), `src/routeMeta/` | 68 total tools, **55** accept files, **28** have `smartDropRank`. Filters out `text`-only tools and enforces `minFiles` (`/pdf/merge`). Groups into `Popular` (top 6), `Edit`, `Convert`, `Secure`, `Other`. |
| **Proactive local hints** | `src/features/smartdrop/smartDropHints.ts` (378 lines) | Sequential inspection (max 20 files) with `AbortSignal` and progressive `onPartialHints`. Flags: `locked-pdf`, `scanned-pdf` (checks first 3 pages), `gps-photo`, `heic-image`, `large-pdf`, `large-image`, `large-other`, and `duplicate-files` (SHA-256 only when sizes match and ≤50 MB). |
| **Inline quick actions** | `src/features/smartdrop/quickActionConfig.ts`, `quickActionRunner.ts`, `quickActionPdfRunner.ts` | 5 image actions (`compress-target`, `convert`, `resize`, `strip-location`, `combine-pdf`) and 3 PDF actions (`pdf-merge`, `pdf-compress`, `pdf-split`) running via workers/sequential loops with progress & cancel. |
| **ZIP intelligence** | `src/features/smartdrop/ZipExtractView.tsx`, `ToolPickerZipBanner.tsx` | Single-ZIP drops auto-open the archive tree, report per-kind counts inside, warn above 300 MB / 2,000 entries, list nested ZIPs without opening them, and extract or chain images/PDFs into tools. |
| **Search** | `src/features/smartdrop/toolPickerUtils.ts` (121 lines) | Localized multi-token AND search across localized title, description, English title/desc, group, route keywords, and `EXTRA_TOOL_KEYWORDS` / `LOCALIZED_EXTRA_TOOL_KEYWORDS`. |
| **Session & tests** | `src/services/smartDropSession.ts` | Non-destructive in-memory queue (zero `localStorage`/`sessionStorage`/`IndexedDB`), 100-file cap with `skippedCount`. Covered by 7 unit test files. |

---

## 3. Concrete Blind Spots & Bugs Found

### 3.1 Doesn't Recognize Its Own Locked Files (`PTLOCK01`) — **High**
- `src/services/lockFile/lockFileHelpers.ts` writes magic header `PTLOCK01` (`0x50 0x54 0x4c 0x4f 0x43 0x4b 0x30 0x31`) for files encrypted with `/private/lock-file`.
- `src/lib/fileKindSignatures.ts` does **not** check for `PTLOCK01`.
- **Result:** Dropping a file locked by this very site classifies it as `unknown` (*"Other"*) and shows *"No dedicated editor or converter is available for this file type"* instead of offering **Unlock File (`/private/lock-file`)** first.

### 3.2 `smartMatch.ts` Throws Away `subtype` — **High**
`fileKinds.ts` accurately detects `heic`, `svg`, `eml`, `json`, `csv`, `md`, `html`, `xml`, etc., but `matchTools()` only receives `FileKind[]`. Real-world consequences verified in `src/routeMeta/`:
- Dropping a **`.eml`** file ranks **CSV ↔ JSON** (#1), **Markdown to PDF** (#2), and **Text to PDF** (#3) *above* **Email Header Analyser** (#4).
- Dropping a **`.json`** file ranks **CSV ↔ JSON** (#1), **Markdown to PDF** (#2), and **Text to PDF** (#3); **JSON Formatter & Validator** has **`smartDropRank: null`** (never appears in `Popular`!).
- Dropping a **`.txt`** note ranks **CSV ↔ JSON** (#1) as the top recommendation.
- Dropping a **`.heic`** photo ranks **Images to PDF** (#1), **Compress** (#2), **Resize** (#3), pushing **HEIC Converter** to **#11** (completely outside the top 6 `Popular` cards).

### 3.3 Detected Hints Don't Re-Rank `Popular` Tools — **High**
When `smartDropHints.ts` finds an urgent file condition, it renders a small hint chip in the queue panel, **but `SmartDropWorkspace.tsx` leaves the top 6 `Popular` cards unchanged**:
- Locked PDF → *Unlock PDF* stays buried instead of moving to #1.
- Photo with GPS EXIF → *Image Metadata* stays at `smartDropRank: 7` (outside `Popular`!).
- Scanned PDF → *OCR* has no `smartDropRank` (outside `Popular`!).
- HEIC image → *HEIC Converter* stays at `smartDropRank: 11` (outside `Popular`!).

### 3.4 Missing `minFiles: 2` on Both `inputMode: 'two'` Tools — **Medium**
Only **1** tool in `TOOL_ROUTE_META` defines `minFiles` (`/pdf/merge`). The two `inputMode: 'two'` tools do **not**:
- `/pdf/compare` (*Compare PDFs*) appears even when only **1 PDF** is dropped.
- `/image/id-card-merger` (*ID Card Merger*) appears even when only **1 image** is dropped.
- Neither has a `smartDropRank`, so dropping **exactly 2 PDFs** or **exactly 2 images** never promotes them.

### 3.5 `extensionMatchesKind` Is Computed and Never Used — **Medium**
`fileKinds.ts` already returns `extensionMatchesKind: boolean` (e.g., `invoice.jpg` whose magic bytes are actually PDF or PNG). Neither `smartDropHints.ts` nor `SmartDropQueuePanel.tsx` warns the user about mismatched/renamed files.

### 3.6 Full-File Memory Read for Unknown-Extension ZIPs — **Medium (Memory Safety)**
In `src/lib/fileKinds.ts` lines 103–122, when a file has ZIP magic bytes (`PK\x03\x04`) and an unknown/missing extension, `detectZipContainerKind()` calls `await file.arrayBuffer()` on the **entire file** just to check whether it contains `word/`, `xl/`, or `ppt/`. A 400 MB renamed archive spikes browser memory during detection — before the size warning is even shown.

### 3.7 Cross-Kind & Whole-Batch Blindness — **Medium**
- `SmartDropWorkspace.tsx` only passes the **active tab's kind** (`matchTools([displayedKind], displayedFiles.length)`).
- Users dropping **2 PDFs + 3 JPGs** get no combined suggestion such as *"Combine all into one PDF"* or *"Bundle all 5 files into a ZIP"*.
- There is no **Create ZIP** quick action for multi-file batches.

### 3.8 Missing High-Value Signals Inside `smartDropHints.ts` — **Medium**
Low-cost, local-only signals currently absent:
- **Encrypted ZIP detection**: users only learn a ZIP is password-locked after opening `ZipExtractView`.
- **PDF page-count awareness**: `Split PDF` is always `smartDropRank: 2` even for a **1-page PDF**, where splitting makes no sense.
- **Image dimensions & aspect ratio**:
  - Tall mobile screenshots (`height / width >= 2.2`) → *Screenshot Splitter* (currently unranked).
  - High-resolution photos (`>= 4000 px` or large file) → *Resize Image*.
  - Small square icons (`<= 512 px`, `1:1`) → *Favicon Generator* (currently unranked).
- **QR code in image**: `BarcodeDetector` (already used by `/qr/qr-reader`) can check small images when supported to surface *"QR code detected · Open QR Reader"*.
- **Hindi/Marathi OCR routing**: scanned PDF / image hints only route to English `/pdf/ocr` — no choice or suggestion for `/pdf/hindi-ocr`, `/pdf/marathi-ocr`, `/image/ocr`, `/image/hindi-ocr`, `/image/marathi-ocr`.
- **Lightweight structured-text hints** (on small `<2 MB` files):
  - `.json` syntax error (`JSON.parse`) → *"Invalid JSON (line X) · Fix in JSON Formatter"*.
  - `.csv`/`.tsv` row & column preview count → *"CSV table · Convert to JSON"*.
  - `.eml` with `Authentication-Results` → *"Email headers · Inspect SPF/DKIM/DMARC"*.
- **Silent 20-file hint cap**: when a user drops 21–100 files, hints inspect only the first 20 with no UI note saying *"Checked first 20 files"*.

### 3.9 Quick-Action & Chaining Gaps — **Low–Medium**
- Only **8** inline quick actions exist. Notably missing: **`PDF → Images`** (preventing the plan's own example chain: *PDF → Images → Compress Images*), **`Rotate PDF`**, **`Lock PDF`**, **`Unlock PDF`**, **`Create ZIP`**, **`Word → PDF`**, and **`Markdown → PDF`**.
- Clicking a hint like `large-pdf` or `large-image` navigates away to the full tool page instead of opening SmartDrop's own inline quick action (`pdf-compress` / `compress-target`).
- During a **chained result**, `SmartDropQueuePanel` still displays the *original* dropped files rather than clearly indicating/showing the new chained outputs.
- No **1-step Undo** in memory when clicking `Clear` or removing duplicates/files.
- No **subset action** inside quick actions (e.g., *"Compress only the 3 large photos"* vs all 12 dropped photos).

### 3.10 Search Limitations — **Low**
- `filterMatchGroupsByQuery()` uses strict substring `tokens.every(...)` with no typo tolerance (e.g., `compres`, `rotat`, `encryp`) and no synonym mapping (e.g., `smaller`/`shrink`, `blackout`/`censor`, `join`/`append`).
- Search resets every time the user switches file-kind tabs, and there is no cross-tab search across all dropped file kinds.

---

## 4. Prioritized Roadmap to Make SmartDrop Much Smarter

### P0 — Quick, High-Impact Wins (Low Effort, Zero New Dependencies)
1. **Done — Detect `PTLOCK01` encrypted files** in `src/lib/fileKindSignatures.ts` (`kind: 'unknown'`, `subtype: 'ptlock'`), emit a `locked-file` hint routing to `/private/lock-file` (*"Encrypted with Private Toolkit · Unlock"* in `en`/`hi`/`mr`), boost `/private/lock-file` to #1 in `Popular`, and hide the generic unsupported notice for pure `ptlock` drops.
2. **Done — Add `minFiles: 2` to `/pdf/compare` and `/image/id-card-merger`**, and boost them into `Popular` #2 when `count === 2` (right after `merge` / `images-to-pdf`; excluded at `count === 1`).
3. **Done — Pass `subtypes` into `smartMatch.ts`** (`options.subtypes?: readonly FileSubtype[]`) from `SmartDropWorkspace.tsx` and `ToolPickerDialog.tsx`, with `acceptsSubtypes` / `boostSubtypes` weights so:
   - `.eml` → *Email Header Analyser* #1
   - `.json` → *JSON Formatter* #1, *CSV ↔ JSON* #2
   - `.csv`/`.tsv` → *CSV ↔ JSON* #1
   - `.md` → *Markdown to PDF* #1
   - `.txt` → *Text to PDF* #1
   - `.heic`/`.heif` (and `.avif`) → *HEIC Converter* #1
   - `.svg` → *Convert Image* #1, *Image Editor* #2, *HEIC, AVIF & SVG to JPG/PNG* #3 above JPEG-centric actions
4. **Done — Promote hint-matched tools into `Popular` #1–#2** inside `SmartDropWorkspace.tsx` via `smartDropHintRanking.ts` (prioritizing `locked-file` → *Lock/Unlock*, `locked-pdf` → *Unlock PDF*, `scanned-pdf` → *OCR*, `gps-photo` → *Image Metadata*, `heic-image` → *HEIC Converter*, `large-pdf`/`large-image` → *Compress*, scoped strictly to `displayedFiles`).
5. **Done — Surface `extensionMatchesKind === false` hint** (*"Extension doesn't match content · looks like {kind} ({count})"* in `en`/`hi`/`mr`, without leaking file names, skipping `ptlock` so locked files aren't double-flagged).
6. **Done — Show a quiet note when `files.length > MAX_HINT_INSPECTION_FILES`** (*"Scanned first 20 of N files for suggestions"* in `SmartDropHintsRow.tsx`, shown on both `SmartDropQueuePanel` and `SmartDropFileList` even when no hints triggered).

### P1 — Smarter Perception & Workflows (Medium Effort, Still 100% Local)
7. **Done — Fix large unknown-extension ZIP detection memory spike** in `src/lib/fileKinds.ts` and `src/lib/zipTailSniff.ts`: read only the ZIP End-of-Central-Directory and Central Directory tail slices (<=2 MB CD cap, skipping ZIP64), and skip full `arrayBuffer()` above `FILE_SIZE_WARNING_BYTES` (50 MB) with MIME/`'zip'` fallback.
8. **Done — Detect PDF page count in `src/features/smartdrop/smartDropHints.ts`** (already returned by `checkPdfEncrypted` / `checkPdfHasText`), expose `pdfPageCounts` via `useSmartDropHints.ts`, demote `Split PDF` out of `Popular` (to end of `Edit`) when all displayed PDFs are 1 page, highlight *Watermark & Page Numbers* (`/pdf/watermark`) and *PDF Bookmarks (Outline)* (`/pdf/bookmarks`) while keeping *Merge PDF* / top 2 for multi-page batches, and emit a `multipage-pdf` hint (`smartDrop.hints.multiPagePdf` in `en`/`hi`/`mr`).
9. **Done — Add lightweight image geometry hints** via bounded header parsing (`src/lib/imageDimensions.ts`, <=256 KB header slice for PNG, JPEG SOF, WebP VP8/VP8L/VP8X, GIF, BMP, with `createImageBitmap` fallback only <=50 MB), emitting `tall-screenshot`, `small-square-icon`, and `large-dimensions` hints (`smartDrop.hints.*` in `en`/`hi`/`mr`), promoting them in `smartDropHintRanking.ts`, and boosting `/image/id-card-merger` to `Popular #1` via `applyImageGeometryRanking` when 2 displayed images have matching aspect ratios (within 15%, excluding pairs of <=512 px squares):
   - Tall ratio (`h / w >= 2.2`) → *Screenshot Splitter*
   - Small square (`16 <= minEdge`, `<= 512 px`, `>= 0.85` ratio) → *Favicon*
   - Very large dimensions (`>= 4000 px`) → *Resize Image*
   - 2 matching-ratio photos → boost *ID Card Merger*
10. **Done — Add `PDF → Images` and `Create ZIP` inline quick actions** (`pdf-to-images` with JPG/PNG/WebP and 72/150/200 DPI presets chaining images back into image tools; `create-zip` across non-`zip` tabs plus a one-click mixed-batch `SmartDropMixedBatchBanner` bundling all queued files across kinds into one ZIP with `en`/`hi`/`mr` keys).
11. **Done — Offer language choice on OCR hints** (*English / हिन्दी / मराठी* in `SmartDropHintsRow.tsx` via `onHintClick(hint, pathOverride)`) plus image OCR hints (`image-ocr` for scans/screenshots/documents/language cues) and local filename language detection (`detectOcrLanguageFromFilenames` in `smartDropStructuredHints.ts`, routing to `/pdf/{ocr,hindi-ocr,marathi-ocr}` and `/image/{ocr,hindi-ocr,marathi-ocr}` and promoting the matched language route in `smartDropHintRanking.ts`).
12. **Done — Small-file structured-text hints** (`<= 2 MB` via `smartDropStructuredHints.ts` & `zipTailSniff.ts`): invalid `.json` line/column preview (`invalid-json`), `.csv`/`.tsv` row/column count (`csv-table`), `.eml` SPF/DKIM/DMARC badge (`eml-auth` from bounded 256 KB header slice), and encrypted `.zip` badge (`encrypted-zip` via bounded local-header / tail Central Directory check) with `en`/`hi`/`mr` keys.
13. **Done — Open inline quick actions from hints** where supported (`large-pdf` → inline `pdf-compress`, `large-image` → inline `compress-target`, `gps-photo` → inline `strip-location` via `getQuickActionTargetForHint` and `SmartDropWorkspace` quickActionRequest) instead of jumping off `/smartdrop`.

### P2 — Polish & Delight (Optional Next Level)
14. **Done — Optional QR detection hint** using `BarcodeDetector` on small images (`smartDropQrHint.ts`, gated by `QR_HINT_MAX_BYTES = 10 MB`, `32px..3999px` raster images, `ImageBitmap.close()`, zero WASM fallback), surfacing `qr-image` (`smartDrop.hints.qrImage` in `en`/`hi`/`mr`) and promoting `/qr/qr-reader` into `Popular`.
15. **Done — 1-step in-memory Undo** after `Clear` or removing duplicate/individual files (`smartDropSession.ts`, `useSmartDropZone.ts`, and `SmartDropUndoNotice.tsx` in both `SmartDropQueuePanel` and `SmartDropEmptyState`, zero storage).
16. **Done — Mixed-batch summary actions strip** when `groups.length > 1` (`SmartDropMixedBatchBanner.tsx`: *All N files: Create ZIP · Lock all · SHA-256 checksums*, plus `getIncomingCount()` in `handoffStore.ts` so multi-file drops open `/private/sha256` directly in batch mode).
17. **Better queue clarity during chained results** (show a subtle tab or preview of the chained output files in `SmartDropQueuePanel` alongside *"Back to original"*).
18. **Forgiving search** (synonym map + edit-distance-1 fallback + optional *"Search all dropped file types"* toggle).
19. **Honest filename-only workflow cues** (opt-in, client-only, never sent anywhere): e.g., `aadhaar` / `pan` / `marksheet` / `resume` / `id` / `passport` / `signature` → quiet suggestions for *ID Card Merger*, *Passport Photo Sheet*, *Redact PDF*, or *Compress to 50 KB / 200 KB*.

---

## 5. Privacy & Performance Guardrails (Non-Negotiable)

All improvements above **must** keep these invariants:
- **Zero uploads, zero telemetry, zero learning profiles** persisted across sessions (`PRIV-2`, `PRIV-4`: no `localStorage`, `sessionStorage`, or `IndexedDB`).
- **Header-only or bounded reads first**: avoid full `arrayBuffer()` on files >50 MB during detection/hints (`PERF-2`).
- **Lazy, sequential, abortable inspection** with `AbortSignal`, so dropping 100 files stays instant and responsive on low-end phones.
- **Keep `SmartDrop` JS off the home page initial load**: all hint/inspection upgrades remain inside lazy chunks.
- **Multilingual parity (`TR-1`)**: every new hint/label must be added cleanly in `en`, `hi`, and `mr` with everyday wording and native Marathi review.

---

## 6. Recommended Starting Batch

If implementing one focused follow-up PR next, start with **P0 (items 1–6)** — it requires minimal UI change, adds zero heavy libraries, fixes the most noticeable *"why is SmartDrop recommending CSV for my email?"* moments, makes the app recognize its own `PTLOCK01` encrypted files, and gives every existing hint immediate impact in the top `Popular` cards.
