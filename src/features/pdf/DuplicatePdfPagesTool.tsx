import { useRef, useState } from 'react';
import { Copy, RotateCcw, Trash2 } from 'lucide-react';
import { DownloadButton } from '../../components/DownloadButton';
import { FileDropzone } from '../../components/FileDropzone';
import { PdfPasswordPrompt } from '../../components/PdfPasswordPrompt';
import { ProcessingStatus } from '../../components/ProcessingStatus';
import { ToolEmptyPreview, ToolLayout } from '../../components/ToolLayout';
import { PAGE_THUMBNAIL_GRID_CLASS } from '../../components/toolLayout/layoutClasses';
import { useI18n } from '../../i18n';
import { formatFileSize } from '../../lib';
import { usePdfPagesLoader } from './usePdfPagesLoader';

interface DuplicablePage {
  id: string;
  sourcePageNumber: number;
  thumbnailUrl: string;
}

export interface DuplicatePdfPagesToolProps {
  onBack: () => void;
}

export function DuplicatePdfPagesTool({ onBack }: DuplicatePdfPagesToolProps) {
  const { t } = useI18n();
  const [pages, setPages] = useState<DuplicablePage[]>([]);
  const idCounter = useRef(0);

  const loader = usePdfPagesLoader({
    outputSuffix: 'duplicated',
    onLoaded: (thumbs) => {
      setPages(
        thumbs.map((item) => {
          idCounter.current += 1;
          return {
            id: `dup-${idCounter.current}`,
            sourcePageNumber: item.pageNumber,
            thumbnailUrl: item.thumbnailUrl,
          };
        })
      );
    },
    onCleared: () => {
      setPages([]);
    },
  });

  const duplicateAt = (index: number) => {
    loader.clearResult();
    setPages((prev) => {
      const target = prev[index];
      if (!target) return prev;
      idCounter.current += 1;
      const next = [...prev];
      next.splice(index + 1, 0, {
        ...target,
        id: `dup-${idCounter.current}`,
      });
      return next;
    });
  };

  const removeAt = (index: number) => {
    if (pages.length <= 1) return;
    loader.clearResult();
    setPages((prev) => prev.filter((_, i) => i !== index));
  };

  const resetCopies = () => {
    loader.clearResult();
    setPages(
      loader.originalThumbnails.map((item) => {
        idCounter.current += 1;
        return {
          id: `dup-${idCounter.current}`,
          sourcePageNumber: item.pageNumber,
          thumbnailUrl: item.thumbnailUrl,
        };
      })
    );
  };

  const addedCount = Math.max(0, pages.length - loader.originalThumbnails.length);
  const saveLabel = loader.isProcessing
    ? t('duplicatePdf.actionSaving')
    : t(pages.length === 1 ? 'duplicatePdf.actionSaveOne' : 'duplicatePdf.actionSaveMany').replace(
        '{count}',
        String(pages.length)
      );

  const renderSaveButton = (mobile: boolean) => (
    <button
      type="button"
      onClick={() =>
        void loader.savePages(pages.map((p) => ({ sourcePageNumber: p.sourcePageNumber, rotation: 0 })))
      }
      disabled={pages.length === 0 || loader.isProcessing}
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
      title={t('duplicatePdf.title')}
      description={t('duplicatePdf.description')}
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
            label={loader.file ? t('duplicatePdf.dropzone.replace') : t('duplicatePdf.dropzone.choose')}
            hint={t('duplicatePdf.dropzone.hint')}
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
              note={t('duplicatePdf.passwordNote')}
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
              <div className="flex flex-wrap items-center justify-between gap-[var(--space-2)]">
                <span
                  className="tabular-nums"
                  style={{ color: 'var(--color-text-muted)', fontSize: 'var(--text-xs)' }}
                >
                  {pages.length}{' '}
                  {t(pages.length === 1 ? 'duplicatePdf.pageSingular' : 'duplicatePdf.pagePlural')}{' '}
                  {t('duplicatePdf.totalSuffix')}
                  {addedCount > 0
                    ? t('duplicatePdf.addedSuffix').replace('{count}', String(addedCount))
                    : ''}
                </span>
                {pages.length !== loader.originalThumbnails.length && (
                  <button
                    type="button"
                    onClick={resetCopies}
                    disabled={loader.isProcessing}
                    className="inline-flex min-h-[36px] items-center gap-1.5 rounded-[var(--radius-sm)] px-2.5 text-[var(--text-xs)] font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 disabled:opacity-40"
                    style={{ color: 'var(--color-accent)', outlineColor: 'var(--color-accent)' }}
                  >
                    <RotateCcw size={13} strokeWidth={1.75} aria-hidden="true" />
                    <span className="whitespace-nowrap">{t('duplicatePdf.reset')}</span>
                  </button>
                )}
              </div>

              <div className="space-y-[var(--space-2)] border-t pt-[var(--space-4)]" style={{ borderColor: 'var(--color-border)' }}>
                <label
                  htmlFor="duplicate-filename"
                  className="block font-medium"
                  style={{ color: 'var(--color-text)', fontSize: 'var(--text-sm)' }}
                >
                  {t('duplicatePdf.outputFilenameLabel')}
                </label>
                <div className="flex items-center gap-[var(--space-2)]">
                  <input
                    id="duplicate-filename"
                    type="text"
                    value={loader.outputName}
                    onChange={(e) => {
                      loader.setOutputName(e.target.value);
                      loader.clearResult();
                    }}
                    disabled={loader.isProcessing}
                    placeholder="duplicated"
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
                    {t(
                      loader.resultPages === 1
                        ? 'duplicatePdf.pageSingular'
                        : 'duplicatePdf.pagePlural'
                    )}{' '}
                    · {formatFileSize(loader.downloadBlob.size)}
                  </p>
                  <DownloadButton
                    blob={loader.downloadBlob}
                    filename={loader.downloadName}
                    label={t('duplicatePdf.downloadPdf')}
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
            {pages.map((page, index) => (
              <div
                key={page.id}
                className="flex min-w-0 flex-col overflow-hidden rounded-[var(--radius-lg)] border"
                style={{
                  backgroundColor: 'var(--color-surface)',
                  borderColor: 'var(--color-border)',
                }}
              >
                <div
                  className="flex aspect-[3/4] items-center justify-center overflow-hidden p-[var(--space-2)]"
                  style={{ backgroundColor: 'var(--color-bg)' }}
                >
                  <img
                    src={page.thumbnailUrl}
                    alt={t('duplicatePdf.imgAlt')
                      .replace('{current}', String(index + 1))
                      .replace('{original}', String(page.sourcePageNumber))}
                    className="max-h-full max-w-full rounded-[var(--radius-sm)] object-contain"
                    referrerPolicy="no-referrer"
                  />
                </div>

                <div className="flex flex-col gap-1 p-1.5">
                  <p
                    className="px-1 text-center tabular-nums"
                    style={{ color: 'var(--color-text-muted)', fontSize: 'var(--text-xs)' }}
                  >
                    <span className="font-semibold" style={{ color: 'var(--color-text)' }}>
                      {index + 1}
                    </span>
                    {page.sourcePageNumber !== index + 1 &&
                      t('duplicatePdf.copyOf').replace('{original}', String(page.sourcePageNumber))}
                  </p>

                  <div
                    className="grid grid-cols-2 border-t pt-1"
                    style={{ borderColor: 'var(--color-border)' }}
                  >
                    <button
                      type="button"
                      onClick={() => duplicateAt(index)}
                      disabled={loader.isProcessing}
                      aria-label={t('duplicatePdf.copyAria').replace('{page}', String(index + 1))}
                      className="flex min-h-[44px] min-w-0 items-center justify-center gap-0.5 rounded-[var(--radius-sm)] px-1 text-[11px] font-medium transition-opacity duration-150 focus-visible:outline-2 focus-visible:outline-offset-[-2px] disabled:opacity-30 sm:gap-1 sm:text-[var(--text-xs)]"
                      style={{ color: 'var(--color-accent)', outlineColor: 'var(--color-accent)' }}
                    >
                      <Copy size={13} strokeWidth={1.75} aria-hidden="true" className="shrink-0" />
                      <span className="truncate">{t('duplicatePdf.copy')}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => removeAt(index)}
                      disabled={loader.isProcessing || pages.length <= 1}
                      aria-label={t('duplicatePdf.removeAria').replace('{page}', String(index + 1))}
                      className="flex min-h-[44px] min-w-0 items-center justify-center gap-0.5 rounded-[var(--radius-sm)] px-1 text-[11px] font-medium transition-opacity duration-150 focus-visible:outline-2 focus-visible:outline-offset-[-2px] disabled:opacity-30 sm:gap-1 sm:text-[var(--text-xs)]"
                      style={{ color: 'var(--color-error)', outlineColor: 'var(--color-accent)' }}
                    >
                      <Trash2 size={13} strokeWidth={1.75} aria-hidden="true" className="shrink-0" />
                      <span className="truncate">{t('duplicatePdf.remove')}</span>
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <ToolEmptyPreview />
        )
      }
      mobileActions={loader.hasLoadedPages ? renderSaveButton(true) : undefined}
    />
  );
}

export default DuplicatePdfPagesTool;
