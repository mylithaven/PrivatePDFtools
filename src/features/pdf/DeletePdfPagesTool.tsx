import { useState, type FormEvent } from 'react';
import { RotateCcw, Trash2 } from 'lucide-react';
import { DownloadButton } from '../../components/DownloadButton';
import { FileDropzone } from '../../components/FileDropzone';
import { PdfPasswordPrompt } from '../../components/PdfPasswordPrompt';
import { ProcessingStatus } from '../../components/ProcessingStatus';
import { ToolEmptyPreview, ToolLayout } from '../../components/ToolLayout';
import { PAGE_THUMBNAIL_GRID_CLASS } from '../../components/toolLayout/layoutClasses';
import { useI18n } from '../../i18n';
import { formatFileSize } from '../../lib';
import { parsePageRanges } from '../../services/pdfService';
import { usePdfPagesLoader } from './usePdfPagesLoader';

export interface DeletePdfPagesToolProps {
  onBack: () => void;
}

export function DeletePdfPagesTool({ onBack }: DeletePdfPagesToolProps) {
  const { t } = useI18n();
  const [removedPages, setRemovedPages] = useState<Set<number>>(new Set());
  const [rangeInput, setRangeInput] = useState('');
  const [rangeError, setRangeError] = useState<string | null>(null);

  const loader = usePdfPagesLoader({
    outputSuffix: 'pages-removed',
    onLoaded: () => {
      setRemovedPages(new Set());
      setRangeInput('');
      setRangeError(null);
    },
    onCleared: () => {
      setRemovedPages(new Set());
      setRangeInput('');
      setRangeError(null);
    },
  });

  const totalPages = loader.originalThumbnails.length;
  const keptPages = loader.originalThumbnails.filter((item) => !removedPages.has(item.pageNumber));
  const removedCount = removedPages.size;

  const toggleRemove = (pageNumber: number) => {
    loader.clearResult();
    setRangeError(null);
    setRemovedPages((prev) => {
      const next = new Set(prev);
      if (next.has(pageNumber)) {
        next.delete(pageNumber);
      } else {
        next.add(pageNumber);
      }
      return next;
    });
  };

  const keepAll = () => {
    loader.clearResult();
    setRemovedPages(new Set());
    setRangeInput('');
    setRangeError(null);
  };

  const handleRangeMark = (e: FormEvent) => {
    e.preventDefault();
    if (!totalPages) return;
    setRangeError(null);
    try {
      const groups = parsePageRanges(rangeInput, totalPages);
      const toRemove = new Set(removedPages);
      for (const group of groups) {
        for (const p of group) {
          toRemove.add(p);
        }
      }
      loader.clearResult();
      setRemovedPages(toRemove);
      setRangeInput('');
    } catch (err) {
      setRangeError(err instanceof Error ? err.message : t('deletePdf.invalidRangeError'));
    }
  };

  const canSave = loader.hasLoadedPages && keptPages.length > 0 && !loader.isProcessing;
  const saveLabel = loader.isProcessing
    ? t('deletePdf.actionSaving')
    : (keptPages.length === 1 ? t('deletePdf.actionSaveOne') : t('deletePdf.actionSaveMany')).replace(
        '{count}',
        String(keptPages.length)
      );

  const renderSaveButton = (mobile: boolean) => (
    <button
      type="button"
      onClick={() =>
        void loader.savePages(keptPages.map((p) => ({ sourcePageNumber: p.pageNumber, rotation: 0 })))
      }
      disabled={!canSave}
      className={`min-h-[44px] items-center justify-center rounded-[var(--radius-md)] px-[var(--space-6)] py-[var(--space-2)] font-medium transition-opacity duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 active:opacity-90 disabled:cursor-not-allowed disabled:opacity-45 ${
        mobile ? 'inline-flex w-full sm:w-auto' : 'hidden w-full lg:inline-flex'
      }`}
      style={{
        backgroundColor: 'var(--color-accent)',
        color: '#ffffff',
        fontSize: 'var(--text-sm)',
        outlineColor: 'var(--color-accent)',
      }}
    >
      {saveLabel}
    </button>
  );

  return (
    <ToolLayout
      title={t('deletePdf.title')}
      description={t('deletePdf.description')}
      onBack={onBack}
      backLabel={t('nav.pdf')}
      onReset={loader.file || loader.downloadBlob ? loader.resetAll : undefined}
      railSticky
      rail={
        <div className="space-y-[var(--space-4)]">
          <FileDropzone
            files={loader.files}
            onFilesChange={loader.handleFilesChange}
            accept="application/pdf,.pdf"
            multiple={false}
            disabled={loader.isProcessing}
            showFileList={false}
            label={loader.file ? t('deletePdf.dropzone.replace') : t('deletePdf.dropzone.choose')}
            hint={t('deletePdf.dropzone.hint')}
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
              note={t('deletePdf.passwordNote')}
              onSubmit={(pwd) => loader.loadThumbnails(loader.file!, pwd)}
            />
          )}

          {loader.hasLoadedPages && (
            <div
              className="space-y-[var(--space-4)] rounded-[var(--radius-lg)] border p-[var(--space-4)]"
              style={{
                backgroundColor: 'var(--color-surface)',
                borderColor: 'var(--color-border)',
              }}
            >
              <div className="space-y-[var(--space-3)]">
                <div className="flex flex-wrap items-center justify-between gap-[var(--space-2)]">
                  <span
                    className="tabular-nums"
                    style={{ color: 'var(--color-text-muted)', fontSize: 'var(--text-xs)' }}
                  >
                    <strong style={{ color: 'var(--color-text)' }}>{keptPages.length}</strong>{' '}
                    {t('deletePdf.keptLabel')} ·{' '}
                    <strong style={{ color: removedCount > 0 ? 'var(--color-error)' : 'var(--color-text)' }}>
                      {removedCount}
                    </strong>{' '}
                    {t('deletePdf.markedDeleteLabel')}
                  </span>
                  {removedCount > 0 && (
                    <button
                      type="button"
                      onClick={keepAll}
                      disabled={loader.isProcessing}
                      className="inline-flex min-h-[36px] items-center gap-1.5 rounded-[var(--radius-sm)] px-2.5 text-[var(--text-xs)] font-medium focus-visible:outline-2 focus-visible:outline-offset-2 disabled:opacity-40"
                      style={{ color: 'var(--color-accent)', outlineColor: 'var(--color-accent)' }}
                    >
                      <RotateCcw size={13} strokeWidth={1.75} aria-hidden="true" />
                      <span>{t('deletePdf.keepAllPages')}</span>
                    </button>
                  )}
                </div>

                <form onSubmit={handleRangeMark} className="flex flex-col gap-2 sm:flex-row lg:flex-col">
                  <label htmlFor="delete-range-input" className="sr-only">
                    {t('deletePdf.rangeInputLabel')}
                  </label>
                  <input
                    id="delete-range-input"
                    type="text"
                    value={rangeInput}
                    onChange={(e) => {
                      setRangeInput(e.target.value);
                      setRangeError(null);
                    }}
                    disabled={loader.isProcessing}
                    placeholder={t('deletePdf.rangeInputPlaceholder').replace('{total}', String(totalPages))}
                    className="min-h-[42px] w-full flex-1 rounded-[var(--radius-md)] border px-[var(--space-3)] text-[var(--text-sm)] focus-visible:outline-2 focus-visible:outline-offset-2 disabled:opacity-60"
                    style={{
                      backgroundColor: 'var(--color-bg)',
                      borderColor: rangeError ? 'var(--color-error)' : 'var(--color-border)',
                      color: 'var(--color-text)',
                      outlineColor: 'var(--color-accent)',
                    }}
                  />
                  <button
                    type="submit"
                    disabled={loader.isProcessing || !rangeInput.trim()}
                    className="inline-flex min-h-[42px] shrink-0 items-center justify-center rounded-[var(--radius-md)] border px-[var(--space-4)] text-[var(--text-xs)] font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 disabled:opacity-45"
                    style={{
                      backgroundColor: 'var(--color-bg)',
                      borderColor: 'var(--color-border)',
                      color: 'var(--color-text)',
                      outlineColor: 'var(--color-accent)',
                    }}
                  >
                    {t('deletePdf.markRemoval')}
                  </button>
                </form>

                {rangeError && (
                  <p className="text-[var(--text-xs)]" style={{ color: 'var(--color-error)' }}>
                    {rangeError}
                  </p>
                )}

                {keptPages.length === 0 && (
                  <p className="text-[var(--text-xs)] font-medium" style={{ color: 'var(--color-error)' }}>
                    {t('deletePdf.minOnePageError')}
                  </p>
                )}
              </div>

              <div className="space-y-[var(--space-2)] border-t pt-[var(--space-4)]" style={{ borderColor: 'var(--color-border)' }}>
                <label
                  htmlFor="delete-filename"
                  className="block font-medium"
                  style={{ color: 'var(--color-text)', fontSize: 'var(--text-sm)' }}
                >
                  {t('deletePdf.outputFilenameLabel')}
                </label>
                <div className="flex items-center gap-[var(--space-2)]">
                  <input
                    id="delete-filename"
                    type="text"
                    value={loader.outputName}
                    onChange={(e) => {
                      loader.setOutputName(e.target.value);
                      loader.clearResult();
                    }}
                    disabled={loader.isProcessing}
                    placeholder="pages-removed"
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

              {renderSaveButton(false)}
            </div>
          )}

          {(loader.saveStatus !== 'idle' || loader.downloadBlob) && (
            <div className="space-y-[var(--space-4)]">
              <ProcessingStatus
                state={loader.saveStatus}
                progress={loader.saveProgress}
                message={loader.saveMessage}
              />
              {loader.downloadBlob && loader.saveStatus === 'success' && (
                <div
                  className="flex flex-col gap-[var(--space-3)] rounded-[var(--radius-lg)] border p-[var(--space-4)]"
                  style={{
                    backgroundColor: 'var(--color-surface)',
                    borderColor: 'var(--color-border)',
                  }}
                >
                  <p
                    className="tabular-nums"
                    style={{ color: 'var(--color-text-muted)', fontSize: 'var(--text-sm)' }}
                  >
                    {loader.downloadName} · {loader.resultPages}{' '}
                    {loader.resultPages === 1 ? t('deletePdf.pageSingular') : t('deletePdf.pagePlural')} ·{' '}
                    {formatFileSize(loader.downloadBlob.size)}
                  </p>
                  <DownloadButton
                    blob={loader.downloadBlob}
                    filename={loader.downloadName}
                    label={t('deletePdf.downloadPdf')}
                    editableName
                  />
                </div>
              )}
            </div>
          )}
        </div>
      }
      main={
        loader.hasLoadedPages ? (
          <div className={PAGE_THUMBNAIL_GRID_CLASS}>
            {loader.originalThumbnails.map((thumb) => {
              const isRemoved = removedPages.has(thumb.pageNumber);
              return (
                <button
                  key={thumb.pageNumber}
                  type="button"
                  onClick={() => toggleRemove(thumb.pageNumber)}
                  disabled={loader.isProcessing}
                  aria-pressed={isRemoved}
                  aria-label={
                    isRemoved
                      ? t('deletePdf.ariaRemoved').replace('{page}', String(thumb.pageNumber))
                      : t('deletePdf.ariaKeep').replace('{page}', String(thumb.pageNumber))
                  }
                  className="flex min-w-0 flex-col overflow-hidden rounded-[var(--radius-lg)] border text-left transition-opacity duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 disabled:opacity-60"
                  style={{
                    backgroundColor: 'var(--color-surface)',
                    borderColor: isRemoved ? 'var(--color-error)' : 'var(--color-border)',
                    outlineColor: 'var(--color-accent)',
                  }}
                >
                  <div
                    className="relative flex aspect-[3/4] w-full items-center justify-center overflow-hidden p-[var(--space-2)]"
                    style={{ backgroundColor: 'var(--color-bg)' }}
                  >
                    <img
                      src={thumb.thumbnailUrl}
                      alt={t('deletePdf.pageLabel').replace('{page}', String(thumb.pageNumber))}
                      className={`max-h-full max-w-full rounded-[var(--radius-sm)] object-contain transition-opacity duration-150 ${
                        isRemoved ? 'opacity-30' : 'opacity-100'
                      }`}
                      referrerPolicy="no-referrer"
                    />
                  </div>

                  <div
                    className="flex w-full flex-wrap items-center justify-between gap-1 border-t px-[var(--space-2)] py-[var(--space-2)]"
                    style={{ borderColor: 'var(--color-border)' }}
                  >
                    <span
                      className="tabular-nums font-medium"
                      style={{
                        color: isRemoved ? 'var(--color-text-muted)' : 'var(--color-text)',
                        fontSize: 'var(--text-xs)',
                        textDecoration: isRemoved ? 'line-through' : 'none',
                      }}
                    >
                      {t('deletePdf.pageLabel').replace('{page}', String(thumb.pageNumber))}
                    </span>
                    <span
                      className="inline-flex items-center gap-1 text-[var(--text-xs)] font-medium"
                      style={{
                        color: isRemoved ? 'var(--color-error)' : 'var(--color-text-muted)',
                      }}
                    >
                      {isRemoved ? (
                        <>
                          <RotateCcw size={12} strokeWidth={1.75} aria-hidden="true" />
                          <span>{t('deletePdf.removedUndo')}</span>
                        </>
                      ) : (
                        <>
                          <Trash2 size={12} strokeWidth={1.75} aria-hidden="true" />
                          <span>{t('deletePdf.remove')}</span>
                        </>
                      )}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        ) : (
          <ToolEmptyPreview />
        )
      }
      mobileActions={loader.hasLoadedPages ? renderSaveButton(true) : undefined}
    />
  );
}

export default DeletePdfPagesTool;
