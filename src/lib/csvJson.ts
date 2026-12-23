import {
  CsvJsonError,
  PREVIEW_ROW_LIMIT,
  getLineSnippet,
  stripBom,
  type ConversionResult,
  type CsvDelimiter,
  type CsvToJsonOptions,
  type DelimiterOption,
  type JsonIndentOption,
} from './csvJsonTypes';

export * from './csvJsonTypes';
export { escapeCsvCell, jsonToCsv } from './jsonToCsv';

const CANDIDATE_DELIMITERS: CsvDelimiter[] = [',', '\t', ';', '|'];

/**
 * Detect the most likely delimiter across the first non-empty lines, ignoring quoted text.
 */
export function detectCsvDelimiter(rawText: string): CsvDelimiter {
  const text = stripBom(rawText);
  if (!text.trim()) return ',';

  const lineCounts: Array<Record<CsvDelimiter, number>> = [];
  let inQuotes = false;
  let current: Record<CsvDelimiter, number> = { ',': 0, '\t': 0, ';': 0, '|': 0 };
  let hasNonSpaceOnLine = false;

  for (let i = 0; i < text.length && lineCounts.length < 10; i += 1) {
    const ch = text[i];
    if (ch === '"') {
      hasNonSpaceOnLine = true;
      if (inQuotes && text[i + 1] === '"') {
        i += 1;
      } else {
        inQuotes = !inQuotes;
      }
      continue;
    }

    if (!inQuotes && (ch === '\n' || ch === '\r')) {
      if (ch === '\r' && text[i + 1] === '\n') {
        i += 1;
      }
      if (hasNonSpaceOnLine) {
        lineCounts.push(current);
      }
      current = { ',': 0, '\t': 0, ';': 0, '|': 0 };
      hasNonSpaceOnLine = false;
      continue;
    }

    if (ch !== ' ') {
      hasNonSpaceOnLine = true;
    }

    if (!inQuotes && (ch === ',' || ch === '\t' || ch === ';' || ch === '|')) {
      current[ch] += 1;
    }
  }

  if (hasNonSpaceOnLine && lineCounts.length < 10) {
    lineCounts.push(current);
  }

  if (lineCounts.length === 0) return ',';

  let best: CsvDelimiter = ',';
  let bestScore = -1;

  for (const delim of CANDIDATE_DELIMITERS) {
    const firstCount = lineCounts[0][delim];
    if (firstCount === 0) continue;

    let consistentLines = 0;
    let totalCount = 0;
    for (const counts of lineCounts) {
      totalCount += counts[delim];
      if (counts[delim] === firstCount) {
        consistentLines += 1;
      }
    }

    const consistencyRatio = consistentLines / lineCounts.length;
    const score = consistencyRatio * 1000 + totalCount;
    if (score > bestScore) {
      bestScore = score;
      best = delim;
    }
  }

  return bestScore > 0 ? best : ',';
}

export function parseCsv(
  rawText: string,
  delimiterOption: DelimiterOption = 'auto'
): { rows: string[][]; delimiter: CsvDelimiter } {
  const text = stripBom(rawText);
  const delimiter: CsvDelimiter =
    delimiterOption === 'auto' ? detectCsvDelimiter(text) : delimiterOption;

  if (!text.trim()) {
    return { rows: [], delimiter };
  }

  const rows: string[][] = [];
  let row: string[] = [];
  let field = '';
  let inQuotes = false;
  let atFieldStart = true;
  let line = 1;
  let quoteStartLine = 1;

  for (let i = 0; i < text.length; i += 1) {
    const ch = text[i];

    if (inQuotes) {
      if (ch === '"') {
        if (text[i + 1] === '"') {
          field += '"';
          i += 1;
        } else {
          inQuotes = false;
          atFieldStart = false;
        }
      } else if (ch === '\r') {
        if (text[i + 1] === '\n') {
          i += 1;
        }
        field += '\n';
        line += 1;
      } else if (ch === '\n') {
        field += '\n';
        line += 1;
      } else {
        field += ch;
      }
      continue;
    }

    if (atFieldStart && ch === '"') {
      inQuotes = true;
      atFieldStart = false;
      quoteStartLine = line;
      continue;
    }

    if (ch === delimiter) {
      row.push(field);
      field = '';
      atFieldStart = true;
      continue;
    }

    if (ch === '\r' || ch === '\n') {
      if (ch === '\r' && text[i + 1] === '\n') {
        i += 1;
      }
      row.push(field);
      if (!(row.length === 1 && row[0] === '')) {
        rows.push(row);
      }
      row = [];
      field = '';
      atFieldStart = true;
      line += 1;
      continue;
    }

    field += ch;
    atFieldStart = false;
  }

  if (inQuotes) {
    throw new CsvJsonError(
      `Unclosed quoted field starting on line ${quoteStartLine}.`,
      quoteStartLine,
      null,
      getLineSnippet(text, quoteStartLine)
    );
  }

  if (!atFieldStart || row.length > 0) {
    row.push(field);
    if (!(row.length === 1 && row[0] === '')) {
      rows.push(row);
    }
  }

  return { rows, delimiter };
}

function inferCellValue(raw: string, inferTypes: boolean): unknown {
  if (!inferTypes) return raw;
  if (raw === 'true') return true;
  if (raw === 'false') return false;
  if (raw === 'null') return null;

  if (/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(raw)) {
    const num = Number(raw);
    if (Number.isFinite(num)) {
      if (!raw.includes('.') && !/[eE]/.test(raw) && !Number.isSafeInteger(num)) {
        return raw;
      }
      return num;
    }
  }

  return raw;
}

function makeUniqueHeaders(rawHeaders: string[]): string[] {
  const used = new Set<string>();
  return rawHeaders.map((raw, idx) => {
    const base = raw.trim() || `column_${idx + 1}`;
    if (!used.has(base)) {
      used.add(base);
      return base;
    }
    let suffix = 2;
    while (used.has(`${base} (${suffix})`)) {
      suffix += 1;
    }
    const candidate = `${base} (${suffix})`;
    used.add(candidate);
    return candidate;
  });
}

function stringifyJson(value: unknown, indent: JsonIndentOption): string {
  if (indent === 'compact') return JSON.stringify(value);
  return JSON.stringify(value, null, Number(indent));
}

export function csvToJson(rawText: string, options: CsvToJsonOptions): ConversionResult {
  const { rows, delimiter } = parseCsv(rawText, options.delimiter);
  if (rows.length === 0) {
    return {
      output: '[]',
      rowCount: 0,
      columnCount: 0,
      delimiterUsed: delimiter,
      headers: [],
      previewRows: [],
    };
  }

  if (options.hasHeader) {
    const maxCols = rows.reduce((max, r) => Math.max(max, r.length), 0);
    const paddedHeaderRow = Array.from({ length: maxCols }, (_, i) => rows[0][i] ?? '');
    const headers = makeUniqueHeaders(paddedHeaderRow);
    const dataRows = rows.slice(1);

    const records = dataRows.map((row) => {
      const record: Record<string, unknown> = {};
      for (let col = 0; col < headers.length; col += 1) {
        record[headers[col]] = inferCellValue(row[col] ?? '', options.inferTypes);
      }
      return record;
    });

    const previewRows = dataRows
      .slice(0, PREVIEW_ROW_LIMIT)
      .map((row) => headers.map((_, col) => row[col] ?? ''));

    return {
      output: stringifyJson(records, options.indent),
      rowCount: dataRows.length,
      columnCount: headers.length,
      delimiterUsed: delimiter,
      headers,
      previewRows,
    };
  }

  const maxCols = rows.reduce((max, r) => Math.max(max, r.length), 0);
  const headers = Array.from({ length: maxCols }, (_, i) => `Column ${i + 1}`);
  const matrix = rows.map((row) => row.map((cell) => inferCellValue(cell, options.inferTypes)));
  const previewRows = rows
    .slice(0, PREVIEW_ROW_LIMIT)
    .map((row) => headers.map((_, col) => row[col] ?? ''));

  return {
    output: stringifyJson(matrix, options.indent),
    rowCount: rows.length,
    columnCount: maxCols,
    delimiterUsed: delimiter,
    headers,
    previewRows,
  };
}
