import { useMemo, useState } from 'react';
import { ToolEmptyPreview, ToolLayout } from '../../components/ToolLayout';
import { useI18n } from '../../i18n';
import {
  JsonFormatterBatchControls,
  JsonFormatterBatchOutput,
  type JsonBatchItem,
} from './jsonFormatter/JsonFormatterBatchPanel';
import {
  JsonFormatterInputPane,
  JsonFormatterOutputPane,
} from './jsonFormatter/JsonFormatterTextPanel';
import {
  getIndentValue,
  offsetToLineCol,
  parseJsonError,
  sortKeysDeep,
  type IndentOption,
  type JsonErrorInfo,
} from './jsonFormatter/jsonFormatterUtils';
import { useJsonFormatterBatch } from './jsonFormatter/useJsonFormatterBatch';

export { offsetToLineCol };

export interface JsonFormatterToolProps {
  onBack: () => void;
}

type JsonMode = 'text' | 'batch';

export function JsonFormatterTool({ onBack }: JsonFormatterToolProps) {
  const { t } = useI18n();
  const [mode, setMode] = useState<JsonMode>('text');
  const [input, setInput] = useState('');
  const [output, setOutput] = useState('');
  const [indent, setIndent] = useState<IndentOption>('2');
  const [sortKeys, setSortKeys] = useState(false);
  const [lastAction, setLastAction] = useState<'formatted' | 'minified' | 'validated' | null>(null);
  const [copied, setCopied] = useState(false);
  const [batchItems, setBatchItems] = useState<JsonBatchItem[]>([]);

  const batch = useJsonFormatterBatch({
    items: batchItems,
    onItemsChange: setBatchItems,
    indent,
    sortKeys,
  });

  const inputBytes = useMemo(
    () => (input ? new TextEncoder().encode(input).length : 0),
    [input]
  );

  // Live validation using JSON.parse only (no eval).
  const validation = useMemo(() => {
    if (!input.trim()) {
      return {
        status: 'empty' as const,
        error: null as JsonErrorInfo | null,
        parsed: undefined as unknown,
      };
    }
    try {
      const parsed: unknown = JSON.parse(input);
      return { status: 'valid' as const, error: null, parsed };
    } catch (err) {
      return {
        status: 'invalid' as const,
        error: parseJsonError(input, err),
        parsed: undefined,
      };
    }
  }, [input]);

  const outputBytes = useMemo(
    () => (output ? new TextEncoder().encode(output).length : 0),
    [output]
  );

  const outputBlob = useMemo(() => {
    const textToDownload = output || (validation.status === 'valid' ? input : '');
    if (!textToDownload) return null;
    return new Blob([textToDownload], { type: 'application/json;charset=utf-8' });
  }, [output, input, validation.status]);

  const handleFormat = () => {
    if (validation.status !== 'valid') return;
    const target = sortKeys ? sortKeysDeep(validation.parsed) : validation.parsed;
    setOutput(JSON.stringify(target, null, getIndentValue(indent)));
    setLastAction('formatted');
    setCopied(false);
  };

  const handleMinify = () => {
    if (validation.status !== 'valid') return;
    const target = sortKeys ? sortKeysDeep(validation.parsed) : validation.parsed;
    setOutput(JSON.stringify(target));
    setLastAction('minified');
    setCopied(false);
  };

  const handleValidate = () => {
    if (validation.status === 'valid') {
      setLastAction('validated');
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

  const handleReset = () => {
    setInput('');
    setOutput('');
    setLastAction(null);
    setCopied(false);
    setBatchItems([]);
    batch.clearRunState();
  };

  const hasContent = Boolean(input || output || batchItems.length > 0);

  return (
    <ToolLayout
      title={t('jsonFormatter.title')}
      description={t('jsonFormatter.description')}
      onBack={onBack}
      backLabel={t('nav.more')}
      onReset={hasContent ? handleReset : undefined}
      left={
        <div className="space-y-[var(--space-5)]">
          <div
            role="group"
            aria-label={t('jsonFormatter.modeAriaLabel')}
            className="grid grid-cols-2 gap-1 rounded-[var(--radius-md)] p-1 sm:max-w-[320px]"
            style={{ backgroundColor: 'var(--color-bg)' }}
          >
            {(
              [
                { id: 'text', label: t('jsonFormatter.modeText') },
                { id: 'batch', label: t('jsonFormatter.modeBatch') },
              ] as const
            ).map((option) => {
              const active = mode === option.id;
              return (
                <button
                  key={option.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setMode(option.id)}
                  className="min-h-[40px] rounded-[var(--radius-sm)] px-3 text-[var(--text-sm)] font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2"
                  style={{
                    backgroundColor: active ? 'var(--color-surface)' : 'transparent',
                    color: active ? 'var(--color-text)' : 'var(--color-text-muted)',
                    boxShadow: active ? '0 1px 2px rgba(0, 0, 0, 0.06)' : 'none',
                    outlineColor: 'var(--color-accent)',
                  }}
                >
                  {option.label}
                </button>
              );
            })}
          </div>

          {mode === 'text' ? (
            <JsonFormatterInputPane
              input={input}
              inputBytes={inputBytes}
              validationStatus={validation.status}
              validationError={validation.error}
              indent={indent}
              onIndentChange={setIndent}
              sortKeys={sortKeys}
              onSortKeysChange={setSortKeys}
              lastAction={lastAction}
              onInputChange={(next) => {
                setInput(next);
                setOutput('');
                setLastAction(null);
                setCopied(false);
              }}
              onFormat={handleFormat}
              onMinify={handleMinify}
              onValidate={handleValidate}
            />
          ) : (
            <JsonFormatterBatchControls
              files={batch.files}
              itemCount={batchItems.length}
              action={batch.action}
              onActionChange={batch.setAction}
              indent={indent}
              onIndentChange={setIndent}
              sortKeys={sortKeys}
              onSortKeysChange={setSortKeys}
              isProcessing={batch.isProcessing}
              onFilesChange={batch.handleFilesChange}
              onClearRunState={batch.clearRunState}
              onRunBatch={() => void batch.handleRunBatch()}
              onCancel={batch.handleCancel}
            />
          )}
        </div>
      }
      right={
        mode === 'text' ? (
          output ? (
            <JsonFormatterOutputPane
              output={output}
              outputBytes={outputBytes}
              outputBlob={outputBlob}
              copied={copied}
              onCopy={() => void handleCopy()}
            />
          ) : (
            <ToolEmptyPreview />
          )
        ) : batchItems.length > 0 ? (
          <JsonFormatterBatchOutput
            items={batchItems}
            action={batch.action}
            isProcessing={batch.isProcessing}
            onRemove={batch.handleRemoveItem}
            status={batch.status}
            progress={batch.progress}
            statusMessage={batch.statusMessage}
            validOutputs={batch.validOutputs}
            zipBlob={batch.zipBlob}
            downloadMode={batch.downloadMode}
            onDownloadModeChange={batch.setDownloadMode}
            onDownloadAllSeparately={batch.handleDownloadAllSeparately}
          />
        ) : (
          <ToolEmptyPreview />
        )
      }
    />
  );
}

export default JsonFormatterTool;
