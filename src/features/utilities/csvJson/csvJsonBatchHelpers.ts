import { dedupeOutputFilenames } from '../../../lib/batchNames.ts';

export type CsvJsonDirection = 'csv-to-json' | 'json-to-csv';

export const CSV_TO_JSON_ZIP_NAME = 'converted-json.zip';
export const JSON_TO_CSV_ZIP_NAME = 'converted-csv.zip';

export function toCsvJsonOutputFilename(
  sourceName: string | null,
  direction: CsvJsonDirection
): string {
  const ext = direction === 'csv-to-json' ? 'json' : 'csv';
  if (!sourceName) return `converted.${ext}`;
  const cleaned = sourceName.trim().replace(/[<>:"/\\|?*\x00-\x1f]/g, '');
  const stem = cleaned.replace(/\.[^.]+$/, '').trim() || 'converted';
  return `${stem}.${ext}`;
}

export function buildBatchCsvJsonFileNames(
  names: readonly string[],
  direction: CsvJsonDirection
): string[] {
  return dedupeOutputFilenames(names, (name) =>
    toCsvJsonOutputFilename(name, direction)
  );
}
