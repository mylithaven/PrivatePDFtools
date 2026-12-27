import { useI18n } from '../../../i18n';
import { ASPECT_OPTIONS, type AspectOption } from '../../../lib/imageEditor';
import type { ImageCropRect } from '../../../services/imageService';

export interface CropTabPanelProps {
  crop: ImageCropRect;
  aspectId: string;
  disabled: boolean;
  onSelectAspect: (option: AspectOption) => void;
  onCropWidthChange: (widthPct: number) => void;
  onCropHeightChange: (heightPct: number) => void;
  onCropXChange: (xPct: number) => void;
  onCropYChange: (yPct: number) => void;
}

export function CropTabPanel({
  crop,
  aspectId,
  disabled,
  onSelectAspect,
  onCropWidthChange,
  onCropHeightChange,
  onCropXChange,
  onCropYChange,
}: CropTabPanelProps) {
  const { t } = useI18n();
  return (
    <div className="space-y-[var(--space-4)]">
      <div className="grid grid-cols-5 gap-1">
        {ASPECT_OPTIONS.map((option) => {
          const active = aspectId === option.id;
          return (
            <button
              key={option.id}
              type="button"
              aria-pressed={active}
              disabled={disabled}
              onClick={() => onSelectAspect(option)}
              className="min-h-[40px] rounded-[var(--radius-sm)] border px-1 text-[var(--text-xs)] font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 disabled:opacity-60"
              style={{
                backgroundColor: active ? 'var(--color-accent-soft)' : 'var(--color-bg)',
                borderColor: active ? 'var(--color-accent)' : 'var(--color-border)',
                color: active ? 'var(--color-accent)' : 'var(--color-text)',
                outlineColor: 'var(--color-accent)',
              }}
            >
              {option.id === 'free' ? t('imageEditor.aspect.free') : option.label}
            </button>
          );
        })}
      </div>

      <div className="grid grid-cols-1 gap-[var(--space-3)] sm:grid-cols-2">
        <div className="space-y-1">
          <div className="flex justify-between text-[var(--text-xs)]">
            <label htmlFor="crop-w" style={{ color: 'var(--color-text)' }}>
              {t('imageEditor.crop.width')}
            </label>
            <span className="tabular-nums" style={{ color: 'var(--color-text-muted)' }}>
              {Math.round(crop.width * 100)}%
            </span>
          </div>
          <input
            id="crop-w"
            type="range"
            min={15}
            max={100}
            value={Math.round(crop.width * 100)}
            disabled={disabled}
            onChange={(e) => onCropWidthChange(Number(e.target.value))}
            className="w-full accent-[var(--color-accent)]"
          />
        </div>
        <div className="space-y-1">
          <div className="flex justify-between text-[var(--text-xs)]">
            <label htmlFor="crop-h" style={{ color: 'var(--color-text)' }}>
              {t('imageEditor.crop.height')}
            </label>
            <span className="tabular-nums" style={{ color: 'var(--color-text-muted)' }}>
              {Math.round(crop.height * 100)}%
            </span>
          </div>
          <input
            id="crop-h"
            type="range"
            min={15}
            max={100}
            value={Math.round(crop.height * 100)}
            disabled={disabled}
            onChange={(e) => onCropHeightChange(Number(e.target.value))}
            className="w-full accent-[var(--color-accent)]"
          />
        </div>
        <div className="space-y-1">
          <div className="flex justify-between text-[var(--text-xs)]">
            <label htmlFor="crop-x" style={{ color: 'var(--color-text)' }}>
              {t('imageEditor.crop.offsetX')}
            </label>
            <span className="tabular-nums" style={{ color: 'var(--color-text-muted)' }}>
              {Math.round(crop.x * 100)}%
            </span>
          </div>
          <input
            id="crop-x"
            type="range"
            min={0}
            max={Math.max(0, Math.round((1 - crop.width) * 100))}
            value={Math.round(crop.x * 100)}
            disabled={disabled || crop.width >= 0.999}
            onChange={(e) => onCropXChange(Number(e.target.value))}
            className="w-full accent-[var(--color-accent)] disabled:opacity-40"
          />
        </div>
        <div className="space-y-1">
          <div className="flex justify-between text-[var(--text-xs)]">
            <label htmlFor="crop-y" style={{ color: 'var(--color-text)' }}>
              {t('imageEditor.crop.offsetY')}
            </label>
            <span className="tabular-nums" style={{ color: 'var(--color-text-muted)' }}>
              {Math.round(crop.y * 100)}%
            </span>
          </div>
          <input
            id="crop-y"
            type="range"
            min={0}
            max={Math.max(0, Math.round((1 - crop.height) * 100))}
            value={Math.round(crop.y * 100)}
            disabled={disabled || crop.height >= 0.999}
            onChange={(e) => onCropYChange(Number(e.target.value))}
            className="w-full accent-[var(--color-accent)] disabled:opacity-40"
          />
        </div>
      </div>
    </div>
  );
}
