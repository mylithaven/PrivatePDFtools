import { useEffect, useRef, type PointerEvent as ReactPointerEvent } from 'react';
import { Loader2 } from 'lucide-react';
import { useI18n } from '../../../i18n';
import type { NormalizedCropBox, RenderedCropPage } from '../../../services/cropPdfService';
import {
  applyCropDrag,
  computePixelCropRect,
  pointerDeltaToNormalized,
  type DragHandle,
  type DragState,
} from './cropBoxGeometry';

export interface CropCanvasProps {
  currentPage: number;
  pagePreview: RenderedCropPage | null;
  pageLoading: boolean;
  cropBox: NormalizedCropBox;
  onCropBoxChange: (nextBox: NormalizedCropBox) => void;
}

export function CropCanvas({
  currentPage,
  pagePreview,
  pageLoading,
  cropBox,
  onCropBoxChange,
}: CropCanvasProps) {
  const { t } = useI18n();
  const stageRef = useRef<HTMLDivElement | null>(null);
  const dragRef = useRef<DragState | null>(null);
  const afterCanvasRef = useRef<HTMLCanvasElement | null>(null);

  // Render live "After" cropped preview onto canvas whenever page or cropBox updates
  useEffect(() => {
    const canvas = afterCanvasRef.current;
    if (!canvas || !pagePreview) return;

    let cancelled = false;
    const img = new Image();
    img.onload = () => {
      if (cancelled || !afterCanvasRef.current) return;
      const { sx, sy, sw, sh } = computePixelCropRect(
        cropBox,
        img.naturalWidth,
        img.naturalHeight
      );

      canvas.width = sw;
      canvas.height = sh;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(0, 0, sw, sh);
      ctx.drawImage(img, sx, sy, sw, sh, 0, 0, sw, sh);
    };
    img.src = pagePreview.dataUrl;

    return () => {
      cancelled = true;
    };
  }, [pagePreview, cropBox]);

  const startDrag = (e: ReactPointerEvent<HTMLElement>, handle: DragHandle) => {
    e.stopPropagation();
    e.preventDefault();
    dragRef.current = {
      handle,
      startClientX: e.clientX,
      startClientY: e.clientY,
      origin: { ...cropBox },
    };
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: ReactPointerEvent<HTMLElement>) => {
    const drag = dragRef.current;
    const stage = stageRef.current;
    if (!drag || !stage) return;
    e.preventDefault();

    const rect = stage.getBoundingClientRect();
    const { dx, dy } = pointerDeltaToNormalized(
      drag.startClientX,
      drag.startClientY,
      e.clientX,
      e.clientY,
      rect.width,
      rect.height
    );
    onCropBoxChange(applyCropDrag(drag.origin, drag.handle, dx, dy));
  };

  const endDrag = (e: ReactPointerEvent<HTMLElement>) => {
    if (!dragRef.current) return;
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
    dragRef.current = null;
  };

  const origW = pagePreview?.pageWidthPt ?? 0;
  const origH = pagePreview?.pageHeightPt ?? 0;
  const cropW = origW * (cropBox.right - cropBox.left);
  const cropH = origH * (cropBox.bottom - cropBox.top);

  return (
    <div className="grid grid-cols-1 gap-[var(--space-5)] lg:grid-cols-12">
      <div className="space-y-2 lg:col-span-7">
        <p
          className="text-[var(--text-xs)] font-semibold uppercase tracking-wide"
          style={{ color: 'var(--color-text-muted)' }}
        >
          {t('cropPdf.beforeHeading').replace('{page}', String(currentPage))}
        </p>
        <div
          className="flex justify-center overflow-hidden rounded-[var(--radius-lg)] border p-[var(--space-3)]"
          style={{
            backgroundColor: 'var(--color-bg)',
            borderColor: 'var(--color-border)',
          }}
        >
          {pageLoading && !pagePreview ? (
            <div
              className="flex min-h-[260px] items-center justify-center gap-2 text-[var(--text-sm)]"
              style={{ color: 'var(--color-text-muted)' }}
            >
              <Loader2 size={18} className="animate-spin" aria-hidden="true" />
              <span>{t('cropPdf.renderingPage')}</span>
            </div>
          ) : pagePreview ? (
            <div
              ref={stageRef}
              className="relative mx-auto w-full max-w-[460px] select-none overflow-hidden rounded-[var(--radius-sm)] bg-white shadow-sm ring-1 ring-black/10"
            >
              <img
                src={pagePreview.dataUrl}
                alt={t('cropPdf.originalImgAlt').replace('{page}', String(currentPage))}
                draggable={false}
                className="block h-auto w-full select-none"
              />

              {/* Darkened masks outside crop region */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 bg-slate-900/45"
                style={{ height: `${cropBox.top * 100}%` }}
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 bg-slate-900/45"
                style={{ height: `${(1 - cropBox.bottom) * 100}%` }}
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute left-0 bg-slate-900/45"
                style={{
                  top: `${cropBox.top * 100}%`,
                  height: `${(cropBox.bottom - cropBox.top) * 100}%`,
                  width: `${cropBox.left * 100}%`,
                }}
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute right-0 bg-slate-900/45"
                style={{
                  top: `${cropBox.top * 100}%`,
                  height: `${(cropBox.bottom - cropBox.top) * 100}%`,
                  width: `${(1 - cropBox.right) * 100}%`,
                }}
              />

              {/* Interactive crop rectangle */}
              <div
                role="group"
                aria-label={t('cropPdf.cropAreaAria')}
                onPointerDown={(e) => startDrag(e, 'move')}
                onPointerMove={handlePointerMove}
                onPointerUp={endDrag}
                onPointerCancel={endDrag}
                className="absolute cursor-move touch-none border-2"
                style={{
                  left: `${cropBox.left * 100}%`,
                  top: `${cropBox.top * 100}%`,
                  width: `${(cropBox.right - cropBox.left) * 100}%`,
                  height: `${(cropBox.bottom - cropBox.top) * 100}%`,
                  borderColor: 'var(--color-accent)',
                }}
              >
                {/* Rule-of-thirds subtle guides */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-1/3 border-t border-white/60"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-2/3 border-t border-white/60"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-y-0 left-1/3 border-l border-white/60"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-y-0 left-2/3 border-l border-white/60"
                />

                {/* 4 corner handles */}
                {(['nw', 'ne', 'sw', 'se'] as const).map((corner) => (
                  <button
                    key={corner}
                    type="button"
                    aria-label={t('cropPdf.resizeCornerAria').replace('{corner}', corner)}
                    onPointerDown={(e) => startDrag(e, corner)}
                    onPointerMove={handlePointerMove}
                    onPointerUp={endDrag}
                    onPointerCancel={endDrag}
                    className={`absolute h-5 w-5 touch-none rounded-full border-2 border-white shadow ${
                      corner.includes('n') ? '-top-2.5' : '-bottom-2.5'
                    } ${corner.includes('w') ? '-left-2.5' : '-right-2.5'} ${
                      corner === 'nw' || corner === 'se' ? 'cursor-nwse-resize' : 'cursor-nesw-resize'
                    }`}
                    style={{ backgroundColor: 'var(--color-accent)' }}
                  />
                ))}

                {/* 4 edge handles */}
                {(['n', 's', 'e', 'w'] as const).map((edge) => (
                  <button
                    key={edge}
                    type="button"
                    aria-label={t('cropPdf.resizeEdgeAria').replace('{edge}', edge)}
                    onPointerDown={(e) => startDrag(e, edge)}
                    onPointerMove={handlePointerMove}
                    onPointerUp={endDrag}
                    onPointerCancel={endDrag}
                    className={`absolute touch-none rounded-full border border-white shadow ${
                      edge === 'n'
                        ? '-top-1.5 left-1/2 h-3 w-7 -translate-x-1/2 cursor-ns-resize'
                        : edge === 's'
                          ? '-bottom-1.5 left-1/2 h-3 w-7 -translate-x-1/2 cursor-ns-resize'
                          : edge === 'w'
                            ? 'top-1/2 -left-1.5 h-7 w-3 -translate-y-1/2 cursor-ew-resize'
                            : 'top-1/2 -right-1.5 h-7 w-3 -translate-y-1/2 cursor-ew-resize'
                    }`}
                    style={{ backgroundColor: 'var(--color-accent)' }}
                  />
                ))}
              </div>

              {pageLoading && (
                <div className="absolute inset-0 flex items-center justify-center bg-white/70">
                  <Loader2
                    size={20}
                    className="animate-spin"
                    style={{ color: 'var(--color-accent)' }}
                    aria-hidden="true"
                  />
                </div>
              )}
            </div>
          ) : null}
        </div>
        {pagePreview && (
          <p className="tabular-nums text-[var(--text-xs)]" style={{ color: 'var(--color-text-muted)' }}>
            {t('cropPdf.trimReadout')
              .replace('{left}', String(Math.round(cropBox.left * 100)))
              .replace('{top}', String(Math.round(cropBox.top * 100)))
              .replace('{right}', String(Math.round((1 - cropBox.right) * 100)))
              .replace('{bottom}', String(Math.round((1 - cropBox.bottom) * 100)))}
          </p>
        )}
      </div>

      {/* After Preview */}
      <div className="space-y-2 lg:col-span-5">
        <p
          className="text-[var(--text-xs)] font-semibold uppercase tracking-wide"
          style={{ color: 'var(--color-text-muted)' }}
        >
          {t('cropPdf.afterHeading')}
        </p>
        <div
          className="flex min-h-[240px] flex-col items-center justify-center gap-[var(--space-3)] rounded-[var(--radius-lg)] border p-[var(--space-3)]"
          style={{
            backgroundColor: 'var(--color-bg)',
            borderColor: 'var(--color-border)',
          }}
        >
          <canvas
            ref={afterCanvasRef}
            aria-label={t('cropPdf.afterCanvasAria').replace('{page}', String(currentPage))}
            className="block max-h-[380px] w-auto max-w-full rounded-[var(--radius-sm)] bg-white shadow-sm ring-1 ring-black/10"
          />
          {pagePreview && (
            <div
              className="text-center tabular-nums text-[var(--text-xs)]"
              style={{ color: 'var(--color-text-muted)' }}
            >
              <p>
                {t('cropPdf.beforeSize')
                  .replace('{w}', String(Math.round(origW)))
                  .replace('{h}', String(Math.round(origH)))}
              </p>
              <p className="font-medium" style={{ color: 'var(--color-text)' }}>
                {t('cropPdf.afterSize')
                  .replace('{w}', String(Math.round(cropW)))
                  .replace('{h}', String(Math.round(cropH)))}
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
