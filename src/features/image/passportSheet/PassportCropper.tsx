import { useEffect, useRef, useState, type PointerEvent } from 'react';
import { Move, RotateCcw } from 'lucide-react';
import { useI18n } from '../../../i18n';
import {
  computeCoverCropRectPx,
  type PassportCropState,
} from '../../../services/passportPhotoSheetService';

export interface PassportCropperProps {
  sourceImg: HTMLImageElement;
  frameWidthMm: number;
  frameHeightMm: number;
  crop: PassportCropState;
  disabled: boolean;
  onCropChange: (updater: PassportCropState | ((prev: PassportCropState) => PassportCropState)) => void;
  onResetCrop: () => void;
}

interface DragState {
  pointerId: number;
  startX: number;
  startY: number;
  startOffsetX: number;
  startOffsetY: number;
}

export function PassportCropper({
  sourceImg,
  frameWidthMm,
  frameHeightMm,
  crop,
  disabled,
  onCropChange,
  onResetCrop,
}: PassportCropperProps) {
  const { t } = useI18n();
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const dragRef = useRef<DragState | null>(null);
  const [isDragging, setIsDragging] = useState(false);

  const aspect = frameWidthMm / Math.max(1, frameHeightMm);
  const frameMaxW = 240;
  const frameMaxH = 260;
  const displayW = aspect >= frameMaxW / frameMaxH ? frameMaxW : Math.round(frameMaxH * aspect);
  const displayH = aspect >= frameMaxW / frameMaxH ? Math.round(frameMaxW / aspect) : frameMaxH;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    const pxW = Math.max(1, Math.round(displayW * dpr));
    const pxH = Math.max(1, Math.round(displayH * dpr));
    if (canvas.width !== pxW) canvas.width = pxW;
    if (canvas.height !== pxH) canvas.height = pxH;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, pxW, pxH);

    const rect = computeCoverCropRectPx(
      sourceImg.naturalWidth,
      sourceImg.naturalHeight,
      frameWidthMm,
      frameHeightMm,
      crop
    );

    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'high';
    ctx.drawImage(sourceImg, rect.sx, rect.sy, rect.sw, rect.sh, 0, 0, pxW, pxH);

    // Subtle light framing guides (head oval + eye line) for easy centering without baking into exports
    ctx.save();
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.72)';
    ctx.lineWidth = 1.5 * dpr;
    ctx.setLineDash([4 * dpr, 3 * dpr]);
    ctx.beginPath();
    ctx.ellipse(pxW / 2, pxH * 0.44, pxW * 0.28, pxH * 0.31, 0, 0, Math.PI * 2);
    ctx.stroke();

    // Soft eye-level hint line
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.45)';
    ctx.lineWidth = 1 * dpr;
    ctx.beginPath();
    ctx.moveTo(pxW * 0.12, pxH * 0.38);
    ctx.lineTo(pxW * 0.88, pxH * 0.38);
    ctx.stroke();
    ctx.restore();
  }, [crop, displayH, displayW, frameHeightMm, frameWidthMm, sourceImg]);

  const handlePointerDown = (e: PointerEvent<HTMLCanvasElement>) => {
    if (disabled) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    dragRef.current = {
      pointerId: e.pointerId,
      startX: e.clientX,
      startY: e.clientY,
      startOffsetX: crop.offsetX,
      startOffsetY: crop.offsetY,
    };
    setIsDragging(true);
  };

  const handlePointerMove = (e: PointerEvent<HTMLCanvasElement>) => {
    const drag = dragRef.current;
    if (!drag || drag.pointerId !== e.pointerId) return;

    const dx = e.clientX - drag.startX;
    const dy = e.clientY - drag.startY;
    const cropRect = computeCoverCropRectPx(
      sourceImg.naturalWidth,
      sourceImg.naturalHeight,
      frameWidthMm,
      frameHeightMm,
      crop
    );
    const slackX = sourceImg.naturalWidth - cropRect.sw;
    const slackY = sourceImg.naturalHeight - cropRect.sh;

    const nextOffsetX =
      slackX > 1
        ? Math.max(-1, Math.min(1, drag.startOffsetX + (2 * dx * (cropRect.sw / displayW)) / slackX))
        : 0;
    const nextOffsetY =
      slackY > 1
        ? Math.max(-1, Math.min(1, drag.startOffsetY + (2 * dy * (cropRect.sh / displayH)) / slackY))
        : 0;

    onCropChange((prev) => ({
      ...prev,
      offsetX: nextOffsetX,
      offsetY: nextOffsetY,
    }));
  };

  const handlePointerUp = (e: PointerEvent<HTMLCanvasElement>) => {
    if (dragRef.current?.pointerId === e.pointerId) {
      dragRef.current = null;
      setIsDragging(false);
    }
  };

  return (
    <div className="space-y-[var(--space-3)]">
      <div className="flex items-center justify-between gap-[var(--space-2)]">
        <p className="text-[var(--text-sm)] font-medium" style={{ color: 'var(--color-text)' }}>
          {t('passportSheet.crop.heading')}
        </p>
        <button
          type="button"
          disabled={disabled}
          onClick={onResetCrop}
          className="inline-flex min-h-[34px] items-center gap-1 rounded-[var(--radius-sm)] border px-2.5 text-[var(--text-xs)] font-medium transition-colors hover:border-[var(--color-accent)] disabled:opacity-50"
          style={{
            backgroundColor: 'var(--color-surface)',
            borderColor: 'var(--color-border)',
            color: 'var(--color-text)',
          }}
        >
          <RotateCcw size={13} aria-hidden="true" />
          <span>{t('passportSheet.crop.reset')}</span>
        </button>
      </div>

      <div
        className="flex flex-col items-center gap-[var(--space-3)] rounded-[var(--radius-lg)] border p-[var(--space-4)]"
        style={{
          backgroundColor: 'var(--color-bg)',
          borderColor: 'var(--color-border)',
        }}
      >
        <canvas
          ref={canvasRef}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          aria-label={t('passportSheet.crop.canvasAria')}
          className={`touch-none select-none rounded-[var(--radius-sm)] border shadow-sm ${
            isDragging ? 'cursor-grabbing' : 'cursor-grab'
          }`}
          style={{
            width: `${displayW}px`,
            height: `${displayH}px`,
            borderColor: 'var(--color-accent)',
            backgroundColor: '#ffffff',
          }}
        />

        <div className="flex items-center gap-1.5 text-[var(--text-xs)]" style={{ color: 'var(--color-text-muted)' }}>
          <Move size={13} aria-hidden="true" />
          <span>
            {t('passportSheet.crop.hint')
              .replace('{w}', String(frameWidthMm))
              .replace('{h}', String(frameHeightMm))}
          </span>
        </div>

        <label className="w-full max-w-[280px] space-y-1.5">
          <div className="flex items-center justify-between text-[var(--text-xs)]">
            <span className="font-medium" style={{ color: 'var(--color-text)' }}>
              {t('passportSheet.crop.zoom')}
            </span>
            <span className="tabular-nums" style={{ color: 'var(--color-text-muted)' }}>
              {crop.zoom.toFixed(2)}×
            </span>
          </div>
          <input
            type="range"
            min={1}
            max={3}
            step={0.05}
            value={crop.zoom}
            disabled={disabled}
            onChange={(e) => {
              const nextZoom = Number(e.target.value);
              onCropChange((prev) => ({ ...prev, zoom: nextZoom }));
            }}
            className="w-full accent-[var(--color-accent)]"
          />
        </label>
      </div>
    </div>
  );
}
