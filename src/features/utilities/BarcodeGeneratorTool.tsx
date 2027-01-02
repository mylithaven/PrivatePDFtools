import { useState } from 'react';
import { Info } from 'lucide-react';
import { ToolEmptyPreview, ToolLayout } from '../../components/ToolLayout';
import { useI18n } from '../../i18n';
import { BarcodeOptionsPanel } from './barcode/BarcodeOptionsPanel';
import { BarcodePreviewPanel } from './barcode/BarcodePreviewPanel';
import { BarcodeValueField } from './barcode/BarcodeValueField';
import { useBarcodeGeneratorState } from './barcode/useBarcodeGeneratorState';
import {
  BulkBarcodeControls,
  BulkBarcodeResults,
  hasBulkBarcodeResults,
  type BulkBarcodePanelProps,
} from './qrBulk/BulkBarcodePanel';
import { BulkModeSwitch, type GeneratorMode } from './qrBulk/BulkModeSwitch';
import { useBulkBarcodeGenerator } from './qrBulk/useBulkBarcodeGenerator';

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
  const [mode, setMode] = useState<GeneratorMode>('single');
  const [bulkText, setBulkText] = useState('');

  const bulkProps: BulkBarcodePanelProps = {
    format: state.format,
    rawText: bulkText,
    barWidth: state.barWidth,
    barHeight: state.barHeight,
    margin: state.margin,
    displayValue: state.displayValue,
    lineColor: state.lineColor,
    background: state.background,
    onFormatChange: state.handleFormatChange,
    onRawTextChange: setBulkText,
    onBarWidthChange: state.setBarWidth,
    onBarHeightChange: state.setBarHeight,
    onMarginChange: state.setMargin,
    onDisplayValueChange: state.setDisplayValue,
    onLineColorChange: state.setLineColor,
    onBackgroundChange: state.setBackground,
  };
  const bulkController = useBulkBarcodeGenerator(bulkProps);

  const handleReset = () => {
    if (mode === 'bulk') {
      setBulkText('');
      bulkController.clearResults();
    } else {
      state.handleReset();
    }
  };

  const hasContent = mode === 'bulk' ? Boolean(bulkText) : Boolean(state.value);

  return (
    <ToolLayout
      title={t('barcode.title')}
      description={t('barcode.description')}
      onBack={onBack}
      backLabel={t('nav.qr')}
      onReset={hasContent ? handleReset : undefined}
      banner={
        /* Mandatory GS1 & print-quality note */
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
      }
      left={
        <div className="space-y-[var(--space-5)]">
          <BulkModeSwitch mode={mode} onChange={setMode} />

          {mode === 'bulk' ? (
            <BulkBarcodeControls props={bulkProps} controller={bulkController} />
          ) : (
            <>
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
            </>
          )}
        </div>
      }
      right={
        mode === 'bulk' ? (
          hasBulkBarcodeResults(bulkController) ? (
            <div className="lg:sticky lg:top-[calc(var(--nav-height)+var(--space-4))]">
              <BulkBarcodeResults format={state.format} controller={bulkController} />
            </div>
          ) : (
            <ToolEmptyPreview />
          )
        ) : (
          <div className="space-y-[var(--space-4)] lg:sticky lg:top-[calc(var(--nav-height)+var(--space-4))]">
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
          </div>
        )
      }
    />
  );
}

export default BarcodeGeneratorTool;
