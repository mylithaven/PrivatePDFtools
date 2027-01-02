# Hand-Test Checklist

> **Status:** Nothing in this list has been tested in a browser or on a real device yet. Run these checks manually before release.
>
> **How to test (`TEST-3`):** Use real files (one small and one large), open each downloaded file in a normal viewer (PDF reader, photo app, or OS ZIP extractor), try a wrong password where passwords apply, and trigger at least one error to read the message shown to the user.

---

## 1. Network, Console & Offline (`docs/release-audit.md`)

- [ ] Clear DevTools Network, load `/` in the production preview, and run: OCR (English, Hindi, Marathi), Remove Background, HEIC converter, Unlock PDF / Lock PDF, and QR Reader — confirm **0** requests leave this site.
- [ ] Confirm **0** Console errors, including Content Security Policy (CSP) errors, across the runs above.
- [ ] After opening each tool once, turn on airplane mode (or DevTools Offline), reload the page via Service Worker, and confirm the tools load offline (`TEST-8`).

---

## 2. Layout, Themes, Languages & Devices (`docs/release-audit.md`)

- [ ] Check every updated main page (`/`, `/pdf`, `/convert`, `/image`, `/qr`, `/utilities`, `/private`, `/developer`) in **English, Hindi, and Marathi**.
- [ ] Check each page above at **`320px`, `640px`, `768px`, `1024px`, `1280px`, and `1440px`** widths.
- [ ] Repeat the checks in both **light and dark themes**.
- [ ] Confirm **no horizontal scroll** and **>= 44 px tap targets** at `320px` in desktop Chrome, Android Chrome, and iPhone Safari (`TEST-7`).

---

## 3. Batch Queues, Downloads & Heavy Files (`docs/release-audit.md`)

- [ ] Test batch tools with **1 file**, **3–5 mixed files** (small and large), and a file **over 50 MB** to confirm the size warning appears.
- [ ] **Cancel** a batch mid-run and confirm it stops cleanly and lets you retry.
- [ ] Test a **password-protected PDF** with a **wrong password** first (confirm clear per-file error), then the **right password**.
- [ ] Drop a **corrupt file** to confirm a clear per-file failure message appears without breaking the rest of the batch.
- [ ] Use **Download ZIP**, extract it in your OS file manager, and open the outputs in normal viewers.
- [ ] Use **Download all separately** on both desktop and mobile browsers to confirm staggered downloads save properly.
- [ ] On a real mid-range phone, run **batch OCR** (PDF over 30 pages, plus multiple images) and **Remove Background** (up to 20 images, 1024 px cap); check memory stability and cancel cleanup.

---

## 4. Privacy, Utility, PDF & Wave 6 Tool Flows (`docs/release-audit.md`)

- [ ] **`/private/lock-file`:** Lock and unlock 3 real files in the browser, try a wrong passphrase per file to check the error message, and verify restored filenames match the originals.
- [ ] **`/private/sha256`:** Hash multiple files, download `checksums.sha256`, paste the list back to verify both **Match** and **Different** results.
- [ ] **`/utilities/zip` (Extract tab):** Select a subset of entries, test **Save as new ZIP**, **Download selected separately**, and **Send to a tool**; open the extracted files in a normal viewer.
- [ ] **`/developer/base64` & `/developer/csv-json`:** Run multi-file queues, trigger a per-file error, and test both ZIP and separate downloads.
- [ ] **`/qr/qr-reader`:** Scan multiple images, test **Copy all**, download `.txt` and `.csv`, test the live camera scan, and confirm decoded links **never auto-open**.
- [ ] **`/pdf/rotate`:** Batch-rotate all pages (90°, 180°, 270°), test the per-file password prompt (wrong and right), test ZIP and separate downloads, and check single interactive mode.
- [ ] **`/image/editor`:** Export JPG and WebP with a reachable target size (confirm `q=…%` appears), try a tiny unreachable target (confirm honest warning appears), confirm PNG hides the target-size control, and confirm Quality mode still behaves the same.
- [ ] **`/qr/qr-generator` & `/qr/barcode-generator`:** Test bulk mode with up to **200 lines**, include duplicate URLs/text to confirm collision-free filenames in ZIP and separate downloads, enter **over 200 lines** to verify the error message, test invalid **EAN-13** check digits and the one-click fix, and confirm `/qr/upi-qr` stays single-only.

---

## 5. File Rename & 60-Character Cap

- [ ] **`/pdf/merge`:** Merge real PDFs (with the first file named e.g. `images.pdf`), confirm the default output name is `images-merged.pdf`, edit the name inline before downloading, and test pasting a name longer than **60 characters**.
- [ ] **`/pdf/compress`:** Confirm inline rename before download and the 60-character cap (single output and ZIP).
- [ ] **`/image/compress`:** Confirm inline rename before download and the 60-character cap (single output and ZIP).
- [ ] **`/image/remove-background`:** Confirm inline rename before download and the 60-character cap (single preview and batch ZIP).
- [ ] **`/private/lock-file`:** Confirm inline rename before download and the 60-character cap (single output and ZIP).
- [ ] **SmartDrop `pdf-merge` quick action:** Confirm the default output name is `{firstBase}-merged.pdf` (e.g., `images-merged.pdf`), inline rename works after running, and the 60-character cap applies.

---

## 6. Dedicated `/smartdrop` Page — All 11 Edge Cases

- [ ] **Refresh / direct URL open:** Visit `/smartdrop` directly or refresh it — shows the calm empty drop zone with no error.
- [ ] **React Strict Mode double mount (dev):** Confirm files are not lost on mount due to non-destructive reading.
- [ ] **Mixed file types:** Drop e.g. 2 PDFs + 3 JPGs + 1 ZIP — type tabs switch smoothly and only matching files are handed off to each tool.
- [ ] **100-file cap exceeded:** Drop more than 100 files — inline alert shows the exact skipped count.
- [ ] **Duplicate files:** Drop identical files — duplicate hint removes extras in place without losing other files.
- [ ] **Large ZIP (>300 MB) or large batch:** Confirm the memory warning appears inside `ZipExtractView` without horizontal overflow on mobile.
- [ ] **Single-file tool selection:** Works inside the right pane on desktop and full screen on mobile, with `← Back to all tools`.
- [ ] **Chained quick action:** Run e.g. **PDF → Images** then **Compress Images** and confirm the active queue updates cleanly.
- [ ] **Hindi & Marathi long labels:** Confirm header buttons (`+ Add more`, `Clear`), tabs, and cards do not clip or overflow at `320px`, `375px`, `768px`, `1024px`, and `1440px`.
- [ ] **Light & dark themes:** Confirm borders, soft-blue active tabs, focus outlines, and disabled states look right in both themes.
- [ ] **Keyboard navigation:** Confirm `/` or `Ctrl+K` search still works, Tab order flows from file queue → search → tool cards, and Back returns cleanly to the previous step.

---

## 7. SmartDrop Intelligence Checks

- [ ] **File locked by Lock File (`PTLOCK01`):** Drop a file encrypted with `/private/lock-file` — confirm it is recognized as a Private Toolkit locked file, **Unlock File** is promoted first, and no generic unsupported-file warning appears for a pure locked-file drop.
- [ ] **`.eml` file:** Drop a real `.eml` file — confirm **Email Header Analyser** ranks first and (for files <= 2 MB) the SPF/DKIM/DMARC hint appears.
- [ ] **`.json` file:** Drop a valid `.json` file — confirm **JSON Formatter** ranks first; also drop a broken `.json` file (<= 2 MB) to confirm the invalid-JSON line/column hint appears.
- [ ] **`.csv` file:** Drop a `.csv` file — confirm **CSV ↔ JSON** ranks first and (for files <= 2 MB) the row/column hint appears.
- [ ] **HEIC photo:** Drop a `.heic` photo — confirm **HEIC Converter** ranks first and the HEIC hint appears.
- [ ] **PNG renamed `.pdf`:** Rename a real PNG to `.pdf` and drop it — confirm the mismatch hint warns that the content looks like an image instead of a PDF (without showing the filename inside the hint copy).
- [ ] **Tall screenshot:** Drop a tall mobile screenshot — confirm the tall-screenshot hint appears and **Screenshot Splitter** is promoted.
- [ ] **Image with a QR code:** Drop an image containing a QR code (in a browser supporting `BarcodeDetector`) — confirm the QR detected hint appears and **QR Reader** is promoted.
- [ ] **Encrypted ZIP:** Drop a password-protected ZIP — confirm the encrypted-ZIP hint appears before opening the archive.
- [ ] **More than 20 files:** Drop 21+ files — confirm the quiet note states that only the first 20 of N files were scanned for suggestions.
- [ ] **Undo after Clear:** Drop files, click **Clear**, then click **Undo** — confirm the removed files return cleanly from memory.
- [ ] **Filename-cues toggle off by default:** Load `/smartdrop` fresh — confirm the filename-only cues toggle starts **OFF**, only shows suggestions (e.g., for names containing `aadhaar`, `pan`, `resume`, `passport`, `signature`) after you opt in, and never displays raw filenames in hint copy.

---

## 8. Translation Review (`docs/release-audit.md`)

- [ ] Have a native speaker review the Hindi and Marathi translations in `src/i18n/dicts/{hi,mr}/` (including the entries loaded from `docs/translations/ocr-offline.md` and `docs/translations/tool-layout.md`).

---

## 9. Layouts

> **Status:** Not tested in a browser or on a real device yet. Check each tool below at **`320px`, `375px`, `768px`, `1024px`, `1280px`, and `1440px`**, in **light and dark** themes, and in **English, Hindi, and Marathi**. Use real small and large files, open saved outputs in a normal viewer, try a wrong password where passwords apply, and trigger at least one error so you can read the message.

### Checks to run on every tool listed below

- [ ] No sideways scroll at any width from `320px` to `1440px`.
- [ ] Where a tool has a side rail (`workspace`), the rail scrolls on its own when it is taller than the window.
- [ ] Keyboard `Tab` order follows the reading order on both phones and wide screens.
- [ ] On phones, the bottom mobile action bar does not cover buttons, inputs, links, or the last lines of results.
- [ ] Warnings and privacy/safety notes stay visible where expected (not pushed out of sight or hidden behind a preview).
- [ ] The page does not jump unexpectedly when a file, image, or sample loads (check the switch from the empty preview box to the real preview).

### Wide layout tools (9)

- [ ] `/convert/markdown-to-pdf` — two text/preview panes side by side at `md`/`lg`, single inputs stay comfortably narrow, real Markdown exported and opened as PDF.
- [ ] `/image/id-card-merger` — front and back pickers side by side at `lg`, full-width preview below, saved PDF/PNG opened in a viewer.
- [ ] `/pdf/compare` — side-by-side comparison at `md`/`lg` with small and large PDFs, no sideways scroll on narrow screens, trigger one error (e.g. corrupt or wrong-password PDF).
- [ ] `/pdf/crop` — crop canvas and controls readable at every width, single inputs do not stretch across the page, saved PDF opened in a reader.
- [ ] `/qr/qr-generator` — controls left (7 cols) and sticky live QR right (5 cols) at `lg` only; test single and bulk modes plus an invalid line error.
- [ ] `/qr/upi-qr` — test-payment note stays above the form; controls left and sticky live QR right at `lg` only.
- [ ] `/qr/wifi-qr` — controls left and sticky live QR right at `lg` only; test with a long network name and password.
- [ ] `/qr/contact-qr` — controls left and sticky live QR right at `lg` only; check Hindi and Marathi labels for clipping.
- [ ] `/utilities/diff-checker` — two input panes from `md`, full-width diff output below; no sideways scroll on `320px` and `375px`.

### Workspace layout tools (16)

- [ ] `/pdf/extract` — rail scrolls when tall; page grid shifts cleanly (`2` cols below `480px`, `3` from `480px`, `4` from `md`, `5` from `xl`); Save sits in the mobile action bar on phones without covering content; empty preview swaps cleanly when a PDF loads.
- [ ] `/pdf/delete-pages` — same grid density, rail scrolling, mobile Save bar, and warning/error check (e.g. try removing all pages).
- [ ] `/pdf/duplicate-pages` — same grid density, rail scrolling, mobile Save bar, and load stability with a multi-page PDF.
- [ ] `/pdf/reorder` — rail scrolling, same grid density, mobile Save bar, keyboard order follows the page cards.
- [ ] `/pdf/rotate` — single mode (rail + grid) and batch mode (rail with queue and angle, main with results); try a wrong password then the right one in batch mode.
- [ ] `/pdf/editor` — toolbar actions stay in the rail, canvas fills the main pane, mobile action bar covers nothing on phones.
- [ ] `/pdf/sign` — on phones the canvas appears right after the file card and actions move to the mobile action bar; at `lg` rail scrolls cleanly when tall.
- [ ] `/pdf/redact` — permanent-removal warning stays first and visible in the rail; on phones the canvas appears right after the file card and actions move to the mobile action bar.
- [ ] `/pdf/bookmarks` — existing bookmarks, import, and save sit in the rail; editable list sits in the main pane; check keyboard `Tab` order when adding/editing rows.
- [ ] `/utilities/zip-editor` — add files, saved patterns, quick select, and compression in the rail; tree and changes list in the main pane; test a large ZIP and trigger one error.
- [ ] `/image/editor` — controls in the rail, canvas in the main pane, actions in the mobile action bar on phones; open exported JPG/WebP/PNG in a photo viewer.
- [ ] `/image/blur` — "blur is weaker than a solid block" note stays visible above the canvas; controls in the rail, actions in the mobile action bar on phones.
- [ ] `/image/watermark` — settings in the rail (scrolls when tall), live preview in the main pane; test single image and batch ZIP.
- [ ] `/image/passport-photo-sheet` — "check the size your form requires" note stays visible first in the rail; cropper and sheet preview in the main pane; open exported PDF/PNG in a viewer.
- [ ] `/image/screenshot-splitter` — settings in the rail, tile preview in the main pane (empty preview before loading), Export/Cancel in the mobile action bar on phones; test a tall screenshot.
- [ ] `/image/favicon` — settings in the rail, icon grid and snippet preview in the main pane (empty preview before loading), Generate in the mobile action bar on phones; extract ZIP and inspect PNG icons.

### Split layout tools (6)

- [ ] `/developer/csv-json` — input left, output right at `lg`, stacked input then output below `lg`; Code/Table toggle stays on the output; error message stays directly under the input (trigger a malformed CSV/JSON error); test Files mode as well.
- [ ] `/developer/json-formatter` — input left, output right at `lg`, stacked below `lg`; invalid JSON error message stays directly under the input; test Batch mode as well.
- [ ] `/developer/jwt-decoder` — signature and secret warning stays full width above both columns; token input and decode errors on the left, decoded parts on the right.
- [ ] `/developer/timestamp-converter` — live clock sits above both converters; Timestamp → Date and Date → Timestamp sit side by side from `lg`; trigger an invalid date/timestamp error.
- [ ] `/qr/barcode-generator` — GS1 note sits above both columns; form on the left, sticky preview on the right at `lg`; test invalid EAN-13 error and bulk mode.
- [ ] `/private/email-header` — paste or open `.eml` files on the left, results on the right at `lg`; check long header lines for sideways scroll on phones and test exporting a `.txt`/`.json` report.

