import { useI18n } from '../../../i18n';
import type { ImageCropRect } from '../../../services/imageService';

export interface EditorPreviewProps {
  previewUrl: string;
  orientedW: number;
  orientedH: number;
  swapSides: boolean;
  rotation: number;
  flipX: boolean;
  flipY: boolean;
  grayscale: boolean;
  filterCss: string;
  crop: ImageCropRect;
  hasAnyCrop: boolean;
  outCropW: number;
  outCropH: number;
  isProcessing: boolean;
  onResetEdits: () => void;
}

export function EditorPreview({
  previewUrl,
  orientedW,
  orientedH,
  swapSides,
  rotation,
  flipX,
  flipY,
  grayscale,
  filterCss,
  crop,
  hasAnyCrop,
  outCropW,
  outCropH,
  isProcessing,
  onResetEdits,
}: EditorPreviewProps) {
  const { t } = useI18n();
  return (
    <div className="space-y-[var(--space-2)]">
      <div
        className="flex items-center justify-center overflow-hidden rounded-[var(--radius-lg)] border p-[var(--space-3)]"
        style={{
          backgroundColor: 'var(--color-surface)',
          borderColor: 'var(--color-border)',
        }}
      >
        <div
          className="relative w-full max-w-md overflow-hidden rounded-[var(--radius-sm)]"
          style={{
            aspectRatio: `${orientedW} / ${orientedH}`,
            backgroundColor: 'var(--color-bg)',
          }}
        >
          <img
            src={previewUrl}
            alt={t('imageEditor.previewAlt')}
            className="absolute left-1/2 top-1/2 max-h-none max-w-none transition-transform duration-150 ease-out"
            style={{
              width: swapSides ? `${(orientedH / orientedW) * 100}%` : '100%',
              height: swapSides ? `${(orientedW / orientedH) * 100}%` : '100%',
              transform: `translate(-50%, -50%) rotate(${rotation}deg) scale(${
                flipX ? -1 : 1
              }, ${flipY ? -1 : 1})`,
              filter: filterCss,
            }}
            referrerPolicy="no-referrer"
          />

          {hasAnyCrop && (
            <div
              aria-hidden="true"
              className="pointer-events-none absolute border-2 border-white"
              style={{
                left: `${crop.x * 100}%`,
                top: `${crop.y * 100}%`,
                width: `${crop.width * 100}%`,
                height: `${crop.height * 100}%`,
                boxShadow: '0 0 0 9999px rgba(0, 0, 0, 0.45)',
              }}
            />
          )}
        </div>
      </div>

      <div
        className="flex items-center justify-between px-1 tabular-nums"
        style={{ color: 'var(--color-text-muted)', fontSize: 'var(--text-xs)' }}
      >
        <span>
          {t('imageEditor.outputLabel')
            .replace('{width}', String(outCropW))
            .replace('{height}', String(outCropH))}
          {rotation !== 0 && ` · ${rotation}°`}
          {grayscale && ` · ${t('imageEditor.grayscaleTag')}`}
        </span>
        <button
          type="button"
          onClick={onResetEdits}
          disabled={isProcessing}
          className="font-medium focus-visible:outline-2 focus-visible:outline-offset-2 disabled:opacity-40"
          style={{ color: 'var(--color-accent)', outlineColor: 'var(--color-accent)' }}
        >
          {t('imageEditor.resetEdits')}
        </button>
      </div>
    </div>
  );
}
