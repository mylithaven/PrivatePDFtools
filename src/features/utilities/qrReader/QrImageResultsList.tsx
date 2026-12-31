import { useEffect, useRef, useState } from 'react';
import { AlertTriangle, Check, Copy, ExternalLink, X } from 'lucide-react';
import { DownloadButton } from '../../../components/DownloadButton';
import { useI18n } from '../../../i18n';
import {
  QR_RESULTS_CSV_NAME,
  QR_RESULTS_TXT_NAME,
  copyTextToClipboard,
  getSafeHttpUrl,
  type QrImageResultRow,
} from './qrReaderBatchHelpers';

interface QrImageResultsListProps {
  rows: QrImageResultRow[];
  foundCount: number;
  hasFinishedRows: boolean;
  isScanning: boolean;
  cancelled: boolean;
  progressDone: number;
  progressTotal: number;
  txtContent: string;
  txtBlob: Blob | null;
  csvBlob: Blob | null;
  onCancel: () => void;
  onRemoveAt: (index: number) => void;
}

export function QrImageResultsList({
  rows,
  foundCount,
  hasFinishedRows,
  isScanning,
  cancelled,
  progressDone,
  progressTotal,
  txtContent,
  txtBlob,
  csvBlob,
  onCancel,
  onRemoveAt,
}: QrImageResultsListProps) {
  const { t } = useI18n();
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [copiedAll, setCopiedAll] = useState(false);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    };
  }, []);

  if (rows.length === 0) return null;

  const progressPct =
    progressTotal > 0 ? Math.round((progressDone / progressTotal) * 100) : 0;

  const handleCopyRow = async (key: string, text: string) => {
    await copyTextToClipboard(text);
    setCopiedId(key);
    setCopiedAll(false);
    if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(() => setCopiedId(null), 1800);
  };

  const handleCopyAll = async () => {
    if (!txtContent) return;
    await copyTextToClipboard(txtContent);
    setCopiedAll(true);
    setCopiedId(null);
    if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(() => setCopiedAll(false), 1800);
  };

  return (
    <div className="space-y-[var(--space-3)]">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="text-[var(--text-sm)] font-semibold" style={{ color: 'var(--color-text)' }}>
          {isScanning
            ? t('qrReader.batch.scanningProgress')
                .replace('{done}', String(Math.min(progressDone + 1, progressTotal)))
                .replace('{total}', String(progressTotal))
            : t('qrReader.batch.summary')
                .replace('{found}', String(foundCount))
                .replace('{total}', String(rows.length))}
        </p>

        {isScanning && (
          <button
            type="button"
            onClick={onCancel}
            className="inline-flex min-h-[44px] items-center justify-center rounded-[var(--radius-md)] border px-4 text-[var(--text-sm)] font-medium"
            style={{
              backgroundColor: 'var(--color-surface)',
              borderColor: 'var(--color-border)',
              color: 'var(--color-text)',
            }}
          >
            {t('qrReader.batch.cancel')}
          </button>
        )}
      </div>

      {isScanning && (
        <div
          role="progressbar"
          aria-valuenow={progressPct}
          aria-valuemin={0}
          aria-valuemax={100}
          className="h-2 w-full overflow-hidden rounded-full"
          style={{ backgroundColor: 'var(--color-bg)' }}
        >
          <div
            className="h-full transition-[width] duration-150"
            style={{ width: `${progressPct}%`, backgroundColor: 'var(--color-accent)' }}
          />
        </div>
      )}

      {cancelled && !isScanning && (
        <p
          role="status"
          className="rounded-[var(--radius-md)] border px-3 py-2 text-[var(--text-xs)] font-medium"
          style={{
            backgroundColor: 'var(--color-warning-soft)',
            borderColor: 'var(--color-border)',
            color: 'var(--color-warning)',
          }}
        >
          {t('qrReader.batch.cancelledNote')}
        </p>
      )}

      {foundCount > 0 && (
        <div
          role="note"
          className="flex items-start gap-2 rounded-[var(--radius-md)] border px-3 py-2 text-[var(--text-xs)]"
          style={{
            backgroundColor: 'var(--color-warning-soft)',
            borderColor: 'var(--color-border)',
            color: 'var(--color-warning)',
          }}
        >
          <AlertTriangle size={15} className="mt-0.5 shrink-0" aria-hidden="true" />
          <p className="leading-snug">{t('qrReader.untrustedNote')}</p>
        </div>
      )}

      {!isScanning && hasFinishedRows && (
        <div className="flex flex-wrap items-end gap-2">
          <button
            type="button"
            onClick={() => void handleCopyAll()}
            className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-[var(--radius-md)] border px-4 text-[var(--text-sm)] font-medium"
            style={{
              backgroundColor: 'var(--color-surface)',
              borderColor: copiedAll ? 'var(--color-success)' : 'var(--color-border)',
              color: copiedAll ? 'var(--color-success)' : 'var(--color-text)',
            }}
          >
            {copiedAll ? (
              <Check size={15} strokeWidth={1.75} aria-hidden="true" />
            ) : (
              <Copy size={15} strokeWidth={1.75} aria-hidden="true" />
            )}
            <span>{copiedAll ? t('qrReader.batch.copiedAll') : t('qrReader.batch.copyAll')}</span>
          </button>
          <DownloadButton
            blob={txtBlob}
            filename={QR_RESULTS_TXT_NAME}
            label={t('qrReader.batch.downloadTxt')}
            variant="secondary"
            showSize
            editableName
          />
          <DownloadButton
            blob={csvBlob}
            filename={QR_RESULTS_CSV_NAME}
            label={t('qrReader.batch.downloadCsv')}
            variant="secondary"
            showSize
            editableName
          />
        </div>
      )}

      <ul className="space-y-2.5">
        {rows.map((row, idx) => {
          const joinedText = row.values.join('\n');
          const rowCopied = copiedId === row.id;
          const singleSafeUrl = row.values.length === 1 ? getSafeHttpUrl(row.values[0]) : null;
          return (
            <li
              key={row.id}
              className="flex flex-col gap-3 rounded-[var(--radius-lg)] border p-3 sm:flex-row sm:items-start sm:justify-between"
              style={{
                backgroundColor: 'var(--color-surface)',
                borderColor: row.status === 'error' ? 'var(--color-error)' : 'var(--color-border)',
              }}
            >
              <div className="min-w-0 flex-1 space-y-1">
                <p
                  className="truncate text-[var(--text-xs)] font-semibold"
                  style={{ color: 'var(--color-text-muted)' }}
                >
                  {row.file.name}
                </p>

                {row.status === 'pending' && (
                  <p className="text-[var(--text-xs)]" style={{ color: 'var(--color-text-muted)' }}>
                    {t('qrReader.batch.statusPending')}
                  </p>
                )}
                {row.status === 'scanning' && (
                  <p className="text-[var(--text-xs)]" style={{ color: 'var(--color-text-muted)' }}>
                    {t('qrReader.batch.statusScanning')}
                  </p>
                )}
                {row.status === 'none' && (
                  <p className="text-[var(--text-sm)]" style={{ color: 'var(--color-text-muted)' }}>
                    {t('qrReader.batch.noCodeFound')}
                  </p>
                )}
                {row.status === 'error' && (
                  <p role="alert" className="text-[var(--text-xs)] font-medium" style={{ color: 'var(--color-error)' }}>
                    {row.error ?? t('qrReader.error.imageScanFailed')}
                  </p>
                )}
                {row.status === 'found' && (
                  <div className="space-y-1">
                    {row.values.map((val, valIdx) => {
                      const valUrl = row.values.length > 1 ? getSafeHttpUrl(val) : null;
                      return (
                        <div key={`${row.id}-${valIdx}`} className="flex flex-wrap items-center gap-2">
                          <p
                            className="min-w-0 flex-1 break-all font-mono text-[var(--text-sm)]"
                            style={{ color: 'var(--color-text)' }}
                          >
                            {val}
                          </p>
                          {valUrl && (
                            <a
                              href={valUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex min-h-[36px] items-center gap-1 rounded-[var(--radius-sm)] border px-2.5 text-[var(--text-xs)] font-medium focus-visible:outline-2 focus-visible:outline-offset-2"
                              style={{
                                borderColor: 'var(--color-border)',
                                color: 'var(--color-accent)',
                                outlineColor: 'var(--color-accent)',
                              }}
                            >
                              <span>{t('qrReader.openLink')}</span>
                              <ExternalLink size={12} aria-hidden="true" />
                            </a>
                          )}
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>

              <div className="flex shrink-0 flex-wrap items-center gap-2">
                {row.status === 'found' && row.values.length > 0 && (
                  <button
                    type="button"
                    onClick={() => void handleCopyRow(row.id, joinedText)}
                    aria-label={t('qrReader.batch.copyAria').replace('{name}', row.file.name)}
                    className="inline-flex min-h-[44px] items-center gap-1.5 rounded-[var(--radius-md)] border px-3 text-[var(--text-xs)] font-medium focus-visible:outline-2 focus-visible:outline-offset-2"
                    style={{
                      backgroundColor: 'var(--color-bg)',
                      borderColor: rowCopied ? 'var(--color-success)' : 'var(--color-border)',
                      color: rowCopied ? 'var(--color-success)' : 'var(--color-text)',
                      outlineColor: 'var(--color-accent)',
                    }}
                  >
                    {rowCopied ? (
                      <Check size={14} strokeWidth={1.75} aria-hidden="true" />
                    ) : (
                      <Copy size={14} strokeWidth={1.75} aria-hidden="true" />
                    )}
                    <span>{rowCopied ? t('qrReader.copied') : t('qrReader.copy')}</span>
                  </button>
                )}
                {singleSafeUrl && (
                  <a
                    href={singleSafeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center gap-1.5 rounded-[var(--radius-md)] border px-3 text-[var(--text-xs)] font-medium focus-visible:outline-2 focus-visible:outline-offset-2"
                    style={{
                      backgroundColor: 'var(--color-bg)',
                      borderColor: 'var(--color-border)',
                      color: 'var(--color-accent)',
                      outlineColor: 'var(--color-accent)',
                    }}
                  >
                    <span>{t('qrReader.openLink')}</span>
                    <ExternalLink size={13} strokeWidth={1.75} aria-hidden="true" />
                  </a>
                )}
                <button
                  type="button"
                  onClick={() => onRemoveAt(idx)}
                  aria-label={t('qrReader.batch.removeAria').replace('{name}', row.file.name)}
                  className="inline-flex h-[44px] w-[44px] shrink-0 items-center justify-center rounded-[var(--radius-md)] border focus-visible:outline-2 focus-visible:outline-offset-2"
                  style={{
                    backgroundColor: 'var(--color-bg)',
                    borderColor: 'var(--color-border)',
                    color: 'var(--color-text-muted)',
                    outlineColor: 'var(--color-accent)',
                  }}
                >
                  <X size={16} aria-hidden="true" />
                </button>
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
