import { AlertCircle } from 'lucide-react';
import { useI18n } from '../../../i18n';
import type { ConversionErrorInfo } from '../../../lib/csvJson';
import { localizeCsvJsonError } from '../devI18nHelpers';

interface CsvJsonErrorBannerProps {
  error: ConversionErrorInfo;
}

export function CsvJsonErrorBanner({ error }: CsvJsonErrorBannerProps) {
  const { t } = useI18n();

  return (
    <div
      role="alert"
      className="space-y-2 rounded-[var(--radius-md)] px-3.5 py-3 text-[var(--text-xs)]"
      style={{
        backgroundColor: 'var(--color-error-soft)',
        color: 'var(--color-error)',
      }}
    >
      <div className="flex items-start gap-2 font-semibold">
        <AlertCircle size={16} className="mt-0.5 shrink-0" aria-hidden="true" />
        <div>
          <p>
            {error.line !== null
              ? error.column !== null
                ? t('csvJson.errorHeadingLineCol')
                    .replace('{line}', String(error.line))
                    .replace('{col}', String(error.column))
                : t('csvJson.errorHeadingLine').replace('{line}', String(error.line))
              : t('csvJson.errorHeading')}
          </p>
          <p className="mt-0.5 font-normal">{localizeCsvJsonError(error.message, t)}</p>
        </div>
      </div>
      {error.snippet !== null && (
        <pre
          className="overflow-x-auto rounded border px-2.5 py-2 font-mono text-[11px]"
          style={{
            backgroundColor: 'var(--color-bg)',
            borderColor: 'var(--color-border)',
            color: 'var(--color-text)',
          }}
        >
          {error.snippet}
        </pre>
      )}
    </div>
  );
}
