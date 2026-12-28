# File Rename & Lock Feature Audit Report

## 1. Lock File Extension Analysis (`.locked` vs `.ziplocked`)
- **Observation:** When locking files (including `.zip` archives) via the **Lock File** tool, the application uses `buildLockedFileName` in `src/services/lockFileService.ts` to append `.locked` to the original filename (e.g., `archive.zip.locked`).
- **Perception:** Because the original extension is `.zip` and the container extension is `.locked`, the resulting `.zip.locked` filename is often visually perceived or read as `.ziplocked`. 
- **Verification:** The dot (`.`) *is* present before `locked`, but clear visual separation or filename customization helps prevent user confusion with standard unzipping tools.

## 2. Tools With File Rename Facility Before Download
The following tools currently provide an editable output filename or suffix field before generating/downloading final output:
- **Lock File** (`LockFileTool.tsx`): Custom output filename input field.
- **ZIP Creator / ZIP Editor** (`ZipTool.tsx`, `ZipEditorTool.tsx`): Custom output ZIP archive filename.
- **Base64 Tool** (`FilePanel.tsx`): Custom decoded filename field.
- **QR Code & Barcode Generators**: Custom output image filename.
- **Quick Actions**: Custom filename suffix option.

## 3. Tools Without File Rename Facility Before Download
The following tools download output immediately with automatic naming derived from the input file without an inline rename prompt:
- **PDF Tools**: Merge PDF, Compress PDF, Split, Extract Pages, Reorder, Rotate, Redact, Sign, Watermark, OCR, Metadata, and Bookmarks (e.g., `document-compressed.pdf`).
- **Image Tools**: Compress Image, Resize, Convert, HEIC Converter, Blur, Watermark, ID Card Merger, Passport Sheet, Screenshot Splitter, Background Remover, and EXIF/GPS Stripper (e.g., `photo-compressed.jpg`).
- **Convert Tools**: PDF to Word (`.docx`), Word to PDF (`.pdf`), and Markdown to PDF (`.pdf`).

## 4. Suggested Fixes
1. **Enhanced Extension Clarity:** Ensure lock file output naming makes the container boundary clear to users.
2. **Universal Rename Option:** Consider adding an optional filename input field to the download panel across PDF and Image processing tools.
