import { useI18n } from '../../../i18n';
import type { PdfPageDiff } from '../../../services/pdf/compare';

export interface ComparePdfsPreviewGridProps {
  currentPageDiff: PdfPageDiff;
  leftPreviewUrl: string | null;
  rightPreviewUrl: string | null;
  previewBusy: boolean;
}

export function ComparePdfsPreviewGrid({
  currentPageDiff,
  leftPreviewUrl,
  rightPreviewUrl,
  previewBusy,
}: ComparePdfsPreviewGridProps) {
  const { t } = useI18n();

  return (
    <div className="grid grid-cols-1 gap-[var(--space-3)] sm:grid-cols-2">
      {[
        {
          label: t('comparePdfs.paneALabel').replace('{page}', String(currentPageDiff.pageNumber)),
          url: leftPreviewUrl,
          exists: currentPageDiff.hasLeftPage,
        },
        {
          label: t('comparePdfs.paneBLabel').replace('{page}', String(currentPageDiff.pageNumber)),
          url: rightPreviewUrl,
          exists: currentPageDiff.hasRightPage,
        },
      ].map((pane) => (
        <div
          key={pane.label}
          className="space-y-2 rounded-[var(--radius-lg)] border p-[var(--space-3)]"
          style={{
            backgroundColor: 'var(--color-surface)',
            borderColor: 'var(--color-border)',
          }}
        >
          <p className="text-[var(--text-xs)] font-semibold" style={{ color: 'var(--color-text-muted)' }}>
            {pane.label}
          </p>
          <div
            className="flex min-h-[200px] items-center justify-center overflow-hidden rounded-[var(--radius-md)] border"
            style={{ backgroundColor: 'var(--color-bg)', borderColor: 'var(--color-border)' }}
          >
            {!pane.exists ? (
              <span className="text-[var(--text-xs)]" style={{ color: 'var(--color-text-muted)' }}>
                {t('comparePdfs.missingPage').replace('{page}', String(currentPageDiff.pageNumber))}
              </span>
            ) : pane.url ? (
              <img
                src={pane.url}
                alt={pane.label}
                className="max-h-[380px] w-full object-contain"
              />
            ) : (
              <span className="text-[var(--text-xs)]" style={{ color: 'var(--color-text-muted)' }}>
                {previewBusy ? t('comparePdfs.renderingPage') : t('comparePdfs.previewUnavailable')}
              </span>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}
