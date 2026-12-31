import { Check, Code2, Copy, Table2 } from 'lucide-react';
import { DownloadButton } from '../../components/DownloadButton';
import { useI18n } from '../../i18n';
import {
  PREVIEW_ROW_LIMIT,
  type ConversionResult,
  type CsvDelimiter,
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
  const { t } = useI18n();
  const delimiterLabel = (delim: CsvDelimiter) => {
    switch (delim) {
      case ',':
        return t('csvJson.opt.delimComma');
      case ';':
        return t('csvJson.opt.delimSemicolon');
      case '\t':
        return t('csvJson.opt.delimTab');
      case '|':
        return t('csvJson.opt.delimPipe');
    }
  };

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="space-y-0.5">
          <p
            className="text-[var(--text-sm)] font-medium"
            style={{ color: 'var(--color-text)' }}
          >
            {direction === 'csv-to-json' ? t('csvJson.outputLabelJson') : t('csvJson.outputLabelCsv')}
          </p>
          <p
            className="text-[var(--text-xs)] tabular-nums"
            style={{ color: 'var(--color-text-muted)' }}
          >
            {t(result.rowCount === 1 ? 'csvJson.rowOne' : 'csvJson.rowMany').replace(
              '{count}',
              result.rowCount.toLocaleString()
            )}{' '}
            ·{' '}
            {t(result.columnCount === 1 ? 'csvJson.colOne' : 'csvJson.colMany').replace(
              '{count}',
              result.columnCount.toLocaleString()
            )}{' '}
            · {delimiterLabel(result.delimiterUsed)} · {formatFileSize(outputBytes)}
          </p>
        </div>

        {result.headers.length > 0 && (
          <div
            role="group"
            aria-label={t('csvJson.viewAriaLabel')}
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
              <span>{t('csvJson.view.raw')}</span>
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
              <span>{t('csvJson.view.table')}</span>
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
                    {t('csvJson.tableEmpty')}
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
              {t('csvJson.tableTruncated')
                .replace('{limit}', String(PREVIEW_ROW_LIMIT))
                .replace('{total}', result.rowCount.toLocaleString())}
            </p>
          )}
        </div>
      ) : (
        <textarea
          id="csv-json-output"
          aria-label={t('csvJson.outputAriaLabel')}
          readOnly
          rows={8}
          value={result.output}
          placeholder={t('csvJson.outputPlaceholder')}
          className="w-full resize-y rounded-[var(--radius-lg)] border p-[var(--space-4)] font-mono text-[var(--text-xs)] leading-relaxed sm:text-[var(--text-sm)]"
          style={{
            backgroundColor: 'var(--color-bg)',
            borderColor: 'var(--color-border)',
            color: 'var(--color-text)',
          }}
        />
      )}

      <div className="flex flex-wrap items-end gap-2">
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
          <span>{copied ? t('csvJson.copied') : t('csvJson.copy')}</span>
        </button>
        <DownloadButton
          blob={outputBlob}
          filename={downloadFilename}
          label={direction === 'csv-to-json' ? t('csvJson.downloadJson') : t('csvJson.downloadCsv')}
          showSize
          editableName
        />
      </div>
    </div>
  );
}
