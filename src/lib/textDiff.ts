export type DiffKind = 'equal' | 'add' | 'remove';

export interface DiffToken {
  text: string;
  kind: DiffKind;
}

export interface DiffLine {
  kind: DiffKind;
  text: string;
  oldLineNo: number | null;
  newLineNo: number | null;
  words?: DiffToken[];
}

export interface DiffOptions {
  ignoreCase: boolean;
  ignoreWhitespace: boolean;
}

export interface DiffSummary {
  lines: DiffLine[];
  added: number;
  removed: number;
  unchanged: number;
  usedFallback: boolean;
}

const MAX_LCS_CELLS = 250_000;

function normalizeForCompare(value: string, options: DiffOptions): string {
  let out = value;
  if (options.ignoreWhitespace) {
    out = out.replace(/[ \t]+/g, ' ').trim();
  }
  if (options.ignoreCase) {
    out = out.toLowerCase();
  }
  return out;
}

function splitWordTokens(line: string): string[] {
  return line.split(/(\s+)/).filter((t) => t.length > 0);
}

function computeLcsOps(
  a: string[],
  b: string[],
  options: DiffOptions
): { ops: Array<{ kind: DiffKind; oldIdx: number; newIdx: number }>; usedFallback: boolean } {
  const n = a.length;
  const m = b.length;

  // Strip common prefix and suffix first to shrink DP table.
  let prefix = 0;
  while (
    prefix < n &&
    prefix < m &&
    normalizeForCompare(a[prefix], options) === normalizeForCompare(b[prefix], options)
  ) {
    prefix += 1;
  }

  let suffix = 0;
  while (
    suffix < n - prefix &&
    suffix < m - prefix &&
    normalizeForCompare(a[n - 1 - suffix], options) ===
      normalizeForCompare(b[m - 1 - suffix], options)
  ) {
    suffix += 1;
  }

  const midA = n - prefix - suffix;
  const midB = m - prefix - suffix;

  const ops: Array<{ kind: DiffKind; oldIdx: number; newIdx: number }> = [];
  for (let i = 0; i < prefix; i += 1) {
    ops.push({ kind: 'equal', oldIdx: i, newIdx: i });
  }

  let usedFallback = false;

  if (midA === 0) {
    for (let j = 0; j < midB; j += 1) {
      ops.push({ kind: 'add', oldIdx: -1, newIdx: prefix + j });
    }
  } else if (midB === 0) {
    for (let i = 0; i < midA; i += 1) {
      ops.push({ kind: 'remove', oldIdx: prefix + i, newIdx: -1 });
    }
  } else if (midA * midB > MAX_LCS_CELLS) {
    // Fast linear fallback for very large inputs so mobile browsers never freeze.
    usedFallback = true;
    const minMid = Math.min(midA, midB);
    for (let k = 0; k < minMid; k += 1) {
      const same =
        normalizeForCompare(a[prefix + k], options) ===
        normalizeForCompare(b[prefix + k], options);
      if (same) {
        ops.push({ kind: 'equal', oldIdx: prefix + k, newIdx: prefix + k });
      } else {
        ops.push({ kind: 'remove', oldIdx: prefix + k, newIdx: -1 });
        ops.push({ kind: 'add', oldIdx: -1, newIdx: prefix + k });
      }
    }
    for (let i = minMid; i < midA; i += 1) {
      ops.push({ kind: 'remove', oldIdx: prefix + i, newIdx: -1 });
    }
    for (let j = minMid; j < midB; j += 1) {
      ops.push({ kind: 'add', oldIdx: -1, newIdx: prefix + j });
    }
  } else {
    // Standard LCS DP table using Uint32Array for compact memory.
    const cols = midB + 1;
    const dp = new Uint32Array((midA + 1) * cols);

    for (let i = midA - 1; i >= 0; i -= 1) {
      const aNorm = normalizeForCompare(a[prefix + i], options);
      const rowOffset = i * cols;
      const nextRowOffset = (i + 1) * cols;
      for (let j = midB - 1; j >= 0; j -= 1) {
        if (aNorm === normalizeForCompare(b[prefix + j], options)) {
          dp[rowOffset + j] = dp[nextRowOffset + j + 1] + 1;
        } else {
          const down = dp[nextRowOffset + j];
          const right = dp[rowOffset + j + 1];
          dp[rowOffset + j] = down >= right ? down : right;
        }
      }
    }

    let i = 0;
    let j = 0;
    while (i < midA && j < midB) {
      const aNorm = normalizeForCompare(a[prefix + i], options);
      const bNorm = normalizeForCompare(b[prefix + j], options);
      if (aNorm === bNorm) {
        ops.push({ kind: 'equal', oldIdx: prefix + i, newIdx: prefix + j });
        i += 1;
        j += 1;
      } else if (dp[(i + 1) * cols + j] >= dp[i * cols + (j + 1)]) {
        ops.push({ kind: 'remove', oldIdx: prefix + i, newIdx: -1 });
        i += 1;
      } else {
        ops.push({ kind: 'add', oldIdx: -1, newIdx: prefix + j });
        j += 1;
      }
    }
    while (i < midA) {
      ops.push({ kind: 'remove', oldIdx: prefix + i, newIdx: -1 });
      i += 1;
    }
    while (j < midB) {
      ops.push({ kind: 'add', oldIdx: -1, newIdx: prefix + j });
      j += 1;
    }
  }

  for (let s = suffix - 1; s >= 0; s -= 1) {
    ops.push({ kind: 'equal', oldIdx: n - 1 - s, newIdx: m - 1 - s });
  }

  return { ops, usedFallback };
}

function diffWordsPair(
  oldLine: string,
  newLine: string,
  options: DiffOptions
): { oldTokens: DiffToken[]; newTokens: DiffToken[] } {
  const aTokens = splitWordTokens(oldLine);
  const bTokens = splitWordTokens(newLine);
  const { ops } = computeLcsOps(aTokens, bTokens, options);

  const oldTokens: DiffToken[] = [];
  const newTokens: DiffToken[] = [];

  for (const op of ops) {
    if (op.kind === 'equal') {
      oldTokens.push({ text: aTokens[op.oldIdx], kind: 'equal' });
      newTokens.push({ text: bTokens[op.newIdx], kind: 'equal' });
    } else if (op.kind === 'remove') {
      oldTokens.push({ text: aTokens[op.oldIdx], kind: 'remove' });
    } else {
      newTokens.push({ text: bTokens[op.newIdx], kind: 'add' });
    }
  }

  return { oldTokens, newTokens };
}

export function computeDiff(leftText: string, rightText: string, options: DiffOptions): DiffSummary {
  if (!leftText && !rightText) {
    return { lines: [], added: 0, removed: 0, unchanged: 0, usedFallback: false };
  }

  const leftLines = leftText === '' ? [] : leftText.replace(/\r\n/g, '\n').split('\n');
  const rightLines = rightText === '' ? [] : rightText.replace(/\r\n/g, '\n').split('\n');

  const { ops, usedFallback } = computeLcsOps(leftLines, rightLines, options);

  const lines: DiffLine[] = [];
  let added = 0;
  let removed = 0;
  let unchanged = 0;

  for (const op of ops) {
    if (op.kind === 'equal') {
      unchanged += 1;
      lines.push({
        kind: 'equal',
        text: leftLines[op.oldIdx],
        oldLineNo: op.oldIdx + 1,
        newLineNo: op.newIdx + 1,
      });
    } else if (op.kind === 'remove') {
      removed += 1;
      lines.push({
        kind: 'remove',
        text: leftLines[op.oldIdx],
        oldLineNo: op.oldIdx + 1,
        newLineNo: null,
      });
    } else {
      added += 1;
      lines.push({
        kind: 'add',
        text: rightLines[op.newIdx],
        oldLineNo: null,
        newLineNo: op.newIdx + 1,
      });
    }
  }

  // Compute word-level inline highlights for consecutive remove/add pairs.
  let idx = 0;
  while (idx < lines.length) {
    if (lines[idx].kind !== 'remove') {
      idx += 1;
      continue;
    }
    let remEnd = idx;
    while (remEnd < lines.length && lines[remEnd].kind === 'remove') remEnd += 1;
    let addEnd = remEnd;
    while (addEnd < lines.length && lines[addEnd].kind === 'add') addEnd += 1;

    const pairCount = Math.min(remEnd - idx, addEnd - remEnd);
    for (let k = 0; k < pairCount; k += 1) {
      const remLine = lines[idx + k];
      const addLine = lines[remEnd + k];
      const { oldTokens, newTokens } = diffWordsPair(remLine.text, addLine.text, options);
      remLine.words = oldTokens;
      addLine.words = newTokens;
    }

    idx = addEnd;
  }

  return { lines, added, removed, unchanged, usedFallback };
}
