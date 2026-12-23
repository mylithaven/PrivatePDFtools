import type { PageRedactionSummary } from './redactGeometry';

export interface RedactionListProps {
  pageSummaries: PageRedactionSummary[];
  currentPage: number;
  onSelectPage: (pageNumber: number) => void;
}

export function RedactionList({
  pageSummaries,
  currentPage,
  onSelectPage,
}: RedactionListProps) {
  if (pageSummaries.length === 0) return null;

  return (
    <div className="flex flex-wrap items-center gap-2">
      <span className="text-[var(--text-xs)] font-medium" style={{ color: 'var(--color-text-muted)' }}>
        Pages to redact (will become images):
      </span>
      {pageSummaries.map((entry) => {
        const active = entry.pageNumber === currentPage;
        return (
          <button
            key={entry.pageNumber}
            type="button"
            onClick={() => onSelectPage(entry.pageNumber)}
            className="inline-flex min-h-[30px] items-center gap-1 rounded-[var(--radius-sm)] border px-2.5 text-[var(--text-xs)] font-medium tabular-nums"
            style={{
              backgroundColor: active ? 'var(--color-accent-soft)' : 'var(--color-surface)',
              borderColor: active ? 'var(--color-accent)' : 'var(--color-border)',
              color: active ? 'var(--color-accent)' : 'var(--color-text)',
            }}
          >
            <span>Page {entry.pageNumber}</span>
            <span style={{ color: 'var(--color-text-muted)' }}>({entry.count})</span>
          </button>
        );
      })}
    </div>
  );
}
