import { useI18n } from '../../../i18n';
import type { ImageOcrOutputMode } from './ocrOutputHelpers';

export interface ImageOcrSettingsPanelProps {
  displayLangLabel: string;
  localizedLangName: string;
  traineddataSizeLabel: string;
  showOutputMode: boolean;
  outputMode: ImageOcrOutputMode;
  onOutputModeChange: (mode: ImageOcrOutputMode) => void;
  showFilename: boolean;
  filename: string;
  filenameSuffix: string;
  onFilenameChange: (value: string) => void;
  disabled: boolean;
}

export function ImageOcrSettingsPanel({
  displayLangLabel,
  localizedLangName,
  traineddataSizeLabel,
  showOutputMode,
  outputMode,
  onOutputModeChange,
  showFilename,
  filename,
  filenameSuffix,
  onFilenameChange,
  disabled,
}: ImageOcrSettingsPanelProps) {
  const { t } = useI18n();

  return (
    <div className="space-y-[var(--space-4)]">
      <div className="space-y-1.5">
        <p
          className="font-medium"
          style={{ color: 'var(--color-text)', fontSize: 'var(--text-sm)' }}
        >
          {t('imageOcr.languageLine').replace('{lang}', displayLangLabel)}
        </p>
        <p className="text-[var(--text-xs)] leading-snug" style={{ color: 'var(--color-text-muted)' }}>
          {t('imageOcr.workerHint')
            .replace('{lang}', localizedLangName)
            .replace('{size}', traineddataSizeLabel)}
        </p>
      </div>

      {showOutputMode && (
        <div className="space-y-[var(--space-2)]">
          <span
            className="block font-semibold"
            style={{ color: 'var(--color-text)', fontSize: 'var(--text-sm)' }}
          >
            {t('imageOcr.outputModeLabel')}
          </span>
          <div
            role="group"
            aria-label={t('imageOcr.outputModeLabel')}
            className="grid grid-cols-1 gap-1 rounded-[var(--radius-md)] p-1 sm:grid-cols-2"
            style={{ backgroundColor: 'var(--color-bg)' }}
          >
            {(
              [
                { id: 'per-file', label: t('imageOcr.outputModePerFile') },
                { id: 'combined', label: t('imageOcr.outputModeCombined') },
              ] as const
            ).map((option) => {
              const active = outputMode === option.id;
              return (
                <button
                  key={option.id}
                  type="button"
                  aria-pressed={active}
                  disabled={disabled}
                  onClick={() => onOutputModeChange(option.id)}
                  className="min-h-[44px] rounded-[var(--radius-sm)] px-[var(--space-3)] text-[var(--text-sm)] font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 disabled:opacity-60"
                  style={{
                    backgroundColor: active ? 'var(--color-surface)' : 'transparent',
                    color: active ? 'var(--color-text)' : 'var(--color-text-muted)',
                    boxShadow: active ? '0 1px 2px rgba(0, 0, 0, 0.06)' : 'none',
                    outlineColor: 'var(--color-accent)',
                  }}
                >
                  {option.label}
                </button>
              );
            })}
          </div>
          {outputMode === 'combined' && (
            <p className="text-[var(--text-xs)]" style={{ color: 'var(--color-text-muted)' }}>
              {t('imageOcr.outputModeCombinedHint')}
            </p>
          )}
        </div>
      )}

      {showFilename && (
        <div className="space-y-[var(--space-2)]">
          <label
            htmlFor="image-ocr-filename"
            className="block font-medium"
            style={{ color: 'var(--color-text)', fontSize: 'var(--text-sm)' }}
          >
            {t('imageOcr.outputFilenameLabel')}
          </label>
          <div className="flex items-center gap-[var(--space-2)]">
            <input
              id="image-ocr-filename"
              type="text"
              value={filename}
              disabled={disabled}
              placeholder={t('imageOcr.outputFilenamePlaceholder')}
              onChange={(event) => onFilenameChange(event.target.value)}
              className="min-h-[44px] min-w-0 flex-1 rounded-[var(--radius-md)] border px-[var(--space-3)] focus-visible:outline-2 focus-visible:outline-offset-2 disabled:opacity-50"
              style={{
                backgroundColor: 'var(--color-bg)',
                borderColor: 'var(--color-border)',
                color: 'var(--color-text)',
                fontSize: 'var(--text-sm)',
                outlineColor: 'var(--color-accent)',
              }}
            />
            <span
              className="shrink-0 font-medium"
              style={{ color: 'var(--color-text-muted)', fontSize: 'var(--text-sm)' }}
            >
              {filenameSuffix}
            </span>
          </div>
        </div>
      )}
    </div>
  );
}
