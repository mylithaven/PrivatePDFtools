import { useEffect, useRef } from 'react';
import { AlertTriangle } from 'lucide-react';
import { useI18n, type TranslationKey } from '../../../i18n';
import {
  renderIdCardSheetCanvas,
  type IdCardMergerOptions,
  type IdCardSheetLayout,
} from '../../../services/idCardMergerService';

const WARNING_KEYS: Record<string, TranslationKey> = {
  'Margins were reduced slightly so both cards remain at actual 85.6 × 54 mm size.':
    'idCardMerger.warning.marginsReduced',
  'Gap was reduced to fit both actual-size cards side by side.':
    'idCardMerger.warning.sideGapReduced',
  'Gap was reduced to fit both actual-size cards vertically.':
    'idCardMerger.warning.verticalGapReduced',
};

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
  const { t } = useI18n();
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const frontPlaceholder = t('idCardMerger.slotFrontPlaceholder');
  const backPlaceholder = t('idCardMerger.slotBackPlaceholder');

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    // Preview at 85 DPI for fast live updates while keeping exact A4 proportions
    renderIdCardSheetCanvas(canvas, frontImg, backImg, options, 85, {
      front: frontPlaceholder,
      back: backPlaceholder,
    });
  }, [backImg, backPlaceholder, frontImg, frontPlaceholder, options]);

  const isLandscape = layoutPreview.orientation === 'landscape';
  const orientationLabel =
    layoutPreview.orientation === 'portrait'
      ? t('idCardMerger.orientation.portrait')
      : t('idCardMerger.orientation.landscape');

  return (
    <div className="space-y-[var(--space-3)]">
      <div className="flex flex-wrap items-center justify-between gap-[var(--space-2)]">
        <p className="text-[var(--text-sm)] font-medium" style={{ color: 'var(--color-text)' }}>
          {t('idCardMerger.previewHeading')}
        </p>
        <p className="text-[var(--text-xs)] tabular-nums" style={{ color: 'var(--color-text-muted)' }}>
          {t('idCardMerger.previewMeta')
            .replace('{w}', String(layoutPreview.pageWidthMm))
            .replace('{h}', String(layoutPreview.pageHeightMm))
            .replace('{orientation}', orientationLabel)}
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
          aria-label={t('idCardMerger.previewAria')}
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
          <p className="leading-snug">
            {layoutPreview.warnings
              .map((w) => (WARNING_KEYS[w] ? t(WARNING_KEYS[w]) : w))
              .join(' ')}
          </p>
        </div>
      )}
    </div>
  );
}
