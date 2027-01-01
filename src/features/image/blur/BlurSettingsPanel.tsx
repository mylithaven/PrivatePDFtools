import { Trash2, Undo2 } from 'lucide-react';
import { useI18n, type TranslationKey } from '../../../i18n';
import type {
  BlurEffectMode,
  BlurOutputFormat,
  BlurRegion,
} from '../../../services/blurImageService';
import { FORMAT_OPTIONS, MODE_OPTIONS } from './constants';

const MODE_LABEL_KEYS: Record<BlurEffectMode, TranslationKey> = {
  blur: 'imageBlur.mode.blur',
  pixelate: 'imageBlur.mode.pixelate',
  black: 'imageBlur.mode.black',
};

const MODE_DESC_KEYS: Record<BlurEffectMode, TranslationKey> = {
  blur: 'imageBlur.mode.blurDesc',
  pixelate: 'imageBlur.mode.pixelateDesc',
  black: 'imageBlur.mode.blackDesc',
};

export interface BlurEffectControlsProps {
  mode: BlurEffectMode;
  strength: number;
  regions: BlurRegion[];
  selectedRegion: BlurRegion | null;
  selectedId: string | null;
  hasWeakEffect: boolean;
  canUndo: boolean;
  isProcessing: boolean;
  onModeSelect: (mode: BlurEffectMode) => void;
  onStrengthChange: (strength: number) => void;
  onUndo: () => void;
  onDeleteSelected: () => void;
  onClearAll: () => void;
}

export function BlurEffectControls({
  mode,
  strength,
  regions,
  selectedRegion,
  selectedId,
  hasWeakEffect,
  canUndo,
  isProcessing,
  onModeSelect,
  onStrengthChange,
  onUndo,
  onDeleteSelected,
  onClearAll,
}: BlurEffectControlsProps) {
  const { t } = useI18n();
  const activeStrengthMode = selectedRegion ? selectedRegion.mode : mode;
  const showStrengthSlider = activeStrengthMode !== 'black';

  return (
    <div
      className="space-y-[var(--space-4)] rounded-[var(--radius-lg)] border p-[var(--space-4)]"
      style={{
        backgroundColor: 'var(--color-surface)',
        borderColor: 'var(--color-border)',
      }}
    >
      <div className="flex flex-wrap items-center justify-between gap-[var(--space-3)]">
        <div className="flex flex-wrap items-center gap-[var(--space-2)]">
          {MODE_OPTIONS.map((opt) => {
            const Icon = opt.icon;
            const active = (selectedRegion ? selectedRegion.mode : mode) === opt.id;
            return (
              <button
                key={opt.id}
                type="button"
                onClick={() => onModeSelect(opt.id)}
                disabled={isProcessing}
                className="inline-flex min-h-[42px] items-center gap-[var(--space-2)] rounded-[var(--radius-md)] border px-[var(--space-3)] py-[var(--space-2)] text-[var(--text-sm)] font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 disabled:opacity-50"
                style={{
                  backgroundColor: active ? 'var(--color-accent)' : 'var(--color-bg)',
                  borderColor: active ? 'var(--color-accent)' : 'var(--color-border)',
                  color: active ? '#ffffff' : 'var(--color-text)',
                  outlineColor: 'var(--color-accent)',
                }}
                aria-pressed={active}
                title={t(MODE_DESC_KEYS[opt.id])}
              >
                <Icon size={16} strokeWidth={1.75} aria-hidden="true" />
                <span>{t(MODE_LABEL_KEYS[opt.id])}</span>
              </button>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center gap-[var(--space-2)]">
          <button
            type="button"
            onClick={onUndo}
            disabled={isProcessing || !canUndo}
            className="inline-flex min-h-[40px] items-center gap-1.5 rounded-[var(--radius-md)] border px-[var(--space-3)] text-[var(--text-sm)] font-medium transition-opacity disabled:cursor-not-allowed disabled:opacity-40"
            style={{
              backgroundColor: 'var(--color-bg)',
              borderColor: 'var(--color-border)',
              color: 'var(--color-text)',
            }}
          >
            <Undo2 size={15} aria-hidden="true" />
            <span>{t('imageBlur.undo')}</span>
          </button>

          {selectedId && (
            <button
              type="button"
              onClick={onDeleteSelected}
              disabled={isProcessing}
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-[var(--radius-md)] border px-[var(--space-3)] text-[var(--text-sm)] font-medium transition-opacity disabled:opacity-40"
              style={{
                backgroundColor: 'var(--color-bg)',
                borderColor: 'var(--color-error)',
                color: 'var(--color-error)',
              }}
            >
              <Trash2 size={15} aria-hidden="true" />
              <span>{t('imageBlur.removeBox')}</span>
            </button>
          )}

          {regions.length > 0 && (
            <button
              type="button"
              onClick={onClearAll}
              disabled={isProcessing}
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-[var(--radius-md)] border px-[var(--space-3)] text-[var(--text-sm)] font-medium transition-opacity disabled:opacity-40"
              style={{
                backgroundColor: 'var(--color-bg)',
                borderColor: 'var(--color-border)',
                color: 'var(--color-text-muted)',
              }}
            >
              <span>{t('imageBlur.clearAll')}</span>
            </button>
          )}
        </div>
      </div>

      {showStrengthSlider && (
        <div className="flex flex-col gap-1.5 pt-1 sm:flex-row sm:items-center sm:gap-[var(--space-4)] lg:flex-col lg:items-stretch lg:gap-1.5">
          <label
            htmlFor="blur-strength"
            className="shrink-0 text-[var(--text-sm)] font-medium"
            style={{ color: 'var(--color-text)' }}
          >
            {activeStrengthMode === 'pixelate'
              ? t('imageBlur.blockSizeLabel')
              : t('imageBlur.blurStrengthLabel')}
            :{' '}
            <span className="tabular-nums">
              {selectedRegion ? selectedRegion.strength : strength}
            </span>
          </label>
          <input
            id="blur-strength"
            type="range"
            min={4}
            max={40}
            step={1}
            value={selectedRegion ? selectedRegion.strength : strength}
            onChange={(e) => onStrengthChange(Number(e.target.value))}
            disabled={isProcessing}
            className="h-2 w-full max-w-xs cursor-pointer accent-[var(--color-accent)] lg:max-w-none"
          />
        </div>
      )}

      <p className="text-[var(--text-xs)]" style={{ color: 'var(--color-text-muted)' }}>
        {t('imageBlur.drawHint')}
        {regions.length > 0 && (
          <>
            {' '}
            <strong style={{ color: 'var(--color-text)' }}>
              {(regions.length === 1
                ? t('imageBlur.areasMarkedOne')
                : t('imageBlur.areasMarkedMany')
              ).replace('{count}', String(regions.length))}
            </strong>
            {hasWeakEffect && ` ${t('imageBlur.weakEffectTip')}`}
          </>
        )}
      </p>
    </div>
  );
}

export interface BlurSettingsPanelProps {
  outputFormat: BlurOutputFormat;
  outputFilename: string;
  quality: number;
  isProcessing: boolean;
  onOutputFormatChange: (format: BlurOutputFormat) => void;
  onOutputFilenameChange: (filename: string) => void;
  onQualityChange: (quality: number) => void;
}

export function BlurSettingsPanel({
  outputFormat,
  outputFilename,
  quality,
  isProcessing,
  onOutputFormatChange,
  onOutputFilenameChange,
  onQualityChange,
}: BlurSettingsPanelProps) {
  const { t } = useI18n();
  return (
    <div
      className="grid gap-[var(--space-4)] rounded-[var(--radius-lg)] border p-[var(--space-4)] sm:grid-cols-2 lg:grid-cols-1"
      style={{
        backgroundColor: 'var(--color-surface)',
        borderColor: 'var(--color-border)',
      }}
    >
      <div className="space-y-1.5">
        <span
          className="block text-[var(--text-sm)] font-medium"
          style={{ color: 'var(--color-text)' }}
        >
          {t('imageBlur.outputFormatLabel')}
        </span>
        <div className="flex flex-wrap gap-[var(--space-2)]">
          {FORMAT_OPTIONS.map((fmt) => {
            const active = outputFormat === fmt.id;
            return (
              <button
                key={fmt.id}
                type="button"
                onClick={() => onOutputFormatChange(fmt.id)}
                disabled={isProcessing}
                className="inline-flex min-h-[38px] items-center rounded-[var(--radius-md)] border px-[var(--space-3)] text-[var(--text-sm)] font-medium transition-colors"
                style={{
                  backgroundColor: active ? 'var(--color-accent)' : 'var(--color-bg)',
                  borderColor: active ? 'var(--color-accent)' : 'var(--color-border)',
                  color: active ? '#ffffff' : 'var(--color-text)',
                }}
                aria-pressed={active}
              >
                {fmt.label}
              </button>
            );
          })}
        </div>
      </div>

      <div className="space-y-1.5">
        <label
          htmlFor="blur-output-filename"
          className="block text-[var(--text-sm)] font-medium"
          style={{ color: 'var(--color-text)' }}
        >
          {t('imageBlur.outputFilenameLabel')}
        </label>
        <input
          id="blur-output-filename"
          type="text"
          value={outputFilename}
          onChange={(e) => onOutputFilenameChange(e.target.value)}
          disabled={isProcessing}
          placeholder={t('imageBlur.outputFilenamePlaceholder')}
          className="min-h-[40px] w-full rounded-[var(--radius-md)] border px-[var(--space-3)] text-[var(--text-sm)] focus-visible:outline-2 focus-visible:outline-offset-2"
          style={{
            backgroundColor: 'var(--color-bg)',
            borderColor: 'var(--color-border)',
            color: 'var(--color-text)',
            outlineColor: 'var(--color-accent)',
          }}
        />
      </div>

      {outputFormat !== 'image/png' && (
        <div className="space-y-1.5 sm:col-span-2 lg:col-span-1">
          <label
            htmlFor="blur-quality"
            className="block text-[var(--text-sm)] font-medium"
            style={{ color: 'var(--color-text)' }}
          >
            {t('imageBlur.qualityLabel')} <span className="tabular-nums">{quality}%</span>
          </label>
          <input
            id="blur-quality"
            type="range"
            min={50}
            max={100}
            step={1}
            value={quality}
            onChange={(e) => onQualityChange(Number(e.target.value))}
            disabled={isProcessing}
            className="h-2 w-full max-w-xs cursor-pointer accent-[var(--color-accent)] lg:max-w-none"
          />
        </div>
      )}
    </div>
  );
}
