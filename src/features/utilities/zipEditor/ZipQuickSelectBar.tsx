import { Filter, ListOrdered, Search, X } from 'lucide-react';
import { useId } from 'react';
import { useI18n } from '../../../i18n';

export interface ZipQuickSelectBarProps {
  searchQuery: string;
  onSearchChange: (value: string) => void;
  minSizeMb: string;
  onMinSizeMbChange: (value: string) => void;
  onApplyLargerThan: () => void;
  pattern: string;
  onPatternChange: (value: string) => void;
  onApplyPattern: () => void;
  onApplyTopLargest: () => void;
  selectedCount: number;
  onClearSelection: () => void;
  disabled?: boolean;
  quickSelectNote: { kind: 'info' | 'error'; text: string } | null;
}

export function ZipQuickSelectBar({
  searchQuery,
  onSearchChange,
  minSizeMb,
  onMinSizeMbChange,
  onApplyLargerThan,
  pattern,
  onPatternChange,
  onApplyPattern,
  onApplyTopLargest,
  selectedCount,
  onClearSelection,
  disabled = false,
  quickSelectNote,
}: ZipQuickSelectBarProps) {
  const { t } = useI18n();
  const searchId = useId();
  const minSizeId = useId();
  const patternId = useId();

  return (
    <div className="min-w-0 space-y-[var(--space-3)]">
      <div>
        <label htmlFor={searchId} className="sr-only">
          {t('zipEditor.searchLabel')}
        </label>
        <div className="relative flex items-center">
          <Search
            size={16}
            strokeWidth={1.75}
            aria-hidden="true"
            className="pointer-events-none absolute left-3 shrink-0"
            style={{ color: 'var(--color-text-muted)' }}
          />
          <input
            id={searchId}
            type="search"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder={t('zipEditor.searchPlaceholder')}
            disabled={disabled}
            className="min-h-[44px] w-full rounded-[var(--radius-md)] border pl-9 pr-10 text-[var(--text-sm)] focus-visible:outline-2 focus-visible:outline-offset-2 disabled:opacity-60"
            style={{
              backgroundColor: 'var(--color-bg)',
              borderColor: 'var(--color-border)',
              color: 'var(--color-text)',
              outlineColor: 'var(--color-accent)',
            }}
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => onSearchChange('')}
              aria-label={t('zipEditor.clearSearch')}
              className="absolute right-1 flex h-10 w-10 items-center justify-center rounded-[var(--radius-sm)] focus-visible:outline-2 focus-visible:outline-offset-2"
              style={{
                color: 'var(--color-text-muted)',
                outlineColor: 'var(--color-accent)',
              }}
            >
              <X size={16} strokeWidth={1.75} aria-hidden="true" />
            </button>
          )}
        </div>
      </div>

      <div
        className="space-y-[var(--space-3)] rounded-[var(--radius-md)] border p-[var(--space-3)]"
        style={{
          backgroundColor: 'var(--color-bg)',
          borderColor: 'var(--color-border)',
        }}
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p
            className="flex items-center gap-1.5 font-medium"
            style={{ color: 'var(--color-text)', fontSize: 'var(--text-xs)' }}
          >
            <Filter size={14} strokeWidth={1.75} aria-hidden="true" />
            <span>{t('zipEditor.quickSelectTitle')}</span>
          </p>
          {selectedCount > 0 && (
            <button
              type="button"
              onClick={onClearSelection}
              disabled={disabled}
              className="inline-flex min-h-[36px] items-center rounded-[var(--radius-sm)] px-2 font-medium underline-offset-2 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 disabled:opacity-50"
              style={{
                color: 'var(--color-accent)',
                fontSize: 'var(--text-xs)',
                outlineColor: 'var(--color-accent)',
              }}
            >
              {t('zipEditor.clearSelection')}
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 gap-[var(--space-2)] sm:grid-cols-2 lg:grid-cols-1">
          <form
            className="flex min-w-0 items-end gap-2"
            onSubmit={(e) => {
              e.preventDefault();
              onApplyLargerThan();
            }}
          >
            <div className="min-w-0 flex-1">
              <label
                htmlFor={minSizeId}
                className="mb-1 block"
                style={{ color: 'var(--color-text-muted)', fontSize: 'var(--text-xs)' }}
              >
                {t('zipEditor.largerThanLabel')}
              </label>
              <input
                id={minSizeId}
                type="number"
                min="0"
                step="any"
                inputMode="decimal"
                value={minSizeMb}
                onChange={(e) => onMinSizeMbChange(e.target.value)}
                disabled={disabled}
                className="min-h-[44px] w-full rounded-[var(--radius-md)] border px-3 text-[var(--text-sm)] tabular-nums focus-visible:outline-2 focus-visible:outline-offset-2 disabled:opacity-60"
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
              className="inline-flex min-h-[44px] shrink-0 items-center justify-center rounded-[var(--radius-md)] border px-3 font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 disabled:opacity-50"
              style={{
                backgroundColor: 'var(--color-surface)',
                borderColor: 'var(--color-border)',
                color: 'var(--color-text)',
                fontSize: 'var(--text-xs)',
                outlineColor: 'var(--color-accent)',
              }}
            >
              {t('zipEditor.selectAction')}
            </button>
          </form>

          <form
            className="flex min-w-0 items-end gap-2"
            onSubmit={(e) => {
              e.preventDefault();
              onApplyPattern();
            }}
          >
            <div className="min-w-0 flex-1">
              <label
                htmlFor={patternId}
                className="mb-1 block"
                style={{ color: 'var(--color-text-muted)', fontSize: 'var(--text-xs)' }}
              >
                {t('zipEditor.patternLabel')}
              </label>
              <input
                id={patternId}
                type="text"
                value={pattern}
                onChange={(e) => onPatternChange(e.target.value)}
                placeholder="*.log, temp/"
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
              className="inline-flex min-h-[44px] shrink-0 items-center justify-center rounded-[var(--radius-md)] border px-3 font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 disabled:opacity-50"
              style={{
                backgroundColor: 'var(--color-surface)',
                borderColor: 'var(--color-border)',
                color: 'var(--color-text)',
                fontSize: 'var(--text-xs)',
                outlineColor: 'var(--color-accent)',
              }}
            >
              {t('zipEditor.selectAction')}
            </button>
          </form>
        </div>

        <button
          type="button"
          onClick={onApplyTopLargest}
          disabled={disabled}
          className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-[var(--radius-md)] border px-3 font-medium transition-colors duration-150 sm:w-auto lg:w-full focus-visible:outline-2 focus-visible:outline-offset-2 disabled:opacity-50"
          style={{
            backgroundColor: 'var(--color-surface)',
            borderColor: 'var(--color-border)',
            color: 'var(--color-text)',
            fontSize: 'var(--text-xs)',
            outlineColor: 'var(--color-accent)',
          }}
        >
          <ListOrdered size={15} strokeWidth={1.75} aria-hidden="true" />
          <span>{t('zipEditor.selectLargest')}</span>
        </button>

        {quickSelectNote && (
          <p
            role={quickSelectNote.kind === 'error' ? 'alert' : 'status'}
            className="text-[var(--text-xs)] leading-snug"
            style={{
              color:
                quickSelectNote.kind === 'error'
                  ? 'var(--color-error)'
                  : 'var(--color-text-muted)',
            }}
          >
            {quickSelectNote.text}
          </p>
        )}
      </div>
    </div>
  );
}
