import { Info } from 'lucide-react';
import { ToolLayout } from '../../components/ToolLayout';
import { useI18n } from '../../i18n';
import { BarcodeOptionsPanel } from './barcode/BarcodeOptionsPanel';
import { BarcodePreviewPanel } from './barcode/BarcodePreviewPanel';
import { BarcodeValueField } from './barcode/BarcodeValueField';
import { useBarcodeGeneratorState } from './barcode/useBarcodeGeneratorState';

export {
  computeEan13CheckDigit,
  validateBarcodeInput,
  type BarcodeFormat,
  type ValidationState,
} from './barcode/barcodeLogic';

export interface BarcodeGeneratorToolProps {
  onBack: () => void;
}

export function BarcodeGeneratorTool({ onBack }: BarcodeGeneratorToolProps) {
  const { t } = useI18n();
  const state = useBarcodeGeneratorState();

  return (
    <ToolLayout
      title={t('barcode.title')}
      description={t('barcode.description')}
      onBack={onBack}
      backLabel={t('nav.qr')}
      onReset={state.value ? state.handleReset : undefined}
      dropzone={
        <div className="space-y-[var(--space-5)]">
          {/* Mandatory GS1 & print-quality note */}
          <div
            role="note"
            className="flex items-start gap-2.5 rounded-[var(--radius-md)] border px-[var(--space-4)] py-[var(--space-3)] text-[var(--text-xs)]"
            style={{
              backgroundColor: 'var(--color-accent-soft)',
              borderColor: 'var(--color-border)',
              color: 'var(--color-text)',
            }}
          >
            <Info
              size={16}
              className="mt-0.5 shrink-0"
              style={{ color: 'var(--color-accent)' }}
              aria-hidden="true"
            />
            <p className="leading-snug">
              <strong>{t('barcode.gs1Note')}</strong>
            </p>
          </div>

          <BarcodeValueField
            format={state.format}
            value={state.value}
            localizedError={state.localizedError}
            suggestedValue={state.validation.suggestedValue}
            localizedStatusNote={state.localizedStatusNote}
            hasRenderError={state.hasRenderError}
            onFormatChange={state.handleFormatChange}
            onValueChange={state.setValue}
          />

          <BarcodePreviewPanel
            svgRef={state.svgRef}
            valid={state.validation.valid}
            normalizedValue={state.validation.normalizedValue}
            format={state.format}
            formatLabel={state.formatLabel}
            background={state.background}
            loadingLib={state.loadingLib}
            pngBlob={state.pngBlob}
            svgBlob={state.svgBlob}
            baseFilename={state.baseFilename}
          />

          <BarcodeOptionsPanel
            barWidth={state.barWidth}
            barHeight={state.barHeight}
            margin={state.margin}
            displayValue={state.displayValue}
            lineColor={state.lineColor}
            background={state.background}
            onBarWidthChange={state.setBarWidth}
            onBarHeightChange={state.setBarHeight}
            onMarginChange={state.setMargin}
            onDisplayValueChange={state.setDisplayValue}
            onLineColorChange={state.setLineColor}
            onBackgroundChange={state.setBackground}
          />
        </div>
      }
    />
  );
}

export default BarcodeGeneratorTool;
