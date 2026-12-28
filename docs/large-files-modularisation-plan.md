# Large Files & Modularisation Plan

This document identifies files in the Private Toolkit codebase that exceed 400 lines and outlines a structured modularisation plan to maintain high code quality, readability, testability, and adherence to file size targets (<400 lines where applicable).

## 1. Identified Files Over 400 Lines

### A. Tool Components (`*.tsx`)
- `src/features/image/screenshotSplitter/ScreenshotSplitterToolView.tsx` (678 lines)
- `src/features/pdf/PageToolsTool.tsx` (676 lines)
- `src/features/image/ImageFaviconTool.tsx` (643 lines)
- `src/features/convert/MarkdownToPdfTool.tsx` (639 lines)
- `src/features/image/ImageRemoveBgTool.tsx` (619 lines)
- `src/features/utilities/ZipTool.tsx` (615 lines)
- `src/features/pdf/PageEditorTool.tsx` (608 lines)
- `src/features/image/ImageCompressTool.tsx` (599 lines)
- `src/features/utilities/BarcodeGeneratorTool.tsx` (598 lines)
- `src/features/private/CleanUrlTool.tsx` (591 lines)
- `src/features/pdf/ScannedPdfToTextTool.tsx` (590 lines)
- `src/features/pdf/ComparePdfsTool.tsx` (589 lines)
- `src/features/image/ImageResizeTool.tsx` (571 lines)
- `src/features/private/LockTextPanel.tsx` (552 lines)
- `src/features/pdf/PdfBookmarksTool.tsx` (544 lines)
- `src/features/utilities/ZipEditorTool.tsx` (534 lines)
- `src/features/private/Sha256Tool.tsx` (533 lines)
- `src/features/pdf/MergePdfTool.tsx` (513 lines)
- `src/features/image/ImageMetadataTool.tsx` (502 lines)
- `src/features/private/PasswordGeneratorTool.tsx` (500 lines)
- `src/features/image/HeicConverterTool.tsx` (497 lines)
- `src/features/pdf/PdfToImagesTool.tsx` (492 lines)
- `src/features/private/EmailHeaderTool.tsx` (487 lines)
- `src/features/convert/PdfToWordTool.tsx` (480 lines)
- `src/features/utilities/AgeCalculatorTool.tsx` (472 lines)
- `src/features/utilities/QrReaderTool.tsx` (470 lines)
- `src/features/utilities/JsonFormatterTool.tsx` (470 lines)
- `src/features/pdf/ExtractPagesTool.tsx` (469 lines)
- `src/features/pdf/SplitPdfTool.tsx` (466 lines)
- `src/features/image/ImageOcrTool.tsx` (462 lines)
- `src/features/private/LockFileTool.tsx` (453 lines)
- `src/features/convert/WordToPdfTool.tsx` (453 lines)
- `src/features/pdf/TextToPdfTool.tsx` (436 lines)
- `src/features/utilities/CsvJsonTool.tsx` (425 lines)
- `src/features/utilities/TimestampConverterTool.tsx` (421 lines)
- `src/features/pdf/ImagesToPdfTool.tsx` (421 lines)
- `src/features/private/sha256/CompareTwoFilesPanel.tsx` (401 lines)

### B. Services & Core Logic (`*.ts`)
- `src/features/pdf/pdfToolContent/organize.ts` (979 lines)
- `src/features/pdf/pdfToolContent/utilitiesAndPrivate.ts` (754 lines)
- `src/services/imageService.ts` (693 lines)
- `src/services/exifService.ts` (639 lines)
- `src/features/image/imageToolContent/createAndPrivacy.ts` (604 lines)
- `src/features/utilities/zipEditor/useZipEditor.ts` (598 lines)
- `src/services/passportPhotoSheetService.ts` (572 lines)
- `src/services/lockFileService.ts` (536 lines)
- `src/services/ocrService.ts` (514 lines)
- `src/services/pdf/convert.ts` (494 lines)
- `src/services/pdf/pages.ts` (434 lines)
- `src/services/signPdfService.ts` (430 lines)
- `src/services/blurImageService.ts` (405 lines)

### C. Route Metadata & SEO (`*.ts`)
- `src/routeMeta/pdf.ts` (708 lines)
- `src/lib/hubSeo.ts` (544 lines)
- `src/routeMeta/image.ts` (460 lines)
- `src/index.css` (433 lines)

---

## 2. Modularisation Strategy & Action Plan

### Strategy 1: Component Decomposition (`*.tsx`)
For large React tool components (>400 lines), split responsibilities into:
1. **`use*State.ts`**: Encapsulate file selection, input states, options, web worker dispatch, and progress tracking.
2. **`*SettingsPanel.tsx`**: Render configuration sliders, toggles, dropdowns, and target size selectors.
3. **`*PreviewCanvas.tsx` / `*PreviewPanel.tsx`**: Handle image cropping, PDF page thumbnails, or split preview grids.
4. **`*ResultPanel.tsx`**: Present success outputs, before/after compression stats, and download options (ZIP vs. separate files).

### Strategy 2: Service Refactoring (`*.ts`)
For monolithic services (`imageService.ts`, `exifService.ts`, `passportPhotoSheetService.ts`, `ocrService.ts`, `pdfToolContent/*.ts`):
1. **Domain Extraction**: Separate pure geometric calculations or helper parsers into dedicated utility files (e.g. `*Geometry.ts` or `*Parser.ts`).
2. **Sub-module Routing**: Split large feature routing content files (like `organize.ts` and `utilitiesAndPrivate.ts`) into smaller per-tool action handlers under a feature directory.

### Strategy 3: Metadata Partitioning (`routeMeta/`)
1. **Category Splitting**: Partition monolithic route metadata files like `routeMeta/pdf.ts` into sub-files (e.g. `routeMeta/pdf/mergeAndSplit.ts`, `routeMeta/pdf/securityAndOcr.ts`) and re-export them from a unified index.
