# Proposed Tool Info Copy (Simple Indian English)

Draft wording for `src/features/pdf/pdfToolContent.ts` (27 tools) and `src/features/image/imageToolContent.ts` (10 tools) covering **How it works**, **Why it's private**, and **Frequently asked questions**.

Written in simple Indian English with British-style spellings, short sentences, everyday words, no technical jargon, and honest notes about real limits. No code or website files have been changed.

---

# Part 1: `src/features/pdf/pdfToolContent.ts` (PDF, Convert & Utilities)

## `/pdf/merge` — Merge PDF
- **How it works**
  1. Pick two or more PDF files from your phone or computer.
  2. Drag the files or tap the arrow buttons to set the order you want.
  3. Tap Merge PDFs and save the combined file.
- **Why it's private**
  - Your PDFs are joined right inside your phone or computer, with no uploads.
  - When you clear the files, tap Reset, or close the tab, the working copies are removed.
- **FAQs**
  - **Q: Can I change the order of files before joining them?**
    A: Yes. You can move the PDF files up or down before joining them. If you also want to move single pages later, open the saved file in Edit PDF Pages.
  - **Q: What if one of my PDFs has a password?**
    A: The tool will ask you for the password so it can open that file on your own phone or computer.
  - **Q: Is there a file size limit?**
    A: There is no server limit, but very heavy files can slow down your phone or computer. A warning shows up for files over 50 MB or a total over 200 MB.

---

## `/pdf/split` — Split PDF
- **How it works**
  1. Pick a PDF file from your phone or computer.
  2. Enter page numbers to separate, or choose to save every page as its own PDF.
  3. Save the split PDF or download all files together in one ZIP folder.
- **Why it's private**
  - Your PDF is split right on your phone or computer.
  - No pages are sent over the internet.
- **FAQs**
  - **Q: How do I type page numbers to split?**
    A: Use commas and dashes, like "1-3, 5, 8-10". Each part can be saved as its own file.
  - **Q: Does splitting make the text or photos blurry?**
    A: No. Your pages are copied just as they are without losing quality.
  - **Q: When do I get a ZIP file?**
    A: Whenever your split makes more than one PDF, the tool packs all of them into a single ZIP file for easy download.

---

## `/pdf/extract` — Extract PDF Pages
- **How it works**
  1. Open a PDF file to see small previews of every page.
  2. Tap the pages you want to keep, or type the page numbers.
  3. Save the chosen pages as one PDF or separate files in a ZIP.
- **Why it's private**
  - Page previews and the new PDF are made right on your phone or computer.
  - Your original file stays untouched on your device from start to finish.
- **FAQs**
  - **Q: Can I pick pages that are not next to each other, like page 1 and page 5?**
    A: Yes. Pick any pages you want and save them together as one new PDF.
  - **Q: Does this change my original PDF?**
    A: No. Your original file stays safe, and you download a brand-new copy.
  - **Q: Why do previews load slowly on a very long PDF?**
    A: Your phone or computer draws one preview at a time so it does not freeze or run short of memory.

---

## `/pdf/rotate` — Rotate PDF
- **How it works**
  1. Pick a PDF file to see previews of all its pages.
  2. Turn single pages left, right, or upside down (180°), or turn all pages together using the top buttons.
  3. Tap Save rotated PDF and download your file.
- **Why it's private**
  - Previews and turning happen right on your phone or computer.
  - Your PDF never leaves your device or goes to any server.
- **FAQs**
  - **Q: Can I turn just one sideways page instead of the whole PDF?**
    A: Yes. Every page has its own left, right, and 180° buttons, or you can turn all pages at once.
  - **Q: Does turning pages reduce print or text quality?**
    A: No. For normal PDFs without a password, the pages keep their exact sharpness.
  - **Q: Will the pages stay upright when I open the PDF in another app?**
    A: Yes. The new upright angle is saved permanently in your downloaded PDF.

---

## `/pdf/delete-pages` — Delete PDF Pages
- **How it works**
  1. Open a PDF file to see previews of every page.
  2. Tap any page you want to remove, or type page numbers like "2, 5-7".
  3. Tap Save PDF to download a clean copy without those pages.
- **Why it's private**
  - Page previews and removal happen right inside your phone or computer.
  - Your original file stays untouched on your device.
- **FAQs**
  - **Q: Does deleting pages change my original PDF file?**
    A: No. Your original file stays safe, and you download a new file with only the pages you kept.
  - **Q: What if I mark the wrong page by mistake?**
    A: Tap that page again (or tap Keep all) any time before saving to bring it back.
  - **Q: Can I remove several pages together, like pages 4 to 8?**
    A: Yes. Type "4-8" in the quick box and tap Mark for removal, or tap those pages directly.

---

## `/pdf/reorder` — Reorder PDF Pages
- **How it works**
  1. Pick a PDF to see previews of all pages in their current order.
  2. Drag pages into new places, or tap the arrow buttons to move them forward or back.
  3. Tap Save reordered PDF to download the updated file.
- **Why it's private**
  - All previews and page moving happen right on your phone or computer.
  - Nothing is uploaded or saved on any server.
- **FAQs**
  - **Q: Can I move pages on a mobile phone without dragging?**
    A: Yes. Every page has easy Left and Right tap buttons as well as drag-and-drop.
  - **Q: Does moving pages change text quality or links?**
    A: No. For normal PDFs without a password, pages are copied in the new order with no loss in quality.
  - **Q: How do I go back to the starting order if I make a mistake?**
    A: Tap Reset order at the top any time before you download.

---

## `/pdf/duplicate-pages` — Duplicate PDF Pages
- **How it works**
  1. Open a PDF file to see previews of all pages.
  2. Tap "+ Copy" on any page to add an extra copy right after it (tap again for more copies).
  3. Tap Save PDF to download the file with the extra pages.
- **Why it's private**
  - Extra copies are added right on your phone or computer.
  - Your files stay completely private on your device.
- **FAQs**
  - **Q: Can I make more than one copy of the same page?**
    A: Yes. Tap "+ Copy" as many times as you need.
  - **Q: Can I remove an extra copy if I tapped too many times?**
    A: Yes. Tap Remove on any extra copy, or tap Reset to start fresh.
  - **Q: Does copying a page lower its quality?**
    A: No. The copied page keeps the exact same sharpness as the original.

---

## `/pdf/reverse` — Reverse PDF Pages
- **How it works**
  1. Pick a PDF file from your phone or computer.
  2. Check the preview showing the last page moved to page 1.
  3. Tap Reverse & save PDF to download the flipped file.
- **Why it's private**
  - Pages are flipped right inside your phone or computer.
  - Nothing is uploaded over the internet.
- **FAQs**
  - **Q: When is reversing PDF pages useful?**
    A: It helps when a scanner scans a stack of papers backwards so page 1 ends up at the end.
  - **Q: Can I check the new order before saving?**
    A: Yes. The previews show each page’s new number next to its old number.
  - **Q: Does this turn pages upside down?**
    A: No. Each page stays upright; only the back-to-front order is flipped.

---

## `/pdf/editor` — Edit PDF Pages (All-in-One)
- **How it works**
  1. Open a PDF to see previews of all pages.
  2. Reorder, turn, copy, delete, or flip pages together on one screen.
  3. Save and download the updated PDF.
- **Why it's private**
  - All previews and edits happen right on your phone or computer.
  - Nothing is uploaded, stored on a server, or tracked.
- **FAQs**
  - **Q: Can I undo my changes before downloading?**
    A: Yes. You can keep adjusting pages or tap Restore to reload the starting file without touching your original.
  - **Q: Are page turns saved properly in the downloaded PDF?**
    A: Yes. Every turn you make is saved inside the final PDF.
  - **Q: What if I only want one quick job like turning or deleting pages?**
    A: You can open the single Rotate PDF, Delete PDF Pages, Reorder PDF Pages, Duplicate PDF Pages, or Reverse PDF Pages tools directly.

---

## `/pdf/page-tools` — Add Blank Pages & Resize
- **How it works**
  1. Pick a PDF file from your phone or computer.
  2. Choose where to add blank pages (and how many), and/or pick A4 or Letter size.
  3. Tap Apply and download the updated PDF.
- **Why it's private**
  - Blank pages and size changes happen right inside your phone or computer.
  - Your document never leaves your device.
- **FAQs**
  - **Q: Where can I add blank pages?**
    A: You can add 1 to 100 blank pages at the start, at the end, or before or after any page number you choose.
  - **Q: Does changing the size to A4 or Letter cut off my text or borders?**
    A: No. Your existing pages are neatly scaled and centred to fit inside the chosen paper size.
  - **Q: Can I add blank pages and resize all pages in one go?**
    A: Yes. Turn on both settings and apply them together.

---

## `/pdf/images-to-pdf` — Photos & Images to PDF
- **How it works**
  1. Add one or more JPG, PNG, or WebP photos.
  2. Drag to set the photo order, and choose page size, upright or sideways layout, and borders.
  3. Build and download your PDF.
- **Why it's private**
  - Your photos are read and placed into a PDF right on your phone or computer.
  - None of your photos touch a server.
- **FAQs**
  - **Q: Which photo types work here?**
    A: JPG, PNG, and WebP images work directly in your browser.
  - **Q: Can each PDF page match my photo’s own size?**
    A: Yes. Pick "Match image" for exact photo size, or pick A4 or Letter so every page matches standard paper.
  - **Q: Does the photo order decide the PDF page order?**
    A: Yes. Pages appear in the exact order shown in your list.

---

## `/pdf/to-images` — PDF to Images
- **How it works**
  1. Open a PDF file from your phone or computer.
  2. Choose JPG, PNG, or WebP and pick a sharpness level (72 to 300 DPI).
  3. Save the pages one by one or all together in a ZIP file.
- **Why it's private**
  - Each page is drawn into an image right on your phone or computer.
  - Nothing is sent over the internet.
- **FAQs**
  - **Q: Which photo format should I pick?**
    A: Pick PNG for sharp text and lines, or JPG and WebP for smaller file sizes.
  - **Q: Why does 300 DPI take more time on a phone?**
    A: Higher DPI creates much bigger photos, which takes more memory and effort from your device.
  - **Q: How do multi-page downloads arrive?**
    A: A one-page PDF downloads straight as a photo; multiple pages download together in a ZIP file.

---

## `/pdf/metadata` — View or Remove PDF Info
- **How it works**
  1. Pick a PDF to see hidden details like Title, Author, Subject, Keywords, Creator, and Producer.
  2. Edit any box or clear the standard info fields.
  3. Save and download the updated PDF.
- **Why it's private**
  - Details are read and cleared right on your phone or computer.
  - Neither your PDF nor its hidden info is uploaded.
- **FAQs**
  - **Q: Does clearing these boxes remove every hidden piece of data in a PDF?**
    A: No. Standard PDF info boxes are cleared, but custom hidden metadata or embedded items inside the file may still stay.
  - **Q: Does this change the pages or text inside my PDF?**
    A: No. Only the standard document info fields are changed.
  - **Q: Can I just check a PDF’s details without saving a new file?**
    A: Yes. As soon as you open a PDF, its current info shows on screen.

---

## `/pdf/watermark` — Watermark & Page Numbers
- **How it works**
  1. Open a PDF and choose all pages or specific page numbers.
  2. Type your stamp text (like "Draft"), set up page numbers, or use both.
  3. Tap Apply and download the stamped PDF.
- **Why it's private**
  - Text stamps and page numbers are added right inside your phone or computer.
  - Your file stays in your browser from start to finish.
- **FAQs**
  - **Q: Can I add only page numbers without a stamp?**
    A: Yes. Turn off the text stamp and keep page numbers turned on.
  - **Q: Can I skip the cover page so numbering starts later?**
    A: Yes. Change "Pages to update" to Custom range and enter only the pages you want stamped.
  - **Q: What page number styles can I use?**
    A: You can pick simple numbers (1), "Page 1", "1 / N", or "Page 1 of N", and even choose the starting number.

---

## `/pdf/text-to-pdf` — Text to PDF
- **How it works**
  1. Type or paste your text, or open a plain `.txt` file.
  2. Pick paper size (A4 or Letter), text size, and margins.
  3. Tap Create PDF and download your file.
- **Why it's private**
  - Your text is formatted into PDF pages right on your phone or computer.
  - Your notes and `.txt` files are never uploaded anywhere.
- **FAQs**
  - **Q: Does long text move to new pages automatically?**
    A: Yes. Lines wrap cleanly inside the page width and continue onto new pages on their own.
  - **Q: Can I open a `.txt` file instead of copy-pasting?**
    A: Yes. You can load a `.txt` file straight from your device before making the PDF.
  - **Q: Do all symbols and fonts work?**
    A: Standard English letters, numbers, and common punctuation work cleanly. Unusual symbols or non-Latin scripts may not show properly in the basic PDF font.

---

## `/pdf/to-text` — PDF to Text
- **How it works**
  1. Pick a PDF file from your phone or computer.
  2. Choose whether to add page labels (like Page 1, Page 2) between pages.
  3. Pull out the text, then copy it or save it as a `.txt` file.
- **Why it's private**
  - Text is read right inside your phone or computer.
  - Nothing from your PDF is sent to any server.
- **FAQs**
  - **Q: Why did my PDF show no text?**
    A: Scanned PDFs store pages as photos, not selectable text. For those files, use Scanned PDF to Text (OCR) instead.
  - **Q: Can I remove the "Page 1" headings between pages?**
    A: Yes. Switch off page headers before copying or saving the `.txt` file.
  - **Q: Does this read text from scanned photos?**
    A: No. It quickly copies normal selectable text already inside the PDF without running scan-reading (OCR).

---

## `/pdf/compress` — Compress PDF
- **How it works**
  1. Open a PDF file on your phone or computer.
  2. Pick a sharpness level (DPI) and image quality—remembering that text will turn into an image.
  3. Shrink pages one by one and compare the file size before and after.
- **Why it's private**
  - Each page is re-saved right inside your phone or computer.
  - Your PDF never leaves your device.
- **FAQs**
  - **Q: Why can I not select or copy text after shrinking the PDF?**
    A: To cut down file size, each page is saved as a compressed JPEG picture, so text becomes part of the picture. Keep your original file if you need selectable text.
  - **Q: What if the new PDF ends up bigger than the original?**
    A: The tool shows both sizes, warns you if it got bigger, and lets you download your original file again. (Already small text-only PDFs may not shrink.)
  - **Q: Why are pages compressed one at a time?**
    A: Handling one page at a time keeps memory usage low so big files do not crash your phone or browser.

---

## `/pdf/ocr` — Scanned PDF to Text (OCR)
- **How it works**
  1. Pick a scanned PDF and choose a sharpness level (150, 200, or 300 DPI).
  2. Tap Run OCR to read each page one by one on your device.
  3. Copy all the text or save it as a `.txt` file.
- **Why it's private**
  - Scanned pages are read locally using files hosted directly on this site.
  - No page images or text are sent to outside servers or external services.
- **FAQs**
  - **Q: Which languages can this tool read?**
    A: It currently reads English only.
  - **Q: Can I stop a long scan job halfway?**
    A: Yes. Tap Cancel at any time to stop reading.
  - **Q: Can I use this tool offline?**
    A: Yes. Tap "Make OCR available offline" on the page so your browser saves the reader files on your device.

---

## `/convert/word-to-pdf` — Word to PDF
- **How it works**
  1. Pick a `.docx` Word file from your phone or computer.
  2. Adjust paper size (A4 or Letter), margins, text size, and file name if needed.
  3. Tap Convert to PDF and download your finished PDF.
- **Why it's private**
  - Your `.docx` file is read and turned into a PDF right on your phone or computer.
  - No text, tables, or photos leave your device.
- **FAQs**
  - **Q: What Word formatting works here?**
    A: Headings, paragraphs (bold, italic, underline, links), bullet and numbered lists, simple tables, and embedded photos are converted. Basic layout; complex Word files with columns, floating boxes, headers, footers, or special fonts may look different.
  - **Q: Can I convert older `.doc` files?**
    A: No. Only `.docx` files work here. Save an older `.doc` file as `.docx` in Word or LibreOffice first.
  - **Q: Does this upload my resume or document anywhere?**
    A: No. Everything happens locally inside your browser after the tool loads.

---

## `/convert/markdown-to-pdf` — Markdown to PDF
- **How it works**
  1. Paste Markdown text or pick a `.md` or `.markdown` file from your device.
  2. Check the live preview and set paper size (A4 or Letter), margins, text size, and page numbers.
  3. Tap Export PDF to save your PDF locally.
- **Why it's private**
  - Your Markdown text is turned into a PDF right on your phone or computer.
  - Your notes and `.md` files never leave your device.
- **FAQs**
  - **Q: Which Markdown parts work here?**
    A: Basic layout: headings, paragraphs, bold, italic, numbered and bullet lists, inline code, code blocks, quotes, divider lines, and clickable links.
  - **Q: Are tables, images, or custom HTML supported?**
    A: No. To keep the converter simple, safe, and quick, tables, images, math blocks, and raw HTML are not shown in this basic layout.
  - **Q: Can people click links inside the saved PDF?**
    A: Yes. Standard website links (`http`, `https`) and `mailto` links remain clickable in the PDF.

---

## `/convert/pdf-to-word` — PDF to Word
- **How it works**
  1. Pick a PDF file from your phone or computer.
  2. Wait a moment while selectable text is pulled out, and choose page break or file name settings if needed.
  3. Tap Download `.docx` to save the Word file.
- **Why it's private**
  - Your PDF’s text is read and packed into a `.docx` file right on your phone or computer.
  - No pages, text, or Word files are uploaded anywhere.
- **FAQs**
  - **Q: Does PDF to Word keep photos, columns, or original design?**
    A: No. Text only; layout and images are not kept. Text is saved as clean paragraphs so you can edit or format it again in Word.
  - **Q: Why did my scanned PDF produce an empty document?**
    A: Scanned PDFs only have page pictures, not selectable text. Use Scanned PDF to Text (OCR) to read English text from scans.
  - **Q: Does this work on password-protected PDFs?**
    A: Yes. If a PDF is locked, it will ask for the password so it can unlock the file in memory on your device.

---

## `/pdf/sign` — Sign PDF
- **How it works**
  1. Pick a PDF file and move to the page you want to sign.
  2. Draw your signature on the pad (and add typed text or today’s date if you want), then place it on the page.
  3. Drag to move it, resize from the corner handle or slider, and tap Save signed PDF.
- **Why it's private**
  - Page previews and signature placement run right on your phone or computer.
  - Your signature and PDF never leave your device.
- **FAQs**
  - **Q: Can I sign using my finger on a phone or tablet?**
    A: Yes. The signature box is built for touch screens so the page does not jump while you draw or drag.
  - **Q: Is this an official government or Aadhaar/DSC digital signature?**
    A: No. It places a clean picture of your drawn signature, typed text, or date onto the page—useful for everyday forms and approvals, not verified cryptographic certificates.
  - **Q: Can I sign more than one page in the same PDF?**
    A: Yes. Use Previous and Next to move between pages and sign as many pages as you need before saving.

---

## `/utilities/qr-generator` — QR Code Generator
- **How it works**
  1. Type text or paste a website link to see your QR code right away.
  2. Pick the size, colours, white border space, and strength level.
  3. Tap Download PNG to save the QR code image.
- **Why it's private**
  - QR codes are made right inside your phone or computer.
  - Nothing you type is sent to a server or routed through tracking links.
- **FAQs**
  - **Q: Do these QR codes expire after a few days?**
    A: No. They hold your exact text or link directly, with no middleman or expiry date.
  - **Q: Which size and strength level should I pick?**
    A: 512 px and level M work well for most phones and normal prints. Pick 1024 px or level H if you are printing large posters or stickers that might get scratched.
  - **Q: Can I scan an existing QR code too?**
    A: Yes. Open QR Code Reader to scan codes from a saved photo or your camera.

---

## `/utilities/qr-reader` — QR Code Reader
- **How it works**
  1. Pick a photo that has a QR code, or switch to Camera scan to point your camera at one.
  2. Wait a second while your browser reads the QR code on your device.
  3. Copy the text or open the link shown on screen.
- **Why it's private**
  - Uploaded photos and live camera video are checked right on your phone or computer using your browser’s built-in reader.
  - No photos or camera video ever leave your device.
- **FAQs**
  - **Q: Why does the QR scanner say it is not supported in my browser?**
    A: This tool relies on your browser’s built-in QR reader, which some browsers (like desktop Firefox) do not include yet. Try Chrome, Edge, or Safari on a supported device.
  - **Q: Is my camera video saved or uploaded?**
    A: No. Live frames are checked in memory only and cleared as soon as you stop the camera or leave the page.
  - **Q: Need to make a QR code instead?**
    A: Open QR Code Generator to turn any text or website link into a downloadable PNG QR code.

---

## `/pdf/crop` — Crop PDF
- **How it works**
  1. Pick a PDF file to see a page preview (use Previous and Next to check other pages).
  2. Drag the crop box or its edges—or tap a quick trim button—and check the before-and-after preview.
  3. Choose All pages or type page numbers (like "1-3, 5"), then tap Crop PDF to save.
- **Why it's private**
  - Page previews and cropping happen right inside your phone or computer.
  - Your PDF never leaves your device.
- **FAQs**
  - **Q: Does cropping make text or pictures blurry?**
    A: No. Cropping updates the page view area without re-saving or lowering sharpness.
  - **Q: Does cropping erase private info that sits outside the cropped area?**
    A: No. Cropping only hides the outer margins from view—hidden content outside the box can still sit inside the file. Use Redact PDF to remove private details properly.
  - **Q: Can I crop only chosen pages?**
    A: Yes. Change "Apply crop to" from All pages to Page range and enter pages like "1-3, 5".

---

## `/pdf/redact` — Redact PDF
- **How it works**
  1. Pick a PDF file and go to the page that has private details.
  2. Drag across the page to draw solid black boxes over anything you want removed (use Undo or Remove selected if needed).
  3. Tap Export redacted PDF—pages with black boxes are turned into flat images one by one, while untouched pages stay normal.
- **Why it's private**
  - Everything runs right on your phone or computer with zero uploads.
  - On pages with black boxes, the underlying text is removed from the saved page image, not just hidden behind a sticker.
- **FAQs**
  - **Q: Can anyone copy or read the text hidden behind the black boxes?**
    A: No. Redacted pages are saved as flat images with the black boxes burned right into the picture, so the hidden text layer is gone.
  - **Q: Why can I not select text on redacted pages afterwards?**
    A: Turning redacted pages into flat images is necessary so no hidden text remains underneath. Pages where you did not draw boxes keep their normal selectable text.
  - **Q: Will large PDFs crash my phone?**
    A: Pages with black boxes are processed and cleared one page at a time to keep memory use low.

---

## `/pdf/unlock` — Unlock PDF
- **How it works**
  1. Pick a password-protected PDF file that belongs to you.
  2. Type the PDF password.
  3. Tap Unlock PDF to remove the lock locally and download the unlocked file.
- **Why it's private**
  - Unlocking happens right on your phone or computer using files hosted on this site, with no outside server calls.
  - Your password stays in memory only while unlocking, is cleared right away, and is never saved or recorded.
- **FAQs**
  - **Q: Does unlocking keep text selectable and original quality?**
    A: Yes. Pages, fonts, links, and selectable text stay exactly as they were—pages are not converted into pictures.
  - **Q: Can Unlock PDF open a file if I forgot the password?**
    A: No. It does not guess or break passwords—it only removes the lock from PDFs whose password you already know.
  - **Q: Is my password saved or sent anywhere?**
    A: No. Nothing is saved to disk or sent over the internet, and the password box clears automatically as soon as unlocking finishes.

---

# Part 2: `src/features/image/imageToolContent.ts` (Image Tools)

## `/image/compress` — Compress Image
- **How it works**
  1. Pick one or more JPG, PNG, or WebP photos from your device.
  2. Choose JPG or WebP and set either a quality slider or a target file size.
  3. Shrink locally and save photos one by one or together in a ZIP.
- **Why it's private**
  - Photos are opened and shrunk right on your phone or computer.
  - Your pictures never leave your device.
- **FAQs**
  - **Q: How does the target file size setting work?**
    A: The tool tries different quality levels (5% to 96%) on your device until it finds the clearest look that fits under your chosen KB or MB limit.
  - **Q: What if a huge photo still cannot fit under my target size?**
    A: The tool shows the smallest size possible at full dimensions and suggests trying WebP or making the pixel size smaller first with Resize Image.
  - **Q: How do I download many shrunk photos at once?**
    A: Save each photo on its own, or download all of them together in one ZIP file.

---

## `/image/resize` — Resize Image
- **How it works**
  1. Pick one or more photos from your phone or computer.
  2. Enter exact pixel width and height, pick a percentage, or choose a ready-made size.
  3. Apply the new size and save photos one by one or in a ZIP.
- **Why it's private**
  - Resizing runs right on your phone or computer.
  - No photos ever leave your device or touch a server.
- **FAQs**
  - **Q: How do I stop a photo from looking stretched?**
    A: Keep proportions locked—when you change the width, the height updates automatically to match.
  - **Q: Can I resize many photos together?**
    A: Yes. Pick a batch of photos to resize them all with the same size and download them individually or as a ZIP.
  - **Q: What happens if I make a small photo much larger?**
    A: The pixel size increases as you asked, though stretching a small photo larger can look soft or blurry.

---

## `/image/convert` — Convert Image Format
- **How it works**
  1. Pick one or more photos from your phone or computer.
  2. Choose JPG, PNG, WebP, or BMP (and pick a quality level for JPG or WebP).
  3. Convert locally and save each file or download all in a ZIP.
- **Why it's private**
  - Format conversion runs right inside your phone or computer.
  - No photos are uploaded to any conversion website.
- **FAQs**
  - **Q: What happens to see-through backgrounds when I change PNG to JPG or BMP?**
    A: JPG and BMP do not support see-through backgrounds, so transparent areas are filled with a solid colour (the tool warns you first).
  - **Q: When should I pick WebP instead of PNG?**
    A: Pick PNG for sharp logos and text without quality loss, and pick WebP when you want smaller files that still keep see-through backgrounds.
  - **Q: Does changing format remove hidden camera info?**
    A: Yes. Re-saving the photo creates a fresh file without copying original camera or GPS location tags.

---

## `/image/editor` — Crop & Edit Image
- **How it works**
  1. Open a photo from your phone or computer to see the live preview.
  2. Crop, turn, flip, or adjust brightness, contrast, and black-and-white tones.
  3. Save the finished photo as PNG, JPG, or WebP.
- **Why it's private**
  - All cropping, turning, and colour changes happen right on your phone or computer.
  - Your original photo stays untouched and is never uploaded.
- **FAQs**
  - **Q: Does saving overwrite my original photo?**
    A: No. You download a separate edited copy, leaving your original photo untouched.
  - **Q: What crop options do I have?**
    A: You can enter exact crop dimensions and positions or choose common shape ratios.
  - **Q: Why can big camera photos feel slow when moving sliders?**
    A: Very high-resolution photos have millions of pixels, so redrawing the live preview takes more effort from your phone or computer.

---

## `/image/watermark` — Watermark Image
- **How it works**
  1. Pick one or more JPG, PNG, WebP, or BMP photos.
  2. Choose a text stamp or a logo image, then pick where it sits (9-spot grid or repeated tiles), size, fade, angle, and margin.
  3. Tap Apply watermark to save full-size photos one by one or together in a ZIP.
- **Why it's private**
  - Stamps and ZIP files are made right on your phone or computer.
  - Your photos and logo never leave your device.
- **FAQs**
  - **Q: Can I watermark many photos at the same time?**
    A: Yes. Add multiple photos to stamp them all together and download the whole set in one ZIP file.
  - **Q: What kind of logo file looks cleanest?**
    A: A PNG or WebP logo with a see-through background sits neatly over photos, and you can adjust the fade slider so it looks subtle or bold.
  - **Q: Will the stamp look the same size on both big and small photos?**
    A: Yes. Stamp size and edge spacing scale to match each photo’s size so every file in a batch looks balanced.

---

## `/image/favicon` — Favicon Generator
- **How it works**
  1. Pick a logo or square picture (a 512×512 PNG or SVG works best).
  2. Choose how it fits (contain or cover), background colour or see-through, padding, and rounded corners while checking the live preview.
  3. Tap Generate favicon ZIP to save all five PNG icon sizes (16, 32, 180, 192, and 512 px) and copy the short HTML code for your site.
- **Why it's private**
  - All five PNG icons and the ZIP file are created right on your phone or computer.
  - Your logo is never uploaded to any outside server.
- **FAQs**
  - **Q: Which icon files are inside the ZIP?**
    A: You get `favicon-16x16.png`, `favicon-32x32.png`, `apple-touch-icon.png` (180×180), `icon-192.png`, and `icon-512.png`.
  - **Q: How do I keep tiny 16×16 browser tab icons clear?**
    A: Use a bold, simple symbol without tiny text and keep edge padding low. The tool shrinks icons in gradual steps so edges stay neat.
  - **Q: Where do I put the copied HTML lines?**
    A: Place the five PNG files in your website’s main public folder and paste the copied `<link>` lines inside the `<head>` part of your HTML page.

---

## `/image/remove-background` — Remove Background
- **How it works**
  1. Tap Download model before your first use to save the background-removal model (~20–23 MB) in your browser from this site.
  2. Pick a photo of a person or portrait (larger photos are automatically resized down to 1024 px so your device handles them smoothly).
  3. Tap Remove background, check the result on the checkerboard background, and save it as a transparent PNG.
- **Why it's private**
  - The AI model runs right on your phone or computer using files hosted on this site—nothing is sent to Hugging Face or outside CDNs.
  - Your photos never leave your device.
- **FAQs**
  - **Q: What kind of photos work best?**
    A: Best for people and portraits. It is not built for products, vehicles, or busy objects, where edges can look uneven.
  - **Q: Does it download the 20–23 MB model every time I open the page?**
    A: No. It downloads only once when you tap Download model and stays saved in your browser so future visits work straight away. You can also clear it anytime.
  - **Q: Why are large photos resized to 1024 px, and why can it be slow on phones?**
    A: Running an AI model on your own device uses heavy memory and battery, so capping size at 1024 px helps avoid crashes. It runs faster on laptops and desktops, and may be slow on phones.

---

## `/image/metadata` — Remove Photo Location & Info
- **How it works**
  1. Pick a JPG, PNG, or WebP photo to check hidden camera, date, and GPS location details.
  2. Choose your output format (PNG, JPG, or WebP) and quality.
  3. Save a clean copy of the photo with those hidden tags stripped out.
- **Why it's private**
  - Checking and cleaning hidden photo details happens right inside your phone or computer.
  - Your photos and any saved GPS location never leave your device.
- **FAQs**
  - **Q: How does this remove location details?**
    A: The tool draws your photo’s pixels onto a fresh image and re-saves it, leaving out hidden GPS, camera, and text tags.
  - **Q: Does cleaning metadata hide everything about where a photo was taken?**
    A: No. It clears hidden technical tags inside the file, but anything visible inside the picture—like street signs, number plates, or printed date stamps—stays visible unless you blur or black it out.
  - **Q: Will my cleaned photo turn sideways afterwards?**
    A: No. The upright orientation is kept properly in the saved pixels so your photo stays the right way up.

---

## `/image/blur` — Blur & Redact Image
- **How it works**
  1. Pick a JPG, PNG, WebP, or BMP photo from your device.
  2. Choose Blur, Pixelate, or Solid black, then drag boxes over anything you want to hide.
  3. Move boxes if needed, use Undo or Remove box, pick a file format, and tap Apply & download.
- **Why it's private**
  - All box drawing, blurring, pixelating, blacking out, and saving happen right on your phone or computer.
  - Re-saving the photo also strips hidden camera and GPS details, and nothing is uploaded.
- **FAQs**
  - **Q: Is blur safe for hiding Aadhaar numbers, passwords, or bank details?**
    A: No. Blur and pixelation are weaker than a solid black block because blurred text or numbers can sometimes be guessed. Always use Solid black for private information.
  - **Q: Does the downloaded photo stay full size?**
    A: Yes. The preview fits your screen comfortably, while the saved download draws every box onto your photo’s full original resolution.
  - **Q: Can I draw and move boxes easily on a phone?**
    A: Yes. You can draw and drag boxes smoothly with your finger without the screen scrolling accidentally.

---

## `/image/ocr` — Image to Text (OCR)
- **How it works**
  1. Pick a photo or screenshot that has English text.
  2. Tap Extract text to read the words right on your phone or computer.
  3. Copy the text or save it as a `.txt` file.
- **Why it's private**
  - Text reading runs locally using files hosted directly on this site with no outside server calls.
  - Your photo and copied text never leave your device.
- **FAQs**
  - **Q: Which languages can Image to Text read?**
    A: It currently reads English only.
  - **Q: Can I use this tool without internet?**
    A: Yes. Tap "Make OCR available offline" on the page to save the reader files inside your browser.
  - **Q: Why does text reading sometimes miss words?**
    A: Clear, straight, high-contrast printed text reads cleanly. Blurry, tilted, handwritten, or decorative text can cause mistakes.
