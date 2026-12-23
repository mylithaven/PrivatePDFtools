import { AlertCircle, ArrowLeftRight, Check, Copy } from 'lucide-react';
import type { TextBase64Result, TextDirection } from './useBase64State';

interface TextPanelProps {
  textDirection: TextDirection;
  onSelectDirection: (dir: TextDirection) => void;
  textInput: string;
  onTextInputChange: (value: string) => void;
  textUrlSafe: boolean;
  onTextUrlSafeChange: (checked: boolean) => void;
  textCopied: boolean;
  textResult: TextBase64Result;
  onSwapText: () => void;
  onCopyTextOutput: () => void;
}

export function TextPanel({
  textDirection,
  onSelectDirection,
  textInput,
  onTextInputChange,
  textUrlSafe,
  onTextUrlSafeChange,
  textCopied,
  textResult,
  onSwapText,
  onCopyTextOutput,
}: TextPanelProps) {
  return (
    <div className="space-y-[var(--space-4)]">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div
          role="group"
          aria-label="Text conversion direction"
          className="inline-grid grid-cols-2 gap-1 rounded-[var(--radius-md)] border p-1"
          style={{
            backgroundColor: 'var(--color-bg)',
            borderColor: 'var(--color-border)',
          }}
        >
          {(
            [
              { id: 'encode', label: 'Encode' },
              { id: 'decode', label: 'Decode' },
            ] as const
          ).map((opt) => {
            const active = textDirection === opt.id;
            return (
              <button
                key={opt.id}
                type="button"
                aria-pressed={active}
                onClick={() => onSelectDirection(opt.id)}
                className="min-h-[36px] rounded-[var(--radius-sm)] px-3.5 text-[var(--text-xs)] font-semibold transition-colors"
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

        <label
          className="flex cursor-pointer items-center gap-2 text-[var(--text-xs)] font-medium"
          style={{ color: 'var(--color-text)' }}
        >
          <input
            type="checkbox"
            checked={textUrlSafe}
            onChange={(e) => onTextUrlSafeChange(e.target.checked)}
            className="h-4 w-4 accent-[var(--color-accent)]"
          />
          <span>URL-safe (- _ without =)</span>
        </label>
      </div>

      {/* Text Input */}
      <div className="space-y-1.5">
        <div className="flex items-center justify-between gap-2">
          <label
            htmlFor="b64-text-input"
            className="text-[var(--text-sm)] font-medium"
            style={{ color: 'var(--color-text)' }}
          >
            {textDirection === 'encode' ? 'Plain text (UTF-8)' : 'Base64 string'}
          </label>
          {textInput && !textResult.error && (
            <span
              className="text-[var(--text-xs)] tabular-nums"
              style={{ color: 'var(--color-text-muted)' }}
            >
              {textDirection === 'encode'
                ? `${textResult.inputBytes} bytes`
                : `${textResult.inputBytes} chars`}
            </span>
          )}
        </div>
        <textarea
          id="b64-text-input"
          rows={5}
          value={textInput}
          onChange={(e) => onTextInputChange(e.target.value)}
          placeholder={
            textDirection === 'encode'
              ? 'Type or paste English, हिन्दी, मराठी, or any UTF-8 text…'
              : 'Paste standard or URL-safe Base64 to decode…'
          }
          className={`w-full resize-y rounded-[var(--radius-lg)] border p-[var(--space-4)] leading-relaxed focus-visible:outline-2 focus-visible:outline-offset-2 ${
            textDirection === 'decode' ? 'font-mono' : ''
          }`}
          style={{
            backgroundColor: 'var(--color-surface)',
            borderColor: 'var(--color-border)',
            color: 'var(--color-text)',
            fontSize: 'var(--text-sm)',
            outlineColor: 'var(--color-accent)',
          }}
        />
      </div>

      {/* Action row */}
      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={onSwapText}
          className="inline-flex min-h-[40px] items-center gap-1.5 rounded-[var(--radius-md)] border px-3.5 text-[var(--text-xs)] font-medium"
          style={{
            backgroundColor: 'var(--color-surface)',
            borderColor: 'var(--color-border)',
            color: 'var(--color-text)',
          }}
        >
          <ArrowLeftRight size={14} aria-hidden="true" />
          <span>Swap</span>
        </button>
        <button
          type="button"
          disabled={!textResult.output}
          onClick={onCopyTextOutput}
          className="inline-flex min-h-[40px] items-center gap-1.5 rounded-[var(--radius-md)] px-4 text-[var(--text-xs)] font-semibold text-white transition-opacity disabled:opacity-45"
          style={{ backgroundColor: 'var(--color-accent)' }}
        >
          {textCopied ? (
            <Check size={14} aria-hidden="true" />
          ) : (
            <Copy size={14} aria-hidden="true" />
          )}
          <span>{textCopied ? 'Copied' : 'Copy output'}</span>
        </button>
      </div>

      {/* Text Output */}
      {textResult.error ? (
        <div
          role="alert"
          className="flex items-start gap-2 rounded-[var(--radius-md)] px-3 py-2.5 text-[var(--text-xs)] font-medium"
          style={{
            backgroundColor: 'var(--color-error-soft)',
            color: 'var(--color-error)',
          }}
        >
          <AlertCircle size={15} className="mt-0.5 shrink-0" aria-hidden="true" />
          <span>{textResult.error}</span>
        </div>
      ) : (
        <div className="space-y-1.5">
          <div className="flex items-center justify-between gap-2">
            <label
              htmlFor="b64-text-output"
              className="text-[var(--text-sm)] font-medium"
              style={{ color: 'var(--color-text)' }}
            >
              {textDirection === 'encode' ? 'Base64 output' : 'Decoded text (UTF-8)'}
            </label>
            {textResult.output && (
              <span
                className="text-[var(--text-xs)] tabular-nums"
                style={{ color: 'var(--color-text-muted)' }}
              >
                {textDirection === 'encode'
                  ? `${textResult.outputBytes} chars`
                  : `${textResult.outputBytes} bytes`}
              </span>
            )}
          </div>
          <textarea
            id="b64-text-output"
            readOnly
            rows={5}
            value={textResult.output}
            placeholder="Output will appear here…"
            className={`w-full resize-y rounded-[var(--radius-lg)] border p-[var(--space-4)] leading-relaxed ${
              textDirection === 'encode' ? 'font-mono break-all' : ''
            }`}
            style={{
              backgroundColor: 'var(--color-bg)',
              borderColor: 'var(--color-border)',
              color: 'var(--color-text)',
              fontSize: 'var(--text-sm)',
            }}
          />
        </div>
      )}
    </div>
  );
}
