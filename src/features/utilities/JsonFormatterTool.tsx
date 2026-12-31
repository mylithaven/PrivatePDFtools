import { useState } from 'react';
import { ToolLayout } from '../../components/ToolLayout';
import { useI18n } from '../../i18n';
import {
  JsonFormatterBatchPanel,
  type JsonBatchItem,
} from './jsonFormatter/JsonFormatterBatchPanel';
import { JsonFormatterTextPanel } from './jsonFormatter/JsonFormatterTextPanel';
import {
  offsetToLineCol,
  type IndentOption,
} from './jsonFormatter/jsonFormatterUtils';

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
  const [batchItems, setBatchItems] = useState<JsonBatchItem[]>([]);

  const handleReset = () => {
    setInput('');
    setOutput('');
    setLastAction(null);
    setBatchItems([]);
  };

  const hasContent = Boolean(input || output || batchItems.length > 0);

  return (
    <ToolLayout
      title={t('jsonFormatter.title')}
      description={t('jsonFormatter.description')}
      onBack={onBack}
      backLabel={t('nav.more')}
      onReset={hasContent ? handleReset : undefined}
      dropzone={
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
            <JsonFormatterTextPanel
              input={input}
              onInputChange={setInput}
              output={output}
              onOutputChange={setOutput}
              indent={indent}
              onIndentChange={setIndent}
              sortKeys={sortKeys}
              onSortKeysChange={setSortKeys}
              lastAction={lastAction}
              onLastActionChange={setLastAction}
            />
          ) : (
            <JsonFormatterBatchPanel
              items={batchItems}
              onItemsChange={setBatchItems}
              indent={indent}
              onIndentChange={setIndent}
              sortKeys={sortKeys}
              onSortKeysChange={setSortKeys}
            />
          )}
        </div>
      }
    />
  );
}

export default JsonFormatterTool;
