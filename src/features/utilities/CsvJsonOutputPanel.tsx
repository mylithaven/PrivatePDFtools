import { Check, Code2, Copy, Table2 } from 'lucide-react';
import { DownloadButton } from '../../components/DownloadButton';
import {
  PREVIEW_ROW_LIMIT,
  formatDelimiterLabel,
  type ConversionResult,
} from '../../lib/csvJson';
import { formatFileSize } from '../../lib/format';

export interface CsvJsonOutputPanelProps {
  direction: 'csv-to-json' | 'json-to-csv';
  result: ConversionResult;
  outputBytes: number;
  outputView: 'code' | 'table';
  onOutputViewChange: (view: 'code' | 'table') => void;
  copied: boolean;
  onCopy: () => void;
  outputBlob: Blob | null;
  downloadFilename: string;
}

export function CsvJsonOutputPanel({
  direction,
  result,
  outputBytes,
  outputView,
  onOutputViewChange,
  copied,
  onCopy,
  outputBlob,
  downloadFilename,
}: CsvJsonOutputPanelProps) {
  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="space-y-0.5">
          <p
            className="text-[var(--text-sm)] font-medium"
            style={{ color: 'var(--color-text)' }}
          >
            {direction === 'csv-to-json' ? 'JSON output' : 'CSV output'}
          </p>
          <p
            className="text-[var(--text-xs)] tabular-nums"
            style={{ color: 'var(--color-text-muted)' }}
          >
            {result.rowCount.toLocaleString()} row{result.rowCount === 1 ? '' : 's'} ·{' '}
            {result.columnCount.toLocaleString()} column{result.columnCount === 1 ? '' : 's'} ·{' '}
            {formatDelimiterLabel(result.delimiterUsed)} · {formatFileSize(outputBytes)}
          </p>
        </div>

        {result.headers.length > 0 && (
          <div
            role="group"
            aria-label="Output view"
            className="inline-grid grid-cols-2 gap-1 rounded-[var(--radius-md)] border p-1"
            style={{
              backgroundColor: 'var(--color-bg)',
              borderColor: 'var(--color-border)',
            }}
          >
            <button
              type="button"
              aria-pressed={outputView === 'code'}
              onClick={() => onOutputViewChange('code')}
              className="inline-flex min-h-[34px] items-center justify-center gap-1.5 rounded-[var(--radius-sm)] px-3 text-[var(--text-xs)] font-medium"
              style={{
                backgroundColor:
                  outputView === 'code' ? 'var(--color-surface)' : 'transparent',
                color:
                  outputView === 'code' ? 'var(--color-text)' : 'var(--color-text-muted)',
              }}
            >
              <Code2 size={14} aria-hidden="true" />
              <span>Raw</span>
            </button>
            <button
              type="button"
              aria-pressed={outputView === 'table'}
              onClick={() => onOutputViewChange('table')}
              className="inline-flex min-h-[34px] items-center justify-center gap-1.5 rounded-[var(--radius-sm)] px-3 text-[var(--text-xs)] font-medium"
              style={{
                backgroundColor:
                  outputView === 'table' ? 'var(--color-surface)' : 'transparent',
                color:
                  outputView === 'table' ? 'var(--color-text)' : 'var(--color-text-muted)',
              }}
            >
              <Table2 size={14} aria-hidden="true" />
              <span>Table</span>
            </button>
          </div>
        )}
      </div>

      {outputView === 'table' && result.headers.length > 0 ? (
        <div
          className="overflow-x-auto rounded-[var(--radius-lg)] border"
          style={{
            backgroundColor: 'var(--color-surface)',
            borderColor: 'var(--color-border)',
          }}
        >
          <table className="w-full border-collapse text-left text-[var(--text-xs)]">
            <thead>
              <tr style={{ backgroundColor: 'var(--color-bg)' }}>
                {result.headers.map((header, idx) => (
                  <th
                    key={`${header}-${idx}`}
                    className="border-b px-3 py-2 font-semibold whitespace-nowrap"
                    style={{
                      borderColor: 'var(--color-border)',
                      color: 'var(--color-text)',
                    }}
                  >
                    {header}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {result.previewRows.length === 0 ? (
                <tr>
                  <td
                    colSpan={result.headers.length}
                    className="px-3 py-3"
                    style={{ color: 'var(--color-text-muted)' }}
                  >
                    Header only — no data rows.
                  </td>
                </tr>
              ) : (
                result.previewRows.map((row, rIdx) => (
                  <tr
                    key={rIdx}
                    className="border-b last:border-b-0"
                    style={{ borderColor: 'var(--color-border)' }}
                  >
                    {row.map((cell, cIdx) => (
                      <td
                        key={cIdx}
                        className="max-w-[240px] truncate px-3 py-2 font-mono"
                        style={{ color: 'var(--color-text)' }}
                        title={cell}
                      >
                        {cell}
                      </td>
                    ))}
                  </tr>
                ))
              )}
            </tbody>
          </table>
          {result.rowCount > PREVIEW_ROW_LIMIT && (
            <p
              className="border-t px-3 py-2 text-[var(--text-xs)]"
              style={{
                borderColor: 'var(--color-border)',
                color: 'var(--color-text-muted)',
              }}
            >
              Showing first {PREVIEW_ROW_LIMIT} of {result.rowCount.toLocaleString()} rows.
            </p>
          )}
        </div>
      ) : (
        <textarea
          id="csv-json-output"
          aria-label="Converted output"
          readOnly
          rows={8}
          value={result.output}
          placeholder="Converted output will appear here…"
          className="w-full resize-y rounded-[var(--radius-lg)] border p-[var(--space-4)] font-mono text-[var(--text-xs)] leading-relaxed sm:text-[var(--text-sm)]"
          style={{
            backgroundColor: 'var(--color-bg)',
            borderColor: 'var(--color-border)',
            color: 'var(--color-text)',
          }}
        />
      )}

      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          disabled={!result.output}
          onClick={onCopy}
          className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-[var(--radius-md)] border px-4 text-[var(--text-sm)] font-medium disabled:opacity-45"
          style={{
            backgroundColor: 'var(--color-surface)',
            borderColor: 'var(--color-border)',
            color: 'var(--color-text)',
          }}
        >
          {copied ? (
            <Check size={15} aria-hidden="true" />
          ) : (
            <Copy size={15} aria-hidden="true" />
          )}
          <span>{copied ? 'Copied' : 'Copy'}</span>
        </button>
        <DownloadButton
          blob={outputBlob}
          filename={downloadFilename}
          label={direction === 'csv-to-json' ? 'Download .json' : 'Download .csv'}
          showSize
        />
      </div>
    </div>
  );
}
