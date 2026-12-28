import type { ReactNode } from 'react';
import { useI18n } from '../../../i18n';
import type { DiffToken } from '../../../lib/textDiff';
import type { PdfPageDiff } from '../../../services/pdf/compare';
import { getCompareLineMeta } from './comparePdfsHelpers';

function renderTokens(tokens: DiffToken[], highlightColor: string): ReactNode {
  return tokens.map((token, i) =>
    token.kind === 'equal' ? (
      <span key={i}>{token.text}</span>
    ) : (
      <mark key={i} className="rounded-sm px-0.5 text-inherit" style={{ backgroundColor: highlightColor }}>
        {token.text}
      </mark>
    )
  );
}

export interface ComparePdfsDiffPanelProps {
  currentPageDiff: PdfPageDiff;
}

export function ComparePdfsDiffPanel({ currentPageDiff }: ComparePdfsDiffPanelProps) {
  const { t } = useI18n();

  return (
    <div
      className="overflow-hidden rounded-[var(--radius-lg)] border"
      style={{
        backgroundColor: 'var(--color-surface)',
        borderColor: 'var(--color-border)',
      }}
    >
      <div
        className="flex items-center justify-between border-b px-[var(--space-3)] py-2 text-[var(--text-xs)]"
        style={{ borderColor: 'var(--color-border)', color: 'var(--color-text-muted)' }}
      >
        <span className="font-semibold" style={{ color: 'var(--color-text)' }}>
          {t('comparePdfs.diffHeading').replace('{page}', String(currentPageDiff.pageNumber))}
        </span>
        <span className="tabular-nums">
          +{currentPageDiff.diff.added} / −{currentPageDiff.diff.removed}
        </span>
      </div>

      {!currentPageDiff.hasChanges ? (
        <p className="p-[var(--space-4)] text-[var(--text-xs)]" style={{ color: 'var(--color-text-muted)' }}>
          {t('comparePdfs.noDiff').replace('{page}', String(currentPageDiff.pageNumber))}
        </p>
      ) : (
        <div className="max-h-[420px] overflow-auto font-mono text-[12px] leading-relaxed">
          {currentPageDiff.diff.lines.map((line, i) => {
            const meta = getCompareLineMeta(line.kind);
            return (
              <div
                key={i}
                className="flex gap-2 whitespace-pre-wrap break-words px-3 py-0.5"
                style={{ backgroundColor: meta.bg, color: 'var(--color-text)' }}
              >
                <span className="w-4 shrink-0 select-none font-semibold" style={{ color: meta.markerColor }}>
                  {meta.marker}
                </span>
                <span className="min-w-0 flex-1">
                  {line.words ? renderTokens(line.words, meta.markBg) : line.text || ' '}
                </span>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
