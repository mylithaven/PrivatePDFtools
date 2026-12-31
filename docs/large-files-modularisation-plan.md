# Large Files & Modularisation Plan

- **Re-audited:** 2026-12-30
- **Rule referenced:** `CODE-1` (no file over ~400 lines; one job per file), `CODE-2`–`CODE-4`, `CODE-7`, `TEST-1`–`TEST-2`
- **Progress vs. previous snapshot:** **12 files** in `src/` exceed 400 lines (down from **54**). **47** of the original 54 files are now under 400 lines; **7** remain, and **5** newer files have crossed 400 lines. *(Root build file `vite.config.ts` is also tracked separately at 874 lines.)*

---

## 1. Current Files Over 400 Lines (`src/`)

### A. Components (`*.tsx`) — 5 files
| Lines | File | Origin | Suggested Split |
| ---: | --- | --- | --- |
| 536 | `src/features/smartdrop/ToolPickerDialog.tsx` | New | Extract `useToolPickerState.ts`, `ToolPickerHeader.tsx`, `ToolPickerTabsBar.tsx` |
| 470 | `src/features/utilities/JsonFormatterTool.tsx` | Original | Extract `jsonFormatterLogic.ts` (+ tests), `useJsonFormatterState.ts`, result/panel subcomponents |
| 462 | `src/features/smartdrop/ZipExtractView.tsx` | New | Extract `useZipExtractState.ts` and toolbar/summary subcomponents |
| 421 | `src/features/utilities/TimestampConverterTool.tsx` | Original | Extract `useTimestampConverterState.ts` and section cards (logic already in `timestamp/timestampUtils.ts`) |
| 401 | `src/features/private/sha256/CompareTwoFilesPanel.tsx` | Original | Borderline (1 line over); extract hash-comparison result row/card if touched |

### B. Services (`*.ts`) — 4 files
| Lines | File | Origin | Suggested Split |
| ---: | --- | --- | --- |
| 454 | `src/services/idCardMergerService.ts` | New | Separate layout/geometry math (+ tests) from canvas compositing |
| 434 | `src/services/pdf/pages.ts` | Original | Split rotate/delete/reorder/duplicate helpers into cohesive sub-modules |
| 430 | `src/services/signPdfService.ts` | Original | Separate signature placement/rendering helpers from main save pipeline |
| 405 | `src/services/blurImageService.ts` | Original | Borderline (5 lines over); extract region-blur canvas helper if touched |

### C. Content & Styles — 3 files
| Lines | File | Origin | Notes |
| ---: | --- | --- | --- |
| 454 | `src/features/pdf/pdfToolContent/qr.ts` | New | Static localized tool guide copy; split by generator vs. reader if growing |
| 454 | `src/features/pdf/pdfToolContent/editAndSecure.ts` | New | Static localized tool guide copy; split into `edit.ts` and `secure.ts` if growing |
| 433 | `src/index.css` | Original | Single Tailwind entry stylesheet (low priority unless adding major styles) |

### D. Root Build Config (outside `src/`) — 1 file
| Lines | File | Notes |
| ---: | --- | --- |
| 874 | `vite.config.ts` | Inline prerender, asset-copy, SW-precache, and dev middleware plugins; can be extracted into `scripts/vitePlugins/*` later |

---

## 2. Near-Threshold Watch List (`380–399` lines)

Avoid adding new features directly into these without extracting first:

| Lines | File |
| ---: | --- |
| 397 | `src/features/pdf/lock/useLockPdfState.ts` |
| 395 | `src/features/image/watermark/useImageWatermarkState.ts` |
| 391 | `src/lib/toolSearch.ts` |
| 389 | `src/features/utilities/CsvJsonTool.tsx` |
| 388 | `src/routes.tsx` |
| 387 | `src/services/screenshotSplitterService.ts` |
| 386 | `src/features/pdf/unlock/useUnlockPdfState.ts` |
| 384 | `src/services/zipExtractService.ts` |
| 384 | `src/features/utilities/zipEditor/useZipEditor.ts` |
| 383 | `src/features/convert/pdfToWord/usePdfToWordState.ts` |
| 382 | `src/services/zipEditService.ts` |
| 382 | `src/features/pdf/DeletePdfPagesTool.tsx` |
| 381 | `src/features/pdf/sign/PlacementCanvas.tsx` |

---

## 3. Completed Since Previous Snapshot (47 of 54 Original Files Resolved)

All other files from the previous snapshot are now under 400 lines, including recent refactors:
- `src/features/private/EmailHeaderTool.tsx`: **488 → 48 lines** (`emailHeader/`)
- `src/features/smartdrop/QuickActionResultsPanel.tsx`: **475 → 87 lines** (`quickActionResults/`)
- `src/features/utilities/AgeCalculatorTool.tsx`: **473 → 103 lines** (`ageCalculator/`, preserving all re-exports)
- Previously resolved tool screens (all now <400 lines): `ScreenshotSplitterToolView.tsx`, `PageToolsTool.tsx`, `ImageFaviconTool.tsx`, `MarkdownToPdfTool.tsx`, `ImageRemoveBgTool.tsx`, `ZipTool.tsx`, `PageEditorTool.tsx`, `ImageCompressTool.tsx`, `BarcodeGeneratorTool.tsx`, `CleanUrlTool.tsx`, `ScannedPdfToTextTool.tsx`, `ComparePdfsTool.tsx`, `ImageResizeTool.tsx`, `LockTextPanel.tsx`, `PdfBookmarksTool.tsx`, `ZipEditorTool.tsx`, `Sha256Tool.tsx`, `MergePdfTool.tsx`, `ImageMetadataTool.tsx`, `PasswordGeneratorTool.tsx`, `HeicConverterTool.tsx`, `PdfToImagesTool.tsx`, `PdfToWordTool.tsx`, `QrReaderTool.tsx`, `ExtractPagesTool.tsx`, `SplitPdfTool.tsx`, `ImageOcrTool.tsx`, `LockFileTool.tsx`, `WordToPdfTool.tsx`, `TextToPdfTool.tsx`, `CsvJsonTool.tsx`, `ImagesToPdfTool.tsx`.
- Previously resolved services/data/SEO files (all now <400 lines): `pdfToolContent/organize.ts`, `pdfToolContent/utilitiesAndPrivate.ts`, `imageService.ts`, `exifService.ts`, `imageToolContent/createAndPrivacy.ts`, `zipEditor/useZipEditor.ts`, `passportPhotoSheetService.ts`, `lockFileService.ts`, `ocrService.ts`, `pdf/convert.ts`, `routeMeta/pdf.ts`, `hubSeo.ts`, `routeMeta/image.ts`.

---

## 4. Recommended Modularisation Order

Follow the same thin-shell pattern used for Sign, Email Header, Quick Action Results, and Age Calculator (keep original exports working per `CODE-7`, add `*.test.ts` for pure logic per `TEST-2`, delete nothing, verify with `npm run lint`, `npm test`, and `npm run build` per `TEST-1`):

1. **SmartDrop dialogs (highest active churn):** `ToolPickerDialog.tsx` (536) and `ZipExtractView.tsx` (462).
2. **Remaining tool screens:** `JsonFormatterTool.tsx` (470) and `TimestampConverterTool.tsx` (421).
3. **Services:** `idCardMergerService.ts` (454), `pdf/pages.ts` (434), `signPdfService.ts` (430).
4. **Opportunistic (only when next edited):** `CompareTwoFilesPanel.tsx` (401), `blurImageService.ts` (405), `pdfToolContent/qr.ts` (454), `pdfToolContent/editAndSecure.ts` (454), `src/index.css` (433), and `vite.config.ts` (874).
