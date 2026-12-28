import { useEffect, useState, type KeyboardEvent, type MouseEvent } from 'react';
import { ChevronRight, Search, X } from 'lucide-react';
import { localizePath, useI18n } from '../i18n';
import { getPopularSearchExamples, getPopularTools, searchSite } from '../lib/toolSearch';
import { getLocalizedToolSummary } from '../lib/hubSeo';
import { getToolBadge } from '../lib/toolSearchHelpers';
import { isModifiedLinkClick } from '../routes';
import { HighlightedText } from './HighlightedText';

export interface ToolSearchDialogProps {
  open: boolean;
  onClose: () => void;
  onNavigate: (path: string) => void;
}

export function ToolSearchDialog({ open, onClose, onNavigate }: ToolSearchDialogProps) {
  const { locale, t } = useI18n();
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);

  const results = searchSite(query, locale);
  const popularTools = getPopularTools();
  const searchExamples = getPopularSearchExamples(locale);

  useEffect(() => {
    if (!open) {
      setQuery('');
      setActiveIndex(0);
    }
  }, [open]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query]);

  useEffect(() => {
    if (!open) return;
    const handleKeyDown = (e: globalThis.KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [open, onClose]);

  if (!open) {
    return null;
  }

  const handleLinkClick = (e: MouseEvent<HTMLAnchorElement>, path: string) => {
    if (isModifiedLinkClick(e)) {
      onClose();
      return;
    }
    e.preventDefault();
    onNavigate(path);
    onClose();
  };

  const handleInputKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (results.length === 0) return;

    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setActiveIndex((prev) => (prev + 1) % results.length);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActiveIndex((prev) => (prev - 1 + results.length) % results.length);
    } else if (e.key === 'Enter') {
      const selected = results[activeIndex];
      if (selected) {
        e.preventDefault();
        onNavigate(selected.path);
        onClose();
      }
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={t('search.dialogAriaLabel')}
      className="fixed inset-0 z-50 flex items-start justify-center bg-black/40 p-[var(--space-4)] pt-14 md:pt-20"
      onClick={onClose}
    >
      <div
        className="flex max-h-[78dvh] w-full max-w-xl flex-col overflow-hidden rounded-[var(--radius-lg)] border shadow-xl"
        style={{
          backgroundColor: 'var(--color-surface)',
          borderColor: 'var(--color-border)',
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <div
          className="flex items-center gap-[var(--space-2)] border-b px-[var(--space-3)] py-[var(--space-2)]"
          style={{ borderColor: 'var(--color-border)' }}
        >
          <Search
            size={18}
            strokeWidth={1.75}
            className="shrink-0"
            style={{ color: 'var(--color-text-muted)' }}
            aria-hidden="true"
          />
          <label htmlFor="global-tool-search" className="sr-only">
            {t('search.dialogInputLabel')}
          </label>
          <input
            id="global-tool-search"
            type="search"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={handleInputKeyDown}
            placeholder={t('search.dialogPlaceholder')}
            className="min-h-[42px] w-full bg-transparent text-[var(--text-sm)] focus:outline-none [&::-webkit-search-cancel-button]:hidden"
            style={{ color: 'var(--color-text)' }}
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              aria-label={t('search.clear')}
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[var(--radius-sm)] focus-visible:outline-2 focus-visible:outline-offset-2"
              style={{ color: 'var(--color-text-muted)', outlineColor: 'var(--color-accent)' }}
            >
              <X size={16} strokeWidth={1.75} aria-hidden="true" />
            </button>
          )}
          <button
            type="button"
            onClick={onClose}
            aria-label={t('search.close')}
            className="min-h-[36px] shrink-0 rounded-[var(--radius-sm)] border px-2.5 text-[var(--text-xs)] font-medium focus-visible:outline-2 focus-visible:outline-offset-2"
            style={{
              backgroundColor: 'var(--color-bg)',
              borderColor: 'var(--color-border)',
              color: 'var(--color-text-muted)',
              outlineColor: 'var(--color-accent)',
            }}
          >
            Esc
          </button>
        </div>

        {!query.trim() && (
          <div
            className="flex flex-wrap items-center gap-1.5 border-b px-[var(--space-4)] py-[var(--space-2)]"
            style={{
              backgroundColor: 'var(--color-bg)',
              borderColor: 'var(--color-border)',
            }}
          >
            <span
              className="mr-1 text-[var(--text-xs)]"
              style={{ color: 'var(--color-text-muted)' }}
            >
              {t('search.tryLabel')}
            </span>
            {searchExamples.map((example) => (
              <button
                key={example}
                type="button"
                onClick={() => setQuery(example)}
                className="min-h-[30px] rounded-[var(--radius-sm)] border px-2.5 text-[var(--text-xs)] transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2"
                style={{
                  backgroundColor: 'var(--color-surface)',
                  borderColor: 'var(--color-border)',
                  color: 'var(--color-text)',
                  outlineColor: 'var(--color-accent)',
                }}
              >
                {example}
              </button>
            ))}
          </div>
        )}

        <div className="overflow-y-auto p-[var(--space-2)]">
          {results.length === 0 ? (
            <div className="p-[var(--space-2)]">
              <div className="px-[var(--space-2)] pb-[var(--space-3)] pt-[var(--space-2)]">
                <p
                  className="font-medium"
                  style={{ color: 'var(--color-text)', fontSize: 'var(--text-sm)' }}
                >
                  {t('search.noMatch').replace('{query}', query.trim())}
                </p>
                <p
                  className="mt-0.5"
                  style={{ color: 'var(--color-text-muted)', fontSize: 'var(--text-xs)' }}
                >
                  {t('search.popularFallbackHint')}
                </p>
              </div>
              <ul className="space-y-1">
                {popularTools.map((tool) => {
                  const summary = getLocalizedToolSummary(tool, locale);
                  return (
                    <li key={tool.path}>
                      <a
                        href={localizePath(tool.path, locale)}
                        onClick={(e) => handleLinkClick(e, tool.path)}
                        className="flex min-h-[52px] items-center justify-between gap-[var(--space-3)] rounded-[var(--radius-md)] px-[var(--space-3)] py-[var(--space-2)] transition-colors duration-150 hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2"
                        style={{
                          backgroundColor: 'var(--color-bg)',
                          outlineColor: 'var(--color-accent)',
                        }}
                      >
                        <div className="min-w-0">
                          <div className="flex items-baseline gap-2">
                            <span
                              className="font-medium"
                              style={{ color: 'var(--color-text)', fontSize: 'var(--text-sm)' }}
                            >
                              {summary.title}
                            </span>
                            <span
                              className="shrink-0 text-[var(--text-xs)]"
                              style={{ color: 'var(--color-text-muted)' }}
                            >
                              {getToolBadge(tool, locale)}
                            </span>
                          </div>
                          <p
                            className="truncate"
                            style={{ color: 'var(--color-text-muted)', fontSize: 'var(--text-xs)' }}
                          >
                            {summary.description}
                          </p>
                        </div>
                      <ChevronRight
                        size={16}
                        strokeWidth={1.75}
                        className="shrink-0"
                        style={{ color: 'var(--color-text-muted)' }}
                        aria-hidden="true"
                      />
                    </a>
                  </li>
                  );
                })}
              </ul>
            </div>
          ) : (
            <ul className="space-y-1">
              {results.map((item, index) => {
                const isHighlighted = index === activeIndex;
                return (
                  <li key={item.path}>
                    <a
                      href={localizePath(item.path, locale)}
                      onClick={(e) => handleLinkClick(e, item.path)}
                      onMouseEnter={() => setActiveIndex(index)}
                      className="flex min-h-[56px] items-center justify-between gap-[var(--space-3)] rounded-[var(--radius-md)] px-[var(--space-3)] py-[var(--space-2)] transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2"
                      style={{
                        backgroundColor: isHighlighted ? 'var(--color-accent-soft)' : 'transparent',
                        outlineColor: 'var(--color-accent)',
                      }}
                    >
                      <div className="min-w-0">
                        <div className="flex items-baseline gap-2">
                          <span
                            className="font-medium"
                            style={{ color: 'var(--color-text)', fontSize: 'var(--text-sm)' }}
                          >
                            <HighlightedText text={item.title} query={query} />
                          </span>
                          <span
                            className="shrink-0 text-[var(--text-xs)]"
                            style={{ color: 'var(--color-text-muted)' }}
                          >
                            {item.badge}
                          </span>
                        </div>
                        <p
                          className="truncate"
                          style={{ color: 'var(--color-text-muted)', fontSize: 'var(--text-xs)' }}
                        >
                          <HighlightedText text={item.description} query={query} />
                        </p>
                      </div>
                      <ChevronRight
                        size={16}
                        strokeWidth={1.75}
                        className="shrink-0"
                        style={{
                          color: isHighlighted ? 'var(--color-accent)' : 'var(--color-text-muted)',
                        }}
                        aria-hidden="true"
                      />
                    </a>
                  </li>
                );
              })}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}
