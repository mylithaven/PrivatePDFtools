import { AlertTriangle } from 'lucide-react';
import {
  BatchDownloadControls,
  type BatchDownloadMode,
} from '../../../components/BatchDownloadControls';
import {
  ProcessingStatus,
  type ProcessingState,
} from '../../../components/ProcessingStatus';
import { useI18n } from '../../../i18n';
import { formatFileSize } from '../../../lib';
import type { WordToPdfResult, WordToPdfStats } from '../../../services/wordToPdfService';

export interface WordToPdfResultPanelProps {
  status: ProcessingState;
  progress: number;
  statusMessage: string;
  results: readonly WordToPdfResult[];
  zipBlob: Blob | null;
  downloadMode: BatchDownloadMode;
  onDownloadModeChange: (mode: BatchDownloadMode) => void;
  onDownloadAllSeparately: () => void;
}

function buildStatsParts(stats: WordToPdfStats, t: ReturnType<typeof useI18n>['t']): string[] {
  const parts: string[] = [];
  if (stats.headings > 0) {
    parts.push(`${stats.headings} ${t(stats.headings === 1 ? 'wordToPdf.headingSingular' : 'wordToPdf.headingPlural')}`);
  }
  if (stats.paragraphs > 0) {
    parts.push(`${stats.paragraphs} ${t(stats.paragraphs === 1 ? 'wordToPdf.paragraphSingular' : 'wordToPdf.paragraphPlural')}`);
  }
  if (stats.lists > 0) {
    parts.push(`${stats.lists} ${t(stats.lists === 1 ? 'wordToPdf.listSingular' : 'wordToPdf.listPlural')}`);
  }
  if (stats.tables > 0) {
    parts.push(`${stats.tables} ${t(stats.tables === 1 ? 'wordToPdf.tableSingular' : 'wordToPdf.tablePlural')}`);
  }
  if (stats.images > 0) {
    parts.push(`${stats.images} ${t(stats.images === 1 ? 'wordToPdf.imageSingular' : 'wordToPdf.imagePlural')}`);
  }
  return parts;
}

export function WordToPdfResultPanel({
  status,
  progress,
  statusMessage,
  results,
  zipBlob,
  downloadMode,
  onDownloadModeChange,
  onDownloadAllSeparately,
}: WordToPdfResultPanelProps) {
  const { t } = useI18n();
  const single = results.length === 1 ? results[0] : null;
  const totalBytes = results.reduce((sum, item) => sum + item.blob.size, 0);
  const totalPages = results.reduce((sum, item) => sum + item.pageCount, 0);
  const totalReplaced = results.reduce((sum, item) => sum + item.stats.replacedCharacters, 0);
  const allWarnings = Array.from(new Set(results.flatMap((item) => item.warnings))).slice(0, 6);
  const singleStatsParts = single ? buildStatsParts(single.stats, t) : [];

  return (
    <div className="space-y-[var(--space-4)]">
      <ProcessingStatus state={status} progress={progress} message={statusMessage} />

      {totalReplaced > 0 && status === 'success' && (
        <div
          className="flex items-start gap-[var(--space-2)] rounded-[var(--radius-md)] border p-[var(--space-3)] text-[var(--text-xs)]"
          style={{
            backgroundColor: 'var(--color-warning-soft)',
            borderColor: 'var(--color-warning)',
            color: 'var(--color-warning)',
          }}
        >
          <AlertTriangle size={15} strokeWidth={1.75} className="mt-0.5 shrink-0" aria-hidden="true" />
          <p className="leading-snug">
            {totalReplaced === 1
              ? t('wordToPdf.replacedCharsOne')
              : t('wordToPdf.replacedCharsMany').replace('{count}', String(totalReplaced))}
          </p>
        </div>
      )}

      {allWarnings.length > 0 && status === 'success' && (
        <div
          className="rounded-[var(--radius-md)] border p-[var(--space-3)] text-[var(--text-xs)]"
          style={{
            backgroundColor: 'var(--color-bg)',
            borderColor: 'var(--color-border)',
            color: 'var(--color-text-muted)',
          }}
        >
          <p className="font-medium" style={{ color: 'var(--color-text)' }}>
            {t('wordToPdf.conversionNotesTitle')}
          </p>
          <ul className="mt-1 list-disc space-y-0.5 pl-4">
            {allWarnings.map((warning, idx) => (
              <li key={idx}>{warning}</li>
            ))}
          </ul>
        </div>
      )}

      {status === 'success' && results.length > 0 && (
        <div className="space-y-[var(--space-4)]">
          <div className="space-y-0.5">
            <p
              className="tabular-nums"
              style={{ color: 'var(--color-text-muted)', fontSize: 'var(--text-sm)' }}
            >
              {single ? (
                <>
                  {single.name} · {formatFileSize(single.blob.size)} · {single.pageCount}{' '}
                  {t(single.pageCount === 1 ? 'wordToPdf.pageSingular' : 'wordToPdf.pagePlural')}
                </>
              ) : (
                <>
                  {results.length} {t('wordToPdf.batchFilesLabel')} · {totalPages}{' '}
                  {t(totalPages === 1 ? 'wordToPdf.pageSingular' : 'wordToPdf.pagePlural')} ·{' '}
                  {formatFileSize(totalBytes)}
                  {zipBlob ? ` · ZIP ${formatFileSize(zipBlob.size)}` : ''}
                </>
              )}
            </p>
            {singleStatsParts.length > 0 && (
              <p
                className="tabular-nums"
                style={{ color: 'var(--color-text-muted)', fontSize: 'var(--text-xs)' }}
              >
                {t('wordToPdf.convertedPrefix').replace('{parts}', singleStatsParts.join(', '))}
              </p>
            )}
          </div>

          <BatchDownloadControls
            items={results.map((item) => ({ name: item.name, blob: item.blob }))}
            zipBlob={results.length > 1 ? zipBlob : null}
            zipFilename="word-to-pdf.zip"
            downloadMode={downloadMode}
            onDownloadModeChange={onDownloadModeChange}
            onDownloadAllSeparately={onDownloadAllSeparately}
            editableName
            singleDownloadLabel={t('wordToPdf.downloadPdf')}
          />
        </div>
      )}
    </div>
  );
}
