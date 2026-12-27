import { useState } from 'react';
import { RotateCcw, RotateCw } from 'lucide-react';
import { DownloadButton } from '../../components/DownloadButton';
import { FileDropzone } from '../../components/FileDropzone';
import { PdfPasswordPrompt } from '../../components/PdfPasswordPrompt';
import { ProcessingStatus } from '../../components/ProcessingStatus';
import { ToolLayout } from '../../components/ToolLayout';
import { useI18n } from '../../i18n';
import { formatFileSize } from '../../lib';
import { usePdfPagesLoader } from './usePdfPagesLoader';

interface RotatablePage {
  sourcePageNumber: number;
  thumbnailUrl: string;
  rotation: number;
}

export interface RotatePdfToolProps {
  onBack: () => void;
}

function normalizeRotation(angle: number): number {
  return ((angle % 360) + 360) % 360;
}

export function RotatePdfTool({ onBack }: RotatePdfToolProps) {
  const { t } = useI18n();
  const [pages, setPages] = useState<RotatablePage[]>([]);

  const loader = usePdfPagesLoader({
    outputSuffix: 'rotated',
    onLoaded: (thumbs) => {
      setPages(
        thumbs.map((t) => ({
          sourcePageNumber: t.pageNumber,
          thumbnailUrl: t.thumbnailUrl,
          rotation: 0,
        }))
      );
    },
    onCleared: () => {
      setPages([]);
    },
  });

  const rotatePage = (pageNumber: number, delta: number) => {
    loader.clearResult();
    setPages((prev) =>
      prev.map((p) =>
        p.sourcePageNumber === pageNumber
          ? { ...p, rotation: normalizeRotation(p.rotation + delta) }
          : p
      )
    );
  };

  const rotateAll = (delta: number) => {
    loader.clearResult();
    setPages((prev) =>
      prev.map((p) => ({ ...p, rotation: normalizeRotation(p.rotation + delta) }))
    );
  };

  const resetRotations = () => {
    loader.clearResult();
    setPages((prev) => prev.map((p) => ({ ...p, rotation: 0 })));
  };

  const rotatedCount = pages.filter((p) => p.rotation !== 0).length;

  return (
    <ToolLayout
      title={t('rotatePdf.title')}
      description={t('rotatePdf.description')}
      onBack={onBack}
      backLabel={t('nav.pdf')}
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
            label={loader.file ? t('rotatePdf.dropzone.replace') : t('rotatePdf.dropzone.choose')}
            hint={t('rotatePdf.dropzone.hint')}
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
              note={t('rotatePdf.passwordNote')}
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
                  {pages.length}{' '}
                  {pages.length === 1 ? t('rotatePdf.pageSingular') : t('rotatePdf.pagePlural')}
                  {rotatedCount > 0
                    ? ` · ${t('rotatePdf.rotatedSuffix').replace('{count}', String(rotatedCount))}`
                    : ''}
                </span>
                <div className="flex flex-wrap items-center gap-1">
                  <button
                    type="button"
                    onClick={() => rotateAll(-90)}
                    disabled={loader.isProcessing}
                    className="inline-flex min-h-[40px] items-center gap-1.5 rounded-[var(--radius-sm)] px-2.5 text-[var(--text-xs)] font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 disabled:opacity-40"
                    style={{ color: 'var(--color-text)', outlineColor: 'var(--color-accent)' }}
                  >
                    <RotateCcw size={14} strokeWidth={1.75} aria-hidden="true" />
                    <span className="whitespace-nowrap">{t('rotatePdf.rotateAllLeft')}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => rotateAll(90)}
                    disabled={loader.isProcessing}
                    className="inline-flex min-h-[40px] items-center gap-1.5 rounded-[var(--radius-sm)] px-2.5 text-[var(--text-xs)] font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 disabled:opacity-40"
                    style={{ color: 'var(--color-text)', outlineColor: 'var(--color-accent)' }}
                  >
                    <RotateCw size={14} strokeWidth={1.75} aria-hidden="true" />
                    <span className="whitespace-nowrap">{t('rotatePdf.rotateAllRight')}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => rotateAll(180)}
                    disabled={loader.isProcessing}
                    className="inline-flex min-h-[40px] items-center rounded-[var(--radius-sm)] px-2.5 text-[var(--text-xs)] font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 disabled:opacity-40"
                    style={{ color: 'var(--color-text)', outlineColor: 'var(--color-accent)' }}
                  >
                    <span className="whitespace-nowrap">{t('rotatePdf.flip180')}</span>
                  </button>
                  {rotatedCount > 0 && (
                    <button
                      type="button"
                      onClick={resetRotations}
                      disabled={loader.isProcessing}
                      className="inline-flex min-h-[40px] items-center rounded-[var(--radius-sm)] px-2.5 text-[var(--text-xs)] font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 disabled:opacity-40"
                      style={{ color: 'var(--color-accent)', outlineColor: 'var(--color-accent)' }}
                    >
                      <span className="whitespace-nowrap">{t('rotatePdf.resetRotations')}</span>
                    </button>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 gap-[var(--space-3)] sm:grid-cols-2 md:grid-cols-3">
                {pages.map((page) => (
                  <div
                    key={page.sourcePageNumber}
                    className="flex flex-col overflow-hidden rounded-[var(--radius-lg)] border"
                    style={{
                      backgroundColor: 'var(--color-surface)',
                      borderColor: page.rotation !== 0 ? 'var(--color-accent)' : 'var(--color-border)',
                    }}
                  >
                    <div
                      className="flex aspect-[3/4] items-center justify-center overflow-hidden p-[var(--space-3)]"
                      style={{ backgroundColor: 'var(--color-bg)' }}
                    >
                      <img
                        src={page.thumbnailUrl}
                        alt={t('rotatePdf.pageLabel').replace('{page}', String(page.sourcePageNumber))}
                        className="max-h-full max-w-full rounded-[var(--radius-sm)] object-contain transition-transform duration-150 ease-out"
                        style={{ transform: `rotate(${page.rotation}deg)` }}
                        referrerPolicy="no-referrer"
                      />
                    </div>

                    <div className="flex flex-col gap-1 p-[var(--space-2)]">
                      <p
                        className="px-1.5 text-center tabular-nums"
                        style={{ color: 'var(--color-text-muted)', fontSize: 'var(--text-xs)' }}
                      >
                        <span className="font-semibold" style={{ color: 'var(--color-text)' }}>
                          {t('rotatePdf.pageLabel').replace('{page}', String(page.sourcePageNumber))}
                        </span>
                        {page.rotation !== 0 && <> · {page.rotation}°</>}
                      </p>

                      <div
                        className="grid grid-cols-3 border-t pt-1"
                        style={{ borderColor: 'var(--color-border)' }}
                      >
                        <button
                          type="button"
                          onClick={() => rotatePage(page.sourcePageNumber, -90)}
                          disabled={loader.isProcessing}
                          aria-label={t('rotatePdf.rotateLeftAria').replace(
                            '{page}',
                            String(page.sourcePageNumber)
                          )}
                          className="flex min-h-[44px] items-center justify-center gap-1 rounded-[var(--radius-sm)] text-[var(--text-xs)] font-medium transition-opacity duration-150 focus-visible:outline-2 focus-visible:outline-offset-[-2px] disabled:opacity-30"
                          style={{ color: 'var(--color-text)', outlineColor: 'var(--color-accent)' }}
                        >
                          <RotateCcw size={15} strokeWidth={1.75} aria-hidden="true" />
                          <span>{t('rotatePdf.left')}</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => rotatePage(page.sourcePageNumber, 180)}
                          disabled={loader.isProcessing}
                          aria-label={t('rotatePdf.rotate180Aria').replace(
                            '{page}',
                            String(page.sourcePageNumber)
                          )}
                          className="flex min-h-[44px] items-center justify-center rounded-[var(--radius-sm)] text-[var(--text-xs)] font-medium transition-opacity duration-150 focus-visible:outline-2 focus-visible:outline-offset-[-2px] disabled:opacity-30"
                          style={{ color: 'var(--color-text-muted)', outlineColor: 'var(--color-accent)' }}
                        >
                          180°
                        </button>
                        <button
                          type="button"
                          onClick={() => rotatePage(page.sourcePageNumber, 90)}
                          disabled={loader.isProcessing}
                          aria-label={t('rotatePdf.rotateRightAria').replace(
                            '{page}',
                            String(page.sourcePageNumber)
                          )}
                          className="flex min-h-[44px] items-center justify-center gap-1 rounded-[var(--radius-sm)] text-[var(--text-xs)] font-medium transition-opacity duration-150 focus-visible:outline-2 focus-visible:outline-offset-[-2px] disabled:opacity-30"
                          style={{ color: 'var(--color-text)', outlineColor: 'var(--color-accent)' }}
                        >
                          <span>{t('rotatePdf.right')}</span>
                          <RotateCw size={15} strokeWidth={1.75} aria-hidden="true" />
                        </button>
                      </div>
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
              htmlFor="rotate-filename"
              className="block font-medium"
              style={{ color: 'var(--color-text)', fontSize: 'var(--text-sm)' }}
            >
              {t('rotatePdf.outputFilenameLabel')}
            </label>
            <div className="flex items-center gap-[var(--space-2)]">
              <input
                id="rotate-filename"
                type="text"
                value={loader.outputName}
                onChange={(e) => {
                  loader.setOutputName(e.target.value);
                  loader.clearResult();
                }}
                disabled={loader.isProcessing}
                placeholder="rotated"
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
                pages.map((p) => ({ sourcePageNumber: p.sourcePageNumber, rotation: p.rotation }))
              )
            }
            disabled={pages.length === 0 || loader.isProcessing}
            className="inline-flex min-h-[44px] w-full items-center justify-center rounded-[var(--radius-md)] px-[var(--space-6)] py-[var(--space-2)] font-medium transition-opacity duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 active:opacity-90 disabled:cursor-not-allowed disabled:opacity-45 sm:w-auto"
            style={{
              backgroundColor: 'var(--color-accent)',
              color: '#ffffff',
              fontSize: 'var(--text-sm)',
              outlineColor: 'var(--color-accent)',
            }}
          >
            {loader.isProcessing ? t('rotatePdf.actionSaving') : t('rotatePdf.actionSave')}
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
                  {loader.downloadName} · {loader.resultPages}{' '}
                  {loader.resultPages === 1 ? t('rotatePdf.pageSingular') : t('rotatePdf.pagePlural')} ·{' '}
                  {formatFileSize(loader.downloadBlob.size)}
                </p>
                <DownloadButton
                  blob={loader.downloadBlob}
                  filename={loader.downloadName}
                  label={t('rotatePdf.downloadPdf')}
                />
              </div>
            )}
          </div>
        ) : undefined
      }
    />
  );
}

export default RotatePdfTool;
