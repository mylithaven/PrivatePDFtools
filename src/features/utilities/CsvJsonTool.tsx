import { useMemo, useRef, useState, type ChangeEvent, type DragEvent } from 'react';
import { AlertCircle, AlertTriangle, ArrowLeftRight, FileUp } from 'lucide-react';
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
import { formatFileSize } from '../../lib/format';
import { CsvJsonOptionsBar } from './CsvJsonOptionsBar';
import { CsvJsonOutputPanel } from './CsvJsonOutputPanel';
import { localizeCsvJsonError } from './devI18nHelpers';

export interface CsvJsonToolProps {
  onBack: () => void;
}

type Direction = 'csv-to-json' | 'json-to-csv';
type OutputView = 'code' | 'table';

const LARGE_INPUT_BYTES = 500 * 1024;

function toOutputFilename(sourceName: string | null, direction: Direction): string {
  const ext = direction === 'csv-to-json' ? 'json' : 'csv';
  if (!sourceName) return `converted.${ext}`;
  const stem = sourceName.replace(/\.[^.]+$/, '').trim() || 'converted';
  return `${stem}.${ext}`;
}

export function CsvJsonTool({ onBack }: CsvJsonToolProps) {
  const { t } = useI18n();
  const fileInputRef = useRef<HTMLInputElement | null>(null);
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
    setInput('');
    setSourceFilename(null);
    setCopied(false);
    setOutputView('code');
  };

  return (
    <ToolLayout
      title={t('csvJson.title')}
      description={t('csvJson.description')}
      onBack={onBack}
      backLabel={t('nav.more')}
      onReset={input || sourceFilename ? handleReset : undefined}
      dropzone={
        <div className="space-y-[var(--space-5)]">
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
          </div>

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
            onDragOver={(e) => {
              e.preventDefault();
              setIsDragging(true);
            }}
            onDragLeave={() => setIsDragging(false)}
            onDrop={handleDrop}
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
              onChange={(e) => {
                setInput(e.target.value);
                setCopied(false);
              }}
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

          {conversion.error && (
            <div
              role="alert"
              className="space-y-2 rounded-[var(--radius-md)] px-3.5 py-3 text-[var(--text-xs)]"
              style={{
                backgroundColor: 'var(--color-error-soft)',
                color: 'var(--color-error)',
              }}
            >
              <div className="flex items-start gap-2 font-semibold">
                <AlertCircle size={16} className="mt-0.5 shrink-0" aria-hidden="true" />
                <div>
                  <p>
                    {conversion.error.line !== null
                      ? conversion.error.column !== null
                        ? t('csvJson.errorHeadingLineCol')
                            .replace('{line}', String(conversion.error.line))
                            .replace('{col}', String(conversion.error.column))
                        : t('csvJson.errorHeadingLine').replace(
                            '{line}',
                            String(conversion.error.line)
                          )
                      : t('csvJson.errorHeading')}
                  </p>
                  <p className="mt-0.5 font-normal">
                    {localizeCsvJsonError(conversion.error.message, t)}
                  </p>
                </div>
              </div>
              {conversion.error.snippet !== null && (
                <pre
                  className="overflow-x-auto rounded border px-2.5 py-2 font-mono text-[11px]"
                  style={{
                    backgroundColor: 'var(--color-bg)',
                    borderColor: 'var(--color-border)',
                    color: 'var(--color-text)',
                  }}
                >
                  {conversion.error.snippet}
                </pre>
              )}
            </div>
          )}

          {conversion.result && (
            <CsvJsonOutputPanel
              direction={direction}
              result={conversion.result}
              outputBytes={outputBytes}
              outputView={outputView}
              onOutputViewChange={setOutputView}
              copied={copied}
              onCopy={() => void handleCopy()}
              outputBlob={outputBlob}
              downloadFilename={toOutputFilename(sourceFilename, direction)}
            />
          )}
        </div>
      }
    />
  );
}

export default CsvJsonTool;
