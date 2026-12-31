import {
  BatchDownloadControls,
  type BatchDownloadMode,
} from '../../../components/BatchDownloadControls';
import { DownloadButton } from '../../../components/DownloadButton';
import { useI18n } from '../../../i18n';
import { formatFileSize } from '../../../lib';
import type { FaviconPackResult } from '../../../services/faviconService';
import { CHECKER_BG_STYLE, FAVICON_SPEC_LABEL_KEYS } from './faviconUiConstants';

interface FaviconResultsPanelProps {
  packResult: FaviconPackResult;
  downloadMode: BatchDownloadMode;
  onDownloadModeChange: (mode: BatchDownloadMode) => void;
  onDownloadAllSeparately: () => void;
}

export function FaviconResultsPanel({
  packResult,
  downloadMode,
  onDownloadModeChange,
  onDownloadAllSeparately,
}: FaviconResultsPanelProps) {
  const { t } = useI18n();

  return (
    <div className="mt-[var(--space-4)] space-y-[var(--space-4)]">
      <div
        className="rounded-[var(--radius-lg)] border p-[var(--space-4)] space-y-[var(--space-3)]"
        style={{
          backgroundColor: 'var(--color-surface)',
          borderColor: 'var(--color-border)',
        }}
      >
        <div className="text-[var(--text-sm)]">
          <p className="font-medium" style={{ color: 'var(--color-text)' }}>
            {packResult.zipName}
          </p>
          <p className="tabular-nums" style={{ color: 'var(--color-text-muted)' }}>
            {t('favicon.zipSubtitle')}
          </p>
        </div>

        <BatchDownloadControls
          items={packResult.icons.map((icon) => ({ blob: icon.blob, name: icon.filename }))}
          zipBlob={packResult.zipBlob}
          zipFilename={packResult.zipName}
          downloadMode={downloadMode}
          onDownloadModeChange={onDownloadModeChange}
          onDownloadAllSeparately={onDownloadAllSeparately}
          editableName
          zipDownloadLabel={t('favicon.downloadZip')}
        />
      </div>

      <ul className="space-y-[var(--space-2)]">
        {packResult.icons.map((icon) => {
          const specLabelKey = FAVICON_SPEC_LABEL_KEYS[icon.size];
          const localizedLabel = specLabelKey ? t(specLabelKey) : icon.label;
          return (
            <li
              key={icon.filename}
              className="flex flex-col gap-[var(--space-2)] rounded-[var(--radius-md)] border p-[var(--space-3)] sm:flex-row sm:items-center sm:justify-between"
              style={{
                backgroundColor: 'var(--color-surface)',
                borderColor: 'var(--color-border)',
              }}
            >
              <div className="flex min-w-0 items-center gap-[var(--space-3)]">
                <img
                  src={icon.previewUrl}
                  alt={localizedLabel}
                  className="h-9 w-9 shrink-0 rounded-[var(--radius-sm)] border object-contain p-0.5"
                  style={{
                    ...CHECKER_BG_STYLE,
                    borderColor: 'var(--color-border)',
                  }}
                />
                <div className="min-w-0 text-[var(--text-sm)]">
                  <p className="truncate font-medium" style={{ color: 'var(--color-text)' }}>
                    {icon.filename}
                  </p>
                  <p className="tabular-nums text-[var(--text-xs)]" style={{ color: 'var(--color-text-muted)' }}>
                    {localizedLabel} · {formatFileSize(icon.blob.size)}
                  </p>
                </div>
              </div>
              <DownloadButton
                blob={icon.blob}
                filename={icon.filename}
                label={t('favicon.downloadIcon')}
                variant="secondary"
              />
            </li>
          );
        })}
      </ul>
    </div>
  );
}
