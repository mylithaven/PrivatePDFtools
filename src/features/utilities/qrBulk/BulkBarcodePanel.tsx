import { AlertCircle } from 'lucide-react';
import { BatchDownloadControls } from '../../../components/BatchDownloadControls';
import { ProcessingStatus } from '../../../components/ProcessingStatus';
import { useI18n } from '../../../i18n';
import type { BarcodeFormat } from '../barcode/barcodeLogic';
import { BarcodeOptionsPanel } from '../barcode/BarcodeOptionsPanel';
import { MAX_BULK_LINES } from './bulkCodeHelpers';
import { BulkFailureList } from './BulkFailureList';
import { useBulkBarcodeGenerator } from './useBulkBarcodeGenerator';

export interface BulkBarcodePanelProps {
  format: BarcodeFormat;
  rawText: string;
  barWidth: number;
  barHeight: number;
  margin: number;
  displayValue: boolean;
  lineColor: string;
  background: string;
  onFormatChange: (format: BarcodeFormat) => void;
  onRawTextChange: (next: string) => void;
  onBarWidthChange: (value: number) => void;
  onBarHeightChange: (value: number) => void;
  onMarginChange: (value: number) => void;
  onDisplayValueChange: (value: boolean) => void;
  onLineColorChange: (value: string) => void;
  onBackgroundChange: (value: string) => void;
}

export type BulkBarcodeController = ReturnType<typeof useBulkBarcodeGenerator>;

export function BulkBarcodeControls({
  props,
  controller: s,
}: {
  props: BulkBarcodePanelProps;
  controller: BulkBarcodeController;
}) {
  const { t } = useI18n();

  return (
    <div className="space-y-[var(--space-4)]">
      <div
        role="tablist"
        aria-label={t('barcode.formatAriaLabel')}
        className="grid max-w-xs grid-cols-2 gap-1 rounded-[var(--radius-md)] border p-1"
        style={{ backgroundColor: 'var(--color-bg)', borderColor: 'var(--color-border)' }}
      >
        {(
          [
            { id: 'CODE128', label: t('barcode.format.code128') },
            { id: 'EAN13', label: t('barcode.format.ean13') },
          ] as const
        ).map((opt) => {
          const active = props.format === opt.id;
          return (
            <button
              key={opt.id}
              type="button"
              role="tab"
              aria-selected={active}
              disabled={s.isGenerating}
              onClick={() => {
                props.onFormatChange(opt.id);
                s.clearResults();
              }}
              className="min-h-[40px] rounded-[var(--radius-sm)] px-3 text-[var(--text-sm)] font-medium transition-colors"
              style={{
                backgroundColor: active ? 'var(--color-surface)' : 'transparent',
                color: active ? 'var(--color-text)' : 'var(--color-text-muted)',
                boxShadow: active ? '0 1px 2px rgba(0, 0, 0, 0.06)' : 'none',
              }}
            >
              {opt.label}
            </button>
          );
        })}
      </div>

      <div className="space-y-1.5">
        <div className="flex items-center justify-between gap-2">
          <label
            htmlFor="barcode-bulk-input"
            className="text-[var(--text-sm)] font-medium"
            style={{ color: 'var(--color-text)' }}
          >
            {t('qrBulk.barcodeInputLabel').replace('{max}', String(MAX_BULK_LINES))}
          </label>
          <span
            className="tabular-nums text-[var(--text-xs)]"
            style={{ color: s.summary.exceedsLimit ? 'var(--color-error)' : 'var(--color-text-muted)' }}
          >
            {t('qrBulk.lineCount')
              .replace('{count}', String(s.summary.totalNonEmpty))
              .replace('{max}', String(MAX_BULK_LINES))}
          </span>
        </div>
        <textarea
          id="barcode-bulk-input"
          rows={7}
          value={props.rawText}
          disabled={s.isGenerating}
          spellCheck={false}
          onChange={(e) => {
            props.onRawTextChange(e.target.value);
            s.clearResults();
          }}
          placeholder={
            props.format === 'CODE128'
              ? t('qrBulk.barcodePlaceholderCode128')
              : t('qrBulk.barcodePlaceholderEan13')
          }
          className="w-full resize-y rounded-[var(--radius-md)] border p-[var(--space-3)] font-mono leading-relaxed focus-visible:outline-2 focus-visible:outline-offset-2"
          style={{
            backgroundColor: 'var(--color-surface)',
            borderColor:
              s.summary.exceedsLimit || s.summary.invalidItems.length > 0
                ? 'var(--color-error)'
                : 'var(--color-border)',
            color: 'var(--color-text)',
            fontSize: 'var(--text-sm)',
            outlineColor: 'var(--color-accent)',
          }}
        />
        {s.summary.exceedsLimit && (
          <p
            role="alert"
            className="flex items-center gap-1.5 text-[var(--text-xs)] font-medium"
            style={{ color: 'var(--color-error)' }}
          >
            <AlertCircle size={14} className="shrink-0" aria-hidden="true" />
            <span>
              {t('qrBulk.limitExceeded')
                .replace('{max}', String(MAX_BULK_LINES))
                .replace('{count}', String(s.summary.totalNonEmpty))}
            </span>
          </p>
        )}
      </div>

      {s.summary.invalidItems.length > 0 && (
        <div
          role="alert"
          className="space-y-2 rounded-[var(--radius-md)] border p-[var(--space-3)]"
          style={{
            backgroundColor: 'var(--color-error-soft)',
            borderColor: 'var(--color-error)',
            color: 'var(--color-error)',
          }}
        >
          <p className="text-[var(--text-xs)] font-semibold">
            {t('qrBulk.barcodeErrorsHeading').replace('{count}', String(s.summary.invalidItems.length))}
          </p>
          <ul className="max-h-48 space-y-1.5 overflow-y-auto text-[var(--text-xs)]">
            {s.summary.invalidItems.map((item) => (
              <li key={item.lineNumber} className="flex flex-wrap items-center justify-between gap-2">
                <span>
                  <strong>{t('qrBulk.lineErrorPrefix').replace('{line}', String(item.lineNumber))}</strong>{' '}
                  {s.localizeLineError(item)}
                </span>
                {item.suggestedValue && (
                  <button
                    type="button"
                    onClick={() => s.handleApplySuggestion(item.lineNumber, item.suggestedValue!)}
                    className="rounded px-2 py-0.5 font-semibold underline underline-offset-2"
                    style={{ color: 'var(--color-error)' }}
                  >
                    {t('barcode.useSuggested').replace('{value}', item.suggestedValue)}
                  </button>
                )}
              </li>
            ))}
          </ul>
          <p className="text-[var(--text-xs)] font-medium">
            {t('qrBulk.fixAllHint').replace('{count}', String(s.summary.invalidItems.length))}
          </p>
        </div>
      )}

      <BarcodeOptionsPanel
        barWidth={props.barWidth}
        barHeight={props.barHeight}
        margin={props.margin}
        displayValue={props.displayValue}
        lineColor={props.lineColor}
        background={props.background}
        onBarWidthChange={(v) => {
          props.onBarWidthChange(v);
          s.clearResults();
        }}
        onBarHeightChange={(v) => {
          props.onBarHeightChange(v);
          s.clearResults();
        }}
        onMarginChange={(v) => {
          props.onMarginChange(v);
          s.clearResults();
        }}
        onDisplayValueChange={(v) => {
          props.onDisplayValueChange(v);
          s.clearResults();
        }}
        onLineColorChange={(v) => {
          props.onLineColorChange(v);
          s.clearResults();
        }}
        onBackgroundChange={(v) => {
          props.onBackgroundChange(v);
          s.clearResults();
        }}
      />

      <div className="flex flex-wrap items-center gap-[var(--space-2)]">
        <button
          type="button"
          onClick={s.handleGenerate}
          disabled={!s.canGenerate}
          className="inline-flex min-h-[44px] items-center justify-center rounded-[var(--radius-md)] px-[var(--space-6)] py-[var(--space-2)] text-[var(--text-sm)] font-medium transition-opacity duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 disabled:cursor-not-allowed disabled:opacity-45"
          style={{
            backgroundColor: 'var(--color-accent)',
            color: '#ffffff',
            outlineColor: 'var(--color-accent)',
          }}
        >
          {t('qrBulk.generateBarcode').replace('{count}', String(s.summary.validItems.length))}
        </button>
        {s.isGenerating && (
          <button
            type="button"
            onClick={s.handleCancel}
            className="inline-flex min-h-[44px] items-center justify-center rounded-[var(--radius-md)] border px-[var(--space-4)] py-[var(--space-2)] text-[var(--text-sm)] font-medium"
            style={{
              backgroundColor: 'var(--color-surface)',
              borderColor: 'var(--color-border)',
              color: 'var(--color-text)',
            }}
          >
            {t('qrBulk.cancel')}
          </button>
        )}
      </div>
    </div>
  );
}

export function BulkBarcodeResults({
  format,
  controller: s,
}: {
  format: BarcodeFormat;
  controller: BulkBarcodeController;
}) {
  const { t } = useI18n();

  return (
    <div className="space-y-[var(--space-4)]">
      {(s.status !== 'idle' || s.statusMessage) && (
        <ProcessingStatus state={s.status} progress={s.progress} message={s.statusMessage} />
      )}

      <BulkFailureList failures={s.failedLines} />

      {s.generated.length > 0 && s.status === 'success' && (
        <BatchDownloadControls
          items={s.generated.map((item) => ({ name: item.name, blob: item.blob }))}
          zipBlob={s.generated.length > 1 ? s.zipBlob : null}
          zipFilename={`barcodes-${format.toLowerCase()}.zip`}
          downloadMode={s.downloadMode}
          onDownloadModeChange={s.setDownloadMode}
          editableName
          zipDownloadLabel={t('qrBulk.downloadZip')}
          singleDownloadLabel={t('barcode.downloadPng')}
        />
      )}
    </div>
  );
}

export function hasBulkBarcodeResults(s: BulkBarcodeController): boolean {
  return (
    s.status !== 'idle' ||
    Boolean(s.statusMessage) ||
    s.failedLines.length > 0 ||
    s.generated.length > 0
  );
}
