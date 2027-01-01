import { useState } from 'react';
import { ArrowLeft, ArrowLeftRight, ArrowRight, GripVertical } from 'lucide-react';
import { DownloadButton } from '../../components/DownloadButton';
import { FileDropzone } from '../../components/FileDropzone';
import { PdfPasswordPrompt } from '../../components/PdfPasswordPrompt';
import { ProcessingStatus } from '../../components/ProcessingStatus';
import { ToolEmptyPreview, ToolLayout } from '../../components/ToolLayout';
import { PAGE_THUMBNAIL_GRID_CLASS } from '../../components/toolLayout/layoutClasses';
import { useI18n } from '../../i18n';
import { formatFileSize } from '../../lib';
import type { PdfPageThumbnail } from '../../services/pdfService';
import { usePdfPagesLoader } from './usePdfPagesLoader';

export interface ReorderPdfPagesToolProps {
  onBack: () => void;
}

export function ReorderPdfPagesTool({ onBack }: ReorderPdfPagesToolProps) {
  const { t } = useI18n();
  const [pages, setPages] = useState<PdfPageThumbnail[]>([]);
  const [dragIndex, setDragIndex] = useState<number | null>(null);
  const [dragOverIndex, setDragOverIndex] = useState<number | null>(null);

  const loader = usePdfPagesLoader({
    outputSuffix: 'reordered',
    onLoaded: (thumbs) => {
      setPages(thumbs);
    },
    onCleared: () => {
      setPages([]);
      setDragIndex(null);
      setDragOverIndex(null);
    },
  });

  const movePage = (fromIndex: number, toIndex: number) => {
    if (toIndex < 0 || toIndex >= pages.length || fromIndex === toIndex) return;
    loader.clearResult();
    setPages((prev) => {
      const next = [...prev];
      const [moved] = next.splice(fromIndex, 1);
      next.splice(toIndex, 0, moved);
      return next;
    });
  };

  const reverseOrder = () => {
    if (pages.length < 2) return;
    loader.clearResult();
    setPages((prev) => [...prev].reverse());
  };

  const resetOrder = () => {
    loader.clearResult();
    setPages(loader.originalThumbnails);
  };

  const renderSaveButton = (mobile: boolean) => (
    <button
      type="button"
      onClick={() =>
        void loader.savePages(pages.map((p) => ({ sourcePageNumber: p.pageNumber, rotation: 0 })))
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
      {loader.isProcessing ? t('reorderPdf.actionSaving') : t('reorderPdf.actionSave')}
    </button>
  );

  return (
    <ToolLayout
      title={t('reorderPdf.title')}
      description={t('reorderPdf.description')}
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
            label={loader.file ? t('reorderPdf.dropzone.replace') : t('reorderPdf.dropzone.choose')}
            hint={t('reorderPdf.dropzone.hint')}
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
              note={t('reorderPdf.passwordNote')}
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
              <div className="space-y-[var(--space-2)]">
                <span
                  className="block tabular-nums"
                  style={{ color: 'var(--color-text-muted)', fontSize: 'var(--text-xs)' }}
                >
                  {pages.length}{' '}
                  {t(pages.length === 1 ? 'reorderPdf.pageSingular' : 'reorderPdf.pagePlural')} ·{' '}
                  {t('reorderPdf.dragHint')}
                </span>
                <div className="flex flex-wrap items-center gap-1">
                  <button
                    type="button"
                    onClick={reverseOrder}
                    disabled={loader.isProcessing || pages.length < 2}
                    className="inline-flex min-h-[40px] items-center gap-1.5 rounded-[var(--radius-sm)] border px-2.5 text-[var(--text-xs)] font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 disabled:opacity-40"
                    style={{
                      backgroundColor: 'var(--color-bg)',
                      borderColor: 'var(--color-border)',
                      color: 'var(--color-text)',
                      outlineColor: 'var(--color-accent)',
                    }}
                  >
                    <ArrowLeftRight size={14} strokeWidth={1.75} aria-hidden="true" />
                    <span className="whitespace-nowrap">{t('reorderPdf.reverseOrder')}</span>
                  </button>
                  <button
                    type="button"
                    onClick={resetOrder}
                    disabled={loader.isProcessing}
                    className="inline-flex min-h-[40px] items-center rounded-[var(--radius-sm)] px-2.5 text-[var(--text-xs)] font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 disabled:opacity-40"
                    style={{ color: 'var(--color-accent)', outlineColor: 'var(--color-accent)' }}
                  >
                    <span className="whitespace-nowrap">{t('reorderPdf.resetOrder')}</span>
                  </button>
                </div>
              </div>

              <div
                className="space-y-[var(--space-2)] border-t pt-[var(--space-4)]"
                style={{ borderColor: 'var(--color-border)' }}
              >
                <label
                  htmlFor="reorder-filename"
                  className="block font-medium"
                  style={{ color: 'var(--color-text)', fontSize: 'var(--text-sm)' }}
                >
                  {t('reorderPdf.outputFilenameLabel')}
                </label>
                <div className="flex items-center gap-[var(--space-2)]">
                  <input
                    id="reorder-filename"
                    type="text"
                    value={loader.outputName}
                    onChange={(e) => {
                      loader.setOutputName(e.target.value);
                      loader.clearResult();
                    }}
                    disabled={loader.isProcessing}
                    placeholder="reordered"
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
                    {t(loader.resultPages === 1 ? 'reorderPdf.pageSingular' : 'reorderPdf.pagePlural')} ·{' '}
                    {formatFileSize(loader.downloadBlob.size)}
                  </p>
                  <DownloadButton
                    blob={loader.downloadBlob}
                    filename={loader.downloadName}
                    label={t('reorderPdf.downloadPdf')}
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
            {pages.map((page, index) => {
              const isDragged = dragIndex === index;
              const isDropTarget = dragOverIndex === index && dragIndex !== index;
              return (
                <div
                  key={page.pageNumber}
                  draggable={!loader.isProcessing}
                  onDragStart={() => setDragIndex(index)}
                  onDragOver={(e) => {
                    e.preventDefault();
                    if (dragOverIndex !== index) {
                      setDragOverIndex(index);
                    }
                  }}
                  onDragLeave={() => {
                    if (dragOverIndex === index) {
                      setDragOverIndex(null);
                    }
                  }}
                  onDrop={(e) => {
                    e.preventDefault();
                    if (dragIndex !== null && dragIndex !== index) {
                      movePage(dragIndex, index);
                    }
                    setDragIndex(null);
                    setDragOverIndex(null);
                  }}
                  onDragEnd={() => {
                    setDragIndex(null);
                    setDragOverIndex(null);
                  }}
                  className={`flex min-w-0 flex-col overflow-hidden rounded-[var(--radius-lg)] border transition-opacity duration-150 ${
                    isDragged ? 'opacity-50' : 'opacity-100'
                  }`}
                  style={{
                    backgroundColor: 'var(--color-surface)',
                    borderColor: isDropTarget ? 'var(--color-accent)' : 'var(--color-border)',
                    cursor: loader.isProcessing ? 'default' : 'grab',
                  }}
                >
                  <div
                    className="flex aspect-[3/4] items-center justify-center overflow-hidden p-[var(--space-2)]"
                    style={{ backgroundColor: 'var(--color-bg)' }}
                  >
                    <img
                      src={page.thumbnailUrl}
                      alt={t('reorderPdf.imgAlt')
                        .replace('{current}', String(index + 1))
                        .replace('{original}', String(page.pageNumber))}
                      className="pointer-events-none max-h-full max-w-full rounded-[var(--radius-sm)] object-contain"
                      referrerPolicy="no-referrer"
                    />
                  </div>

                  <div className="flex flex-col gap-1 p-1.5">
                    <div className="flex items-center justify-center gap-1 px-1">
                      <GripVertical
                        size={13}
                        strokeWidth={1.75}
                        style={{ color: 'var(--color-text-muted)' }}
                        aria-hidden="true"
                      />
                      <p
                        className="text-center tabular-nums"
                        style={{ color: 'var(--color-text-muted)', fontSize: 'var(--text-xs)' }}
                      >
                        <span className="font-semibold" style={{ color: 'var(--color-text)' }}>
                          {index + 1}
                        </span>
                        {page.pageNumber !== index + 1 &&
                          t('reorderPdf.wasPage').replace('{original}', String(page.pageNumber))}
                      </p>
                    </div>

                    <div
                      className="grid grid-cols-2 border-t pt-1"
                      style={{ borderColor: 'var(--color-border)' }}
                    >
                      <button
                        type="button"
                        onClick={() => movePage(index, index - 1)}
                        disabled={loader.isProcessing || index === 0}
                        aria-label={t('reorderPdf.moveEarlierAria').replace('{page}', String(index + 1))}
                        className="flex min-h-[44px] min-w-0 items-center justify-center gap-0.5 rounded-[var(--radius-sm)] px-1 text-[11px] font-medium transition-opacity duration-150 focus-visible:outline-2 focus-visible:outline-offset-[-2px] disabled:opacity-30 sm:gap-1 sm:text-[var(--text-xs)]"
                        style={{ color: 'var(--color-text)', outlineColor: 'var(--color-accent)' }}
                      >
                        <ArrowLeft size={14} strokeWidth={1.75} aria-hidden="true" className="shrink-0" />
                        <span className="truncate">{t('reorderPdf.earlier')}</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => movePage(index, index + 1)}
                        disabled={loader.isProcessing || index === pages.length - 1}
                        aria-label={t('reorderPdf.moveLaterAria').replace('{page}', String(index + 1))}
                        className="flex min-h-[44px] min-w-0 items-center justify-center gap-0.5 rounded-[var(--radius-sm)] px-1 text-[11px] font-medium transition-opacity duration-150 focus-visible:outline-2 focus-visible:outline-offset-[-2px] disabled:opacity-30 sm:gap-1 sm:text-[var(--text-xs)]"
                        style={{ color: 'var(--color-text)', outlineColor: 'var(--color-accent)' }}
                      >
                        <span className="truncate">{t('reorderPdf.later')}</span>
                        <ArrowRight size={14} strokeWidth={1.75} aria-hidden="true" className="shrink-0" />
                      </button>
                    </div>
                  </div>
                </div>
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

export default ReorderPdfPagesTool;
