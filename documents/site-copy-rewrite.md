# Proposed Site Copy Rewrite (Simple Indian English)

Rewritten text for **Home**, **About**, **Privacy**, the **Splash screen**, **FAQs**, **button labels**, and **error messages**. Written in simple Indian English with British-style spellings, short sentences, everyday words, no technical jargon, and honest limits. Every error message tells what went wrong and what to do next in one or two lines.

No website code or files have been modified.

---

## 1. Splash Screen (`src/components/BrandSplash.tsx`)

- **Title:** Private Toolkit
- **Tagline:** Your files. Your device. Your privacy.

---

## 2. Home Page (`src/components/HomePage.tsx`)

### Hero
- **Heading:** Your files. Your device. Your privacy.
- **Subtitle:** Simple PDF and photo tools that work on your phone or computer. No uploads, no accounts, and no waiting.
- **Primary button:** Open PDF Tools *(or keep `Browse PDF Tools`)*
- **Secondary button:** Open Image Tools *(or keep `Browse Image Tools`)*

### Quick Start Card
- **Heading:** Quick start
- **Items:**
  - **Merge PDF** — Join multiple PDFs
  - **Compress PDF** — Make a PDF smaller
  - **Word to PDF** — Turn `.docx` into PDF
  - **Sign PDF** — Draw and place your sign
  - **Compress Image** — Shrink photos for email
  - **QR Code Generator** — Make a PNG QR code
- **Bottom privacy line:** No uploads · Stays on your phone or computer · Free

### Category Section Headings & Links
- **PDF Tools** → `See all`
- **Convert** → `See all`
- **Image Tools** → `See all`
- **Utilities** → `See all`

### Privacy Card
- **Heading:** Private by design
- **Body:** Every PDF and image tool runs right on your phone or computer. Nothing is uploaded, saved in any account, or tracked.
- **Link button:** Read more

### Home FAQs
1. **Q: Are my PDFs or photos ever sent to any server?**
   A: No. Your files open right on your phone or computer and stay there. When you tap Reset or close the tab, the working copy is cleared.
2. **Q: Do I need to create an account or pay anything?**
   A: No. Every tool is free to use in your browser with no sign-up, login, or tracking.
3. **Q: Can I edit a PDF that has a password?**
   A: Yes. You can enter the password to unlock a PDF on your device so you can split, join, turn, or save it. Adding a new password to lock a PDF is not supported here.
4. **Q: Which languages work when reading text from scans or photos?**
   A: Image to Text and Scanned PDF to Text read English only right now. They use files stored on this site without sending your pictures anywhere.
5. **Q: Why can big files feel slow on a phone?**
   A: Because your own phone or computer does all the work instead of a server. Very big PDFs, long documents, or sharp high-resolution photos need more memory and take a little longer on phones.

### Footer
- **Links:** `PDF Tools` · `Convert` · `Image Tools` · `Utilities` · `Guides` · `Privacy` · `About` · `pvtpdftools@gmail.com`

---

## 3. About Page (`src/components/AboutPage.tsx`)

- **Heading:** About Private Toolkit
- **Intro:** Private Toolkit is a free set of everyday PDF and photo tools. Everything works right on your phone or computer—with no uploads, no accounts, and no tracking.

### How local work happens
1. **Pick a file from your device.** Your browser opens it directly on your phone or computer instead of sending it to a server.
2. **Make your changes on your device.** Free built-in browser tools do the editing, converting, or reading right where you are.
3. **Save and close.** Download your finished file straight to your phone or computer. Closing the tab or tapping Reset clears the working copy.

### What is not supported (and why)
Some everyday tasks are left out on purpose because doing them well normally requires sending your files to a server:

- **PowerPoint or Excel to PDF (and complex Word layouts):** Converting slides, sheets, or tricky Word layouts neatly usually needs heavy server software, which means uploading your files. Basic `.docx` Word to PDF conversion is available in Convert Files.
- **Putting a new password on a PDF:** The browser tools here can unlock a PDF whose password you already know, but cannot add a new lock password.
- **Non-English scan reading (OCR):** Adding every language would make this site very heavy to load, so scan reading currently works for English only.
- **Accounts, cloud saves, or file history:** There is no server database, so nothing is stored, synced, or kept after you close the page.
- **Removing backgrounds from objects or products:** Background removal works locally from files hosted on this site and downloads the model once on first use. It works best on people and portraits, and may be slow on phones.
- **Removing 100% of hidden file data:** Clearing standard PDF info fields may still leave some custom hidden data inside the file. Very heavy files also depend on how much memory your phone or computer has.

### Contact
- **Body:** Contact email: [pvtpdftools@gmail.com](mailto:pvtpdftools@gmail.com)

---

## 4. Privacy Page (`src/components/PrivacyPage.tsx`)

- **Heading:** Privacy
- **Intro:** Private Toolkit is built so your PDFs and photos stay on your phone or computer from start to finish.

### What happens to your files
When you pick or drop a file, your browser opens it directly on your phone or computer and makes the changes there. Nothing from your file is sent over the internet, uploaded to a server, or shared with anyone else.

Preview links and download links are made locally on your device and cleared after use. When you remove a file, tap Reset, or close the tab, the working copy is cleared.

### What this website sends to your browser
This website only sends the page screens and tool scripts needed so the tools can run on your own device. Heavy tools—such as scan reading (OCR), Word conversion, and background removal—only load when you actually open and use them.

### What is never saved
- Your files, page previews, and finished downloads are never saved on any server.
- There are no user accounts, logins, or databases.
- There are no analytics or tracking scripts watching your files.
- None of your document text or photos are saved in cookies.

### Honest limits
- **Cannot lock PDFs:** Adding a password to a PDF is not supported here.
- **Metadata clearing limit:** Clearing PDF or photo info removes standard fields, though custom hidden tags or visible stamps in a picture may stay.
- **Large files on phones:** Because everything runs on your own device, very big PDFs, long documents, or high-DPI images can be slow or run out of memory—especially on phones.
- **English-only OCR:** Reading text from scans and photos works for English only, and messy or blurry scans can have mistakes.
- **Portrait background removal:** Background removal runs locally from files hosted on this site with no uploads or outside AI servers. On your first use, your browser downloads the model once and saves it on your device (you can remove it anytime). It works best on people and portraits, and may be slow on phones.
- **First load needs internet:** The first time you open a tool, your browser has to download that tool’s code from this website before it can run on your device.
- **Normal web server logs:** Like any normal website host, basic connection info (such as IP address, time, and which website page loaded) may be logged for security and delivery, though your PDFs and photos are never sent.
- **Downloads folder:** Any file you save goes into your phone or computer’s Downloads folder; delete old files there if you share your device.
- **Check it yourself:** You can open your browser’s Network tab anytime to confirm your files are never uploaded.

---

## 5. Shared UI, Navigation, Search & Offline Text

### Navbar & Search Dialog (`Navbar.tsx`, `ToolSearchDialog.tsx`)
- **Navbar search button:** `Find a tool` *(or keep `Search tools`)*
- **Search placeholder:** `What do you want to do? (e.g. join pdf, shrink photo, word to pdf)…`
- **Search helper label:** `Try:`
- **Search no-match heading:** `No exact match for “{query}”`
- **Search no-match hint:** `Here are 6 popular tools you can open instead:`
- **Close button:** `Esc` / `Close`

### Tool Page Layout & Dropzone (`ToolLayout.tsx`, `FileDropzone.tsx`, `ToolInfoSection.tsx`)
- **Back button:** `Back`
- **Reset button:** `Start over` *(or `Reset`)*
- **Default privacy footer note:** `Done on your phone or computer. Your files never leave this device.`
- **Dropzone default label:** `Choose files`
- **Dropzone default hint (single):** `Tap to pick a file, or drag and drop it here`
- **Dropzone default hint (multiple):** `Tap to pick files, or drag and drop them here`
- **File size warning buttons:** `Continue anyway` · `Cancel`
- **Info section headings:** `How it works` · `Why it's private` · `Frequently asked questions`

### Password Prompt (`PdfPasswordPrompt.tsx`)
- **Title (with file name):** `Password needed for {fileName}`
- **Title (generic):** `This PDF has a password`
- **Helper note:** `Your password is used only on your device to open this file. It is never saved or sent anywhere.`
- **Input placeholder:** `Type PDF password`
- **Show/hide button label:** `Show password` / `Hide password`
- **Submit button:** `Unlock` / `Unlocking…`

### Offline, Install & 404 (`OfflineIndicator.tsx`, `OcrOfflineCard.tsx`, `PWAInstallButton.tsx`, `NotFoundPage.tsx`)
- **Offline banner:** `Offline — no internet connection`
- **Install button:** `Install app` *(or `Install`)*
- **iOS install modal:** Title: `Add to Home Screen` · Step 1: `Tap the Share button in Safari.` · Step 2: `Scroll down and tap Add to Home Screen.` · Button: `Close`
- **OCR offline card (not saved):** `Save the English scan-reading files (~14 MB) on your device so this tool works without internet.` · Button: `Save for offline use` · Busy: `Saving…`
- **OCR offline card (saved):** `Ready to use without internet on this device.` · Badge: `Ready offline`
- **404 Page (`NotFoundPage.tsx`):** Heading: `Page not found` · Body: `There is no page or tool at {path}. Check the link or go back home.` · Button: `Back to home`

---

## 6. Button Labels (Consistent Across Tools)

### Picking Files
- `Choose a PDF` / `Choose PDF files`
- `Choose a photo` / `Add photos`
- `Choose a different file` *(instead of `Replace image`)*
- `Choose a logo`
- `Choose a `.docx` file` / `Choose a `.md` file` / `Load `.txt` file`

### Running Actions
- **PDF:** `Merge PDFs`, `Split PDF`, `Save picked pages`, `Save rotated PDF`, `Remove selected pages`, `Save new order`, `Save with copies`, `Flip & save PDF`, `Save changes`, `Apply & save PDF`, `Crop PDF`, `Create PDF`, `Save as photos`, `Shrink PDF`, `Add stamp & save`, `Save signed PDF`, `Save redacted PDF`, `Unlock PDF`, `Copy text`, `Read text (OCR)`, `Save PDF info`
- **Convert:** `Turn into PDF`, `Export PDF`, `Turn into Word (.docx)`
- **Image:** `Shrink photos`, `Resize photos`, `Change format`, `Save edited photo`, `Add watermark`, `Make favicon ZIP`, `Download model (size)`, `Remove background`, `Remove photo info`, `Apply & save`, `Read text (OCR)`
- **Utilities:** `Download QR code`, `Start camera`, `Stop camera`
- **General secondary buttons:** `Undo`, `Remove selected`, `Clear all`, `Keep all`, `Reset order`, `Cancel`, `Copy text`, `Copy HTML`, `Download original`

### Downloading Outputs
- Single file: `Download PDF`, `Download image`, `Download PNG`, `Download .docx`, `Download .txt`, `Download clean photo`
- Multiple files: `Download all (ZIP)` *(or `Download ZIP`)*
- Re-download: `Download again`

---

## 7. Error Messages (What Went Wrong + What to Do Next, 1–2 Lines)

### Core File Errors (`src/lib/errors.ts`)
- **`INVALID_FILE`:**
  Could not open this file because it looks empty or damaged. Pick another copy and try again.
- **`CORRUPTED_PDF`:**
  This PDF seems damaged or broken and could not be read. Try another copy of the file.
- **`ENCRYPTED_PDF`:**
  This PDF is locked with a password. Type the password to open it.
- **`WRONG_PASSWORD`:**
  That password did not match this PDF. Check your spelling and try again.
- **`FILE_TOO_LARGE`:**
  This file is too heavy for your browser’s memory to handle safely. Close other tabs or try a smaller file.
- **`UNSUPPORTED_FORMAT`:**
  This file type does not work with this tool. Choose a supported file format and try again.
- **`UNKNOWN`:**
  Something went wrong while working on your file. Try again, or pick a smaller file.

### Size & Resolution Warnings (`src/lib/limits.ts`, `FileDropzone.tsx`)
- **Wrong file type dropped:**
  `"{name}" is not the right file type for this tool. Pick one of the accepted file types instead.`
- **File over 50 MB / Total over 200 MB:**
  `"{name}" is over 50 MB (or total is over 200 MB). Heavy files can be slow or run out of memory on phones—close other tabs before continuing.`
- **Photo over 50 MP (`checkMegapixelLimit`):**
  `This photo is very big ({MP} MP, {width}×{height}). Editing photos over 50 MP can be slow or freeze on phones—resize it smaller first if it fails.`

### Specific Tool & Service Errors
- **Blank or empty selection (Merge / Extract / Split / Images):**
  - Merge with < 2 PDFs: `Pick at least 2 PDF files to join together. Add one more PDF and try again.`
  - Empty page range: `Type at least one page number or range (for example: 1-3, 5). Check your page numbers and try again.`
  - Bad page range (e.g. `5-2` or `abc`): `"{part}" is not a valid page range. Type numbers like 1-3 or 5 inside the total page count.`
  - Removing every page: `You cannot delete every page from a PDF. Leave at least one page unselected and try again.`
  - No image picked: `Pick at least one photo first. Tap the upload box to choose an image.`
- **Word to PDF (`.doc` vs `.docx`):**
  - Older `.doc` file: `Older .doc files are not supported here. Save the file as .docx in Word or LibreOffice and try again.`
  - Failed conversion: `Could not read this .docx file—it may be password-protected or damaged. Save a fresh .docx copy and try again.`
- **PDF Compress / Redact / Unlock / OCR:**
  - Compressed file came out bigger: `The new PDF ended up larger than your original file. Download your original file instead, or pick a lower DPI or quality.`
  - No text in PDF to Text / PDF to Word: `No selectable text was found in this PDF—it looks like a scanned document. Try Scanned PDF to Text (OCR) instead.`
  - Unlock failed (non-password error): `Could not unlock this PDF because its file structure could not be read. Make sure the file opens normally first.`
  - OCR offline cache failed: `Could not save the offline scan files—check your connection and free device space, then try again.`
- **Images (Compress / Resize / Convert / Blur / Watermark / Remove Background):**
  - WebP unsupported in browser: `Your browser could not save a WebP photo here. Pick JPG or PNG instead.`
  - Out of memory on large image: `Your phone or computer ran out of memory on this big photo. Close other tabs or resize the photo smaller first.`
  - Remove Background model download failed: `Could not download the background-removal model from this site. Check your internet connection and tap Download model again.`
  - Remove Background download cancelled: `Model download stopped. Tap Download model whenever you are ready to try again.`
  - Remove Background processing failed / OOM: `Your device ran out of memory while cutting out this photo. Close other tabs and try a smaller portrait photo.`
- **QR Code Reader (`QrReaderTool.tsx`):**
  - Browser lacks `BarcodeDetector`: `This browser cannot scan QR codes automatically. Open this page in Chrome, Edge, or Safari instead.`
  - Camera permission denied: `Camera access was blocked. Allow camera permission in your browser settings, or upload a photo of the QR code instead.`
  - No QR found in photo: `Could not spot a QR code in that photo. Try a sharper, closer picture in good light.`
