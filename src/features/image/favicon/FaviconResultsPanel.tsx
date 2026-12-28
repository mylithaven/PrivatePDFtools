import { DownloadButton } from '../../../components/DownloadButton';
import { useI18n } from '../../../i18n';
import { formatFileSize } from '../../../lib';
import type { FaviconPackResult } from '../../../services/faviconService';
import { CHECKER_BG_STYLE, FAVICON_SPEC_LABEL_KEYS } from './faviconUiConstants';

interface FaviconResultsPanelProps {
  packResult: FaviconPackResult;
}

export function FaviconResultsPanel({ packResult }: FaviconResultsPanelProps) {
  const { t } = useI18n();

  return (
    <div className="mt-[var(--space-4)] space-y-[var(--space-3)]">
      <div
        className="flex flex-col gap-[var(--space-3)] rounded-[var(--radius-lg)] border p-[var(--space-4)] sm:flex-row sm:items-center sm:justify-between"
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
            {t('favicon.zipSubtitle')} · {formatFileSize(packResult.zipBlob.size)}
          </p>
        </div>
        <DownloadButton
          blob={packResult.zipBlob}
          filename={packResult.zipName}
          label={t('favicon.downloadZip')}
          showSize={true}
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
              <div className="flex items-center gap-[var(--space-3)] min-w-0">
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
