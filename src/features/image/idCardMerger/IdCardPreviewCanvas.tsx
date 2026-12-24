import { useEffect, useRef } from 'react';
import { AlertTriangle } from 'lucide-react';
import {
  renderIdCardSheetCanvas,
  type IdCardMergerOptions,
  type IdCardSheetLayout,
} from '../../../services/idCardMergerService';

export interface IdCardPreviewCanvasProps {
  frontImg: HTMLImageElement | null;
  backImg: HTMLImageElement | null;
  options: IdCardMergerOptions;
  layoutPreview: IdCardSheetLayout;
}

export function IdCardPreviewCanvas({
  frontImg,
  backImg,
  options,
  layoutPreview,
}: IdCardPreviewCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    // Preview at 85 DPI for fast live updates while keeping exact A4 proportions
    renderIdCardSheetCanvas(canvas, frontImg, backImg, options, 85);
  }, [backImg, frontImg, options]);

  const isLandscape = layoutPreview.orientation === 'landscape';

  return (
    <div className="space-y-[var(--space-3)]">
      <div className="flex flex-wrap items-center justify-between gap-[var(--space-2)]">
        <p className="text-[var(--text-sm)] font-medium" style={{ color: 'var(--color-text)' }}>
          Live A4 Preview
        </p>
        <p className="text-[var(--text-xs)] tabular-nums" style={{ color: 'var(--color-text-muted)' }}>
          {layoutPreview.pageWidthMm} × {layoutPreview.pageHeightMm} mm ({layoutPreview.orientation}) · 300 DPI export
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
          aria-label="Preview of front and back ID cards arranged on an A4 sheet"
          className={`h-auto rounded-[var(--radius-sm)] border shadow-sm ${
            isLandscape ? 'w-full max-w-[520px]' : 'w-full max-w-[340px]'
          }`}
          style={{
            borderColor: 'var(--color-border)',
            backgroundColor: '#ffffff',
          }}
        />
      </div>

      {layoutPreview.warnings.length > 0 && (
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
          <p className="leading-snug">{layoutPreview.warnings.join(' ')}</p>
        </div>
      )}
    </div>
  );
}
