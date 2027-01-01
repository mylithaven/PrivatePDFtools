import { useId } from 'react';
import { useI18n } from '../../i18n';
import type { QuickActionSettings } from './quickActionConfig';
import type { QuickActionId } from './quickActionNaming';

const PDF_TARGET_PRESETS = [200, 500, 1024] as const;

export interface QuickActionPdfSettingsProps {
  actionId: QuickActionId;
  fileCount: number;
  running: boolean;
  settings: QuickActionSettings;
  onChangeSettings: (updater: (prev: QuickActionSettings) => QuickActionSettings) => void;
}

export function QuickActionPdfSettings({
  actionId,
  fileCount,
  running,
  settings,
  onChangeSettings,
}: QuickActionPdfSettingsProps) {
  const { t } = useI18n();
  const pdfTargetId = useId();

  if (actionId === 'combine-pdf') {
    return (
      <div className="space-y-[var(--space-2)]">
        <p className="text-[var(--text-xs)] font-medium" style={{ color: 'var(--color-text)' }}>
          {t('quickActions.pageSizeLabel')}
        </p>
        <div className="flex flex-wrap gap-[var(--space-2)]">
          {(
            [
              { value: 'fit', label: t('quickActions.pageSizeFit') },
              { value: 'a4', label: t('quickActions.pageSizeA4') },
              { value: 'letter', label: t('quickActions.pageSizeLetter') },
            ] as const
          ).map((opt) => {
            const active = settings.pdfPageSize === opt.value;
            return (
              <button
                key={opt.value}
                type="button"
                disabled={running}
                aria-pressed={active}
                onClick={() => onChangeSettings((s) => ({ ...s, pdfPageSize: opt.value }))}
                className="min-h-[44px] rounded-[var(--radius-md)] border px-[var(--space-3)] text-[var(--text-xs)] font-semibold focus-visible:outline-2 focus-visible:outline-offset-2"
                style={{
                  backgroundColor: active ? 'var(--color-accent-soft)' : 'var(--color-bg)',
                  borderColor: active ? 'var(--color-accent)' : 'var(--color-border)',
                  color: active ? 'var(--color-accent)' : 'var(--color-text)',
                  outlineColor: 'var(--color-accent)',
                }}
              >
                {opt.label}
              </button>
            );
          })}
        </div>
      </div>
    );
  }

  if (actionId === 'pdf-merge') {
    return (
      <p className="text-[var(--text-xs)]" style={{ color: 'var(--color-text-muted)' }}>
        {t('quickActions.pdfMergeNote').replace('{count}', String(fileCount))}
      </p>
    );
  }

  if (actionId === 'pdf-split') {
    return (
      <p className="text-[var(--text-xs)]" style={{ color: 'var(--color-text-muted)' }}>
        {t('quickActions.pdfSplitNote')}
      </p>
    );
  }

  if (actionId === 'pdf-compress') {
    return (
      <div className="space-y-[var(--space-2)]">
        <p className="text-[var(--text-xs)] font-medium" style={{ color: 'var(--color-text)' }}>
          {t('quickActions.pdfCompressLabel')}
        </p>
        <div className="flex flex-wrap gap-[var(--space-2)]">
          {(
            [
              { value: 'balanced', label: t('quickActions.pdfCompressBalanced') },
              { value: 'compact', label: t('quickActions.pdfCompressCompact') },
              { value: 'target', label: t('quickActions.pdfCompressTarget') },
            ] as const
          ).map((opt) => {
            const active = settings.pdfCompressMode === opt.value;
            return (
              <button
                key={opt.value}
                type="button"
                disabled={running}
                aria-pressed={active}
                onClick={() => onChangeSettings((s) => ({ ...s, pdfCompressMode: opt.value }))}
                className="min-h-[44px] rounded-[var(--radius-md)] border px-[var(--space-3)] text-[var(--text-xs)] font-semibold focus-visible:outline-2 focus-visible:outline-offset-2"
                style={{
                  backgroundColor: active ? 'var(--color-accent-soft)' : 'var(--color-bg)',
                  borderColor: active ? 'var(--color-accent)' : 'var(--color-border)',
                  color: active ? 'var(--color-accent)' : 'var(--color-text)',
                  outlineColor: 'var(--color-accent)',
                }}
              >
                {opt.label}
              </button>
            );
          })}
        </div>

        {settings.pdfCompressMode === 'target' && (
          <div className="space-y-[var(--space-2)] pt-1">
            <div className="flex flex-wrap gap-[var(--space-2)]">
              {PDF_TARGET_PRESETS.map((kb) => (
                <button
                  key={kb}
                  type="button"
                  disabled={running}
                  aria-pressed={settings.pdfTargetKb === kb}
                  onClick={() => onChangeSettings((s) => ({ ...s, pdfTargetKb: kb }))}
                  className="min-h-[44px] rounded-[var(--radius-md)] border px-[var(--space-3)] text-[var(--text-xs)] font-semibold tabular-nums"
                  style={{
                    backgroundColor:
                      settings.pdfTargetKb === kb ? 'var(--color-accent-soft)' : 'var(--color-bg)',
                    borderColor:
                      settings.pdfTargetKb === kb ? 'var(--color-accent)' : 'var(--color-border)',
                    color: settings.pdfTargetKb === kb ? 'var(--color-accent)' : 'var(--color-text)',
                  }}
                >
                  {kb >= 1024 ? '1 MB' : `${kb} KB`}
                </button>
              ))}
            </div>
            <div>
              <label
                htmlFor={pdfTargetId}
                className="mb-1 block text-[var(--text-xs)] font-medium"
                style={{ color: 'var(--color-text)' }}
              >
                {t('quickActions.customKbLabel')}
              </label>
              <input
                id={pdfTargetId}
                type="number"
                min={20}
                max={51200}
                disabled={running}
                value={settings.pdfTargetKb}
                onChange={(e) =>
                  onChangeSettings((s) => ({
                    ...s,
                    pdfTargetKb: Math.max(20, Number(e.target.value) || 500),
                  }))
                }
                className="min-h-[44px] w-40 rounded-[var(--radius-md)] border px-[var(--space-3)] text-[var(--text-sm)] tabular-nums"
                style={{
                  backgroundColor: 'var(--color-bg)',
                  borderColor: 'var(--color-border)',
                  color: 'var(--color-text)',
                }}
              />
            </div>
          </div>
        )}
      </div>
    );
  }

  if (actionId === 'pdf-to-images') {
    return (
      <div className="space-y-[var(--space-3)]">
        <div className="space-y-[var(--space-2)]">
          <p className="text-[var(--text-xs)] font-medium" style={{ color: 'var(--color-text)' }}>
            {t('quickActions.outputFormatLabel')}
          </p>
          <div className="flex flex-wrap gap-[var(--space-2)]">
            {(
              [
                { value: 'image/jpeg', label: 'JPG' },
                { value: 'image/png', label: 'PNG' },
                { value: 'image/webp', label: 'WebP' },
              ] as const
            ).map((opt) => {
              const active = settings.pdfToImagesFormat === opt.value;
              return (
                <button
                  key={opt.value}
                  type="button"
                  disabled={running}
                  aria-pressed={active}
                  onClick={() => onChangeSettings((s) => ({ ...s, pdfToImagesFormat: opt.value }))}
                  className="min-h-[44px] rounded-[var(--radius-md)] border px-[var(--space-3)] text-[var(--text-xs)] font-semibold focus-visible:outline-2 focus-visible:outline-offset-2"
                  style={{
                    backgroundColor: active ? 'var(--color-accent-soft)' : 'var(--color-bg)',
                    borderColor: active ? 'var(--color-accent)' : 'var(--color-border)',
                    color: active ? 'var(--color-accent)' : 'var(--color-text)',
                    outlineColor: 'var(--color-accent)',
                  }}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="space-y-[var(--space-2)]">
          <p className="text-[var(--text-xs)] font-medium" style={{ color: 'var(--color-text)' }}>
            {t('quickActions.dpiLabel')}
          </p>
          <div className="flex flex-wrap gap-[var(--space-2)]">
            {(
              [
                { value: 72, label: t('quickActions.dpiCompact') },
                { value: 150, label: t('quickActions.dpiStandard') },
                { value: 200, label: t('quickActions.dpiSharp') },
              ] as const
            ).map((opt) => {
              const active = settings.pdfToImagesDpi === opt.value;
              return (
                <button
                  key={opt.value}
                  type="button"
                  disabled={running}
                  aria-pressed={active}
                  onClick={() => onChangeSettings((s) => ({ ...s, pdfToImagesDpi: opt.value }))}
                  className="min-h-[44px] rounded-[var(--radius-md)] border px-[var(--space-3)] text-[var(--text-xs)] font-semibold focus-visible:outline-2 focus-visible:outline-offset-2"
                  style={{
                    backgroundColor: active ? 'var(--color-accent-soft)' : 'var(--color-bg)',
                    borderColor: active ? 'var(--color-accent)' : 'var(--color-border)',
                    color: active ? 'var(--color-accent)' : 'var(--color-text)',
                    outlineColor: 'var(--color-accent)',
                  }}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    );
  }

  if (actionId === 'create-zip') {
    return (
      <p className="text-[var(--text-xs)]" style={{ color: 'var(--color-text-muted)' }}>
        {fileCount === 1
          ? t('quickActions.createZipNoteOne')
          : t('quickActions.createZipNoteMany').replace('{count}', String(fileCount))}
      </p>
    );
  }

  return null;
}
