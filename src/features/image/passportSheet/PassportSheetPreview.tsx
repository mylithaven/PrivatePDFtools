import { useEffect, useRef } from 'react';
import { AlertTriangle } from 'lucide-react';
import { useI18n } from '../../../i18n';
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
  const { t } = useI18n();
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    // Preview at 90 DPI for instant updates; exports always render at 300 DPI
    renderPassportSheetCanvas(canvas, sourceImg, options, 90);
  }, [options, sourceImg]);

  const isLandscape = layoutPreview.orientation === 'landscape';
  const sheetLabel = t(
    options.sheetId === '4x6in' ? 'passportSheet.sheet.4x6inLabel' : 'passportSheet.sheet.a4Label'
  );
  const localizedWarning = layoutPreview.warning
    ? layoutPreview.maxFitCopies === 0
      ? t('passportSheet.warningTooLarge')
          .replace('{w}', String(options.photoWidthMm))
          .replace('{h}', String(options.photoHeightMm))
          .replace('{sheet}', sheetLabel)
      : t('passportSheet.warningOverflow')
          .replace('{w}', String(options.photoWidthMm))
          .replace('{h}', String(options.photoHeightMm))
          .replace('{sheet}', sheetLabel)
          .replace('{max}', String(layoutPreview.maxFitCopies))
          .replaceAll('{requested}', String(options.copies))
    : null;

  return (
    <div className="space-y-[var(--space-3)]">
      <div className="flex flex-wrap items-center justify-between gap-[var(--space-2)]">
        <p className="text-[var(--text-sm)] font-medium" style={{ color: 'var(--color-text)' }}>
          {t('passportSheet.previewHeading').replace('{count}', String(layoutPreview.placedCopies))}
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
          aria-label={t('passportSheet.previewCanvasAria')}
          className={`h-auto rounded-[var(--radius-sm)] border shadow-sm ${
            isLandscape ? 'w-full max-w-[500px]' : 'w-full max-w-[320px]'
          }`}
          style={{
            borderColor: 'var(--color-border)',
            backgroundColor: '#ffffff',
          }}
        />
      </div>

      {localizedWarning && (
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
          <p className="leading-snug">{localizedWarning}</p>
        </div>
      )}
    </div>
  );
}
