import { buildSuffixedFilename, dedupeOutputFilenames } from '../../../lib/batchNames.ts';

export const ROTATE_ZIP_NAME = 'rotated-pdfs.zip';

export type RotateAngle = 90 | 180 | 270;

export interface RotatePageSpec {
  sourcePageNumber: number;
  rotation: number;
}

export function buildRotateAllSpecs(pageCount: number, angle: RotateAngle): RotatePageSpec[] {
  const safeCount = Number.isFinite(pageCount) && pageCount > 0 ? Math.floor(pageCount) : 0;
  return Array.from({ length: safeCount }, (_, idx) => ({
    sourcePageNumber: idx + 1,
    rotation: angle,
  }));
}

export function buildBatchRotatedPdfFilenames(names: readonly string[]): string[] {
  return dedupeOutputFilenames(names, (name) =>
    buildSuffixedFilename(name, '-rotated', '.pdf', 'document')
  );
}
