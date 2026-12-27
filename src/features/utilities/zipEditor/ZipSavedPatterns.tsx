import { Bookmark, Play, Plus, Trash2 } from 'lucide-react';
import { useId } from 'react';
import { useI18n } from '../../../i18n';

export interface ZipSavedPatternsProps {
  patterns: readonly string[];
  patternInput: string;
  onPatternInputChange: (value: string) => void;
  onAddPattern: () => void;
  onRemovePattern: (pattern: string) => void;
  onApplyPattern: (pattern: string) => void;
  status: { kind: 'info' | 'error'; text: string } | null;
  disabled?: boolean;
}

export function ZipSavedPatterns({
  patterns,
  patternInput,
  onPatternInputChange,
  onAddPattern,
  onRemovePattern,
  onApplyPattern,
  status,
  disabled = false,
}: ZipSavedPatternsProps) {
  const { t } = useI18n();
  const inputId = useId();

  return (
    <div
      className="min-w-0 space-y-[var(--space-3)] rounded-[var(--radius-md)] border p-[var(--space-3)]"
      style={{
        backgroundColor: 'var(--color-bg)',
        borderColor: 'var(--color-border)',
      }}
    >
      <div className="space-y-1">
        <p
          className="flex items-center gap-1.5 font-medium"
          style={{ color: 'var(--color-text)', fontSize: 'var(--text-xs)' }}
        >
          <Bookmark size={14} strokeWidth={1.75} aria-hidden="true" />
          <span>{t('zipEditor.savedPatternsTitle')}</span>
        </p>
        <p
          className="leading-snug"
          style={{ color: 'var(--color-text-muted)', fontSize: 'var(--text-xs)' }}
        >
          {t('zipEditor.savedPatternsPrivacy')}
        </p>
      </div>

      <form
        className="flex min-w-0 items-end gap-2"
        onSubmit={(e) => {
          e.preventDefault();
          onAddPattern();
        }}
      >
        <div className="min-w-0 flex-1">
          <label htmlFor={inputId} className="sr-only">
            {t('zipEditor.savedPatternInputLabel')}
          </label>
          <input
            id={inputId}
            type="text"
            value={patternInput}
            onChange={(e) => onPatternInputChange(e.target.value)}
            placeholder="*.tmp, __MACOSX/"
            disabled={disabled}
            className="min-h-[44px] w-full rounded-[var(--radius-md)] border px-3 text-[var(--text-sm)] focus-visible:outline-2 focus-visible:outline-offset-2 disabled:opacity-60"
            style={{
              backgroundColor: 'var(--color-surface)',
              borderColor: 'var(--color-border)',
              color: 'var(--color-text)',
              outlineColor: 'var(--color-accent)',
            }}
          />
        </div>

        <button
          type="submit"
          disabled={disabled}
          className="inline-flex min-h-[44px] shrink-0 items-center justify-center gap-1.5 rounded-[var(--radius-md)] border px-3 font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 disabled:opacity-50"
          style={{
            backgroundColor: 'var(--color-surface)',
            borderColor: 'var(--color-border)',
            color: 'var(--color-text)',
            fontSize: 'var(--text-xs)',
            outlineColor: 'var(--color-accent)',
          }}
        >
          <Plus size={15} strokeWidth={1.75} aria-hidden="true" />
          <span>{t('zipEditor.patternAddBtn')}</span>
        </button>
      </form>

      {patterns.length === 0 ? (
        <p
          style={{ color: 'var(--color-text-muted)', fontSize: 'var(--text-xs)' }}
        >
          {t('zipEditor.savedPatternsEmpty')}
        </p>
      ) : (
        <ul
          className="divide-y overflow-hidden rounded-[var(--radius-md)] border"
          style={{
            backgroundColor: 'var(--color-surface)',
            borderColor: 'var(--color-border)',
          }}
        >
          {patterns.map((item) => (
            <li
              key={item}
              className="flex min-h-[44px] flex-wrap items-center justify-between gap-2 px-3 py-1.5"
              style={{ borderColor: 'var(--color-border)' }}
            >
              <code
                className="min-w-0 flex-1 break-all text-[var(--text-xs)] font-medium"
                style={{ color: 'var(--color-text)' }}
              >
                {item}
              </code>

              <div className="flex shrink-0 items-center gap-1.5">
                <button
                  type="button"
                  disabled={disabled}
                  onClick={() => onApplyPattern(item)}
                  aria-label={`${t('zipEditor.patternApplyBtn')} ${item}`}
                  className="inline-flex min-h-[44px] items-center justify-center gap-1 rounded-[var(--radius-sm)] border px-2.5 font-medium focus-visible:outline-2 focus-visible:outline-offset-2 disabled:opacity-50"
                  style={{
                    backgroundColor: 'var(--color-bg)',
                    borderColor: 'var(--color-border)',
                    color: 'var(--color-accent)',
                    fontSize: 'var(--text-xs)',
                    outlineColor: 'var(--color-accent)',
                  }}
                >
                  <Play size={13} strokeWidth={1.75} aria-hidden="true" />
                  <span>{t('zipEditor.patternApplyBtn')}</span>
                </button>

                <button
                  type="button"
                  disabled={disabled}
                  onClick={() => onRemovePattern(item)}
                  aria-label={`${t('zipEditor.patternRemoveBtn')} ${item}`}
                  className="inline-flex min-h-[44px] items-center justify-center gap-1 rounded-[var(--radius-sm)] border px-2.5 font-medium focus-visible:outline-2 focus-visible:outline-offset-2 disabled:opacity-50"
                  style={{
                    backgroundColor: 'var(--color-bg)',
                    borderColor: 'var(--color-border)',
                    color: 'var(--color-error)',
                    fontSize: 'var(--text-xs)',
                    outlineColor: 'var(--color-accent)',
                  }}
                >
                  <Trash2 size={13} strokeWidth={1.75} aria-hidden="true" />
                  <span>{t('zipEditor.patternRemoveBtn')}</span>
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}

      {status && (
        <p
          role={status.kind === 'error' ? 'alert' : 'status'}
          className="text-[var(--text-xs)] leading-snug"
          style={{
            color:
              status.kind === 'error'
                ? 'var(--color-error)'
                : 'var(--color-text-muted)',
          }}
        >
          {status.text}
        </p>
      )}
    </div>
  );
}
