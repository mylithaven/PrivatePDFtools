import { useMemo, useState, type ReactNode } from 'react';
import { ArrowLeftRight, Info } from 'lucide-react';
import { ToolLayout } from '../../components/ToolLayout';

export interface DiffCheckerToolProps {
  onBack: () => void;
}

type DiffKind = 'equal' | 'add' | 'remove';

interface DiffToken {
  text: string;
  kind: DiffKind;
}

interface DiffLine {
  kind: DiffKind;
  text: string;
  oldLineNo: number | null;
  newLineNo: number | null;
  words?: DiffToken[];
}

interface DiffOptions {
  ignoreCase: boolean;
  ignoreWhitespace: boolean;
}

interface DiffSummary {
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

function computeDiff(leftText: string, rightText: string, options: DiffOptions): DiffSummary {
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

function renderTokens(tokens: DiffToken[], highlightColor: string): ReactNode {
  return tokens.map((token, i) => {
    if (token.kind === 'equal') {
      return <span key={i}>{token.text}</span>;
    }
    return (
      <mark
        key={i}
        className="rounded-sm px-0.5 text-inherit"
        style={{ backgroundColor: highlightColor }}
      >
        {token.text}
      </mark>
    );
  });
}

export function DiffCheckerTool({ onBack }: DiffCheckerToolProps) {
  const [original, setOriginal] = useState('');
  const [modified, setModified] = useState('');
  const [ignoreCase, setIgnoreCase] = useState(false);
  const [ignoreWhitespace, setIgnoreWhitespace] = useState(false);

  const summary = useMemo(
    () => computeDiff(original, modified, { ignoreCase, ignoreWhitespace }),
    [original, modified, ignoreCase, ignoreWhitespace]
  );

  const hasText = Boolean(original || modified);
  const hasDifferences = summary.added > 0 || summary.removed > 0;

  const handleSwap = () => {
    setOriginal(modified);
    setModified(original);
  };

  const handleReset = () => {
    setOriginal('');
    setModified('');
  };

  return (
    <ToolLayout
      title="Text Diff Checker"
      description="Compare two texts side by side to spot added and removed lines with word-level highlights, plus ignore-case and ignore-whitespace toggles."
      onBack={onBack}
      backLabel="More Tools"
      onReset={hasText ? handleReset : undefined}
      dropzone={
        <div className="space-y-[var(--space-5)]">
          {/* Two stacked/side-by-side text boxes */}
          <div className="grid grid-cols-1 gap-[var(--space-4)] md:grid-cols-2">
            <div className="space-y-1.5">
              <label
                htmlFor="diff-original"
                className="block text-[var(--text-sm)] font-medium"
                style={{ color: 'var(--color-text)' }}
              >
                Original text
              </label>
              <textarea
                id="diff-original"
                rows={8}
                value={original}
                onChange={(e) => setOriginal(e.target.value)}
                spellCheck={false}
                placeholder="Paste the original version here…"
                className="w-full resize-y rounded-[var(--radius-lg)] border p-[var(--space-3)] font-mono text-[var(--text-xs)] leading-relaxed focus-visible:outline-2 focus-visible:outline-offset-2 sm:text-[var(--text-sm)]"
                style={{
                  backgroundColor: 'var(--color-surface)',
                  borderColor: 'var(--color-border)',
                  color: 'var(--color-text)',
                  outlineColor: 'var(--color-accent)',
                }}
              />
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="diff-modified"
                className="block text-[var(--text-sm)] font-medium"
                style={{ color: 'var(--color-text)' }}
              >
                Modified text
              </label>
              <textarea
                id="diff-modified"
                rows={8}
                value={modified}
                onChange={(e) => setModified(e.target.value)}
                spellCheck={false}
                placeholder="Paste the modified version here…"
                className="w-full resize-y rounded-[var(--radius-lg)] border p-[var(--space-3)] font-mono text-[var(--text-xs)] leading-relaxed focus-visible:outline-2 focus-visible:outline-offset-2 sm:text-[var(--text-sm)]"
                style={{
                  backgroundColor: 'var(--color-surface)',
                  borderColor: 'var(--color-border)',
                  color: 'var(--color-text)',
                  outlineColor: 'var(--color-accent)',
                }}
              />
            </div>
          </div>

          {/* Toggles & Swap */}
          <div
            className="flex flex-wrap items-center justify-between gap-3 rounded-[var(--radius-lg)] border p-[var(--space-3)] sm:px-[var(--space-4)]"
            style={{
              backgroundColor: 'var(--color-surface)',
              borderColor: 'var(--color-border)',
            }}
          >
            <div className="flex flex-wrap items-center gap-4">
              <label
                className="flex cursor-pointer items-center gap-2 text-[var(--text-xs)] font-medium"
                style={{ color: 'var(--color-text)' }}
              >
                <input
                  type="checkbox"
                  checked={ignoreCase}
                  onChange={(e) => setIgnoreCase(e.target.checked)}
                  className="h-4 w-4 accent-[var(--color-accent)]"
                />
                <span>Ignore case</span>
              </label>

              <label
                className="flex cursor-pointer items-center gap-2 text-[var(--text-xs)] font-medium"
                style={{ color: 'var(--color-text)' }}
              >
                <input
                  type="checkbox"
                  checked={ignoreWhitespace}
                  onChange={(e) => setIgnoreWhitespace(e.target.checked)}
                  className="h-4 w-4 accent-[var(--color-accent)]"
                />
                <span>Ignore whitespace</span>
              </label>
            </div>

            <button
              type="button"
              disabled={!hasText}
              onClick={handleSwap}
              className="inline-flex min-h-[38px] items-center gap-1.5 rounded-[var(--radius-md)] border px-3 text-[var(--text-xs)] font-medium disabled:opacity-45"
              style={{
                backgroundColor: 'var(--color-bg)',
                borderColor: 'var(--color-border)',
                color: 'var(--color-text)',
              }}
            >
              <ArrowLeftRight size={14} aria-hidden="true" />
              <span>Swap</span>
            </button>
          </div>

          {summary.usedFallback && (
            <div
              role="note"
              className="flex items-start gap-2 rounded-[var(--radius-md)] border px-3 py-2 text-[var(--text-xs)]"
              style={{
                backgroundColor: 'var(--color-warning-soft)',
                borderColor: 'var(--color-border)',
                color: 'var(--color-warning)',
              }}
            >
              <Info size={15} className="mt-0.5 shrink-0" aria-hidden="true" />
              <span>
                Input is very large, so a fast line-by-line comparison was used to keep your browser responsive.
              </span>
            </div>
          )}

          {/* Diff Output */}
          {hasText && (
            <div
              className="overflow-hidden rounded-[var(--radius-lg)] border"
              style={{
                backgroundColor: 'var(--color-surface)',
                borderColor: 'var(--color-border)',
              }}
            >
              <div
                className="flex flex-wrap items-center justify-between gap-2 border-b px-[var(--space-4)] py-2.5 text-[var(--text-xs)] font-medium"
                style={{
                  backgroundColor: 'var(--color-bg)',
                  borderColor: 'var(--color-border)',
                }}
              >
                <span style={{ color: 'var(--color-text)' }}>
                  {hasDifferences ? 'Differences' : 'No differences found'}
                </span>
                <div className="flex items-center gap-3 tabular-nums">
                  <span style={{ color: '#15803d' }}>+{summary.added} added</span>
                  <span style={{ color: 'var(--color-error)' }}>−{summary.removed} removed</span>
                  <span style={{ color: 'var(--color-text-muted)' }}>
                    {summary.unchanged} unchanged
                  </span>
                </div>
              </div>

              <div className="overflow-x-auto font-mono text-[var(--text-xs)] leading-relaxed">
                {summary.lines.map((line, idx) => {
                  const isAdd = line.kind === 'add';
                  const isRemove = line.kind === 'remove';
                  const bg = isAdd
                    ? 'rgba(21, 128, 61, 0.10)'
                    : isRemove
                      ? 'rgba(220, 38, 38, 0.10)'
                      : 'transparent';
                  const markerColor = isAdd
                    ? '#15803d'
                    : isRemove
                      ? 'var(--color-error)'
                      : 'var(--color-text-muted)';
                  const wordBg = isAdd
                    ? 'rgba(21, 128, 61, 0.28)'
                    : 'rgba(220, 38, 38, 0.28)';

                  return (
                    <div
                      key={idx}
                      className="flex min-w-max items-start gap-2 px-3 py-0.5 whitespace-pre"
                      style={{ backgroundColor: bg }}
                    >
                      <span
                        className="w-8 shrink-0 select-none text-right tabular-nums opacity-60"
                        style={{ color: 'var(--color-text-muted)' }}
                      >
                        {line.oldLineNo ?? ''}
                      </span>
                      <span
                        className="w-8 shrink-0 select-none text-right tabular-nums opacity-60"
                        style={{ color: 'var(--color-text-muted)' }}
                      >
                        {line.newLineNo ?? ''}
                      </span>
                      <span
                        className="w-3 shrink-0 select-none font-semibold"
                        style={{ color: markerColor }}
                      >
                        {isAdd ? '+' : isRemove ? '−' : ' '}
                      </span>
                      <span className="flex-1" style={{ color: 'var(--color-text)' }}>
                        {line.words
                          ? renderTokens(line.words, wordBg)
                          : line.text || ' '}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      }
    />
  );
}

export default DiffCheckerTool;
