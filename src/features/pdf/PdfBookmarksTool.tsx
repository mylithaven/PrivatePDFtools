import { AlertTriangle } from 'lucide-react';
import { DownloadButton } from '../../components/DownloadButton';
import { FileDropzone } from '../../components/FileDropzone';
import { PdfPasswordPrompt } from '../../components/PdfPasswordPrompt';
import { ProcessingStatus } from '../../components/ProcessingStatus';
import { ToolLayout } from '../../components/ToolLayout';
import { useI18n } from '../../i18n';
import { formatFileSize } from '../../lib';
import { buildOutputFilename } from './bookmarks/bookmarksHelpers';
import { EditableBookmarksCard } from './bookmarks/EditableBookmarksCard';
import { ExistingBookmarksCard } from './bookmarks/ExistingBookmarksCard';
import { usePdfBookmarksState } from './bookmarks/usePdfBookmarksState';

export interface PdfBookmarksToolProps {
  onBack: () => void;
}

export function PdfBookmarksTool({ onBack }: PdfBookmarksToolProps) {
  const { t } = useI18n();
  const state = usePdfBookmarksState();

  return (
    <ToolLayout
      title={t('pdfBookmarks.title')}
      description={t('pdfBookmarks.description')}
      onBack={onBack}
      backLabel={t('nav.pdf')}
      onReset={state.file || state.hasLoadedPdf ? state.handleReset : undefined}
      dropzone={
        <div className="space-y-[var(--space-4)]">
          <div
            role="note"
            className="flex items-start gap-2 rounded-[var(--radius-md)] border px-[var(--space-3)] py-[var(--space-2)] text-[var(--text-xs)]"
            style={{
              backgroundColor: 'var(--color-warning-soft)',
              borderColor: 'var(--color-warning)',
              color: 'var(--color-warning)',
            }}
          >
            <AlertTriangle size={15} className="mt-0.5 shrink-0" aria-hidden="true" />
            <span>
              <strong>{t('pdfBookmarks.honestLimitsLead')}</strong>
              {t('pdfBookmarks.honestLimitsBody')}
            </span>
          </div>

          <FileDropzone
            files={state.files}
            onFilesChange={state.handleFilesChange}
            accept="application/pdf,.pdf"
            multiple={false}
            disabled={state.isBusy}
            showFileList={false}
            label={state.file ? state.file.name : t('pdfBookmarks.dropzone.choose')}
            hint={
              state.file
                ? `${formatFileSize(state.file.size)}${
                    state.pageCount
                      ? ` · ${state.pageCount} ${t(state.pageCount === 1 ? 'pdfBookmarks.pageSingular' : 'pdfBookmarks.pagePlural')}`
                      : ''
                  }`
                : t('pdfBookmarks.dropzone.hint')
            }
          />

          {state.needsPassword && state.file && (
            <PdfPasswordPrompt
              fileName={state.file.name}
              error={state.passwordError}
              busy={state.readStatus === 'processing'}
              note={t('pdfBookmarks.passwordNote')}
              onSubmit={(pw) => void state.loadBookmarks(state.file!, pw)}
            />
          )}

          {state.readStatus !== 'idle' && (
            <ProcessingStatus
              state={state.readStatus}
              progress={state.readStatus === 'success' ? 100 : 40}
              message={state.readMessage}
            />
          )}
        </div>
      }
      settings={
        state.hasLoadedPdf && state.pageCount !== null ? (
          <div className="space-y-[var(--space-4)]">
            <ExistingBookmarksCard
              bookmarks={state.existingBookmarks}
              isBusy={state.isBusy}
              onImport={state.handleImportExisting}
            />
            <EditableBookmarksCard
              bookmarks={state.editableBookmarks}
              nonEmptyCount={state.nonEmptyCount}
              pageCount={state.pageCount}
              isBusy={state.isBusy}
              onAddRow={state.handleAddRow}
              onUpdateRow={state.updateRow}
              onMoveRow={state.moveRow}
              onRemoveRow={state.removeRow}
            />
          </div>
        ) : undefined
      }
      actions={
        state.hasLoadedPdf ? (
          <button
            type="button"
            disabled={state.isBusy}
            onClick={() => void state.handleSave()}
            className="inline-flex min-h-[48px] w-full items-center justify-center rounded-[var(--radius-md)] px-5 text-[var(--text-sm)] font-semibold text-white transition-opacity disabled:cursor-not-allowed disabled:opacity-50"
            style={{ backgroundColor: 'var(--color-accent)' }}
          >
            {state.saveStatus === 'processing'
              ? t('pdfBookmarks.actionSaving')
              : state.nonEmptyCount === 0
                ? t('pdfBookmarks.actionSaveRemove')
                : t(state.nonEmptyCount === 1 ? 'pdfBookmarks.actionSaveOne' : 'pdfBookmarks.actionSaveMany').replace(
                    '{count}',
                    String(state.nonEmptyCount)
                  )}
          </button>
        ) : undefined
      }
      result={
        state.saveStatus !== 'idle' || state.savedResult ? (
          <div className="space-y-[var(--space-3)]">
            <ProcessingStatus state={state.saveStatus} progress={state.saveProgress} message={state.saveMessage} />
            {state.savedResult && state.file && state.saveStatus === 'success' && (
              <div className="flex flex-col gap-[var(--space-3)] lg:flex-row lg:items-end lg:justify-between">
                <p className="min-w-0 text-[var(--text-xs)] tabular-nums" style={{ color: 'var(--color-text-muted)' }}>
                  {buildOutputFilename(state.file.name)} · {formatFileSize(state.savedResult.blob.size)} · {state.savedResult.pageCount}{' '}
                  {t(state.savedResult.pageCount === 1 ? 'pdfBookmarks.pageSingular' : 'pdfBookmarks.pagePlural')}
                </p>
                <DownloadButton
                  blob={state.savedResult.blob}
                  filename={buildOutputFilename(state.file.name)}
                  label={t('pdfBookmarks.downloadPdf')}
                  editableName
                />
              </div>
            )}
          </div>
        ) : undefined
      }
      privacyNote={t('pdfBookmarks.privacyNote')}
    />
  );
}

export default PdfBookmarksTool;
