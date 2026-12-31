import type { RefObject } from 'react';
import { DownloadButton } from '../../../components/DownloadButton';
import { useI18n } from '../../../i18n';
import type { BarcodeFormat } from './barcodeLogic';

export interface BarcodePreviewPanelProps {
  svgRef: RefObject<SVGSVGElement | null>;
  valid: boolean;
  normalizedValue: string;
  format: BarcodeFormat;
  formatLabel: string;
  background: string;
  loadingLib: boolean;
  pngBlob: Blob | null;
  svgBlob: Blob | null;
  baseFilename: string;
}

export function BarcodePreviewPanel({
  svgRef,
  valid,
  normalizedValue,
  format,
  formatLabel,
  background,
  loadingLib,
  pngBlob,
  svgBlob,
  baseFilename,
}: BarcodePreviewPanelProps) {
  const { t } = useI18n();

  return (
    <>
      {/* Live SVG preview */}
      <div
        className="flex min-h-[160px] flex-col items-center justify-center overflow-x-auto rounded-[var(--radius-lg)] border p-[var(--space-5)]"
        style={{
          backgroundColor: valid ? background : 'var(--color-surface)',
          borderColor: 'var(--color-border)',
        }}
      >
        <svg
          ref={svgRef}
          role="img"
          aria-label={
            valid
              ? t('barcode.previewAria')
                  .replace('{format}', formatLabel)
                  .replace('{value}', normalizedValue)
              : t('barcode.previewFallbackAria')
          }
          className="max-w-full"
          style={{ display: valid ? 'block' : 'none' }}
        />
        {!valid && (
          <p className="text-center text-[var(--text-xs)]" style={{ color: 'var(--color-text-muted)' }}>
            {loadingLib
              ? t('barcode.loading')
              : format === 'EAN13'
                ? t('barcode.emptyEan13')
                : t('barcode.emptyCode128')}
          </p>
        )}
      </div>

      {/* Download actions */}
      <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-end">
        <DownloadButton
          blob={pngBlob}
          filename={`${baseFilename}.png`}
          label={t('barcode.downloadPng')}
          disabled={!valid || loadingLib}
          showSize
          editableName
        />
        <DownloadButton
          blob={svgBlob}
          filename={`${baseFilename}.svg`}
          label={t('barcode.downloadSvg')}
          variant="secondary"
          disabled={!valid || loadingLib}
          showSize
          editableName
        />
      </div>
    </>
  );
}
