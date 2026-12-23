import {
  CsvJsonError,
  PREVIEW_ROW_LIMIT,
  getLineSnippet,
  offsetToLineCol,
  stripBom,
  type ConversionResult,
  type CsvDelimiter,
  type JsonToCsvOptions,
} from './csvJsonTypes';

function parseJsonSyntaxError(input: string, err: unknown): CsvJsonError {
  const message = err instanceof Error ? err.message : 'Invalid JSON.';
  let line: number | null = null;
  let column: number | null = null;

  const lineColMatch = /line\s+(\d+)\s+column\s+(\d+)/i.exec(message);
  if (lineColMatch) {
    line = Number(lineColMatch[1]);
    column = Number(lineColMatch[2]);
  } else {
    const posMatch = /position\s+(\d+)/i.exec(message);
    if (posMatch) {
      const pos = Number(posMatch[1]);
      if (Number.isFinite(pos)) {
        const lc = offsetToLineCol(input, pos);
        line = lc.line;
        column = lc.column;
      }
    } else if (/unexpected end of json input/i.test(message) && input.length > 0) {
      const lc = offsetToLineCol(input, input.length);
      line = lc.line;
      column = lc.column;
    }
  }

  return new CsvJsonError(message, line, column, getLineSnippet(input, line));
}

function isPlainObject(value: unknown): value is Record<string, unknown> {
  return value !== null && typeof value === 'object' && !Array.isArray(value);
}

function flattenRecord(
  obj: Record<string, unknown>,
  prefix = '',
  target: Record<string, unknown> = {}
): Record<string, unknown> {
  const keys = Object.keys(obj);
  if (keys.length === 0 && prefix) {
    target[prefix] = '';
    return target;
  }

  for (const key of keys) {
    const nextKey = prefix ? `${prefix}.${key}` : key;
    const val = obj[key];
    if (isPlainObject(val)) {
      flattenRecord(val, nextKey, target);
    } else {
      target[nextKey] = val;
    }
  }
  return target;
}

function formatCellForCsv(value: unknown): string {
  if (value === null || value === undefined) return '';
  if (typeof value === 'string') return value;
  if (typeof value === 'number' || typeof value === 'boolean') return String(value);
  return JSON.stringify(value);
}

export function escapeCsvCell(value: string, delimiter: CsvDelimiter): string {
  if (
    value.includes(delimiter) ||
    value.includes('"') ||
    value.includes('\n') ||
    value.includes('\r')
  ) {
    return `"${value.replace(/"/g, '""')}"`;
  }
  return value;
}

function buildCsvFromObjects(
  records: Record<string, unknown>[],
  options: JsonToCsvOptions
): ConversionResult {
  const headers: string[] = [];
  const seenHeaders = new Set<string>();

  for (const record of records) {
    for (const key of Object.keys(record)) {
      if (!seenHeaders.has(key)) {
        seenHeaders.add(key);
        headers.push(key);
      }
    }
  }

  if (headers.length === 0) {
    return {
      output: '',
      rowCount: records.length,
      columnCount: 0,
      delimiterUsed: options.delimiter,
      headers: [],
      previewRows: [],
    };
  }

  const dataRows = records.map((record) =>
    headers.map((header) => formatCellForCsv(record[header]))
  );

  const allCsvLines: string[] = [];
  if (options.includeHeader) {
    allCsvLines.push(
      headers.map((h) => escapeCsvCell(h, options.delimiter)).join(options.delimiter)
    );
  }
  for (const row of dataRows) {
    allCsvLines.push(
      row.map((cell) => escapeCsvCell(cell, options.delimiter)).join(options.delimiter)
    );
  }

  return {
    output: allCsvLines.join('\n'),
    rowCount: dataRows.length,
    columnCount: headers.length,
    delimiterUsed: options.delimiter,
    headers,
    previewRows: dataRows.slice(0, PREVIEW_ROW_LIMIT),
  };
}

export function jsonToCsv(rawText: string, options: JsonToCsvOptions): ConversionResult {
  const cleaned = stripBom(rawText);
  let parsed: unknown;
  try {
    parsed = JSON.parse(cleaned);
  } catch (err) {
    throw parseJsonSyntaxError(cleaned, err);
  }

  if (Array.isArray(parsed)) {
    if (parsed.length === 0) {
      return {
        output: '',
        rowCount: 0,
        columnCount: 0,
        delimiterUsed: options.delimiter,
        headers: [],
        previewRows: [],
      };
    }

    if (parsed.every((item) => Array.isArray(item))) {
      const arrays = parsed as unknown[][];
      const maxCols = arrays.reduce((max, row) => Math.max(max, row.length), 0);
      const stringRows = arrays.map((row) =>
        Array.from({ length: maxCols }, (_, col) =>
          col < row.length ? formatCellForCsv(row[col]) : ''
        )
      );

      const hasHeaderRow = options.includeHeader && stringRows.length > 0;
      const headers = hasHeaderRow
        ? stringRows[0].map((h, i) => h || `Column ${i + 1}`)
        : Array.from({ length: maxCols }, (_, i) => `Column ${i + 1}`);
      const previewSource = hasHeaderRow ? stringRows.slice(1) : stringRows;

      const csv = stringRows
        .map((row) => row.map((cell) => escapeCsvCell(cell, options.delimiter)).join(options.delimiter))
        .join('\n');

      return {
        output: csv,
        rowCount: hasHeaderRow ? Math.max(0, stringRows.length - 1) : stringRows.length,
        columnCount: maxCols,
        delimiterUsed: options.delimiter,
        headers,
        previewRows: previewSource.slice(0, PREVIEW_ROW_LIMIT),
      };
    }

    const normalizedRows: Record<string, unknown>[] = parsed.map((item) => {
      if (isPlainObject(item)) {
        return options.flattenNested ? flattenRecord(item) : item;
      }
      return { value: item };
    });

    return buildCsvFromObjects(normalizedRows, options);
  }

  if (isPlainObject(parsed)) {
    const single = options.flattenNested ? flattenRecord(parsed) : parsed;
    return buildCsvFromObjects([single], options);
  }

  throw new CsvJsonError(
    'JSON root must be an array of objects, an array of arrays, or a single object.'
  );
}
