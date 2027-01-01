import { ArrowLeftRight } from 'lucide-react';
import { useI18n, type TranslationKey } from '../../../i18n';
import {
  ID_CARD_MM,
  type IdLayoutMode,
  type IdOutputFormat,
  type IdSizingMode,
} from '../../../services/idCardMergerService';

export interface IdCardSettingsPanelProps {
  layout: IdLayoutMode;
  sizing: IdSizingMode;
  marginMm: number;
  gapMm: number;
  purposeText: string;
  showCardBorders: boolean;
  format: IdOutputFormat;
  hasBothImages: boolean;
  disabled: boolean;
  onLayoutChange: (layout: IdLayoutMode) => void;
  onSizingChange: (sizing: IdSizingMode) => void;
  onMarginChange: (mm: number) => void;
  onGapChange: (mm: number) => void;
  onPurposeTextChange: (text: string) => void;
  onInsertTemplate: (purpose: string) => void;
  onShowCardBordersChange: (show: boolean) => void;
  onFormatChange: (format: IdOutputFormat) => void;
  onSwapSides: () => void;
}

const PURPOSE_TEMPLATE_KEYS: readonly TranslationKey[] = [
  'idCardMerger.purposePreset.kyc',
  'idCardMerger.purposePreset.bank',
  'idCardMerger.purposePreset.sim',
  'idCardMerger.purposePreset.job',
];

export function IdCardSettingsPanel({
  layout,
  sizing,
  marginMm,
  gapMm,
  purposeText,
  showCardBorders,
  format,
  hasBothImages,
  disabled,
  onLayoutChange,
  onSizingChange,
  onMarginChange,
  onGapChange,
  onPurposeTextChange,
  onInsertTemplate,
  onShowCardBordersChange,
  onFormatChange,
  onSwapSides,
}: IdCardSettingsPanelProps) {
  const { t } = useI18n();

  return (
    <div className="space-y-[var(--space-5)]">
      <div className="grid gap-[var(--space-4)] sm:grid-cols-2">
        {/* Arrangement */}
        <fieldset className="space-y-[var(--space-2)]">
          <legend className="text-[var(--text-sm)] font-medium" style={{ color: 'var(--color-text)' }}>
            {t('idCardMerger.arrangementLabel')}
          </legend>
          <div className="grid grid-cols-2 gap-[var(--space-2)]">
            {(
              [
                {
                  id: 'stacked',
                  label: t('idCardMerger.layout.stacked'),
                  sub: t('idCardMerger.layout.stackedSub'),
                },
                {
                  id: 'side-by-side',
                  label: t('idCardMerger.layout.sideBySide'),
                  sub: t('idCardMerger.layout.sideBySideSub'),
                },
              ] as const
            ).map((opt) => {
              const active = layout === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  disabled={disabled}
                  onClick={() => onLayoutChange(opt.id)}
                  className="flex min-h-[44px] flex-col items-start justify-center rounded-[var(--radius-md)] border px-[var(--space-3)] py-[var(--space-2)] text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 disabled:opacity-50"
                  style={{
                    backgroundColor: active ? 'var(--color-accent-soft)' : 'var(--color-surface)',
                    borderColor: active ? 'var(--color-accent)' : 'var(--color-border)',
                    color: 'var(--color-text)',
                    outlineColor: 'var(--color-accent)',
                  }}
                >
                  <span className="text-[var(--text-sm)] font-medium">{opt.label}</span>
                  <span className="text-[var(--text-xs)]" style={{ color: 'var(--color-text-muted)' }}>
                    {opt.sub}
                  </span>
                </button>
              );
            })}
          </div>
        </fieldset>

        {/* Card sizing */}
        <fieldset className="space-y-[var(--space-2)]">
          <legend className="text-[var(--text-sm)] font-medium" style={{ color: 'var(--color-text)' }}>
            {t('idCardMerger.cardSizeLabel')}
          </legend>
          <div className="grid grid-cols-2 gap-[var(--space-2)]">
            {(
              [
                {
                  id: 'actual',
                  label: t('idCardMerger.sizing.actual'),
                  sub: `${ID_CARD_MM.width} × ${ID_CARD_MM.height} mm`,
                },
                {
                  id: 'fit',
                  label: t('idCardMerger.sizing.fit'),
                  sub: t('idCardMerger.sizing.fitSub'),
                },
              ] as const
            ).map((opt) => {
              const active = sizing === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  disabled={disabled}
                  onClick={() => onSizingChange(opt.id)}
                  className="flex min-h-[44px] flex-col items-start justify-center rounded-[var(--radius-md)] border px-[var(--space-3)] py-[var(--space-2)] text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 disabled:opacity-50"
                  style={{
                    backgroundColor: active ? 'var(--color-accent-soft)' : 'var(--color-surface)',
                    borderColor: active ? 'var(--color-accent)' : 'var(--color-border)',
                    color: 'var(--color-text)',
                    outlineColor: 'var(--color-accent)',
                  }}
                >
                  <span className="text-[var(--text-sm)] font-medium">{opt.label}</span>
                  <span className="text-[var(--text-xs)] tabular-nums" style={{ color: 'var(--color-text-muted)' }}>
                    {opt.sub}
                  </span>
                </button>
              );
            })}
          </div>
        </fieldset>
      </div>

      {/* Margins & Gap */}
      <div className="grid gap-[var(--space-4)] sm:grid-cols-2">
        <label className="block space-y-[var(--space-2)]">
          <div className="flex items-center justify-between text-[var(--text-sm)]">
            <span className="font-medium" style={{ color: 'var(--color-text)' }}>
              {t('idCardMerger.marginsLabel')}
            </span>
            <span className="tabular-nums" style={{ color: 'var(--color-text-muted)' }}>
              {marginMm} mm
            </span>
          </div>
          <input
            type="range"
            min={5}
            max={35}
            step={1}
            value={marginMm}
            disabled={disabled}
            onChange={(e) => onMarginChange(Number(e.target.value))}
            className="w-full accent-[var(--color-accent)]"
          />
        </label>

        <label className="block space-y-[var(--space-2)]">
          <div className="flex items-center justify-between text-[var(--text-sm)]">
            <span className="font-medium" style={{ color: 'var(--color-text)' }}>
              {t('idCardMerger.gapLabel')}
            </span>
            <span className="tabular-nums" style={{ color: 'var(--color-text-muted)' }}>
              {gapMm} mm
            </span>
          </div>
          <input
            type="range"
            min={0}
            max={30}
            step={1}
            value={gapMm}
            disabled={disabled}
            onChange={(e) => onGapChange(Number(e.target.value))}
            className="w-full accent-[var(--color-accent)]"
          />
        </label>
      </div>

      {/* Optional purpose / date text line */}
      <div className="space-y-[var(--space-2)]">
        <label
          htmlFor="id-purpose-text"
          className="block text-[var(--text-sm)] font-medium"
          style={{ color: 'var(--color-text)' }}
        >
          {t('idCardMerger.purposeLabel')}
        </label>
        <input
          id="id-purpose-text"
          type="text"
          value={purposeText}
          disabled={disabled}
          onChange={(e) => onPurposeTextChange(e.target.value)}
          placeholder={t('idCardMerger.purposePlaceholder')}
          maxLength={90}
          className="min-h-[44px] w-full max-w-xl rounded-[var(--radius-md)] border px-[var(--space-3)] text-[var(--text-sm)] focus-visible:outline-2 focus-visible:outline-offset-2"
          style={{
            backgroundColor: 'var(--color-bg)',
            borderColor: 'var(--color-border)',
            color: 'var(--color-text)',
            outlineColor: 'var(--color-accent)',
          }}
        />
        <div className="flex flex-wrap items-center gap-[var(--space-2)]">
          <span className="text-[var(--text-xs)]" style={{ color: 'var(--color-text-muted)' }}>
            {t('idCardMerger.quickFillLabel')}
          </span>
          {PURPOSE_TEMPLATE_KEYS.map((templateKey) => {
            const label = t(templateKey);
            return (
              <button
                key={templateKey}
                type="button"
                disabled={disabled}
                onClick={() => onInsertTemplate(label)}
                className="rounded-[var(--radius-sm)] border px-2 py-1 text-[var(--text-xs)] transition-colors hover:border-[var(--color-accent)] disabled:opacity-50"
                style={{
                  backgroundColor: 'var(--color-surface)',
                  borderColor: 'var(--color-border)',
                  color: 'var(--color-text)',
                }}
              >
                {label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Output format & utility toggles */}
      <div className="flex flex-col gap-[var(--space-4)] border-t pt-[var(--space-4)] sm:flex-row sm:items-center sm:justify-between" style={{ borderColor: 'var(--color-border)' }}>
        <div className="flex flex-wrap items-center gap-[var(--space-4)]">
          <label className="inline-flex cursor-pointer items-center gap-2 text-[var(--text-sm)]" style={{ color: 'var(--color-text)' }}>
            <input
              type="checkbox"
              checked={showCardBorders}
              disabled={disabled}
              onChange={(e) => onShowCardBordersChange(e.target.checked)}
              className="h-4 w-4 accent-[var(--color-accent)]"
            />
            <span>{t('idCardMerger.bordersCheckbox')}</span>
          </label>

          {hasBothImages && (
            <button
              type="button"
              disabled={disabled}
              onClick={onSwapSides}
              className="inline-flex min-h-[36px] items-center gap-1.5 rounded-[var(--radius-sm)] border px-[var(--space-3)] text-[var(--text-xs)] font-medium transition-colors hover:border-[var(--color-accent)] disabled:opacity-50"
              style={{
                backgroundColor: 'var(--color-surface)',
                borderColor: 'var(--color-border)',
                color: 'var(--color-text)',
              }}
            >
              <ArrowLeftRight size={14} aria-hidden="true" />
              <span>{t('idCardMerger.swapSides')}</span>
            </button>
          )}
        </div>

        <div className="flex items-center gap-[var(--space-2)]">
          <span className="text-[var(--text-sm)] font-medium" style={{ color: 'var(--color-text)' }}>
            {t('idCardMerger.formatLabel')}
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
