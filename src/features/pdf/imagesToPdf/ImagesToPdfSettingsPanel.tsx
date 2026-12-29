import { TargetSizeControl } from '../../../components/TargetSizeControl';
import { useI18n } from '../../../i18n';
import type { TargetSizeMode, TargetUnit } from '../../../lib/targetSize';
import type { ImageToPdfPageSize } from '../../../services/pdfService';

export interface ImagesToPdfSettingsPanelProps {
  pageSize: ImageToPdfPageSize;
  marginPt: number;
  outputName: string;
  sizeMode: TargetSizeMode;
  targetValue: string;
  targetUnit: TargetUnit;
  disabled: boolean;
  onPageSizeChange: (pageSize: ImageToPdfPageSize) => void;
  onMarginChange: (marginPt: number) => void;
  onOutputNameChange: (name: string) => void;
  onSizeModeChange: (mode: TargetSizeMode) => void;
  onTargetValueChange: (value: string) => void;
  onTargetUnitChange: (unit: TargetUnit) => void;
}

export function ImagesToPdfSettingsPanel({
  pageSize,
  marginPt,
  outputName,
  sizeMode,
  targetValue,
  targetUnit,
  disabled,
  onPageSizeChange,
  onMarginChange,
  onOutputNameChange,
  onSizeModeChange,
  onTargetValueChange,
  onTargetUnitChange,
}: ImagesToPdfSettingsPanelProps) {
  const { t } = useI18n();

  return (
    <div className="space-y-[var(--space-4)]">
      <div className="space-y-[var(--space-2)]">
        <span
          className="block font-medium"
          style={{ color: 'var(--color-text)', fontSize: 'var(--text-sm)' }}
        >
          {t('imagesToPdf.pageSizeLabel')}
        </span>
        <div
          role="group"
          aria-label={t('imagesToPdf.pageSizeLabel')}
          className="grid grid-cols-3 gap-1 rounded-[var(--radius-md)] p-1"
          style={{ backgroundColor: 'var(--color-bg)' }}
        >
          {(
            [
              { id: 'fit', label: t('imagesToPdf.pageSize.fit') },
              { id: 'a4', label: t('imagesToPdf.pageSize.a4') },
              { id: 'letter', label: t('imagesToPdf.pageSize.letter') },
            ] as const
          ).map((option) => {
            const active = pageSize === option.id;
            return (
              <button
                key={option.id}
                type="button"
                aria-pressed={active}
                disabled={disabled}
                onClick={() => onPageSizeChange(option.id)}
                className="min-h-[44px] rounded-[var(--radius-sm)] px-[var(--space-2)] text-[var(--text-sm)] font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 disabled:opacity-60"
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
      </div>

      <div className="space-y-[var(--space-2)]">
        <span
          className="block font-medium"
          style={{ color: 'var(--color-text)', fontSize: 'var(--text-sm)' }}
        >
          {t('imagesToPdf.marginLabel')}
        </span>
        <div
          role="group"
          aria-label={t('imagesToPdf.marginLabel')}
          className="grid grid-cols-3 gap-1 rounded-[var(--radius-md)] p-1"
          style={{ backgroundColor: 'var(--color-bg)' }}
        >
          {(
            [
              { value: 0, label: t('imagesToPdf.margin.none') },
              { value: 24, label: t('imagesToPdf.margin.small') },
              { value: 48, label: t('imagesToPdf.margin.large') },
            ] as const
          ).map((option) => {
            const active = marginPt === option.value;
            return (
              <button
                key={option.value}
                type="button"
                aria-pressed={active}
                disabled={disabled}
                onClick={() => onMarginChange(option.value)}
                className="min-h-[44px] rounded-[var(--radius-sm)] px-[var(--space-2)] text-[var(--text-sm)] font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 disabled:opacity-60"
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
      </div>

      <TargetSizeControl
        mode={sizeMode}
        targetValue={targetValue}
        targetUnit={targetUnit}
        disabled={disabled}
        modeLabel={t('imagesToPdf.sizeModeLabel')}
        qualityModeLabel={t('imagesToPdf.sizeModeStandard')}
        targetModeLabel={t('imagesToPdf.sizeModeTarget')}
        targetLabel={t('imagesToPdf.targetLabel')}
        targetHint={t('imagesToPdf.targetHint')}
        placeholder="500"
        onModeChange={onSizeModeChange}
        onTargetValueChange={onTargetValueChange}
        onTargetUnitChange={onTargetUnitChange}
      />

      <div className="space-y-[var(--space-2)]">
        <label
          htmlFor="images-pdf-filename"
          className="block font-medium"
          style={{ color: 'var(--color-text)', fontSize: 'var(--text-sm)' }}
        >
          {t('imagesToPdf.outputFilenameLabel')}
        </label>
        <div className="flex items-center gap-[var(--space-2)]">
          <input
            id="images-pdf-filename"
            type="text"
            value={outputName}
            onChange={(e) => onOutputNameChange(e.target.value)}
            disabled={disabled}
            placeholder="images"
            className="min-h-[44px] w-full rounded-[var(--radius-md)] border px-[var(--space-3)] text-[var(--text-sm)] focus-visible:outline-2 focus-visible:outline-offset-2 disabled:opacity-60"
            style={{
              backgroundColor: 'var(--color-bg)',
              borderColor: 'var(--color-border)',
              color: 'var(--color-text)',
              outlineColor: 'var(--color-accent)',
            }}
          />
          <span
            className="shrink-0 font-medium"
            style={{ color: 'var(--color-text-muted)', fontSize: 'var(--text-sm)' }}
          >
            .pdf
          </span>
        </div>
      </div>
    </div>
  );
}
