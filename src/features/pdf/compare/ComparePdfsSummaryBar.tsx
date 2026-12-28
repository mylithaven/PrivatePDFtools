import { AlertTriangle, ChevronLeft, ChevronRight } from 'lucide-react';
import { useI18n } from '../../../i18n';
import { PDF_COMPARE_PAGE_WARNING, type PdfCompareResult, type PdfPageDiff } from '../../../services/pdf/compare';

export interface ComparePdfsSummaryBarProps {
  comparison: PdfCompareResult;
  visiblePages: PdfPageDiff[];
  currentPageDiff: PdfPageDiff;
  currentIdx: number;
  onSelectPage: (pageNumber: number) => void;
}

export function ComparePdfsSummaryBar({
  comparison,
  visiblePages,
  currentPageDiff,
  currentIdx,
  onSelectPage,
}: ComparePdfsSummaryBarProps) {
  const { t } = useI18n();

  return (
    <>
      {comparison.exceedsPageWarning && (
        <div
          role="alert"
          className="flex items-start gap-2 rounded-[var(--radius-md)] border px-[var(--space-3)] py-[var(--space-2)] text-[var(--text-xs)]"
          style={{
            backgroundColor: 'var(--color-warning-soft)',
            borderColor: 'var(--color-warning)',
            color: 'var(--color-warning)',
          }}
        >
          <AlertTriangle size={15} className="mt-0.5 shrink-0" aria-hidden="true" />
          <span>
            {t('comparePdfs.largeWarning')
              .replace('{count}', String(comparison.maxPageCount))
              .replace('{limit}', String(PDF_COMPARE_PAGE_WARNING))}
          </span>
        </div>
      )}

      {(!comparison.leftHasText || !comparison.rightHasText) && (
        <div
          role="alert"
          className="flex items-start gap-2 rounded-[var(--radius-md)] border px-[var(--space-3)] py-[var(--space-2)] text-[var(--text-xs)]"
          style={{
            backgroundColor: 'var(--color-warning-soft)',
            borderColor: 'var(--color-warning)',
            color: 'var(--color-warning)',
          }}
        >
          <AlertTriangle size={15} className="mt-0.5 shrink-0" aria-hidden="true" />
          <span>
            {!comparison.leftHasText && !comparison.rightHasText
              ? t('comparePdfs.noTextBothWarning')
              : t('comparePdfs.noTextOneWarning')}
          </span>
        </div>
      )}

      {/* Summary & page switcher */}
      <div
        className="flex flex-wrap items-center justify-between gap-3 rounded-[var(--radius-lg)] border p-[var(--space-3)] text-[var(--text-xs)]"
        style={{
          backgroundColor: 'var(--color-surface)',
          borderColor: 'var(--color-border)',
        }}
      >
        <div className="flex flex-wrap items-center gap-3 tabular-nums">
          <span style={{ color: 'var(--color-text)' }}>
            {t('comparePdfs.summaryChanged')
              .replace('{changed}', String(comparison.changedPages))
              .replace('{total}', String(comparison.maxPageCount))}
          </span>
          <span style={{ color: 'var(--color-success)' }}>
            {t('comparePdfs.summaryAdded').replace('{count}', String(comparison.totalAdded))}
          </span>
          <span style={{ color: 'var(--color-error)' }}>
            {t('comparePdfs.summaryRemoved').replace('{count}', String(comparison.totalRemoved))}
          </span>
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            aria-label={t('comparePdfs.prevPageAria')}
            disabled={currentIdx <= 0}
            onClick={() => {
              if (currentIdx > 0) onSelectPage(visiblePages[currentIdx - 1].pageNumber);
            }}
            className="inline-flex h-8 w-8 items-center justify-center rounded-[var(--radius-sm)] border disabled:opacity-40"
            style={{ borderColor: 'var(--color-border)', color: 'var(--color-text)' }}
          >
            <ChevronLeft size={15} aria-hidden="true" />
          </button>
          <select
            aria-label={t('comparePdfs.selectPageAria')}
            value={currentPageDiff.pageNumber}
            onChange={(e) => onSelectPage(Number(e.target.value))}
            className="h-8 rounded-[var(--radius-sm)] border px-2 text-[var(--text-xs)]"
            style={{
              backgroundColor: 'var(--color-bg)',
              borderColor: 'var(--color-border)',
              color: 'var(--color-text)',
            }}
          >
            {(visiblePages.length > 0 ? visiblePages : comparison.pages).map((p) => (
              <option key={p.pageNumber} value={p.pageNumber}>
                {t(p.hasChanges ? 'comparePdfs.pageOptionChanged' : 'comparePdfs.pageOptionSame').replace(
                  '{page}',
                  String(p.pageNumber)
                )}
              </option>
            ))}
          </select>
          <button
            type="button"
            aria-label={t('comparePdfs.nextPageAria')}
            disabled={currentIdx < 0 || currentIdx >= visiblePages.length - 1}
            onClick={() => {
              if (currentIdx >= 0 && currentIdx < visiblePages.length - 1) {
                onSelectPage(visiblePages[currentIdx + 1].pageNumber);
              }
            }}
            className="inline-flex h-8 w-8 items-center justify-center rounded-[var(--radius-sm)] border disabled:opacity-40"
            style={{ borderColor: 'var(--color-border)', color: 'var(--color-text)' }}
          >
            <ChevronRight size={15} aria-hidden="true" />
          </button>
        </div>
      </div>
    </>
  );
}
