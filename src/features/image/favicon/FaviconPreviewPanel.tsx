import { useEffect, useRef } from 'react';
import { Check, Copy } from 'lucide-react';
import { useI18n } from '../../../i18n';
import {
  FAVICON_HTML_SNIPPET,
  FAVICON_SPECS,
  renderFaviconPreview,
  type FaviconOptions,
} from '../../../services/faviconService';
import { CHECKER_BG_STYLE, getFaviconPreviewDisplaySize } from './faviconUiConstants';
import type { LoadedFaviconImage } from './useFaviconToolState';

function FaviconPreviewCanvas({
  sourceImage,
  size,
  displaySize,
  options,
  ariaLabel,
}: {
  sourceImage: HTMLImageElement;
  size: number;
  displaySize: number;
  options: FaviconOptions;
  ariaLabel: string;
}) {
  const ref = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    if (!ref.current) return;
    renderFaviconPreview(ref.current, sourceImage, size, options);
  }, [sourceImage, size, options]);

  return (
    <canvas
      ref={ref}
      style={{ width: displaySize, height: displaySize }}
      className="block"
      aria-label={ariaLabel}
    />
  );
}

interface FaviconPreviewPanelProps {
  loadedImage: LoadedFaviconImage;
  options: FaviconOptions;
  copied: boolean;
  onCopySnippet: () => void;
}

export function FaviconPreviewPanel({
  loadedImage,
  options,
  copied,
  onCopySnippet,
}: FaviconPreviewPanelProps) {
  const { t } = useI18n();

  return (
    <>
      {/* Live size preview */}
      <div
        className="space-y-[var(--space-3)] rounded-[var(--radius-lg)] border p-[var(--space-4)]"
        style={{
          backgroundColor: 'var(--color-surface)',
          borderColor: 'var(--color-border)',
        }}
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-[var(--text-sm)] font-medium" style={{ color: 'var(--color-text)' }}>
            {t('favicon.previewTitle')}
          </h2>
          <span className="text-[var(--text-xs)] tabular-nums" style={{ color: 'var(--color-text-muted)' }}>
            {t('favicon.previewSource')
              .replace('{width}', String(loadedImage.width))
              .replace('{height}', String(loadedImage.height))}
          </span>
        </div>

        <div className="flex flex-wrap items-end gap-[var(--space-4)]">
          {FAVICON_SPECS.map((spec) => {
            const displaySize = getFaviconPreviewDisplaySize(spec.size);
            return (
              <div key={spec.filename} className="flex flex-col items-center gap-1.5">
                <div
                  className="flex items-center justify-center overflow-hidden rounded-[var(--radius-sm)] border p-1.5"
                  style={{
                    ...CHECKER_BG_STYLE,
                    borderColor: 'var(--color-border)',
                  }}
                >
                  <FaviconPreviewCanvas
                    sourceImage={loadedImage.img}
                    size={spec.size}
                    displaySize={displaySize}
                    options={options}
                    ariaLabel={t('favicon.previewCanvasAria').replaceAll('{size}', String(spec.size))}
                  />
                </div>
                <span className="text-[var(--text-xs)] tabular-nums" style={{ color: 'var(--color-text-muted)' }}>
                  {spec.size}×{spec.size}
                </span>
              </div>
            );
          })}
        </div>

        {/* Tiny browser tab preview */}
        <div className="pt-1">
          <span className="mb-1.5 block text-[var(--text-xs)]" style={{ color: 'var(--color-text-muted)' }}>
            {t('favicon.tabPreviewLabel')}
          </span>
          <div
            className="inline-flex items-center gap-2 rounded-t-[var(--radius-md)] border border-b-0 px-3 py-2 text-[var(--text-xs)]"
            style={{
              backgroundColor: 'var(--color-bg)',
              borderColor: 'var(--color-border)',
              color: 'var(--color-text)',
            }}
          >
            <FaviconPreviewCanvas
              sourceImage={loadedImage.img}
              size={16}
              displaySize={16}
              options={options}
              ariaLabel={t('favicon.previewCanvasAria').replaceAll('{size}', '16')}
            />
            <span className="max-w-[160px] truncate font-medium">{t('favicon.tabSampleTitle')}</span>
          </div>
        </div>
      </div>

      {/* HTML snippet */}
      <div
        className="space-y-[var(--space-2)] rounded-[var(--radius-lg)] border p-[var(--space-4)]"
        style={{
          backgroundColor: 'var(--color-surface)',
          borderColor: 'var(--color-border)',
        }}
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-[var(--text-sm)] font-medium" style={{ color: 'var(--color-text)' }}>
            {t('favicon.htmlSnippetTitle')}
          </span>
          <button
            type="button"
            onClick={onCopySnippet}
            className="inline-flex min-h-[34px] items-center gap-1.5 rounded-[var(--radius-md)] border px-[var(--space-3)] text-[var(--text-xs)] font-medium"
            style={{
              backgroundColor: 'var(--color-bg)',
              borderColor: 'var(--color-border)',
              color: copied ? 'var(--color-success)' : 'var(--color-text)',
            }}
          >
            {copied ? (
              <>
                <Check size={14} aria-hidden="true" />
                <span>{t('favicon.copied')}</span>
              </>
            ) : (
              <>
                <Copy size={14} aria-hidden="true" />
                <span>{t('favicon.copyHtml')}</span>
              </>
            )}
          </button>
        </div>
        <pre
          className="overflow-x-auto rounded-[var(--radius-md)] border p-[var(--space-3)] text-[var(--text-xs)] leading-relaxed"
          style={{
            backgroundColor: 'var(--color-bg)',
            borderColor: 'var(--color-border)',
            color: 'var(--color-text)',
          }}
        >
          <code>{FAVICON_HTML_SNIPPET}</code>
        </pre>
      </div>
    </>
  );
}
