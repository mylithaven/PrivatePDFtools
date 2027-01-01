import { useMemo, useState, type ReactNode } from 'react';
import { ArrowLeftRight, Info } from 'lucide-react';
import { ToolLayout } from '../../components/ToolLayout';
import { useI18n } from '../../i18n';
import { computeDiff, type DiffToken } from '../../lib/textDiff';

export interface DiffCheckerToolProps {
  onBack: () => void;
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
  const { t } = useI18n();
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
      title={t('diffChecker.title')}
      description={t('diffChecker.description')}
      onBack={onBack}
      backLabel={t('nav.more')}
      onReset={hasText ? handleReset : undefined}
      dropzone={
        <div className="space-y-[var(--space-5)]">
          {/* Two stacked/side-by-side text boxes */}
          <div className="grid min-w-0 grid-cols-1 gap-[var(--space-4)] md:grid-cols-2">
            <div className="min-w-0 space-y-1.5">
              <label
                htmlFor="diff-original"
                className="block text-[var(--text-sm)] font-medium"
                style={{ color: 'var(--color-text)' }}
              >
                {t('diffChecker.originalLabel')}
              </label>
              <textarea
                id="diff-original"
                rows={8}
                value={original}
                onChange={(e) => setOriginal(e.target.value)}
                spellCheck={false}
                placeholder={t('diffChecker.originalPlaceholder')}
                className="w-full resize-y rounded-[var(--radius-lg)] border p-[var(--space-3)] font-mono text-[var(--text-xs)] leading-relaxed focus-visible:outline-2 focus-visible:outline-offset-2 sm:text-[var(--text-sm)]"
                style={{
                  backgroundColor: 'var(--color-surface)',
                  borderColor: 'var(--color-border)',
                  color: 'var(--color-text)',
                  outlineColor: 'var(--color-accent)',
                }}
              />
            </div>

            <div className="min-w-0 space-y-1.5">
              <label
                htmlFor="diff-modified"
                className="block text-[var(--text-sm)] font-medium"
                style={{ color: 'var(--color-text)' }}
              >
                {t('diffChecker.modifiedLabel')}
              </label>
              <textarea
                id="diff-modified"
                rows={8}
                value={modified}
                onChange={(e) => setModified(e.target.value)}
                spellCheck={false}
                placeholder={t('diffChecker.modifiedPlaceholder')}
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
                <span>{t('diffChecker.ignoreCase')}</span>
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
                <span>{t('diffChecker.ignoreWhitespace')}</span>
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
              <span>{t('diffChecker.swap')}</span>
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
              <span>{t('diffChecker.largeFallbackNotice')}</span>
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
                  {hasDifferences
                    ? t('diffChecker.differencesHeading')
                    : t('diffChecker.noDifferences')}
                </span>
                <div className="flex flex-wrap items-center gap-3 tabular-nums">
                  <span style={{ color: '#15803d' }}>
                    {t('diffChecker.addedCount').replace('{count}', String(summary.added))}
                  </span>
                  <span style={{ color: 'var(--color-error)' }}>
                    {t('diffChecker.removedCount').replace('{count}', String(summary.removed))}
                  </span>
                  <span style={{ color: 'var(--color-text-muted)' }}>
                    {t('diffChecker.unchangedCount').replace('{count}', String(summary.unchanged))}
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
