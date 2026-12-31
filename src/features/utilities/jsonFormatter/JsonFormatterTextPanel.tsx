import { useMemo, useState } from 'react';
import {
  AlertCircle,
  AlertTriangle,
  Check,
  CheckCircle2,
  Copy,
  Minimize2,
  WrapText,
} from 'lucide-react';
import { DownloadButton } from '../../../components/DownloadButton';
import { useI18n } from '../../../i18n';
import { formatFileSize } from '../../../lib/format';
import {
  LARGE_INPUT_BYTES,
  getIndentValue,
  parseJsonError,
  sortKeysDeep,
  type IndentOption,
  type JsonErrorInfo,
} from './jsonFormatterUtils';

export interface JsonFormatterTextPanelProps {
  input: string;
  onInputChange: (next: string) => void;
  output: string;
  onOutputChange: (next: string) => void;
  indent: IndentOption;
  onIndentChange: (next: IndentOption) => void;
  sortKeys: boolean;
  onSortKeysChange: (next: boolean) => void;
  lastAction: 'formatted' | 'minified' | 'validated' | null;
  onLastActionChange: (next: 'formatted' | 'minified' | 'validated' | null) => void;
}

export function JsonFormatterTextPanel({
  input,
  onInputChange,
  output,
  onOutputChange,
  indent,
  onIndentChange,
  sortKeys,
  onSortKeysChange,
  lastAction,
  onLastActionChange,
}: JsonFormatterTextPanelProps) {
  const { t } = useI18n();
  const [copied, setCopied] = useState(false);

  const inputBytes = useMemo(() => {
    if (!input) return 0;
    return new TextEncoder().encode(input).length;
  }, [input]);

  const isLargeInput = inputBytes > LARGE_INPUT_BYTES;

  // Live validation using JSON.parse only (no eval).
  const validation = useMemo(() => {
    if (!input.trim()) {
      return { status: 'empty' as const, error: null as JsonErrorInfo | null, parsed: undefined as unknown };
    }
    try {
      const parsed: unknown = JSON.parse(input);
      return { status: 'valid' as const, error: null, parsed };
    } catch (err) {
      return { status: 'invalid' as const, error: parseJsonError(input, err), parsed: undefined };
    }
  }, [input]);

  const outputBlob = useMemo(() => {
    const textToDownload = output || (validation.status === 'valid' ? input : '');
    if (!textToDownload) return null;
    return new Blob([textToDownload], { type: 'application/json;charset=utf-8' });
  }, [output, input, validation.status]);

  const handleFormat = () => {
    if (validation.status !== 'valid') return;
    const target = sortKeys ? sortKeysDeep(validation.parsed) : validation.parsed;
    onOutputChange(JSON.stringify(target, null, getIndentValue(indent)));
    onLastActionChange('formatted');
    setCopied(false);
  };

  const handleMinify = () => {
    if (validation.status !== 'valid') return;
    const target = sortKeys ? sortKeysDeep(validation.parsed) : validation.parsed;
    onOutputChange(JSON.stringify(target));
    onLastActionChange('minified');
    setCopied(false);
  };

  const handleValidate = () => {
    if (validation.status === 'valid') {
      onLastActionChange('validated');
    }
  };

  const handleCopy = async () => {
    const target = output || (validation.status === 'valid' ? input : '');
    if (!target) return;
    try {
      await navigator.clipboard.writeText(target);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="space-y-[var(--space-5)]">
      {isLargeInput && (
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
            {t('jsonFormatter.largeWarning').replace('{size}', formatFileSize(inputBytes))}
          </p>
        </div>
      )}

      <div className="space-y-2">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <label
            htmlFor="json-input"
            className="text-[var(--text-sm)] font-medium"
            style={{ color: 'var(--color-text)' }}
          >
            {t('jsonFormatter.inputLabel')}
          </label>
          {input && (
            <span
              className="text-[var(--text-xs)] tabular-nums"
              style={{ color: 'var(--color-text-muted)' }}
            >
              {formatFileSize(inputBytes)}
            </span>
          )}
        </div>
        <textarea
          id="json-input"
          rows={9}
          value={input}
          onChange={(e) => {
            onInputChange(e.target.value);
            onOutputChange('');
            onLastActionChange(null);
            setCopied(false);
          }}
          spellCheck={false}
          autoComplete="off"
          placeholder={'{\n  "name": "Private Toolkit",\n  "uploads": false\n}'}
          className="w-full resize-y rounded-[var(--radius-lg)] border p-[var(--space-4)] font-mono text-[var(--text-xs)] leading-relaxed focus-visible:outline-2 focus-visible:outline-offset-2 sm:text-[var(--text-sm)]"
          style={{
            backgroundColor: 'var(--color-surface)',
            borderColor:
              validation.status === 'invalid' ? 'var(--color-error)' : 'var(--color-border)',
            color: 'var(--color-text)',
            outlineColor: 'var(--color-accent)',
          }}
        />
      </div>

      <div
        className="flex flex-col gap-3 rounded-[var(--radius-lg)] border p-[var(--space-4)] sm:flex-row sm:flex-wrap sm:items-center sm:justify-between"
        style={{
          backgroundColor: 'var(--color-surface)',
          borderColor: 'var(--color-border)',
        }}
      >
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            disabled={validation.status !== 'valid'}
            onClick={handleFormat}
            className="inline-flex min-h-[40px] items-center gap-1.5 rounded-[var(--radius-md)] px-4 text-[var(--text-xs)] font-semibold text-white transition-opacity disabled:opacity-45"
            style={{ backgroundColor: 'var(--color-accent)' }}
          >
            <WrapText size={14} aria-hidden="true" />
            <span>{t('jsonFormatter.action.format')}</span>
          </button>
          <button
            type="button"
            disabled={validation.status !== 'valid'}
            onClick={handleMinify}
            className="inline-flex min-h-[40px] items-center gap-1.5 rounded-[var(--radius-md)] border px-3.5 text-[var(--text-xs)] font-medium transition-opacity disabled:opacity-45"
            style={{
              backgroundColor: 'var(--color-bg)',
              borderColor: 'var(--color-border)',
              color: 'var(--color-text)',
            }}
          >
            <Minimize2 size={14} aria-hidden="true" />
            <span>{t('jsonFormatter.action.minify')}</span>
          </button>
          <button
            type="button"
            disabled={validation.status === 'empty'}
            onClick={handleValidate}
            className="inline-flex min-h-[40px] items-center gap-1.5 rounded-[var(--radius-md)] border px-3.5 text-[var(--text-xs)] font-medium transition-opacity disabled:opacity-45"
            style={{
              backgroundColor: 'var(--color-bg)',
              borderColor: 'var(--color-border)',
              color: 'var(--color-text)',
            }}
          >
            <CheckCircle2 size={14} aria-hidden="true" />
            <span>{t('jsonFormatter.action.validate')}</span>
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-4">
          <label
            htmlFor="json-indent"
            className="flex items-center gap-2 text-[var(--text-xs)] font-medium"
            style={{ color: 'var(--color-text)' }}
          >
            <span>{t('jsonFormatter.indentLabel')}</span>
            <select
              id="json-indent"
              value={indent}
              onChange={(e) => onIndentChange(e.target.value as IndentOption)}
              className="min-h-[34px] rounded-[var(--radius-sm)] border px-2 text-[var(--text-xs)]"
              style={{
                backgroundColor: 'var(--color-bg)',
                borderColor: 'var(--color-border)',
                color: 'var(--color-text)',
              }}
            >
              <option value="2">{t('jsonFormatter.indent.two')}</option>
              <option value="4">{t('jsonFormatter.indent.four')}</option>
              <option value="tab">{t('jsonFormatter.indent.tab')}</option>
            </select>
          </label>

          <label
            className="flex cursor-pointer items-center gap-2 text-[var(--text-xs)] font-medium"
            style={{ color: 'var(--color-text)' }}
          >
            <input
              type="checkbox"
              checked={sortKeys}
              onChange={(e) => onSortKeysChange(e.target.checked)}
              className="h-4 w-4 accent-[var(--color-accent)]"
            />
            <span>{t('jsonFormatter.sortKeysLabel')}</span>
          </label>
        </div>
      </div>

      {validation.status === 'valid' && (
        <div
          role="status"
          aria-live="polite"
          className="flex items-center gap-2 rounded-[var(--radius-md)] px-3 py-2 text-[var(--text-xs)] font-semibold"
          style={{
            backgroundColor: 'rgba(21, 128, 61, 0.12)',
            color: '#15803d',
          }}
        >
          <CheckCircle2 size={16} className="shrink-0" aria-hidden="true" />
          <span>
            {lastAction === 'formatted'
              ? sortKeys
                ? t('jsonFormatter.status.validFormattedSorted')
                : t('jsonFormatter.status.validFormatted')
              : lastAction === 'minified'
                ? sortKeys
                  ? t('jsonFormatter.status.validMinifiedSorted')
                  : t('jsonFormatter.status.validMinified')
                : t('jsonFormatter.status.valid')}
          </span>
        </div>
      )}

      {validation.status === 'invalid' && validation.error && (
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
                {validation.error.line !== null
                  ? validation.error.column !== null
                    ? t('jsonFormatter.status.invalidLineCol')
                        .replace('{line}', String(validation.error.line))
                        .replace('{col}', String(validation.error.column))
                    : t('jsonFormatter.status.invalidLine').replace(
                        '{line}',
                        String(validation.error.line)
                      )
                  : t('jsonFormatter.status.invalid')}
              </p>
              <p className="mt-0.5 font-normal">
                {validation.error.message === 'Invalid JSON.'
                  ? t('jsonFormatter.status.invalidFallback')
                  : validation.error.message}
              </p>
            </div>
          </div>
          {validation.error.snippet !== null && (
            <pre
              className="overflow-x-auto rounded border px-2.5 py-2 font-mono text-[11px]"
              style={{
                backgroundColor: 'var(--color-bg)',
                borderColor: 'var(--color-border)',
                color: 'var(--color-text)',
              }}
            >
              {validation.error.snippet}
              {validation.error.column !== null &&
              validation.error.column > 0 &&
              validation.error.column <= 140
                ? `\n${' '.repeat(validation.error.column - 1)}^`
                : ''}
            </pre>
          )}
        </div>
      )}

      {output && (
        <div className="space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <label
              htmlFor="json-output"
              className="text-[var(--text-sm)] font-medium"
              style={{ color: 'var(--color-text)' }}
            >
              {t('jsonFormatter.outputLabel')}
            </label>
            <span
              className="text-[var(--text-xs)] tabular-nums"
              style={{ color: 'var(--color-text-muted)' }}
            >
              {formatFileSize(new TextEncoder().encode(output).length)}
            </span>
          </div>
          <textarea
            id="json-output"
            readOnly
            rows={9}
            value={output}
            className="w-full resize-y rounded-[var(--radius-lg)] border p-[var(--space-4)] font-mono text-[var(--text-xs)] leading-relaxed sm:text-[var(--text-sm)]"
            style={{
              backgroundColor: 'var(--color-bg)',
              borderColor: 'var(--color-border)',
              color: 'var(--color-text)',
            }}
          />
          <div className="flex flex-wrap items-end gap-2">
            <button
              type="button"
              onClick={() => void handleCopy()}
              className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-[var(--radius-md)] border px-4 text-[var(--text-sm)] font-medium"
              style={{
                backgroundColor: 'var(--color-surface)',
                borderColor: 'var(--color-border)',
                color: 'var(--color-text)',
              }}
            >
              {copied ? (
                <Check size={15} aria-hidden="true" />
              ) : (
                <Copy size={15} aria-hidden="true" />
              )}
              <span>{copied ? t('jsonFormatter.action.copied') : t('jsonFormatter.action.copy')}</span>
            </button>
            <DownloadButton
              blob={outputBlob}
              filename="formatted.json"
              label={t('jsonFormatter.download')}
              showSize
              editableName
            />
          </div>
        </div>
      )}
    </div>
  );
}
