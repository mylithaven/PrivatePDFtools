import { useMemo, useRef, useState, type ChangeEvent, type DragEvent } from 'react';
import { ArrowLeftRight, FileUp } from 'lucide-react';
import { ToolLayout } from '../../components/ToolLayout';
import { useI18n } from '../../i18n';
import {
  CsvJsonError,
  csvToJson,
  jsonToCsv,
  type ConversionErrorInfo,
  type ConversionResult,
  type CsvDelimiter,
  type DelimiterOption,
  type JsonIndentOption,
} from '../../lib/csvJson';
import { CsvJsonOptionsBar } from './CsvJsonOptionsBar';
import { CsvJsonBatchPanel } from './csvJson/CsvJsonBatchPanel';
import { CsvJsonSinglePanel } from './csvJson/CsvJsonSinglePanel';
import { type CsvJsonDirection } from './csvJson/csvJsonBatchHelpers';
import { useCsvJsonBatchState } from './csvJson/useCsvJsonBatchState';

export interface CsvJsonToolProps {
  onBack: () => void;
}

type Direction = CsvJsonDirection;
type InputMode = 'text' | 'files';
type OutputView = 'code' | 'table';

export function CsvJsonTool({ onBack }: CsvJsonToolProps) {
  const { t } = useI18n();
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [inputMode, setInputMode] = useState<InputMode>('text');
  const [direction, setDirection] = useState<Direction>('csv-to-json');
  const [input, setInput] = useState('');
  const [sourceFilename, setSourceFilename] = useState<string | null>(null);
  const [isDragging, setIsDragging] = useState(false);

  const [csvDelimiter, setCsvDelimiter] = useState<DelimiterOption>('auto');
  const [hasHeader, setHasHeader] = useState(true);
  const [inferTypes, setInferTypes] = useState(true);
  const [jsonIndent, setJsonIndent] = useState<JsonIndentOption>('2');

  const [jsonCsvDelimiter, setJsonCsvDelimiter] = useState<CsvDelimiter>(',');
  const [flattenNested, setFlattenNested] = useState(true);
  const [includeHeader, setIncludeHeader] = useState(true);

  const [outputView, setOutputView] = useState<OutputView>('code');
  const [copied, setCopied] = useState(false);

  const batchOptions = useMemo(
    () => ({
      direction,
      csvDelimiter,
      hasHeader,
      inferTypes,
      jsonIndent,
      jsonCsvDelimiter,
      flattenNested,
      includeHeader,
    }),
    [direction, csvDelimiter, hasHeader, inferTypes, jsonIndent, jsonCsvDelimiter, flattenNested, includeHeader]
  );
  const batch = useCsvJsonBatchState(batchOptions);

  const inputBytes = useMemo(
    () => (input ? new TextEncoder().encode(input).length : 0),
    [input]
  );

  const conversion = useMemo<{
    result: ConversionResult | null;
    error: ConversionErrorInfo | null;
  }>(() => {
    if (!input.trim()) return { result: null, error: null };
    try {
      const result =
        direction === 'csv-to-json'
          ? csvToJson(input, {
              delimiter: csvDelimiter,
              hasHeader,
              inferTypes,
              indent: jsonIndent,
            })
          : jsonToCsv(input, {
              delimiter: jsonCsvDelimiter,
              flattenNested,
              includeHeader,
            });
      return { result, error: null };
    } catch (err) {
      if (err instanceof CsvJsonError) {
        return {
          result: null,
          error: {
            message: err.message,
            line: err.line,
            column: err.column,
            snippet: err.snippet,
          },
        };
      }
      return {
        result: null,
        error: {
          message: err instanceof Error ? err.message : t('csvJson.errorFallback'),
          line: null,
          column: null,
          snippet: null,
        },
      };
    }
  }, [
    direction,
    input,
    csvDelimiter,
    hasHeader,
    inferTypes,
    jsonIndent,
    jsonCsvDelimiter,
    flattenNested,
    includeHeader,
    t,
  ]);

  const outputText = conversion.result?.output ?? '';
  const outputBytes = useMemo(
    () => (outputText ? new TextEncoder().encode(outputText).length : 0),
    [outputText]
  );

  const outputBlob = useMemo(() => {
    if (!outputText) return null;
    const mime =
      direction === 'csv-to-json'
        ? 'application/json;charset=utf-8'
        : 'text/csv;charset=utf-8';
    return new Blob([outputText], { type: mime });
  }, [outputText, direction]);

  const loadLocalFile = async (file: File) => {
    const text = await file.text();
    const lowerName = file.name.toLowerCase();
    if (lowerName.endsWith('.json')) {
      setDirection('json-to-csv');
    } else if (lowerName.endsWith('.csv') || lowerName.endsWith('.tsv')) {
      setDirection('csv-to-json');
    }
    setSourceFilename(file.name);
    setInput(text);
    setCopied(false);
  };

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (file) void loadLocalFile(file);
  };

  const handleDrop = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files?.[0];
    if (file) void loadLocalFile(file);
  };

  const handleSwap = () => {
    const nextDir: Direction = direction === 'csv-to-json' ? 'json-to-csv' : 'csv-to-json';
    if (outputText && !conversion.error) {
      setInput(outputText);
    }
    setDirection(nextDir);
    setCopied(false);
  };

  const handleCopy = async () => {
    if (!outputText) return;
    try {
      await navigator.clipboard.writeText(outputText);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  const handleReset = () => {
    if (inputMode === 'files') {
      batch.handleReset();
      return;
    }
    setInput('');
    setSourceFilename(null);
    setCopied(false);
    setOutputView('code');
  };

  const hasContent =
    inputMode === 'files' ? batch.files.length > 0 : Boolean(input || sourceFilename);

  return (
    <ToolLayout
      title={t('csvJson.title')}
      description={t('csvJson.description')}
      onBack={onBack}
      backLabel={t('nav.more')}
      onReset={hasContent ? handleReset : undefined}
      dropzone={
        <div className="space-y-[var(--space-5)]">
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
                  onClick={() => setInputMode(opt.id)}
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
                    onClick={() => {
                      setDirection(opt.id);
                      setCopied(false);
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

            {inputMode === 'text' && (
              <div className="flex items-center gap-2">
                <input
                  ref={fileInputRef}
                  type="file"
                  accept=".csv,.tsv,.txt,.json,text/csv,text/tab-separated-values,application/json,text/plain"
                  onChange={handleFileChange}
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
                  onClick={handleSwap}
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
            onCsvDelimiterChange={setCsvDelimiter}
            hasHeader={hasHeader}
            onHasHeaderChange={setHasHeader}
            inferTypes={inferTypes}
            onInferTypesChange={setInferTypes}
            jsonIndent={jsonIndent}
            onJsonIndentChange={setJsonIndent}
            jsonCsvDelimiter={jsonCsvDelimiter}
            onJsonCsvDelimiterChange={setJsonCsvDelimiter}
            flattenNested={flattenNested}
            onFlattenNestedChange={setFlattenNested}
            includeHeader={includeHeader}
            onIncludeHeaderChange={setIncludeHeader}
          />

          {inputMode === 'files' ? (
            <CsvJsonBatchPanel
              direction={direction}
              files={batch.files}
              onFilesChange={batch.handleFilesChange}
              items={batch.items}
              doneItems={batch.doneItems}
              downloadMode={batch.downloadMode}
              onDownloadModeChange={batch.setDownloadMode}
              isConverting={batch.isConverting}
              cancelled={batch.cancelled}
              progressDone={batch.progressDone}
              progressTotal={batch.progressTotal}
              zipBlob={batch.zipBlob}
              onConvert={() => void batch.handleConvert()}
              onCancel={batch.handleCancel}
              onRemoveAt={batch.handleRemoveAt}
            />
          ) : (
            <CsvJsonSinglePanel
              direction={direction}
              input={input}
              onInputChange={(value) => {
                setInput(value);
                setCopied(false);
              }}
              sourceFilename={sourceFilename}
              inputBytes={inputBytes}
              isDragging={isDragging}
              onDragOver={(e) => {
                e.preventDefault();
                setIsDragging(true);
              }}
              onDragLeave={() => setIsDragging(false)}
              onDrop={handleDrop}
              conversion={conversion}
              outputBytes={outputBytes}
              outputView={outputView}
              onOutputViewChange={setOutputView}
              copied={copied}
              onCopy={() => void handleCopy()}
              outputBlob={outputBlob}
            />
          )}
        </div>
      }
    />
  );
}

export default CsvJsonTool;
