import { useI18n } from '../../../i18n';
import type { SplitDirection, TileRect } from '../../../services/screenshotSplitterService';

interface ScreenshotSplitterPreviewProps {
  imageUrl: string;
  imageWidth: number;
  imageHeight: number;
  direction: SplitDirection;
  tiles: TileRect[];
  warning: string | null;
}

export function ScreenshotSplitterPreview({
  imageUrl,
  imageWidth,
  imageHeight,
  direction,
  tiles,
  warning,
}: ScreenshotSplitterPreviewProps) {
  const { t } = useI18n();
  const isVertical = direction === 'vertical';
  const summaryLabel = (() => {
    if (tiles.length === 0) return '';
    const first = tiles[0];
    const last = tiles[tiles.length - 1];
    const sameSize = first.width === last.width && first.height === last.height;
    return sameSize
      ? t('screenshotSplitter.previewSameSize')
          .replace('{w}', String(first.width))
          .replace('{h}', String(first.height))
      : t('screenshotSplitter.previewDiffSize')
          .replace('{fw}', String(first.width))
          .replace('{fh}', String(first.height))
          .replace('{lw}', String(last.width))
          .replace('{lh}', String(last.height));
  })();

  return (
    <div
      className="space-y-[var(--space-3)] rounded-[var(--radius-lg)] border p-[var(--space-4)]"
      style={{
        backgroundColor: 'var(--color-surface)',
        borderColor: 'var(--color-border)',
      }}
    >
      <div className="flex flex-wrap items-center justify-between gap-2 text-[var(--text-xs)]">
        <span className="font-medium" style={{ color: 'var(--color-text)' }}>
          {(tiles.length === 1
            ? t('screenshotSplitter.previewHeadingOne')
            : t('screenshotSplitter.previewHeadingMany')
          ).replace('{count}', String(tiles.length))}
        </span>
        <span className="tabular-nums" style={{ color: 'var(--color-text-muted)' }}>
          {imageWidth} × {imageHeight} px · {summaryLabel}
        </span>
      </div>

      {warning && (
        <p
          role="status"
          className="rounded-[var(--radius-sm)] border px-3 py-2 text-[var(--text-xs)]"
          style={{
            backgroundColor: 'var(--color-warning-soft)',
            borderColor: 'var(--color-warning)',
            color: 'var(--color-text)',
          }}
        >
          {warning}
        </p>
      )}

      <div
        className="flex items-center justify-center overflow-auto rounded-[var(--radius-md)] border p-3"
        style={{
          backgroundColor: 'var(--color-bg)',
          borderColor: 'var(--color-border)',
          maxHeight: '460px',
        }}
      >
        <div
          className="relative inline-block overflow-hidden rounded-[var(--radius-sm)] shadow-sm"
          style={{
            maxWidth: isVertical ? '320px' : '100%',
            width: isVertical ? '100%' : undefined,
          }}
        >
          <img
            src={imageUrl}
            alt={t('screenshotSplitter.previewImgAlt')}
            className="block h-auto max-h-[410px] w-auto max-w-full select-none object-contain"
            draggable={false}
          />

          <div className="pointer-events-none absolute inset-0">
            {tiles.map((tile) => {
              const topPct = (tile.y / Math.max(1, imageHeight)) * 100;
              const leftPct = (tile.x / Math.max(1, imageWidth)) * 100;
              const heightPct = (tile.height / Math.max(1, imageHeight)) * 100;
              const widthPct = (tile.width / Math.max(1, imageWidth)) * 100;

              return (
                <div
                  key={tile.index}
                  className="absolute flex items-start justify-start p-1"
                  style={{
                    top: `${topPct}%`,
                    left: `${leftPct}%`,
                    width: `${widthPct}%`,
                    height: `${heightPct}%`,
                    borderTop: isVertical && tile.index > 0 ? '2px dashed #0f766e' : undefined,
                    borderLeft: !isVertical && tile.index > 0 ? '2px dashed #0f766e' : undefined,
                    backgroundColor:
                      tile.index % 2 === 0 ? 'rgba(15, 118, 110, 0.04)' : 'rgba(15, 118, 110, 0.11)',
                  }}
                >
                  <span
                    className="rounded px-1.5 py-0.5 text-[10px] font-semibold leading-none tabular-nums shadow-sm"
                    style={{
                      backgroundColor: 'rgba(15, 23, 42, 0.78)',
                      color: '#ffffff',
                    }}
                  >
                    {tile.index + 1}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
