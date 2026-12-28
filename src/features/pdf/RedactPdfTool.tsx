import { AlertCircle, AlertTriangle, FileText } from 'lucide-react';
import { DownloadButton } from '../../components/DownloadButton';
import { FileDropzone } from '../../components/FileDropzone';
import { PdfPasswordPrompt } from '../../components/PdfPasswordPrompt';
import { ProcessingStatus } from '../../components/ProcessingStatus';
import { ToolLayout } from '../../components/ToolLayout';
import { useI18n } from '../../i18n';
import { formatFileSize } from '../../lib';
import { DpiSelector } from './redact/DpiSelector';
import { RedactCanvas } from './redact/RedactCanvas';
import { RedactionList } from './redact/RedactionList';
import { useRedactPdfState } from './redact/useRedactPdfState';

export interface RedactPdfToolProps {
  onBack: () => void;
}

export function RedactPdfTool({ onBack }: RedactPdfToolProps) {
  const { t } = useI18n();
  const {
    files,
    file,
    needsPassword,
    passwordError,
    metaError,
    currentPage,
    totalPages,
    pagePreview,
    pageLoading,
    boxes,
    currentPageBoxes,
    pageSummaries,
    selectedBoxId,
    setSelectedBoxId,
    dpi,
    outputFilename,
    status,
    progress,
    statusMessage,
    result,
    isProcessing,
    loadPage,
    handleFilesChange,
    handlePageChange,
    addRedactionBox,
    moveBox,
    undoLastBoxOnPage,
    removeSelectedBox,
    clearCurrentPageBoxes,
    updateDpi,
    updateOutputFilename,
    handleExport,
    handleReset,
  } = useRedactPdfState();

  return (
    <ToolLayout
      title={t('redactPdf.title')}
      description={t('redactPdf.description')}
      onBack={onBack}
      backLabel={t('nav.pdf')}
      onReset={file || boxes.length > 0 || result ? handleReset : undefined}
      dropzone={
        <div className="space-y-[var(--space-4)]">
          <div
            role="alert"
            className="flex items-start gap-[var(--space-2)] rounded-[var(--radius-md)] border p-[var(--space-3)] text-[var(--text-xs)]"
            style={{
              backgroundColor: 'var(--color-warning-soft)',
              borderColor: 'var(--color-warning)',
              color: 'var(--color-warning)',
            }}
          >
            <AlertTriangle size={16} strokeWidth={1.75} className="mt-0.5 shrink-0" aria-hidden="true" />
            <p className="leading-snug">
              <strong>{t('redactPdf.warningStrong')}</strong> {t('redactPdf.warningBody')}
            </p>
          </div>

          <FileDropzone
            files={files}
            onFilesChange={handleFilesChange}
            accept="application/pdf,.pdf"
            multiple={false}
            disabled={isProcessing}
            showFileList={false}
            label={file ? t('redactPdf.dropzone.replace') : t('redactPdf.dropzone.choose')}
            hint={t('redactPdf.dropzone.hint')}
          />

          {file && (
            <div
              className="flex items-center gap-[var(--space-3)] rounded-[var(--radius-lg)] border p-[var(--space-3)]"
              style={{
                backgroundColor: 'var(--color-surface)',
                borderColor: 'var(--color-border)',
              }}
            >
              <div
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[var(--radius-sm)] border"
                style={{
                  backgroundColor: 'var(--color-bg)',
                  borderColor: 'var(--color-border)',
                }}
              >
                {metaError ? (
                  <AlertCircle
                    size={18}
                    strokeWidth={1.75}
                    style={{ color: 'var(--color-error)' }}
                    aria-hidden="true"
                  />
                ) : (
                  <FileText
                    size={18}
                    strokeWidth={1.75}
                    style={{ color: 'var(--color-text-muted)' }}
                    aria-hidden="true"
                  />
                )}
              </div>
              <div className="min-w-0 flex-1">
                <p
                  className="truncate font-medium"
                  style={{ color: 'var(--color-text)', fontSize: 'var(--text-sm)' }}
                >
                  {file.name}
                </p>
                <p
                  className="mt-0.5 tabular-nums"
                  style={{ color: 'var(--color-text-muted)', fontSize: 'var(--text-xs)' }}
                >
                  {formatFileSize(file.size)}
                  {totalPages > 0 && (
                    <>
                      {' · '}
                      {(totalPages === 1
                        ? t('redactPdf.pageCountOne')
                        : t('redactPdf.pageCountMany')
                      ).replace('{count}', String(totalPages))}
                    </>
                  )}
                </p>
                {metaError && (
                  <p className="mt-1 text-[var(--text-xs)]" style={{ color: 'var(--color-error)' }}>
                    {metaError}
                  </p>
                )}
              </div>
            </div>
          )}

          {file && needsPassword && (
            <PdfPasswordPrompt
              error={passwordError}
              busy={pageLoading}
              note={t('redactPdf.passwordNote')}
              onSubmit={(pwd) => void loadPage(file, 1, pwd)}
            />
          )}
        </div>
      }
      settings={
        pageLoading || pagePreview ? (
          <div className="space-y-[var(--space-5)]">
            <RedactCanvas
              currentPage={currentPage}
              totalPages={totalPages}
              pagePreview={pagePreview}
              pageLoading={pageLoading}
              isProcessing={isProcessing}
              currentPageBoxes={currentPageBoxes}
              selectedBoxId={selectedBoxId}
              onSelectBox={setSelectedBoxId}
              onAddBox={addRedactionBox}
              onMoveBox={moveBox}
              onUndoBox={undoLastBoxOnPage}
              onRemoveSelected={removeSelectedBox}
              onClearPage={clearCurrentPageBoxes}
              onPageChange={handlePageChange}
            />

            <RedactionList
              pageSummaries={pageSummaries}
              currentPage={currentPage}
              onSelectPage={handlePageChange}
            />

            {/* DPI & filename */}
            <div
              className="grid grid-cols-1 gap-[var(--space-4)] border-t pt-[var(--space-4)] sm:grid-cols-2"
              style={{ borderColor: 'var(--color-border)' }}
            >
              <DpiSelector dpi={dpi} disabled={isProcessing} onDpiChange={updateDpi} />

              <div className="space-y-1.5">
                <label
                  htmlFor="redact-pdf-filename"
                  className="block text-[var(--text-sm)] font-medium"
                  style={{ color: 'var(--color-text)' }}
                >
                  {t('redactPdf.outputFilenameLabel')}
                </label>
                <input
                  id="redact-pdf-filename"
                  type="text"
                  value={outputFilename}
                  disabled={isProcessing}
                  onChange={(e) => updateOutputFilename(e.target.value)}
                  placeholder={t('redactPdf.outputFilenamePlaceholder')}
                  className="min-h-[42px] w-full rounded-[var(--radius-md)] border px-[var(--space-3)] text-[var(--text-sm)] focus-visible:outline-2 focus-visible:outline-offset-2 disabled:opacity-60"
                  style={{
                    backgroundColor: 'var(--color-bg)',
                    borderColor: 'var(--color-border)',
                    color: 'var(--color-text)',
                    outlineColor: 'var(--color-accent)',
                  }}
                />
              </div>
            </div>
          </div>
        ) : undefined
      }
      actions={
        <button
          type="button"
          onClick={() => void handleExport()}
          disabled={!file || boxes.length === 0 || isProcessing}
          className="inline-flex min-h-[44px] w-full items-center justify-center rounded-[var(--radius-md)] px-[var(--space-6)] py-[var(--space-2)] font-medium transition-opacity duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 active:opacity-90 disabled:cursor-not-allowed disabled:opacity-45 sm:w-auto"
          style={{
            backgroundColor: 'var(--color-accent)',
            color: '#ffffff',
            fontSize: 'var(--text-sm)',
            outlineColor: 'var(--color-accent)',
          }}
        >
          {isProcessing ? t('redactPdf.exportBusy') : t('redactPdf.exportIdle')}
        </button>
      }
      result={
        status !== 'idle' || result ? (
          <div className="space-y-[var(--space-4)]">
            <ProcessingStatus state={status} progress={progress} message={statusMessage} />
            {result && status === 'success' && (
              <div className="flex flex-col gap-[var(--space-3)] lg:flex-row lg:items-end lg:justify-between">
                <div className="min-w-0 space-y-0.5">
                  <p
                    className="tabular-nums"
                    style={{ color: 'var(--color-text-muted)', fontSize: 'var(--text-sm)' }}
                  >
                    {result.name} · {formatFileSize(result.blob.size)}
                  </p>
                  <p
                    className="tabular-nums"
                    style={{ color: 'var(--color-text-muted)', fontSize: 'var(--text-xs)' }}
                  >
                    {(result.redactedPageCount === 1
                      ? t('redactPdf.summaryPagesWithBoxes')
                      : t('redactPdf.summaryPagesWithBoxesPlural')
                    ).replace('{count}', String(result.redactedPageCount))}{' '}
                    ·{' '}
                    {(result.pageCount === 1
                      ? t('redactPdf.summaryTotalFlattened')
                      : t('redactPdf.summaryTotalFlattenedPlural')
                    ).replace('{count}', String(result.pageCount))}
                    {result.flattenedPageCount > 0 && ` ${t('redactPdf.summaryRemovedExtras')}`}
                  </p>
                </div>
                <DownloadButton
                  blob={result.blob}
                  filename={result.name}
                  label={t('redactPdf.download')}
                  editableName
                />
              </div>
            )}
          </div>
        ) : undefined
      }
    />
  );
}

export default RedactPdfTool;
