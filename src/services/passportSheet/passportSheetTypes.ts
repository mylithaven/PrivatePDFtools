export const PASSPORT_DPI = 300;
export const MM_TO_PT = 72 / 25.4;
export const MM_TO_PX_300DPI = PASSPORT_DPI / 25.4;

export type PassportSizePresetId = '35x45mm' | '2x2in' | '35x35mm' | '25x35mm' | 'custom';
export type PassportSheetId = '4x6in' | 'a4';
export type PassportCopyCount = 6 | 8 | 12;
export type PassportOutputFormat = 'pdf' | 'png';

export interface PassportSizePreset {
  id: Exclude<PassportSizePresetId, 'custom'>;
  label: string;
  hint: string;
  widthMm: number;
  heightMm: number;
}

export const PASSPORT_SIZE_PRESETS: readonly PassportSizePreset[] = [
  { id: '35x45mm', label: '35 × 45 mm', hint: 'India / EU / UK', widthMm: 35, heightMm: 45 },
  { id: '2x2in', label: '2 × 2 inch', hint: 'US / Visa / OCI (50.8 mm)', widthMm: 50.8, heightMm: 50.8 },
  { id: '35x35mm', label: '35 × 35 mm', hint: 'Square ID / Forms', widthMm: 35, heightMm: 35 },
  { id: '25x35mm', label: '25 × 35 mm', hint: 'Stamp size', widthMm: 25, heightMm: 35 },
] as const;

export const PASSPORT_SHEET_SIZES: Record<
  PassportSheetId,
  { label: string; widthMm: number; heightMm: number; hint: string }
> = {
  '4x6in': { label: '4 × 6 inch', widthMm: 101.6, heightMm: 152.4, hint: 'Standard photo print' },
  a4: { label: 'A4', widthMm: 210, heightMm: 297, hint: 'Office / home printer' },
};

export const PASSPORT_COPY_COUNTS: readonly PassportCopyCount[] = [6, 8, 12] as const;

export interface PassportCropState {
  /** Zoom multiplier >= 1. 1 fits the image completely over the frame. */
  zoom: number;
  /** Pan offset in [-1, 1] relative to available horizontal crop slack. */
  offsetX: number;
  /** Pan offset in [-1, 1] relative to available vertical crop slack. */
  offsetY: number;
}

export interface PassportSheetOptions {
  photoWidthMm: number;
  photoHeightMm: number;
  sheetId: PassportSheetId;
  copies: PassportCopyCount;
  cutGuides: boolean;
  format: PassportOutputFormat;
  crop: PassportCropState;
}

export interface SourceCropRectPx {
  sx: number;
  sy: number;
  sw: number;
  sh: number;
}

export interface TilePlacementMm {
  xMm: number;
  yMm: number;
  widthMm: number;
  heightMm: number;
}

export interface PassportSheetLayout {
  sheetWidthMm: number;
  sheetHeightMm: number;
  orientation: 'portrait' | 'landscape';
  photoWidthMm: number;
  photoHeightMm: number;
  cols: number;
  rows: number;
  gapXmm: number;
  gapYmm: number;
  marginXmm: number;
  marginYmm: number;
  requestedCopies: number;
  placedCopies: number;
  maxFitCopies: number;
  fitsAtActualSize: boolean;
  tiles: TilePlacementMm[];
  warning: string | null;
}

export interface PassportSheetResult {
  blob: Blob;
  name: string;
  format: PassportOutputFormat;
  widthPx: number;
  heightPx: number;
  sheetWidthMm: number;
  sheetHeightMm: number;
  placedCopies: number;
  fitsAtActualSize: boolean;
}
