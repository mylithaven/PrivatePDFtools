import { Archive, Loader2 } from 'lucide-react';
import { useI18n } from '../../../i18n';

export interface ZipEditorActionsPanelProps {
  showUnremovedPrompt: boolean;
  selectedCount: number;
  isExporting: boolean;
  exportMessage: string;
  exportProgress: number;
  busy: boolean;
  onExportZip: () => void;
  onRemoveAndExport: () => void;
  onExportWithoutRemoving: () => void;
  fullWidth?: boolean;
}

export function ZipEditorActionsPanel({
  showUnremovedPrompt,
  selectedCount,
  isExporting,
  exportMessage,
  exportProgress,
  busy,
  onExportZip,
  onRemoveAndExport,
  onExportWithoutRemoving,
  fullWidth = false,
}: ZipEditorActionsPanelProps) {
  const { t } = useI18n();

  return (
    <div className="w-full space-y-3">
      {showUnremovedPrompt ? (
        <div
          className="space-y-3 rounded-[var(--radius-md)] border p-4"
          style={{
            backgroundColor: 'var(--color-surface)',
            borderColor: 'var(--color-border)',
          }}
        >
          <p style={{ color: 'var(--color-text)', fontSize: 'var(--text-sm)' }}>
            {selectedCount === 1
              ? t('zipEditor.selectedUnremovedOne').replace('{count}', String(selectedCount))
              : t('zipEditor.selectedUnremovedMany').replace('{count}', String(selectedCount))}
          </p>
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={onRemoveAndExport}
              disabled={busy}
              className="inline-flex min-h-[44px] items-center justify-center rounded-[var(--radius-md)] px-4 font-medium transition-opacity duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 disabled:opacity-50"
              style={{
                backgroundColor: 'var(--color-accent)',
                color: '#ffffff',
                fontSize: 'var(--text-sm)',
                outlineColor: 'var(--color-accent)',
              }}
            >
              {t('zipEditor.removeAndExport')}
            </button>
            <button
              type="button"
              onClick={onExportWithoutRemoving}
              disabled={busy}
              className="inline-flex min-h-[44px] items-center justify-center rounded-[var(--radius-md)] border px-4 font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 disabled:opacity-50"
              style={{
                backgroundColor: 'var(--color-surface)',
                borderColor: 'var(--color-border)',
                color: 'var(--color-text)',
                fontSize: 'var(--text-sm)',
                outlineColor: 'var(--color-accent)',
              }}
            >
              {t('zipEditor.exportWithoutRemoving')}
            </button>
          </div>
        </div>
      ) : (
        <button
          type="button"
          onClick={onExportZip}
          disabled={busy}
          className={`inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-[var(--radius-md)] px-5 font-semibold transition-opacity duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 disabled:cursor-not-allowed disabled:opacity-60 ${
            fullWidth ? '' : 'sm:w-auto'
          }`}
          style={{
            backgroundColor: 'var(--color-accent)',
            color: '#ffffff',
            fontSize: 'var(--text-sm)',
            outlineColor: 'var(--color-accent)',
          }}
        >
          {isExporting ? (
            <Loader2 size={17} strokeWidth={2} className="animate-spin" aria-hidden="true" />
          ) : (
            <Archive size={17} strokeWidth={2} aria-hidden="true" />
          )}
          <span>{isExporting ? t('zipEditor.exporting') : t('zipEditor.exportZip')}</span>
        </button>
      )}

      {isExporting && (
        <div role="status" aria-live="polite" className="space-y-1.5">
          <div className="flex items-center justify-between gap-2 text-[var(--text-xs)]">
            <span style={{ color: 'var(--color-text-muted)' }}>{exportMessage}</span>
            <span className="tabular-nums font-medium" style={{ color: 'var(--color-text)' }}>
              {exportProgress}%
            </span>
          </div>
          <div
            className="h-2 w-full overflow-hidden rounded-full"
            style={{ backgroundColor: 'var(--color-border)' }}
          >
            <div
              className="h-full rounded-full transition-[width] duration-150"
              style={{
                width: `${exportProgress}%`,
                backgroundColor: 'var(--color-accent)',
              }}
            />
          </div>
        </div>
      )}
    </div>
  );
}
