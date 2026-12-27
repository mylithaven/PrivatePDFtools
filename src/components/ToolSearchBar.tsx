import type { KeyboardEvent } from 'react';
import { Search, X } from 'lucide-react';
import { useI18n } from '../i18n';

export interface ToolSearchBarProps {
  id?: string;
  value: string;
  onChange: (value: string) => void;
  onKeyDown?: (e: KeyboardEvent<HTMLInputElement>) => void;
  placeholder?: string;
  ariaLabel?: string;
  ariaControls?: string;
  ariaExpanded?: boolean;
  ariaActiveDescendant?: string;
  autoFocus?: boolean;
  className?: string;
}

export function ToolSearchBar({
  id = 'tool-search-input',
  value,
  onChange,
  onKeyDown,
  placeholder,
  ariaLabel,
  ariaControls,
  ariaExpanded,
  ariaActiveDescendant,
  autoFocus = false,
  className = '',
}: ToolSearchBarProps) {
  const { t } = useI18n();
  const resolvedPlaceholder = placeholder ?? t('search.barPlaceholder');
  const resolvedAriaLabel = ariaLabel ?? t('search.barAriaLabel');

  return (
    <div role="search" className={`relative w-full ${className}`}>
      <label htmlFor={id} className="sr-only">
        {resolvedAriaLabel}
      </label>
      <Search
        size={18}
        strokeWidth={1.75}
        aria-hidden="true"
        className="pointer-events-none absolute left-[var(--space-3)] top-1/2 -translate-y-1/2"
        style={{ color: 'var(--color-text-muted)' }}
      />
      <input
        id={id}
        type="search"
        value={value}
        autoFocus={autoFocus}
        aria-controls={ariaControls}
        aria-expanded={ariaExpanded}
        aria-activedescendant={ariaActiveDescendant}
        onChange={(e) => onChange(e.target.value)}
        onKeyDown={(e) => {
          onKeyDown?.(e);
          if (e.defaultPrevented) return;
          if (e.key === 'Escape' && value) {
            e.preventDefault();
            onChange('');
          }
        }}
        placeholder={resolvedPlaceholder}
        className="min-h-[46px] w-full rounded-[var(--radius-md)] border pl-10 pr-10 text-[var(--text-sm)] transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 [&::-webkit-search-cancel-button]:hidden"
        style={{
          backgroundColor: 'var(--color-surface)',
          borderColor: 'var(--color-border)',
          color: 'var(--color-text)',
          outlineColor: 'var(--color-accent)',
        }}
      />
      {value && (
        <button
          type="button"
          onClick={() => onChange('')}
          aria-label={t('search.clear')}
          className="absolute right-1.5 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-[var(--radius-sm)] transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2"
          style={{
            color: 'var(--color-text-muted)',
            outlineColor: 'var(--color-accent)',
          }}
        >
          <X size={16} strokeWidth={1.75} aria-hidden="true" />
        </button>
      )}
    </div>
  );
}
