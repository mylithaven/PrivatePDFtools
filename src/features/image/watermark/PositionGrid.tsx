import { Grid } from 'lucide-react';
import { useI18n, type TranslationKey } from '../../../i18n';
import type { WatermarkPosition } from '../../../services/watermarkImageService';
import { GRID_POSITIONS } from './constants';

const POS_LABEL_KEYS: Record<Exclude<WatermarkPosition, 'tile'>, TranslationKey> = {
  'top-left': 'imageWatermark.pos.topLeft',
  'top-center': 'imageWatermark.pos.topCenter',
  'top-right': 'imageWatermark.pos.topRight',
  'center-left': 'imageWatermark.pos.centerLeft',
  center: 'imageWatermark.pos.center',
  'center-right': 'imageWatermark.pos.centerRight',
  'bottom-left': 'imageWatermark.pos.bottomLeft',
  'bottom-center': 'imageWatermark.pos.bottomCenter',
  'bottom-right': 'imageWatermark.pos.bottomRight',
};

export interface PositionGridProps {
  position: WatermarkPosition;
  sizePercent: number;
  opacityPercent: number;
  rotationDeg: number;
  marginPercent: number;
  disabled: boolean;
  onSelectPosition: (pos: WatermarkPosition) => void;
  onSelectTile: () => void;
  onSizeChange: (value: number) => void;
  onOpacityChange: (value: number) => void;
  onRotationChange: (value: number) => void;
  onMarginChange: (value: number) => void;
}

export function PositionGrid({
  position,
  sizePercent,
  opacityPercent,
  rotationDeg,
  marginPercent,
  disabled,
  onSelectPosition,
  onSelectTile,
  onSizeChange,
  onOpacityChange,
  onRotationChange,
  onMarginChange,
}: PositionGridProps) {
  const { t } = useI18n();

  return (
    <div
      className="grid gap-[var(--space-5)] rounded-[var(--radius-lg)] border p-[var(--space-4)] sm:grid-cols-2 lg:grid-cols-1"
      style={{
        backgroundColor: 'var(--color-surface)',
        borderColor: 'var(--color-border)',
      }}
    >
      <div className="space-y-[var(--space-2)]">
        <span className="block text-[var(--text-sm)] font-medium" style={{ color: 'var(--color-text)' }}>
          {t('imageWatermark.positionLabel')}
        </span>
        <div className="grid max-w-[200px] grid-cols-3 gap-1.5">
          {GRID_POSITIONS.map((pos) => {
            const active = position === pos.id;
            const posLabel = t(POS_LABEL_KEYS[pos.id]);
            return (
              <button
                key={pos.id}
                type="button"
                onClick={() => onSelectPosition(pos.id)}
                disabled={disabled}
                title={posLabel}
                aria-label={posLabel}
                aria-pressed={active}
                className="flex h-10 items-center justify-center rounded-[var(--radius-sm)] border transition-colors"
                style={{
                  backgroundColor: active ? 'var(--color-accent)' : 'var(--color-bg)',
                  borderColor: active ? 'var(--color-accent)' : 'var(--color-border)',
                }}
              >
                <span
                  className="h-2 w-2 rounded-full"
                  style={{ backgroundColor: active ? '#ffffff' : 'var(--color-text-muted)' }}
                />
              </button>
            );
          })}
        </div>
        <button
          type="button"
          onClick={onSelectTile}
          disabled={disabled}
          aria-pressed={position === 'tile'}
          className="mt-1 inline-flex min-h-[38px] items-center gap-1.5 rounded-[var(--radius-md)] border px-[var(--space-3)] text-[var(--text-sm)] font-medium"
          style={{
            backgroundColor: position === 'tile' ? 'var(--color-accent)' : 'var(--color-bg)',
            borderColor: position === 'tile' ? 'var(--color-accent)' : 'var(--color-border)',
            color: position === 'tile' ? '#ffffff' : 'var(--color-text)',
          }}
        >
          <Grid size={15} aria-hidden="true" />
          <span>{t('imageWatermark.tileButton')}</span>
        </button>
      </div>

      <div className="space-y-[var(--space-3)]">
        <div className="space-y-1">
          <label
            htmlFor="wm-size"
            className="block text-[var(--text-sm)] font-medium"
            style={{ color: 'var(--color-text)' }}
          >
            {t('imageWatermark.sizeLabel')} <span className="tabular-nums">{sizePercent}%</span>
          </label>
          <input
            id="wm-size"
            type="range"
            min={6}
            max={60}
            step={1}
            value={sizePercent}
            onChange={(e) => onSizeChange(Number(e.target.value))}
            disabled={disabled}
            className="h-2 w-full cursor-pointer accent-[var(--color-accent)]"
          />
        </div>

        <div className="space-y-1">
          <label
            htmlFor="wm-opacity"
            className="block text-[var(--text-sm)] font-medium"
            style={{ color: 'var(--color-text)' }}
          >
            {t('imageWatermark.opacityLabel')} <span className="tabular-nums">{opacityPercent}%</span>
          </label>
          <input
            id="wm-opacity"
            type="range"
            min={10}
            max={100}
            step={1}
            value={opacityPercent}
            onChange={(e) => onOpacityChange(Number(e.target.value))}
            disabled={disabled}
            className="h-2 w-full cursor-pointer accent-[var(--color-accent)]"
          />
        </div>

        <div className="space-y-1">
          <label
            htmlFor="wm-rotation"
            className="block text-[var(--text-sm)] font-medium"
            style={{ color: 'var(--color-text)' }}
          >
            {t('imageWatermark.rotationLabel')} <span className="tabular-nums">{rotationDeg}°</span>
          </label>
          <input
            id="wm-rotation"
            type="range"
            min={-45}
            max={45}
            step={1}
            value={rotationDeg}
            onChange={(e) => onRotationChange(Number(e.target.value))}
            disabled={disabled}
            className="h-2 w-full cursor-pointer accent-[var(--color-accent)]"
          />
        </div>

        {position !== 'tile' && (
          <div className="space-y-1">
            <label
              htmlFor="wm-margin"
              className="block text-[var(--text-sm)] font-medium"
              style={{ color: 'var(--color-text)' }}
            >
              {t('imageWatermark.marginLabel')} <span className="tabular-nums">{marginPercent}%</span>
            </label>
            <input
              id="wm-margin"
              type="range"
              min={1}
              max={15}
              step={1}
              value={marginPercent}
              onChange={(e) => onMarginChange(Number(e.target.value))}
              disabled={disabled}
              className="h-2 w-full cursor-pointer accent-[var(--color-accent)]"
            />
          </div>
        )}
      </div>
    </div>
  );
}
