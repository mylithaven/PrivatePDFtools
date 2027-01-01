import { useId } from 'react';
import { Search, X } from 'lucide-react';
import { useI18n } from '../../i18n';

export interface SmartDropSearchHeaderProps {
  query: string;
  onQueryChange: (value: string) => void;
  canSearchAllKinds?: boolean;
  searchAllKinds?: boolean;
  onToggleSearchAllKinds?: (next: boolean) => void;
}

/**
 * Search header shown above the tool picker results on /smartdrop.
 */
export function SmartDropSearchHeader({
  query,
  onQueryChange,
  canSearchAllKinds = false,
  searchAllKinds = false,
  onToggleSearchAllKinds,
}: SmartDropSearchHeaderProps) {
  const { t } = useI18n();
  const searchInputId = useId();
  const scopeToggleId = useId();

  return (
    <div className="mb-[var(--space-4)] space-y-[var(--space-2)]">
      <h2
        className="font-semibold tracking-tight"
        style={{ color: 'var(--color-text)', fontSize: 'var(--text-lg)' }}
      >
        {t('toolPicker.title')}
      </h2>

      <div
        className="flex items-center gap-[var(--space-2)] rounded-[var(--radius-md)] border px-[var(--space-3)] focus-within:border-[var(--color-accent)]"
        style={{
          backgroundColor: 'var(--color-bg)',
          borderColor: 'var(--color-border)',
        }}
      >
        <Search
          size={17}
          strokeWidth={1.75}
          className="shrink-0"
          style={{ color: 'var(--color-text-muted)' }}
          aria-hidden="true"
        />
        <label htmlFor={searchInputId} className="sr-only">
          {t('toolPicker.searchLabel')}
        </label>
        <input
          id={searchInputId}
          type="search"
          value={query}
          onChange={(e) => onQueryChange(e.target.value)}
          placeholder={t('toolPicker.searchPlaceholder')}
          className="min-h-[44px] w-full bg-transparent text-[var(--text-sm)] focus:outline-none [&::-webkit-search-cancel-button]:hidden"
          style={{ color: 'var(--color-text)' }}
        />
        {query && (
          <button
            type="button"
            onClick={() => onQueryChange('')}
            aria-label={t('toolPicker.clearSearch')}
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[var(--radius-sm)] focus-visible:outline-2 focus-visible:outline-offset-2"
            style={{
              color: 'var(--color-text-muted)',
              outlineColor: 'var(--color-accent)',
            }}
          >
            <X size={16} strokeWidth={1.75} aria-hidden="true" />
          </button>
        )}
      </div>

      {canSearchAllKinds && onToggleSearchAllKinds && (
        <label
          htmlFor={scopeToggleId}
          className="inline-flex min-h-[44px] cursor-pointer select-none items-center gap-2 text-[var(--text-xs)] font-medium"
          style={{ color: 'var(--color-text-muted)' }}
        >
          <input
            id={scopeToggleId}
            type="checkbox"
            checked={searchAllKinds}
            onChange={(e) => onToggleSearchAllKinds(e.target.checked)}
            className="h-4 w-4 shrink-0 accent-[var(--color-accent)]"
          />
          <span>{t('toolPicker.searchAllKinds')}</span>
        </label>
      )}
    </div>
  );
}
