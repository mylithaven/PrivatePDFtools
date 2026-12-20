import { useState } from 'react';
import { ArrowLeftRight } from 'lucide-react';
import { DownloadButton } from '../../components/DownloadButton';
import { FileDropzone } from '../../components/FileDropzone';
import { PdfPasswordPrompt } from '../../components/PdfPasswordPrompt';
import { ProcessingStatus } from '../../components/ProcessingStatus';
import { ToolLayout } from '../../components/ToolLayout';
import { formatFileSize } from '../../lib';
import { usePdfPagesLoader } from './usePdfPagesLoader';

export interface ReversePdfPagesToolProps {
  onBack: () => void;
}

export function ReversePdfPagesTool({ onBack }: ReversePdfPagesToolProps) {
  const [reversed, setReversed] = useState(true);

  const loader = usePdfPagesLoader({
    outputSuffix: 'reversed',
    onLoaded: () => {
      setReversed(true);
    },
    onCleared: () => {
      setReversed(true);
    },
  });

  const displayPages = reversed
    ? [...loader.originalThumbnails].reverse()
    : loader.originalThumbnails;
  const totalPages = loader.originalThumbnails.length;

  return (
    <ToolLayout
      title="Reverse PDF Pages"
      description="Flip a PDF backwards so the last page comes first."
      onBack={onBack}
      backLabel="PDF Tools"
      onReset={loader.file || loader.downloadBlob ? loader.resetAll : undefined}
      dropzone={
        <div className="space-y-[var(--space-4)]">
          <FileDropzone
            files={loader.files}
            onFilesChange={loader.handleFilesChange}
            accept="application/pdf,.pdf"
            multiple={false}
            disabled={loader.isProcessing}
            showFileList={false}
            label={loader.file ? 'Replace PDF file' : 'Choose a PDF file'}
            hint="Tap to browse or drag and drop a single PDF"
          />

          {loader.thumbStatus !== 'idle' && (
            <ProcessingStatus
              state={loader.thumbStatus}
              progress={loader.thumbStatus === 'processing' ? loader.thumbProgress : undefined}
              message={loader.thumbMessage}
            />
          )}

          {loader.file && loader.needsPassword && (
            <PdfPasswordPrompt
              fileName={loader.file.name}
              error={loader.passwordError}
              busy={loader.thumbStatus === 'processing'}
              note="Used only in memory to unlock this file. Unlocked PDF pages are rebuilt from rendered images when saving."
              onSubmit={(pwd) => loader.loadThumbnails(loader.file!, pwd)}
            />
          )}

          {loader.hasLoadedPages && (
            <div className="space-y-[var(--space-3)]">
              <div
                className="flex flex-wrap items-center justify-between gap-[var(--space-2)] rounded-[var(--radius-md)] border p-[var(--space-2)]"
                style={{
                  backgroundColor: 'var(--color-surface)',
                  borderColor: 'var(--color-border)',
                }}
              >
                <span
                  className="px-1.5 tabular-nums"
                  style={{ color: 'var(--color-text-muted)', fontSize: 'var(--text-xs)' }}
                >
                  {totalPages} page{totalPages === 1 ? '' : 's'} ·{' '}
                  {reversed ? `Order: ${totalPages} → 1 (reversed)` : `Order: 1 → ${totalPages} (original)`}
                </span>
                <button
                  type="button"
                  onClick={() => {
                    loader.clearResult();
                    setReversed((r) => !r);
                  }}
                  disabled={loader.isProcessing || totalPages < 2}
                  className="inline-flex min-h-[38px] items-center gap-1.5 rounded-[var(--radius-sm)] px-2.5 text-[var(--text-xs)] font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 disabled:opacity-40"
                  style={{ color: 'var(--color-accent)', outlineColor: 'var(--color-accent)' }}
                >
                  <ArrowLeftRight size={14} strokeWidth={1.75} aria-hidden="true" />
                  <span className="whitespace-nowrap">
                    {reversed ? 'Switch to original order' : 'Flip to reversed order'}
                  </span>
                </button>
              </div>

              <div className="grid grid-cols-1 gap-[var(--space-3)] sm:grid-cols-2 md:grid-cols-3">
                {displayPages.map((page, index) => (
                  <div
                    key={page.pageNumber}
                    className="flex flex-col overflow-hidden rounded-[var(--radius-lg)] border"
                    style={{
                      backgroundColor: 'var(--color-surface)',
                      borderColor: 'var(--color-border)',
                    }}
                  >
                    <div
                      className="flex aspect-[3/4] items-center justify-center overflow-hidden p-[var(--space-3)]"
                      style={{ backgroundColor: 'var(--color-bg)' }}
                    >
                      <img
                        src={page.thumbnailUrl}
                        alt={`New page ${index + 1} (was page ${page.pageNumber})`}
                        className="max-h-full max-w-full rounded-[var(--radius-sm)] object-contain"
                        referrerPolicy="no-referrer"
                      />
                    </div>

                    <div className="p-[var(--space-2)]">
                      <p
                        className="px-1.5 text-center tabular-nums"
                        style={{ color: 'var(--color-text-muted)', fontSize: 'var(--text-xs)' }}
                      >
                        <span className="font-semibold" style={{ color: 'var(--color-text)' }}>
                          New page {index + 1}
                        </span>
                        {page.pageNumber !== index + 1 && <> · was {page.pageNumber}</>}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      }
      settings={
        loader.hasLoadedPages ? (
          <div className="space-y-[var(--space-2)]">
            <label
              htmlFor="reverse-filename"
              className="block font-medium"
              style={{ color: 'var(--color-text)', fontSize: 'var(--text-sm)' }}
            >
              Output filename
            </label>
            <div className="flex items-center gap-[var(--space-2)]">
              <input
                id="reverse-filename"
                type="text"
                value={loader.outputName}
                onChange={(e) => {
                  loader.setOutputName(e.target.value);
                  loader.clearResult();
                }}
                disabled={loader.isProcessing}
                placeholder="reversed"
                className="min-h-[44px] w-full rounded-[var(--radius-md)] border px-[var(--space-3)] text-[var(--text-sm)] focus-visible:outline-2 focus-visible:outline-offset-2 disabled:opacity-60"
                style={{
                  backgroundColor: 'var(--color-bg)',
                  borderColor: 'var(--color-border)',
                  color: 'var(--color-text)',
                  outlineColor: 'var(--color-accent)',
                }}
              />
              <span
                className="shrink-0 font-medium"
                style={{ color: 'var(--color-text-muted)', fontSize: 'var(--text-sm)' }}
              >
                .pdf
              </span>
            </div>
          </div>
        ) : undefined
      }
      actions={
        loader.hasLoadedPages ? (
          <button
            type="button"
            onClick={() =>
              void loader.savePages(
                displayPages.map((p) => ({ sourcePageNumber: p.pageNumber, rotation: 0 }))
              )
            }
            disabled={displayPages.length === 0 || loader.isProcessing}
            className="inline-flex min-h-[44px] w-full items-center justify-center rounded-[var(--radius-md)] px-[var(--space-6)] py-[var(--space-2)] font-medium transition-opacity duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 active:opacity-90 disabled:cursor-not-allowed disabled:opacity-45 sm:w-auto"
            style={{
              backgroundColor: 'var(--color-accent)',
              color: '#ffffff',
              fontSize: 'var(--text-sm)',
              outlineColor: 'var(--color-accent)',
            }}
          >
            {loader.isProcessing
              ? 'Saving…'
              : reversed
                ? 'Reverse & save PDF'
                : 'Save PDF'}
          </button>
        ) : undefined
      }
      result={
        loader.saveStatus !== 'idle' || loader.downloadBlob ? (
          <div className="space-y-[var(--space-4)]">
            <ProcessingStatus
              state={loader.saveStatus}
              progress={loader.saveProgress}
              message={loader.saveMessage}
            />
            {loader.downloadBlob && loader.saveStatus === 'success' && (
              <div className="flex flex-col gap-[var(--space-3)] sm:flex-row sm:items-center sm:justify-between">
                <p
                  className="tabular-nums"
                  style={{ color: 'var(--color-text-muted)', fontSize: 'var(--text-sm)' }}
                >
                  {loader.downloadName} · {loader.resultPages} page{loader.resultPages === 1 ? '' : 's'} ·{' '}
                  {formatFileSize(loader.downloadBlob.size)}
                </p>
                <DownloadButton blob={loader.downloadBlob} filename={loader.downloadName} label="Download PDF" />
              </div>
            )}
          </div>
        ) : undefined
      }
    />
  );
}

export default ReversePdfPagesTool;
