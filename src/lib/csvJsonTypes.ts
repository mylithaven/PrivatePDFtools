export type CsvDelimiter = ',' | ';' | '\t' | '|';
export type DelimiterOption = 'auto' | CsvDelimiter;
export type JsonIndentOption = '2' | '4' | 'compact';

export interface CsvToJsonOptions {
  delimiter: DelimiterOption;
  hasHeader: boolean;
  inferTypes: boolean;
  indent: JsonIndentOption;
}

export interface JsonToCsvOptions {
  delimiter: CsvDelimiter;
  flattenNested: boolean;
  includeHeader: boolean;
}

export interface ConversionResult {
  output: string;
  rowCount: number;
  columnCount: number;
  delimiterUsed: CsvDelimiter;
  headers: string[];
  previewRows: string[][];
}

export interface ConversionErrorInfo {
  message: string;
  line: number | null;
  column: number | null;
  snippet: string | null;
}

export class CsvJsonError extends Error {
  readonly line: number | null;
  readonly column: number | null;
  readonly snippet: string | null;

  constructor(
    message: string,
    line: number | null = null,
    column: number | null = null,
    snippet: string | null = null
  ) {
    super(message);
    this.name = 'CsvJsonError';
    this.line = line;
    this.column = column;
    this.snippet = snippet;
  }
}

export const PREVIEW_ROW_LIMIT = 25;

export function formatDelimiterLabel(delimiter: CsvDelimiter): string {
  switch (delimiter) {
    case ',':
      return 'Comma (,)';
    case ';':
      return 'Semicolon (;)';
    case '\t':
      return 'Tab';
    case '|':
      return 'Pipe (|)';
  }
}

export function stripBom(text: string): string {
  return text.charCodeAt(0) === 0xfeff ? text.slice(1) : text;
}

export function getLineSnippet(text: string, line: number | null): string | null {
  if (line === null || line < 1) return null;
  const lines = text.split(/\r\n|\r|\n/);
  const target = lines[line - 1];
  if (typeof target !== 'string') return null;
  return target.length > 140 ? `${target.slice(0, 140)}…` : target;
}

export function offsetToLineCol(text: string, offset: number): { line: number; column: number } {
  const clamped = Math.max(0, Math.min(offset, text.length));
  let line = 1;
  let lastNewline = -1;
  for (let i = 0; i < clamped; i += 1) {
    if (text.charCodeAt(i) === 10) {
      line += 1;
      lastNewline = i;
    }
  }
  return { line, column: clamped - lastNewline };
}
