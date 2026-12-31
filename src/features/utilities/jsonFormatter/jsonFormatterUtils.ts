export type IndentOption = '2' | '4' | 'tab';
export type JsonBatchAction = 'format' | 'minify' | 'validate';

export const LARGE_INPUT_BYTES = 500 * 1024; // 500 KB warning threshold

export interface JsonErrorInfo {
  message: string;
  line: number | null;
  column: number | null;
  snippet: string | null;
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

export function parseJsonError(input: string, err: unknown): JsonErrorInfo {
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
    }
  }

  let snippet: string | null = null;
  if (line !== null) {
    const lines = input.split('\n');
    const target = lines[line - 1];
    if (typeof target === 'string') {
      snippet = target.length > 140 ? `${target.slice(0, 140)}…` : target;
    }
  }

  return { message, line, column, snippet };
}

export function sortKeysDeep(value: unknown): unknown {
  if (Array.isArray(value)) {
    return value.map(sortKeysDeep);
  }
  if (value !== null && typeof value === 'object') {
    const record = value as Record<string, unknown>;
    const sorted: Record<string, unknown> = {};
    for (const key of Object.keys(record).sort((a, b) => a.localeCompare(b))) {
      sorted[key] = sortKeysDeep(record[key]);
    }
    return sorted;
  }
  return value;
}

export function getIndentValue(option: IndentOption): number | string {
  if (option === 'tab') return '\t';
  return Number(option);
}

export interface JsonProcessResult {
  ok: boolean;
  outputText: string;
  error: JsonErrorInfo | null;
}

/**
 * Validates and transforms JSON using JSON.parse only (never eval).
 */
export function processJsonText(
  input: string,
  action: JsonBatchAction,
  indent: IndentOption,
  sortKeys: boolean
): JsonProcessResult {
  if (!input.trim()) {
    return {
      ok: false,
      outputText: '',
      error: { message: 'Empty JSON input.', line: null, column: null, snippet: null },
    };
  }
  try {
    const parsed: unknown = JSON.parse(input);
    if (action === 'validate') {
      return { ok: true, outputText: input, error: null };
    }
    const target = sortKeys ? sortKeysDeep(parsed) : parsed;
    const outputText =
      action === 'minify'
        ? JSON.stringify(target)
        : JSON.stringify(target, null, getIndentValue(indent));
    return { ok: true, outputText, error: null };
  } catch (err) {
    return { ok: false, outputText: '', error: parseJsonError(input, err) };
  }
}
