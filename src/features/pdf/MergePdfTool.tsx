import { DownloadButton } from '../../components/DownloadButton';
import { FileDropzone } from '../../components/FileDropzone';
import { ProcessingStatus } from '../../components/ProcessingStatus';
import { ToolLayout } from '../../components/ToolLayout';
import { useI18n } from '../../i18n';
import { formatFileSize } from '../../lib';
import { MergePdfFileList } from './merge/MergePdfFileList';
import { MergePdfFilenameField } from './merge/MergePdfFilenameField';
import { useMergePdfState } from './merge/useMergePdfState';

export interface MergePdfToolProps {
  onBack: () => void;
}

export function MergePdfTool({ onBack }: MergePdfToolProps) {
  const { t } = useI18n();
  const state = useMergePdfState();

  return (
    <ToolLayout
      title={t('mergePdf.title')}
      description={t('mergePdf.description')}
      onBack={onBack}
      backLabel={t('nav.pdf')}
      onReset={state.items.length > 0 || state.resultBlob ? state.handleReset : undefined}
      dropzone={
        <div className="space-y-[var(--space-4)]">
          <FileDropzone
            files={state.items.map((item) => item.file)}
            onFilesChange={state.handleFilesChange}
            accept="application/pdf,.pdf"
            multiple
            disabled={state.isProcessing}
            showFileList={false}
            label={t('mergePdf.dropzone.label')}
            hint={t('mergePdf.dropzone.hint')}
          />

          {state.items.length > 0 && (
            <MergePdfFileList
              items={state.items}
              allPagesKnown={state.allPagesKnown}
              totalSelectedPages={state.totalSelectedPages}
              isProcessing={state.isProcessing}
              dragIndex={state.dragIndex}
              dragOverIndex={state.dragOverIndex}
              onDragStart={state.handleDragStart}
              onDragOver={state.handleDragOver}
              onDrop={state.handleDrop}
              onDragEnd={state.handleDragEnd}
              onMoveItem={state.moveItem}
              onRemoveItem={state.handleRemove}
              onSubmitPassword={state.loadThumbnailForItem}
            />
          )}
        </div>
      }
      settings={
        state.items.length > 0 ? (
          <MergePdfFilenameField
            outputName={state.outputName}
            isProcessing={state.isProcessing}
            onChange={state.setOutputName}
          />
        ) : undefined
      }
      actions={
        state.items.length > 0 ? (
          <button
            type="button"
            onClick={state.handleMerge}
            disabled={state.items.length < 2 || state.isProcessing || state.hasLockedItems}
            className="inline-flex min-h-[44px] w-full items-center justify-center rounded-[var(--radius-md)] px-[var(--space-6)] py-[var(--space-2)] font-medium transition-opacity duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 active:opacity-90 disabled:cursor-not-allowed disabled:opacity-45 sm:w-auto"
            style={{
              backgroundColor: 'var(--color-accent)',
              color: '#ffffff',
              fontSize: 'var(--text-sm)',
              outlineColor: 'var(--color-accent)',
            }}
          >
            {state.isProcessing
              ? t('mergePdf.actionMerging')
              : state.hasLockedItems
                ? t('mergePdf.actionUnlockFirst')
                : state.items.length < 2
                  ? t('mergePdf.actionNeedTwo')
                  : t('mergePdf.actionMerge')}
          </button>
        ) : undefined
      }
      result={
        state.status !== 'idle' || state.resultBlob ? (
          <div className="space-y-[var(--space-4)]">
            <ProcessingStatus state={state.status} progress={state.progress} message={state.statusMessage} />
            {state.resultBlob && state.status === 'success' && (
              <div className="flex flex-col gap-[var(--space-3)] sm:flex-row sm:items-end sm:justify-between">
                <p
                  className="tabular-nums"
                  style={{ color: 'var(--color-text-muted)', fontSize: 'var(--text-sm)' }}
                >
                  {state.downloadFilename} · {state.resultPages}{' '}
                  {state.resultPages === 1 ? t('mergePdf.pageSingular') : t('mergePdf.pagePlural')} ·{' '}
                  {formatFileSize(state.resultBlob.size)}
                </p>
                <DownloadButton
                  blob={state.resultBlob}
                  filename={state.downloadFilename}
                  label={t('mergePdf.downloadPdf')}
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

export default MergePdfTool;
