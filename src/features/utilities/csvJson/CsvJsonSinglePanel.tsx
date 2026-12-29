import type { DragEvent } from 'react';
import { AlertTriangle } from 'lucide-react';
import { useI18n } from '../../../i18n';
import type { ConversionErrorInfo, ConversionResult } from '../../../lib/csvJson';
import { formatFileSize } from '../../../lib/format';
import { CsvJsonOutputPanel } from '../CsvJsonOutputPanel';
import { CsvJsonErrorBanner } from './CsvJsonErrorBanner';
import { toCsvJsonOutputFilename, type CsvJsonDirection } from './csvJsonBatchHelpers';

const LARGE_INPUT_BYTES = 500 * 1024;

interface CsvJsonSinglePanelProps {
  direction: CsvJsonDirection;
  input: string;
  onInputChange: (value: string) => void;
  sourceFilename: string | null;
  inputBytes: number;
  isDragging: boolean;
  onDragOver: (e: DragEvent<HTMLDivElement>) => void;
  onDragLeave: () => void;
  onDrop: (e: DragEvent<HTMLDivElement>) => void;
  conversion: {
    result: ConversionResult | null;
    error: ConversionErrorInfo | null;
  };
  outputBytes: number;
  outputView: 'code' | 'table';
  onOutputViewChange: (view: 'code' | 'table') => void;
  copied: boolean;
  onCopy: () => void;
  outputBlob: Blob | null;
}

export function CsvJsonSinglePanel({
  direction,
  input,
  onInputChange,
  sourceFilename,
  inputBytes,
  isDragging,
  onDragOver,
  onDragLeave,
  onDrop,
  conversion,
  outputBytes,
  outputView,
  onOutputViewChange,
  copied,
  onCopy,
  outputBlob,
}: CsvJsonSinglePanelProps) {
  const { t } = useI18n();

  return (
    <>
      {inputBytes > LARGE_INPUT_BYTES && (
        <div
          role="note"
          className="flex items-start gap-2.5 rounded-[var(--radius-md)] border px-[var(--space-3)] py-[var(--space-2)] text-[var(--text-xs)]"
          style={{
            backgroundColor: 'var(--color-warning-soft)',
            borderColor: 'var(--color-border)',
            color: 'var(--color-warning)',
          }}
        >
          <AlertTriangle size={15} className="mt-0.5 shrink-0" aria-hidden="true" />
          <p className="leading-snug">
            {t('csvJson.largeWarning').replace('{size}', formatFileSize(inputBytes))}
          </p>
        </div>
      )}

      <div
        onDragOver={onDragOver}
        onDragLeave={onDragLeave}
        onDrop={onDrop}
        className="space-y-2"
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <label
            htmlFor="csv-json-input"
            className="text-[var(--text-sm)] font-medium"
            style={{ color: 'var(--color-text)' }}
          >
            {direction === 'csv-to-json'
              ? t('csvJson.inputLabelCsv')
              : t('csvJson.inputLabelJson')}
          </label>
          <span
            className="text-[var(--text-xs)] tabular-nums"
            style={{ color: 'var(--color-text-muted)' }}
          >
            {sourceFilename ? `${sourceFilename} · ` : ''}
            {input ? formatFileSize(inputBytes) : '0 B'}
          </span>
        </div>
        <textarea
          id="csv-json-input"
          rows={8}
          value={input}
          onChange={(e) => onInputChange(e.target.value)}
          spellCheck={false}
          autoComplete="off"
          placeholder={
            direction === 'csv-to-json'
              ? 'name,city,score\nAsha,Pune,92\nRohan,Mumbai,88'
              : '[\n  { "name": "Asha", "city": "Pune", "score": 92 },\n  { "name": "Rohan", "city": "Mumbai", "score": 88 }\n]'
          }
          className="w-full resize-y rounded-[var(--radius-lg)] border p-[var(--space-4)] font-mono text-[var(--text-xs)] leading-relaxed focus-visible:outline-2 focus-visible:outline-offset-2 sm:text-[var(--text-sm)]"
          style={{
            backgroundColor: 'var(--color-surface)',
            borderColor: conversion.error
              ? 'var(--color-error)'
              : isDragging
                ? 'var(--color-accent)'
                : 'var(--color-border)',
            color: 'var(--color-text)',
            outlineColor: 'var(--color-accent)',
          }}
        />
      </div>

      {conversion.error && <CsvJsonErrorBanner error={conversion.error} />}

      {conversion.result && (
        <CsvJsonOutputPanel
          direction={direction}
          result={conversion.result}
          outputBytes={outputBytes}
          outputView={outputView}
          onOutputViewChange={onOutputViewChange}
          copied={copied}
          onCopy={onCopy}
          outputBlob={outputBlob}
          downloadFilename={toCsvJsonOutputFilename(sourceFilename, direction)}
        />
      )}
    </>
  );
}
