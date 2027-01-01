import { AlertCircle, AlertTriangle, FileText, Info } from 'lucide-react';
import { DownloadButton } from '../../components/DownloadButton';
import { FileDropzone } from '../../components/FileDropzone';
import { PdfPasswordPrompt } from '../../components/PdfPasswordPrompt';
import { ProcessingStatus } from '../../components/ProcessingStatus';
import { ToolEmptyPreview, ToolLayout } from '../../components/ToolLayout';
import { useI18n } from '../../i18n';
import { formatFileSize } from '../../lib';
import { PlacementCanvas } from './sign/PlacementCanvas';
import { SignaturePad } from './sign/SignaturePad';
import { TextDatePanel } from './sign/TextDatePanel';
import { useSignPdfState } from './sign/useSignPdfState';

export interface SignPdfToolProps {
  onBack: () => void;
}

export function SignPdfTool({ onBack }: SignPdfToolProps) {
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
    items,
    setItems,
    currentPageItems,
    selectedId,
    setSelectedId,
    selectedItem,
    padResetCount,
    outputFilename,
    setOutputFilename,
    status,
    progress,
    statusMessage,
    downloadBlob,
    downloadName,
    replacedChars,
    isSaving,
    clearResult,
    loadPage,
    handleFilesChange,
    handlePageChange,
    placeSignature,
    addTextOrDate,
    handleSave,
    handleReset,
  } = useSignPdfState();

  const hasCanvas = Boolean(pageLoading || pagePreview);

  const renderSaveButton = (mobile: boolean) => (
    <button
      type="button"
      onClick={() => void handleSave()}
      disabled={!file || items.length === 0 || isSaving}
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
      {isSaving ? t('signPdf.actionSaving') : t('signPdf.actionSave')}
    </button>
  );

  return (
    <ToolLayout
      title={t('signPdf.title')}
      description={t('signPdf.description')}
      onBack={onBack}
      backLabel={t('nav.pdf')}
      onReset={file || items.length > 0 || downloadBlob ? handleReset : undefined}
      railSticky
      rail={
        <div className="space-y-[var(--space-4)]">
          <div
            role="note"
            className="flex items-start gap-[var(--space-2)] rounded-[var(--radius-md)] border p-[var(--space-3)] text-[var(--text-xs)]"
            style={{
              backgroundColor: 'var(--color-surface)',
              borderColor: 'var(--color-border)',
              color: 'var(--color-text-muted)',
            }}
          >
            <Info
              size={15}
              strokeWidth={1.75}
              className="mt-0.5 shrink-0"
              style={{ color: 'var(--color-accent)' }}
              aria-hidden="true"
            />
            <p className="leading-snug">{t('signPdf.notice')}</p>
          </div>

          <FileDropzone
            files={files}
            onFilesChange={handleFilesChange}
            accept="application/pdf,.pdf"
            multiple={false}
            disabled={isSaving}
            showFileList={false}
            label={file ? t('signPdf.dropzone.replace') : t('signPdf.dropzone.choose')}
            hint={t('signPdf.dropzone.hint')}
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
                      {totalPages}{' '}
                      {totalPages === 1 ? t('signPdf.pageSingular') : t('signPdf.pagePlural')}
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
              note={t('signPdf.passwordNote')}
              onSubmit={(pwd) => void loadPage(file, 1, pwd)}
            />
          )}
        </div>
      }
      railBelow={
        <div className="space-y-[var(--space-4)]">
          <div
            className="space-y-[var(--space-5)] rounded-[var(--radius-lg)] border p-[var(--space-4)]"
            style={{
              backgroundColor: 'var(--color-surface)',
              borderColor: 'var(--color-border)',
            }}
          >
            <SignaturePad
              disabled={isSaving}
              hasDocument={Boolean(pagePreview)}
              currentPage={currentPage}
              totalPages={totalPages}
              resetCount={padResetCount}
              onPlaceSignature={placeSignature}
            />

            <TextDatePanel
              disabled={isSaving}
              hasDocument={Boolean(pagePreview)}
              resetCount={padResetCount}
              onAdd={addTextOrDate}
            />

            <div
              className="space-y-1.5 border-t pt-[var(--space-4)]"
              style={{ borderColor: 'var(--color-border)' }}
            >
              <label
                htmlFor="sign-pdf-filename"
                className="block text-[var(--text-sm)] font-medium"
                style={{ color: 'var(--color-text)' }}
              >
                {t('signPdf.outputFilenameLabel')}
              </label>
              <input
                id="sign-pdf-filename"
                type="text"
                value={outputFilename}
                disabled={isSaving}
                onChange={(e) => {
                  setOutputFilename(e.target.value);
                  clearResult();
                }}
                placeholder="signed-document"
                className="min-h-[42px] w-full rounded-[var(--radius-md)] border px-[var(--space-3)] text-[var(--text-sm)] focus-visible:outline-2 focus-visible:outline-offset-2 disabled:opacity-60"
                style={{
                  backgroundColor: 'var(--color-bg)',
                  borderColor: 'var(--color-border)',
                  color: 'var(--color-text)',
                  outlineColor: 'var(--color-accent)',
                }}
              />
            </div>

            {renderSaveButton(false)}
          </div>

          {(status !== 'idle' || downloadBlob) && (
            <div className="space-y-[var(--space-4)]">
              <ProcessingStatus state={status} progress={progress} message={statusMessage} />
              {replacedChars > 0 && status === 'success' && (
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
                    {(replacedChars === 1
                      ? t('signPdf.unsupportedCharsOne')
                      : t('signPdf.unsupportedCharsMany')
                    ).replace('{count}', String(replacedChars))}
                  </p>
                </div>
              )}
              {downloadBlob && status === 'success' && (
                <div
                  className="flex flex-col gap-[var(--space-3)] rounded-[var(--radius-lg)] border p-[var(--space-4)]"
                  style={{
                    backgroundColor: 'var(--color-surface)',
                    borderColor: 'var(--color-border)',
                  }}
                >
                  <p
                    className="min-w-0 tabular-nums"
                    style={{ color: 'var(--color-text-muted)', fontSize: 'var(--text-sm)' }}
                  >
                    {downloadName} · {formatFileSize(downloadBlob.size)}
                  </p>
                  <DownloadButton
                    blob={downloadBlob}
                    filename={downloadName}
                    label={t('signPdf.downloadPdf')}
                    editableName
                  />
                </div>
              )}
            </div>
          )}
        </div>
      }
      main={
        hasCanvas ? (
          <div
            className="min-w-0 rounded-[var(--radius-lg)] border p-[var(--space-4)] md:p-[var(--space-5)]"
            style={{
              backgroundColor: 'var(--color-surface)',
              borderColor: 'var(--color-border)',
            }}
          >
            <PlacementCanvas
              pageLoading={pageLoading}
              pagePreview={pagePreview}
              currentPage={currentPage}
              totalPages={totalPages}
              items={items}
              currentPageItems={currentPageItems}
              selectedId={selectedId}
              selectedItem={selectedItem}
              outputFilename={outputFilename}
              isSaving={isSaving}
              setItems={setItems}
              setSelectedId={setSelectedId}
              onPageChange={handlePageChange}
              onOutputFilenameChange={setOutputFilename}
              onMutate={clearResult}
              showTopBorder={false}
              showFilename={false}
            />
          </div>
        ) : (
          <ToolEmptyPreview />
        )
      }
      mobileActions={file || items.length > 0 ? renderSaveButton(true) : undefined}
    />
  );
}

export default SignPdfTool;
