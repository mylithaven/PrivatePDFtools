import { AlertTriangle, Info } from 'lucide-react';
import { BatchDownloadControls } from '../../components/BatchDownloadControls';
import { FileDropzone } from '../../components/FileDropzone';
import { ProcessingStatus } from '../../components/ProcessingStatus';
import { ToolLayout } from '../../components/ToolLayout';
import { useI18n } from '../../i18n';
import { formatFileSize } from '../../lib';
import { REMOVE_BG_MAX_DIMENSION } from '../../services/removeBgService';
import {
  REMOVE_BG_BATCH_LIMIT,
  REMOVE_BG_ZIP_NAME,
} from './removeBg/removeBgBatchHelpers';
import { RemoveBgFileList } from './removeBg/RemoveBgFileList';
import { RemoveBgModelCard } from './removeBg/RemoveBgModelCard';
import { RemoveBgPreview } from './removeBg/RemoveBgPreview';
import { useRemoveBgState } from './removeBg/useRemoveBgState';

export interface ImageRemoveBgToolProps {
  onBack: () => void;
}

export function ImageRemoveBgTool({ onBack }: ImageRemoveBgToolProps) {
  const { t } = useI18n();
  const state = useRemoveBgState();
  const totalBytes = state.downloadItems.reduce((sum, item) => sum + item.blob.size, 0);
  const singleItem = state.items.length === 1 ? state.items[0] : null;
  const showResult = state.status !== 'idle' || state.downloadItems.length > 0;

  const actionLabel = state.isProcessing
    ? t('removeBg.actionRemoving')
    : !state.modelReady
      ? t('removeBg.downloadModelFirst')
      : state.items.length > 1
        ? t('removeBg.actionRemoveMany').replace('{count}', String(state.items.length))
        : t('removeBg.actionRemoveLabel');

  return (
    <ToolLayout
      title={t('removeBg.screenTitle')}
      description={t('removeBg.screenDescription')}
      onBack={onBack}
      backLabel={t('nav.image')}
      onReset={state.items.length > 0 || showResult ? state.handleReset : undefined}
      dropzone={
        <div className="space-y-[var(--space-4)]">
          <RemoveBgModelCard
            modelReady={state.modelReady}
            checkingCache={state.checkingCache}
            cacheAvailable={state.cacheAvailable}
            preferredDevice={state.preferredDevice}
            estimatedBytes={state.estimatedBytes}
            downloadingModel={state.downloadingModel}
            downloadProgress={state.downloadProgress}
            downloadError={state.downloadError}
            onDownloadModel={state.handleDownloadModel}
            onCancelDownload={state.handleCancelDownload}
            onResetModel={state.handleResetModel}
          />

          <div
            className="flex items-start gap-[var(--space-2)] rounded-[var(--radius-md)] border p-[var(--space-3)] text-[var(--text-xs)]"
            style={{
              backgroundColor: 'var(--color-surface)',
              borderColor: 'var(--color-border)',
              color: 'var(--color-text-muted)',
            }}
          >
            <Info size={15} strokeWidth={1.75} className="mt-0.5 shrink-0" aria-hidden="true" />
            <p className="leading-snug">
              <strong style={{ color: 'var(--color-text)' }}>
                {t('removeBg.portraitScopeTitle')}
              </strong>{' '}
              {t('removeBg.portraitScopeBody').replace('{maxPx}', String(REMOVE_BG_MAX_DIMENSION))}
            </p>
          </div>

          <div
            className="flex items-start gap-[var(--space-2)] rounded-[var(--radius-md)] border p-[var(--space-3)] text-[var(--text-xs)]"
            style={{
              backgroundColor: 'var(--color-warning-soft)',
              borderColor: 'var(--color-warning)',
              color: 'var(--color-warning)',
            }}
          >
            <AlertTriangle size={15} strokeWidth={1.75} className="mt-0.5 shrink-0" aria-hidden="true" />
            <p className="leading-snug">{t('removeBg.phoneSlowWarning')}</p>
          </div>

          <FileDropzone
            files={state.files}
            onFilesChange={state.handleFilesChange}
            accept="image/*"
            multiple
            disabled={state.isProcessing || state.items.length >= REMOVE_BG_BATCH_LIMIT}
            showFileList={false}
            label={
              state.items.length > 0
                ? t('removeBg.dropzone.addMore')
                : t('removeBg.dropzone.chooseMany').replace('{max}', String(REMOVE_BG_BATCH_LIMIT))
            }
            hint={t('removeBg.dropzone.hintMany').replace('{max}', String(REMOVE_BG_BATCH_LIMIT))}
          />

          {state.skippedOverLimit > 0 && (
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
                {t('removeBg.batchLimitNotice')
                  .replace('{max}', String(REMOVE_BG_BATCH_LIMIT))
                  .replace('{skipped}', String(state.skippedOverLimit))}
              </p>
            </div>
          )}

          <RemoveBgFileList
            items={state.items}
            disabled={state.isProcessing}
            showPerFileDownload={state.status === 'success' && state.downloadItems.length > 1}
            onRemove={state.handleRemove}
          />

          {state.items.length > 0 && (
            <p className="text-[var(--text-xs)]" style={{ color: 'var(--color-text-muted)' }}>
              {t('removeBg.outputFilenameHint').replace('{maxPx}', String(REMOVE_BG_MAX_DIMENSION))}
            </p>
          )}
        </div>
      }
      actions={
        state.items.length > 0 ? (
          <>
            <button
              type="button"
              disabled={state.isProcessing || !state.modelReady}
              onClick={() => void state.handleRun()}
              className="inline-flex min-h-[44px] w-full items-center justify-center rounded-[var(--radius-md)] px-[var(--space-6)] py-[var(--space-2)] font-medium transition-opacity duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 active:opacity-90 disabled:cursor-not-allowed disabled:opacity-45 sm:w-auto"
              style={{
                backgroundColor: 'var(--color-accent)',
                color: '#ffffff',
                fontSize: 'var(--text-sm)',
                outlineColor: 'var(--color-accent)',
              }}
            >
              {actionLabel}
            </button>
            {state.isProcessing && (
              <button
                type="button"
                onClick={state.handleCancelRun}
                className="inline-flex min-h-[44px] w-full items-center justify-center rounded-[var(--radius-md)] border px-[var(--space-4)] font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 sm:w-auto"
                style={{
                  backgroundColor: 'var(--color-surface)',
                  borderColor: 'var(--color-border)',
                  color: 'var(--color-text)',
                  fontSize: 'var(--text-sm)',
                  outlineColor: 'var(--color-accent)',
                }}
              >
                {t('removeBg.cancel')}
              </button>
            )}
          </>
        ) : undefined
      }
      result={
        showResult ? (
          <div className="space-y-[var(--space-4)]">
            <ProcessingStatus
              state={state.status}
              progress={state.progress}
              message={state.statusMessage}
            />

            {singleItem && state.singleResult && (
              <RemoveBgPreview
                inputPreviewUrl={singleItem.inputPreviewUrl}
                result={state.singleResult}
                originalFileName={singleItem.file.name}
              />
            )}

            {state.status === 'success' && state.downloadItems.length > 1 && (
              <div className="space-y-[var(--space-4)]">
                <p
                  className="tabular-nums"
                  style={{ color: 'var(--color-text-muted)', fontSize: 'var(--text-sm)' }}
                >
                  {state.downloadItems.length} {t('removeBg.batchFilesLabel')} ·{' '}
                  {formatFileSize(totalBytes)}
                  {state.zipBlob ? ` · ZIP ${formatFileSize(state.zipBlob.size)}` : ''}
                </p>
                <BatchDownloadControls
                  items={state.downloadItems}
                  zipBlob={state.zipBlob}
                  zipFilename={REMOVE_BG_ZIP_NAME}
                  downloadMode={state.downloadMode}
                  onDownloadModeChange={state.handleDownloadModeChange}
                  onDownloadAllSeparately={state.handleDownloadAllSeparately}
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

export default ImageRemoveBgTool;
