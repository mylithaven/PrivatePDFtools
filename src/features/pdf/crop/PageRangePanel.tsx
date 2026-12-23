export interface PageRangePanelProps {
  applyMode: 'all' | 'range';
  rangeInput: string;
  outputFilename: string;
  totalPages: number;
  isProcessing: boolean;
  onApplyModeChange: (mode: 'all' | 'range') => void;
  onRangeInputChange: (value: string) => void;
  onOutputFilenameChange: (value: string) => void;
}

export function PageRangePanel({
  applyMode,
  rangeInput,
  outputFilename,
  totalPages,
  isProcessing,
  onApplyModeChange,
  onRangeInputChange,
  onOutputFilenameChange,
}: PageRangePanelProps) {
  return (
    <div
      className="grid grid-cols-1 gap-[var(--space-4)] border-t pt-[var(--space-5)] sm:grid-cols-2"
      style={{ borderColor: 'var(--color-border)' }}
    >
      <div className="space-y-2">
        <span className="block text-[var(--text-sm)] font-medium" style={{ color: 'var(--color-text)' }}>
          Apply crop to
        </span>
        <div
          role="group"
          aria-label="Pages to crop"
          className="grid grid-cols-2 gap-1 rounded-[var(--radius-md)] p-1"
          style={{ backgroundColor: 'var(--color-bg)' }}
        >
          {(
            [
              { id: 'all', label: `All pages${totalPages > 0 ? ` (${totalPages})` : ''}` },
              { id: 'range', label: 'Page range' },
            ] as const
          ).map((opt) => {
            const active = applyMode === opt.id;
            return (
              <button
                key={opt.id}
                type="button"
                aria-pressed={active}
                disabled={isProcessing}
                onClick={() => onApplyModeChange(opt.id)}
                className="min-h-[38px] rounded-[var(--radius-sm)] px-2 text-[var(--text-xs)] font-medium"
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
        {applyMode === 'range' && (
          <input
            type="text"
            value={rangeInput}
            disabled={isProcessing}
            onChange={(e) => onRangeInputChange(e.target.value)}
            placeholder={`e.g. 1-3, 5 (max ${totalPages})`}
            aria-label="Page range to crop"
            className="min-h-[42px] w-full rounded-[var(--radius-md)] border px-[var(--space-3)] text-[var(--text-sm)] focus-visible:outline-2 focus-visible:outline-offset-2 disabled:opacity-60"
            style={{
              backgroundColor: 'var(--color-bg)',
              borderColor: 'var(--color-border)',
              color: 'var(--color-text)',
              outlineColor: 'var(--color-accent)',
            }}
          />
        )}
      </div>

      <div className="space-y-2">
        <label
          htmlFor="crop-pdf-filename"
          className="block text-[var(--text-sm)] font-medium"
          style={{ color: 'var(--color-text)' }}
        >
          Output filename
        </label>
        <input
          id="crop-pdf-filename"
          type="text"
          value={outputFilename}
          disabled={isProcessing}
          onChange={(e) => onOutputFilenameChange(e.target.value)}
          placeholder="cropped-document"
          className="min-h-[42px] w-full rounded-[var(--radius-md)] border px-[var(--space-3)] text-[var(--text-sm)] focus-visible:outline-2 focus-visible:outline-offset-2 disabled:opacity-60"
          style={{
            backgroundColor: 'var(--color-bg)',
            borderColor: 'var(--color-border)',
            color: 'var(--color-text)',
            outlineColor: 'var(--color-accent)',
          }}
        />
      </div>
    </div>
  );
}
