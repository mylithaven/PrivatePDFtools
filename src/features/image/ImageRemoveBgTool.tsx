import { FileDropzone } from '../../components/FileDropzone';
import { ProcessingStatus } from '../../components/ProcessingStatus';
import { ToolLayout } from '../../components/ToolLayout';
import { useI18n } from '../../i18n';
import { RemoveBgModelCard } from './removeBg/RemoveBgModelCard';
import { RemoveBgPreview } from './removeBg/RemoveBgPreview';
import { useRemoveBgState } from './removeBg/useRemoveBgState';

export interface ImageRemoveBgToolProps {
  onBack: () => void;
}

export function ImageRemoveBgTool({ onBack }: ImageRemoveBgToolProps) {
  const { t } = useI18n();
  const {
    preferredDevice,
    estimatedBytes,
    cacheAvailable,
    modelReady,
    checkingCache,
    downloadingModel,
    downloadProgress,
    downloadError,
    files,
    inputPreviewUrl,
    status,
    progress,
    statusMessage,
    result,
    file,
    isProcessing,
    handleFilesChange,
    handleDownloadModel,
    handleCancelDownload,
    handleResetModel,
    handleRun,
    clearResult,
  } = useRemoveBgState();

  return (
    <ToolLayout
      title={t('removeBg.screenTitle')}
      description={t('removeBg.screenDescription')}
      onBack={onBack}
      dropzone={
        <div className="space-y-[var(--space-6)]">
          <RemoveBgModelCard
            modelReady={modelReady}
            checkingCache={checkingCache}
            cacheAvailable={cacheAvailable}
            preferredDevice={preferredDevice}
            estimatedBytes={estimatedBytes}
            downloadingModel={downloadingModel}
            downloadProgress={downloadProgress}
            downloadError={downloadError}
            onDownloadModel={handleDownloadModel}
            onCancelDownload={handleCancelDownload}
            onResetModel={handleResetModel}
          />

          <FileDropzone
            files={files}
            onFilesChange={handleFilesChange}
            accept="image/*"
            multiple={false}
          />
        </div>
      }
      actions={
        file ? (
          <button
            type="button"
            disabled={isProcessing || !modelReady}
            onClick={() => void handleRun()}
            className="inline-flex min-h-[44px] w-full items-center justify-center rounded-[var(--radius-md)] px-[var(--space-6)] py-[var(--space-2)] font-medium transition-opacity duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 active:opacity-90 disabled:cursor-not-allowed disabled:opacity-45 sm:w-auto"
            style={{
              backgroundColor: 'var(--color-accent)',
              color: '#ffffff',
              fontSize: 'var(--text-sm)',
              outlineColor: 'var(--color-accent)',
            }}
          >
            {isProcessing
              ? t('removeBg.actionRemoving')
              : modelReady
                ? t('removeBg.actionRemoveLabel')
                : t('removeBg.downloadModelFirst')}
          </button>
        ) : undefined
      }
      result={
        status !== 'idle' || result ? (
          <div className="space-y-[var(--space-4)]">
            <ProcessingStatus state={status} progress={progress} message={statusMessage} />
            <RemoveBgPreview
              inputPreviewUrl={inputPreviewUrl}
              result={result}
              originalFileName={file?.name ?? 'image.png'}
            />
          </div>
        ) : undefined
      }
    />
  );
}

export default ImageRemoveBgTool;
