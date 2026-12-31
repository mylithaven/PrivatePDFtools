import { useMemo } from 'react';
import { AlertTriangle, Check, Copy, ShieldAlert } from 'lucide-react';
import { DownloadButton } from '../../../components/DownloadButton';
import { FileDropzone } from '../../../components/FileDropzone';
import { useI18n } from '../../../i18n';
import { CHECKSUM_FILE_NAME } from './sha256BatchHelpers';
import { Sha256MultiFileTable } from './Sha256MultiFileTable';
import { useSha256BatchState } from './useSha256BatchState';

export interface Sha256MultiFilePanelProps {
  uppercase: boolean;
  onUppercaseChange: (value: boolean) => void;
  onHasFilesChange: (hasFiles: boolean) => void;
  resetSignal: number;
}

export function Sha256MultiFilePanel({
  uppercase,
  onUppercaseChange,
  onHasFilesChange,
  resetSignal,
}: Sha256MultiFilePanelProps) {
  const { t } = useI18n();
  const batch = useSha256BatchState({
    uppercase,
    resetSignal,
    onHasFilesChange,
  });

  const checksumBlob = useMemo(
    () =>
      batch.checksumListText
        ? new Blob([`${batch.checksumListText}\n`], { type: 'text/plain;charset=utf-8' })
        : null,
    [batch.checksumListText]
  );

  const hasVerifyList = batch.parsedChecksums.entries.length > 0;
  const percent =
    batch.progressTotal > 0
      ? Math.round((batch.progressDone / batch.progressTotal) * 100)
      : 0;

  return (
    <div className="space-y-[var(--space-4)]">
      {/* Honest Web Crypto memory warning — never claim streaming */}
      <div
        role="note"
        className="flex items-start gap-2.5 rounded-[var(--radius-md)] border px-[var(--space-3)] py-[var(--space-2)] text-[var(--text-xs)]"
        style={{
          backgroundColor: 'var(--color-warning-soft)',
          borderColor: 'var(--color-border)',
          color: 'var(--color-warning)',
        }}
      >
        <AlertTriangle size={15} className="mt-0.5 shrink-0" aria-hidden="true" />
        <p className="leading-snug">{t('sha256.multi.memoryNote')}</p>
      </div>

      <FileDropzone
        files={batch.items.map((item) => item.file)}
        onFilesChange={batch.handleFilesChange}
        multiple
        label={t('sha256.multi.dropzoneChoose')}
        hint={t('sha256.multi.dropzoneHint')}
      />

      {batch.isHashing && (
        <div
          role="status"
          aria-live="polite"
          className="flex flex-wrap items-center justify-between gap-3 rounded-[var(--radius-lg)] border p-[var(--space-4)]"
          style={{
            backgroundColor: 'var(--color-surface)',
            borderColor: 'var(--color-border)',
          }}
        >
          <div className="min-w-0 flex-1 space-y-1.5">
            <p className="text-[var(--text-sm)] font-medium" style={{ color: 'var(--color-text)' }}>
              {t('sha256.multi.hashingProgress')
                .replace('{done}', String(Math.min(batch.progressDone + 1, batch.progressTotal)))
                .replace('{total}', String(batch.progressTotal))}
            </p>
            <div
              className="h-2 w-full overflow-hidden rounded-full"
              style={{ backgroundColor: 'var(--color-bg)' }}
            >
              <div
                className="h-full transition-all"
                style={{
                  width: `${Math.max(4, percent)}%`,
                  backgroundColor: 'var(--color-accent)',
                }}
              />
            </div>
          </div>
          <button
            type="button"
            onClick={batch.handleCancel}
            className="inline-flex min-h-[40px] items-center justify-center rounded-[var(--radius-md)] border px-4 text-[var(--text-sm)] font-medium"
            style={{
              backgroundColor: 'var(--color-bg)',
              borderColor: 'var(--color-border)',
              color: 'var(--color-text)',
            }}
          >
            {t('sha256.multi.cancel')}
          </button>
        </div>
      )}

      {batch.cancelled && !batch.isHashing && batch.pendingReadyCount > 0 && (
        <div
          className="flex flex-wrap items-center justify-between gap-3 rounded-[var(--radius-md)] border px-[var(--space-4)] py-[var(--space-3)]"
          style={{
            backgroundColor: 'var(--color-surface)',
            borderColor: 'var(--color-border)',
          }}
        >
          <p className="text-[var(--text-xs)]" style={{ color: 'var(--color-text-muted)' }}>
            {t('sha256.multi.cancelledNote')}
          </p>
          <button
            type="button"
            onClick={batch.handleHashRemaining}
            className="inline-flex min-h-[38px] items-center justify-center rounded-[var(--radius-md)] px-3.5 text-[var(--text-xs)] font-semibold text-white"
            style={{ backgroundColor: 'var(--color-accent)' }}
          >
            {t('sha256.multi.hashRemaining')}
          </button>
        </div>
      )}

      {batch.rows.length > 0 ? (
        <>
          {/* Summary + export actions */}
          <div
            className="flex flex-wrap items-center justify-between gap-3 rounded-[var(--radius-lg)] border p-[var(--space-4)]"
            style={{
              backgroundColor: 'var(--color-surface)',
              borderColor: 'var(--color-border)',
            }}
          >
            <div className="space-y-0.5">
              <p className="text-[var(--text-sm)] font-semibold" style={{ color: 'var(--color-text)' }}>
                {t('sha256.multi.hashedCount')
                  .replace('{done}', String(batch.doneCount))
                  .replace('{total}', String(batch.rows.length))}
              </p>
              <p className="text-[var(--text-xs)]" style={{ color: 'var(--color-text-muted)' }}>
                {t('sha256.multi.downloadReady')}
              </p>
            </div>

            <div className="flex flex-wrap items-end gap-2">
              <label
                className="mr-1 flex min-h-[44px] cursor-pointer items-center gap-2 text-[var(--text-xs)]"
                style={{ color: 'var(--color-text-muted)' }}
              >
                <input
                  type="checkbox"
                  checked={uppercase}
                  onChange={(e) => onUppercaseChange(e.target.checked)}
                  className="h-3.5 w-3.5 accent-[var(--color-accent)]"
                />
                <span>{t('sha256.uppercase')}</span>
              </label>

              <button
                type="button"
                disabled={!batch.checksumListText}
                onClick={() => void batch.handleCopyList()}
                className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-[var(--radius-md)] border px-3.5 text-[var(--text-sm)] font-medium transition-opacity disabled:opacity-45"
                style={{
                  backgroundColor: 'var(--color-bg)',
                  borderColor: 'var(--color-border)',
                  color: 'var(--color-text)',
                }}
              >
                {batch.copiedList ? (
                  <Check size={15} aria-hidden="true" />
                ) : (
                  <Copy size={15} aria-hidden="true" />
                )}
                <span>
                  {batch.copiedList ? t('sha256.multi.copiedList') : t('sha256.multi.copyList')}
                </span>
              </button>

              <DownloadButton
                blob={checksumBlob}
                filename={CHECKSUM_FILE_NAME}
                label={t('sha256.multi.downloadList')}
                disabled={!batch.checksumListText}
                editableName
              />
            </div>
          </div>

          <Sha256MultiFileTable
            rows={batch.rows}
            hasVerifyList={hasVerifyList}
            copiedRowId={batch.copiedRowId}
            onConfirmLargeFile={batch.handleConfirmLargeFile}
            onCopyRow={(id, hash) => void batch.handleCopyRow(id, hash)}
            onRemove={batch.handleRemove}
          />
        </>
      ) : (
        <p className="text-[var(--text-xs)]" style={{ color: 'var(--color-text-muted)' }}>
          {t('sha256.multi.emptyHint')}
        </p>
      )}

      {/* Verify against pasted checksum list */}
      <div
        className="space-y-3 rounded-[var(--radius-lg)] border p-[var(--space-5)]"
        style={{
          backgroundColor: 'var(--color-surface)',
          borderColor: 'var(--color-border)',
        }}
      >
        <label
          htmlFor="sha256-checksum-list"
          className="block text-[var(--text-sm)] font-semibold"
          style={{ color: 'var(--color-text)' }}
        >
          {t('sha256.multi.verifyLabel')}
        </label>
        <textarea
          id="sha256-checksum-list"
          rows={4}
          value={batch.pastedChecksums}
          onChange={(e) => batch.setPastedChecksums(e.target.value)}
          spellCheck={false}
          placeholder={t('sha256.multi.verifyPlaceholder')}
          className="w-full resize-y rounded-[var(--radius-md)] border p-[var(--space-3)] font-mono text-[var(--text-xs)] leading-relaxed focus-visible:outline-2 focus-visible:outline-offset-2"
          style={{
            backgroundColor: 'var(--color-bg)',
            borderColor: 'var(--color-border)',
            color: 'var(--color-text)',
            outlineColor: 'var(--color-accent)',
          }}
        />

        {batch.pastedChecksums.trim() && (
          <div className="space-y-1 text-[var(--text-xs)]">
            <p style={{ color: 'var(--color-text-muted)' }}>
              {t('sha256.multi.verifyParsed').replace(
                '{count}',
                String(batch.parsedChecksums.entries.length)
              )}
            </p>
            {batch.parsedChecksums.invalidLines > 0 && (
              <p style={{ color: 'var(--color-warning)' }}>
                {t('sha256.multi.verifyInvalidLines').replace(
                  '{count}',
                  String(batch.parsedChecksums.invalidLines)
                )}
              </p>
            )}
            {hasVerifyList && batch.doneCount > 0 && (
              <p role="status" aria-live="polite" className="font-semibold" style={{ color: 'var(--color-text)' }}>
                {t('sha256.multi.verifySummary')
                  .replace('{match}', String(batch.matchSummary.match))
                  .replace('{different}', String(batch.matchSummary.different))
                  .replace('{missing}', String(batch.matchSummary.missing))}
              </p>
            )}
          </div>
        )}

        <div
          role="note"
          className="flex items-start gap-2 rounded-[var(--radius-md)] border px-3 py-2 text-[var(--text-xs)]"
          style={{
            backgroundColor: 'var(--color-accent-soft)',
            borderColor: 'var(--color-border)',
            color: 'var(--color-text)',
          }}
        >
          <ShieldAlert
            size={15}
            className="mt-0.5 shrink-0"
            style={{ color: 'var(--color-accent)' }}
            aria-hidden="true"
          />
          <p className="leading-snug">{t('sha256.trustNote')}</p>
        </div>
      </div>
    </div>
  );
}
