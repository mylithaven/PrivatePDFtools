import type { ChangeEvent, RefObject } from 'react';
import { ArrowLeftRight, FileUp } from 'lucide-react';
import { useI18n } from '../../../i18n';
import type {
  CsvDelimiter,
  DelimiterOption,
  JsonIndentOption,
} from '../../../lib/csvJson';
import { CsvJsonOptionsBar } from '../CsvJsonOptionsBar';
import type { CsvJsonDirection } from './csvJsonBatchHelpers';

interface CsvJsonHeaderControlsProps {
  inputMode: 'text' | 'files';
  onInputModeChange: (mode: 'text' | 'files') => void;
  direction: CsvJsonDirection;
  onDirectionChange: (direction: CsvJsonDirection) => void;
  fileInputRef: RefObject<HTMLInputElement | null>;
  onFileChange: (e: ChangeEvent<HTMLInputElement>) => void;
  onSwap: () => void;
  csvDelimiter: DelimiterOption;
  onCsvDelimiterChange: (value: DelimiterOption) => void;
  hasHeader: boolean;
  onHasHeaderChange: (value: boolean) => void;
  inferTypes: boolean;
  onInferTypesChange: (value: boolean) => void;
  jsonIndent: JsonIndentOption;
  onJsonIndentChange: (value: JsonIndentOption) => void;
  jsonCsvDelimiter: CsvDelimiter;
  onJsonCsvDelimiterChange: (value: CsvDelimiter) => void;
  flattenNested: boolean;
  onFlattenNestedChange: (value: boolean) => void;
  includeHeader: boolean;
  onIncludeHeaderChange: (value: boolean) => void;
}

export function CsvJsonHeaderControls({
  inputMode,
  onInputModeChange,
  direction,
  onDirectionChange,
  fileInputRef,
  onFileChange,
  onSwap,
  csvDelimiter,
  onCsvDelimiterChange,
  hasHeader,
  onHasHeaderChange,
  inferTypes,
  onInferTypesChange,
  jsonIndent,
  onJsonIndentChange,
  jsonCsvDelimiter,
  onJsonCsvDelimiterChange,
  flattenNested,
  onFlattenNestedChange,
  includeHeader,
  onIncludeHeaderChange,
}: CsvJsonHeaderControlsProps) {
  const { t } = useI18n();

  return (
    <div className="space-y-[var(--space-4)]">
      <div
        role="tablist"
        aria-label={t('csvJson.modeAriaLabel')}
        className="grid max-w-sm grid-cols-2 gap-1 rounded-[var(--radius-md)] border p-1"
        style={{ backgroundColor: 'var(--color-bg)', borderColor: 'var(--color-border)' }}
      >
        {(
          [
            { id: 'text', label: t('csvJson.mode.text') },
            { id: 'files', label: t('csvJson.mode.files') },
          ] as const
        ).map((opt) => {
          const active = inputMode === opt.id;
          return (
            <button
              key={opt.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => onInputModeChange(opt.id)}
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

      <div className="flex flex-wrap items-center justify-between gap-3">
        <div
          role="tablist"
          aria-label={t('csvJson.directionAriaLabel')}
          className="grid w-full max-w-xs grid-cols-2 gap-1 rounded-[var(--radius-md)] border p-1"
          style={{
            backgroundColor: 'var(--color-bg)',
            borderColor: 'var(--color-border)',
          }}
        >
          {(
            [
              { id: 'csv-to-json', label: t('csvJson.dir.csvToJson') },
              { id: 'json-to-csv', label: t('csvJson.dir.jsonToCsv') },
            ] as const
          ).map((opt) => {
            const active = direction === opt.id;
            return (
              <button
                key={opt.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => onDirectionChange(opt.id)}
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

        {inputMode === 'text' && (
          <div className="flex items-center gap-2">
            <input
              ref={fileInputRef}
              type="file"
              accept=".csv,.tsv,.txt,.json,text/csv,text/tab-separated-values,application/json,text/plain"
              onChange={onFileChange}
              className="sr-only"
              aria-label={t('csvJson.loadFileAria')}
            />
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-[var(--radius-md)] border px-3.5 text-[var(--text-xs)] font-medium"
              style={{
                backgroundColor: 'var(--color-surface)',
                borderColor: 'var(--color-border)',
                color: 'var(--color-text)',
              }}
            >
              <FileUp size={15} aria-hidden="true" />
              <span>{t('csvJson.loadFile')}</span>
            </button>
            <button
              type="button"
              onClick={onSwap}
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-[var(--radius-md)] border px-3.5 text-[var(--text-xs)] font-medium"
              style={{
                backgroundColor: 'var(--color-surface)',
                borderColor: 'var(--color-border)',
                color: 'var(--color-text)',
              }}
            >
              <ArrowLeftRight size={14} aria-hidden="true" />
              <span>{t('csvJson.swap')}</span>
            </button>
          </div>
        )}
      </div>

      <CsvJsonOptionsBar
        direction={direction}
        csvDelimiter={csvDelimiter}
        onCsvDelimiterChange={onCsvDelimiterChange}
        hasHeader={hasHeader}
        onHasHeaderChange={onHasHeaderChange}
        inferTypes={inferTypes}
        onInferTypesChange={onInferTypesChange}
        jsonIndent={jsonIndent}
        onJsonIndentChange={onJsonIndentChange}
        jsonCsvDelimiter={jsonCsvDelimiter}
        onJsonCsvDelimiterChange={onJsonCsvDelimiterChange}
        flattenNested={flattenNested}
        onFlattenNestedChange={onFlattenNestedChange}
        includeHeader={includeHeader}
        onIncludeHeaderChange={onIncludeHeaderChange}
      />
    </div>
  );
}
