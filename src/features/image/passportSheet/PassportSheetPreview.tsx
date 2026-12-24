import { useEffect, useRef } from 'react';
import { AlertTriangle } from 'lucide-react';
import {
  renderPassportSheetCanvas,
  type PassportSheetLayout,
  type PassportSheetOptions,
} from '../../../services/passportPhotoSheetService';

export interface PassportSheetPreviewProps {
  sourceImg: HTMLImageElement;
  options: PassportSheetOptions;
  layoutPreview: PassportSheetLayout;
}

export function PassportSheetPreview({
  sourceImg,
  options,
  layoutPreview,
}: PassportSheetPreviewProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    // Preview at 90 DPI for instant updates; exports always render at 300 DPI
    renderPassportSheetCanvas(canvas, sourceImg, options, 90);
  }, [options, sourceImg]);

  const isLandscape = layoutPreview.orientation === 'landscape';

  return (
    <div className="space-y-[var(--space-3)]">
      <div className="flex flex-wrap items-center justify-between gap-[var(--space-2)]">
        <p className="text-[var(--text-sm)] font-medium" style={{ color: 'var(--color-text)' }}>
          3. Live sheet preview ({layoutPreview.placedCopies} copies)
        </p>
        <p className="text-[var(--text-xs)] tabular-nums" style={{ color: 'var(--color-text-muted)' }}>
          {layoutPreview.sheetWidthMm.toFixed(1)} × {layoutPreview.sheetHeightMm.toFixed(1)} mm ·{' '}
          {Math.round((layoutPreview.sheetWidthMm * 300) / 25.4)} ×{' '}
          {Math.round((layoutPreview.sheetHeightMm * 300) / 25.4)} px @ 300 DPI
        </p>
      </div>

      <div
        className="flex items-center justify-center rounded-[var(--radius-lg)] border p-[var(--space-4)]"
        style={{
          backgroundColor: 'var(--color-bg)',
          borderColor: 'var(--color-border)',
        }}
      >
        <canvas
          ref={canvasRef}
          aria-label="Preview of passport photo sheet layout"
          className={`h-auto rounded-[var(--radius-sm)] border shadow-sm ${
            isLandscape ? 'w-full max-w-[500px]' : 'w-full max-w-[320px]'
          }`}
          style={{
            borderColor: 'var(--color-border)',
            backgroundColor: '#ffffff',
          }}
        />
      </div>

      {layoutPreview.warning && (
        <div
          role="status"
          className="flex items-start gap-[var(--space-2)] rounded-[var(--radius-md)] border px-[var(--space-3)] py-[var(--space-2)] text-[var(--text-xs)]"
          style={{
            backgroundColor: 'var(--color-warning-soft)',
            borderColor: 'var(--color-warning)',
            color: 'var(--color-text)',
          }}
        >
          <AlertTriangle
            size={15}
            className="mt-0.5 shrink-0"
            style={{ color: 'var(--color-warning)' }}
            aria-hidden="true"
          />
          <p className="leading-snug">{layoutPreview.warning}</p>
        </div>
      )}
    </div>
  );
}
