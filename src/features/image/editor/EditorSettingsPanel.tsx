import { useI18n, type TranslationKey } from '../../../i18n';
import {
  type AspectOption,
  type EditorTab,
  EXPORT_FORMAT_OPTIONS,
  type ExportFormat,
} from '../../../lib/imageEditor';
import type { ImageCropRect } from '../../../services/imageService';
import { AdjustTabPanel } from './AdjustTabPanel';
import { CropTabPanel } from './CropTabPanel';
import { TransformTabPanel } from './TransformTabPanel';

export interface EditorSettingsPanelProps {
  tab: EditorTab;
  onTabChange: (tab: EditorTab) => void;
  crop: ImageCropRect;
  aspectId: string;
  flipX: boolean;
  flipY: boolean;
  brightness: number;
  contrast: number;
  grayscale: boolean;
  format: ExportFormat;
  disabled: boolean;
  onSelectAspect: (option: AspectOption) => void;
  onCropWidthChange: (widthPct: number) => void;
  onCropHeightChange: (heightPct: number) => void;
  onCropXChange: (xPct: number) => void;
  onCropYChange: (yPct: number) => void;
  onRotate: (delta: number) => void;
  onToggleFlipX: () => void;
  onToggleFlipY: () => void;
  onBrightnessChange: (value: number) => void;
  onContrastChange: (value: number) => void;
  onToggleGrayscale: () => void;
  onFormatChange: (format: ExportFormat) => void;
}

const EDITOR_TABS: ReadonlyArray<{ id: EditorTab; labelKey: TranslationKey }> = [
  { id: 'crop', labelKey: 'imageEditor.tab.crop' },
  { id: 'transform', labelKey: 'imageEditor.tab.transform' },
  { id: 'adjust', labelKey: 'imageEditor.tab.adjust' },
];

export function EditorSettingsPanel({
  tab,
  onTabChange,
  crop,
  aspectId,
  flipX,
  flipY,
  brightness,
  contrast,
  grayscale,
  format,
  disabled,
  onSelectAspect,
  onCropWidthChange,
  onCropHeightChange,
  onCropXChange,
  onCropYChange,
  onRotate,
  onToggleFlipX,
  onToggleFlipY,
  onBrightnessChange,
  onContrastChange,
  onToggleGrayscale,
  onFormatChange,
}: EditorSettingsPanelProps) {
  const { t } = useI18n();
  return (
    <div className="space-y-[var(--space-4)]">
      <div
        role="tablist"
        aria-label={t('imageEditor.tabsAriaLabel')}
        className="grid grid-cols-3 gap-1 rounded-[var(--radius-md)] p-1"
        style={{ backgroundColor: 'var(--color-bg)' }}
      >
        {EDITOR_TABS.map((item) => {
          const active = tab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => onTabChange(item.id)}
              className="min-h-[40px] rounded-[var(--radius-sm)] px-2 text-[var(--text-sm)] font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2"
              style={{
                backgroundColor: active ? 'var(--color-surface)' : 'transparent',
                color: active ? 'var(--color-text)' : 'var(--color-text-muted)',
                boxShadow: active ? '0 1px 2px rgba(0, 0, 0, 0.06)' : 'none',
                outlineColor: 'var(--color-accent)',
              }}
            >
              {t(item.labelKey)}
            </button>
          );
        })}
      </div>

      {tab === 'crop' && (
        <CropTabPanel
          crop={crop}
          aspectId={aspectId}
          disabled={disabled}
          onSelectAspect={onSelectAspect}
          onCropWidthChange={onCropWidthChange}
          onCropHeightChange={onCropHeightChange}
          onCropXChange={onCropXChange}
          onCropYChange={onCropYChange}
        />
      )}

      {tab === 'transform' && (
        <TransformTabPanel
          flipX={flipX}
          flipY={flipY}
          disabled={disabled}
          onRotate={onRotate}
          onToggleFlipX={onToggleFlipX}
          onToggleFlipY={onToggleFlipY}
        />
      )}

      {tab === 'adjust' && (
        <AdjustTabPanel
          brightness={brightness}
          contrast={contrast}
          grayscale={grayscale}
          disabled={disabled}
          onBrightnessChange={onBrightnessChange}
          onContrastChange={onContrastChange}
          onToggleGrayscale={onToggleGrayscale}
        />
      )}

      <div
        className="space-y-[var(--space-2)] border-t pt-[var(--space-4)]"
        style={{ borderColor: 'var(--color-border)' }}
      >
        <span
          className="block font-medium"
          style={{ color: 'var(--color-text)', fontSize: 'var(--text-sm)' }}
        >
          {t('imageEditor.exportFormatLabel')}
        </span>
        <div
          role="group"
          aria-label={t('imageEditor.exportFormatAriaLabel')}
          className="grid grid-cols-3 gap-1 rounded-[var(--radius-md)] p-1"
          style={{ backgroundColor: 'var(--color-bg)' }}
        >
          {EXPORT_FORMAT_OPTIONS.map((option) => {
            const active = format === option.id;
            return (
              <button
                key={option.id}
                type="button"
                aria-pressed={active}
                disabled={disabled}
                onClick={() => onFormatChange(option.id)}
                className="min-h-[40px] rounded-[var(--radius-sm)] px-2 text-[var(--text-sm)] font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 disabled:opacity-60"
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
    </div>
  );
}
