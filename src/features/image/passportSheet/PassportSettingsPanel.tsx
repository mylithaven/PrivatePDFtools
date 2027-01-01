import { useI18n, type TranslationKey } from '../../../i18n';
import {
  PASSPORT_COPY_COUNTS,
  PASSPORT_SIZE_PRESETS,
  type PassportCopyCount,
  type PassportOutputFormat,
  type PassportSheetId,
  type PassportSizePresetId,
} from '../../../services/passportPhotoSheetService';

export interface PassportSettingsPanelProps {
  presetId: PassportSizePresetId;
  customWidthMm: number;
  customHeightMm: number;
  sheetId: PassportSheetId;
  copies: PassportCopyCount;
  cutGuides: boolean;
  format: PassportOutputFormat;
  disabled: boolean;
  onPresetChange: (id: PassportSizePresetId) => void;
  onCustomWidthChange: (mm: number) => void;
  onCustomHeightChange: (mm: number) => void;
  onSheetChange: (id: PassportSheetId) => void;
  onCopiesChange: (copies: PassportCopyCount) => void;
  onCutGuidesChange: (enabled: boolean) => void;
  onFormatChange: (format: PassportOutputFormat) => void;
}

export function PassportSettingsPanel({
  presetId,
  customWidthMm,
  customHeightMm,
  sheetId,
  copies,
  cutGuides,
  format,
  disabled,
  onPresetChange,
  onCustomWidthChange,
  onCustomHeightChange,
  onSheetChange,
  onCopiesChange,
  onCutGuidesChange,
  onFormatChange,
}: PassportSettingsPanelProps) {
  const { t } = useI18n();

  return (
    <div className="space-y-[var(--space-5)]">
      {/* Photo size presets */}
      <fieldset className="space-y-[var(--space-2)]">
        <legend className="text-[var(--text-sm)] font-medium" style={{ color: 'var(--color-text)' }}>
          {t('passportSheet.size.heading')}
        </legend>
        <div className="grid grid-cols-2 gap-[var(--space-2)] sm:grid-cols-3 lg:grid-cols-2">
          {PASSPORT_SIZE_PRESETS.map((preset) => {
            const active = presetId === preset.id;
            return (
              <button
                key={preset.id}
                type="button"
                disabled={disabled}
                onClick={() => onPresetChange(preset.id)}
                className="flex min-h-[44px] flex-col items-start justify-center rounded-[var(--radius-md)] border px-[var(--space-3)] py-[var(--space-2)] text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 disabled:opacity-50"
                style={{
                  backgroundColor: active ? 'var(--color-accent-soft)' : 'var(--color-surface)',
                  borderColor: active ? 'var(--color-accent)' : 'var(--color-border)',
                  color: 'var(--color-text)',
                  outlineColor: 'var(--color-accent)',
                }}
              >
                <span className="text-[var(--text-sm)] font-medium tabular-nums">
                  {t(`passportSheet.preset.${preset.id}Label` as TranslationKey)}
                </span>
                <span className="text-[var(--text-xs)]" style={{ color: 'var(--color-text-muted)' }}>
                  {t(`passportSheet.preset.${preset.id}Hint` as TranslationKey)}
                </span>
              </button>
            );
          })}

          <button
            type="button"
            disabled={disabled}
            onClick={() => onPresetChange('custom')}
            className="flex min-h-[44px] flex-col items-start justify-center rounded-[var(--radius-md)] border px-[var(--space-3)] py-[var(--space-2)] text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 disabled:opacity-50"
            style={{
              backgroundColor: presetId === 'custom' ? 'var(--color-accent-soft)' : 'var(--color-surface)',
              borderColor: presetId === 'custom' ? 'var(--color-accent)' : 'var(--color-border)',
              color: 'var(--color-text)',
              outlineColor: 'var(--color-accent)',
            }}
          >
            <span className="text-[var(--text-sm)] font-medium">
              {t('passportSheet.preset.customLabel')}
            </span>
            <span className="text-[var(--text-xs)]" style={{ color: 'var(--color-text-muted)' }}>
              {t('passportSheet.preset.customHint')}
            </span>
          </button>
        </div>

        {presetId === 'custom' && (
          <div className="mt-[var(--space-2)] grid grid-cols-2 gap-[var(--space-3)] sm:max-w-xs">
            <label className="space-y-1">
              <span className="block text-[var(--text-xs)] font-medium" style={{ color: 'var(--color-text-muted)' }}>
                {t('passportSheet.customWidth')}
              </span>
              <input
                type="number"
                min={10}
                max={100}
                step={0.5}
                value={customWidthMm}
                disabled={disabled}
                onChange={(e) => onCustomWidthChange(Number(e.target.value))}
                className="min-h-[42px] w-full rounded-[var(--radius-md)] border px-[var(--space-3)] text-[var(--text-sm)] tabular-nums"
                style={{
                  backgroundColor: 'var(--color-bg)',
                  borderColor: 'var(--color-border)',
                  color: 'var(--color-text)',
                }}
              />
            </label>
            <label className="space-y-1">
              <span className="block text-[var(--text-xs)] font-medium" style={{ color: 'var(--color-text-muted)' }}>
                {t('passportSheet.customHeight')}
              </span>
              <input
                type="number"
                min={10}
                max={100}
                step={0.5}
                value={customHeightMm}
                disabled={disabled}
                onChange={(e) => onCustomHeightChange(Number(e.target.value))}
                className="min-h-[42px] w-full rounded-[var(--radius-md)] border px-[var(--space-3)] text-[var(--text-sm)] tabular-nums"
                style={{
                  backgroundColor: 'var(--color-bg)',
                  borderColor: 'var(--color-border)',
                  color: 'var(--color-text)',
                }}
              />
            </label>
          </div>
        )}
      </fieldset>

      {/* Sheet size & copies */}
      <div className="grid gap-[var(--space-4)] sm:grid-cols-2 lg:grid-cols-1">
        <fieldset className="space-y-[var(--space-2)]">
          <legend className="text-[var(--text-sm)] font-medium" style={{ color: 'var(--color-text)' }}>
            {t('passportSheet.sheetSizeHeading')}
          </legend>
          <div className="grid grid-cols-2 gap-[var(--space-2)]">
            {(['4x6in', 'a4'] as const).map((id) => {
              const active = sheetId === id;
              return (
                <button
                  key={id}
                  type="button"
                  disabled={disabled}
                  onClick={() => onSheetChange(id)}
                  className="flex min-h-[44px] flex-col items-start justify-center rounded-[var(--radius-md)] border px-[var(--space-3)] py-[var(--space-2)] text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 disabled:opacity-50"
                  style={{
                    backgroundColor: active ? 'var(--color-accent-soft)' : 'var(--color-surface)',
                    borderColor: active ? 'var(--color-accent)' : 'var(--color-border)',
                    color: 'var(--color-text)',
                    outlineColor: 'var(--color-accent)',
                  }}
                >
                  <span className="text-[var(--text-sm)] font-medium">
                    {t(`passportSheet.sheet.${id}Label` as TranslationKey)}
                  </span>
                  <span className="text-[var(--text-xs)]" style={{ color: 'var(--color-text-muted)' }}>
                    {t(`passportSheet.sheet.${id}Hint` as TranslationKey)}
                  </span>
                </button>
              );
            })}
          </div>
        </fieldset>

        <fieldset className="space-y-[var(--space-2)]">
          <legend className="text-[var(--text-sm)] font-medium" style={{ color: 'var(--color-text)' }}>
            {t('passportSheet.copiesHeading')}
          </legend>
          <div className="grid grid-cols-3 gap-[var(--space-2)]">
            {PASSPORT_COPY_COUNTS.map((count) => {
              const active = copies === count;
              return (
                <button
                  key={count}
                  type="button"
                  disabled={disabled}
                  onClick={() => onCopiesChange(count)}
                  className="min-h-[44px] rounded-[var(--radius-md)] border px-[var(--space-3)] text-[var(--text-sm)] font-medium tabular-nums transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 disabled:opacity-50"
                  style={{
                    backgroundColor: active ? 'var(--color-accent-soft)' : 'var(--color-surface)',
                    borderColor: active ? 'var(--color-accent)' : 'var(--color-border)',
                    color: active ? 'var(--color-accent)' : 'var(--color-text)',
                    outlineColor: 'var(--color-accent)',
                  }}
                >
                  {count}
                </button>
              );
            })}
          </div>
        </fieldset>
      </div>

      {/* Cut guides & format */}
      <div
        className="flex flex-col gap-[var(--space-4)] border-t pt-[var(--space-4)] sm:flex-row sm:items-center sm:justify-between lg:flex-col lg:items-start"
        style={{ borderColor: 'var(--color-border)' }}
      >
        <label className="inline-flex cursor-pointer items-center gap-2 text-[var(--text-sm)]" style={{ color: 'var(--color-text)' }}>
          <input
            type="checkbox"
            checked={cutGuides}
            disabled={disabled}
            onChange={(e) => onCutGuidesChange(e.target.checked)}
            className="h-4 w-4 accent-[var(--color-accent)]"
          />
          <span>{t('passportSheet.cutGuides')}</span>
        </label>

        <div className="flex items-center gap-[var(--space-2)]">
          <span className="text-[var(--text-sm)] font-medium" style={{ color: 'var(--color-text)' }}>
            {t('passportSheet.formatLabel')}
          </span>
          {(['pdf', 'png'] as const).map((fmt) => {
            const active = format === fmt;
            return (
              <button
                key={fmt}
                type="button"
                disabled={disabled}
                onClick={() => onFormatChange(fmt)}
                className="min-h-[40px] rounded-[var(--radius-md)] border px-[var(--space-4)] text-[var(--text-sm)] font-medium uppercase transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 disabled:opacity-50"
                style={{
                  backgroundColor: active ? 'var(--color-accent-soft)' : 'var(--color-surface)',
                  borderColor: active ? 'var(--color-accent)' : 'var(--color-border)',
                  color: active ? 'var(--color-accent)' : 'var(--color-text)',
                  outlineColor: 'var(--color-accent)',
                }}
              >
                {fmt}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
