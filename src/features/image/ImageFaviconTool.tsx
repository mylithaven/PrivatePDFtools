import { AlertCircle, Loader2 } from 'lucide-react';
import { FileDropzone } from '../../components/FileDropzone';
import { ProcessingStatus } from '../../components/ProcessingStatus';
import { ToolEmptyPreview, ToolLayout } from '../../components/ToolLayout';
import { useI18n } from '../../i18n';
import { FaviconOptionsPanel } from './favicon/FaviconOptionsPanel';
import { FaviconPreviewPanel } from './favicon/FaviconPreviewPanel';
import { FaviconResultsPanel } from './favicon/FaviconResultsPanel';
import { useFaviconToolState } from './favicon/useFaviconToolState';

export interface ImageFaviconToolProps {
  onBack: () => void;
}

export function ImageFaviconTool({ onBack }: ImageFaviconToolProps) {
  const { t } = useI18n();
  const state = useFaviconToolState();

  const renderGenerateButton = (className: string) => (
    <button
      type="button"
      onClick={() => void state.handleGenerate()}
      disabled={state.isProcessing}
      className={className}
      style={{
        backgroundColor: 'var(--color-accent)',
        fontSize: 'var(--text-sm)',
      }}
    >
      {state.isProcessing ? (
        <>
          <Loader2 size={18} className="animate-spin shrink-0" aria-hidden="true" />
          <span>{t('favicon.actionGenerating')}</span>
        </>
      ) : (
        <span>{t('favicon.actionGenerate')}</span>
      )}
    </button>
  );

  return (
    <ToolLayout
      title={t('favicon.title')}
      description={t('favicon.description')}
      onBack={onBack}
      backLabel={t('nav.image')}
      onReset={state.files.length > 0 || state.packResult ? state.handleReset : undefined}
      railSticky
      rail={
        <div className="space-y-[var(--space-4)]">
          <FileDropzone
            files={state.files}
            onFilesChange={state.handleFilesChange}
            accept="image/png,image/jpeg,image/webp,image/svg+xml,.png,.jpg,.jpeg,.webp,.svg"
            multiple={false}
            disabled={state.isProcessing}
            label={t('favicon.dropzone.label')}
            hint={t('favicon.dropzone.hint')}
            showFileList={true}
          />

          {state.loading && (
            <div
              className="flex items-center gap-[var(--space-2)] rounded-[var(--radius-md)] border px-[var(--space-4)] py-[var(--space-3)] text-[var(--text-sm)]"
              style={{
                backgroundColor: 'var(--color-surface)',
                borderColor: 'var(--color-border)',
                color: 'var(--color-text-muted)',
              }}
            >
              <Loader2 size={16} className="animate-spin shrink-0" aria-hidden="true" />
              <span>{t('favicon.loadingImage')}</span>
            </div>
          )}

          {state.loadError && (
            <div
              role="alert"
              className="flex items-start gap-[var(--space-2)] rounded-[var(--radius-md)] border px-[var(--space-4)] py-[var(--space-3)] text-[var(--text-sm)]"
              style={{
                backgroundColor: 'var(--color-error-soft)',
                borderColor: 'var(--color-error)',
                color: 'var(--color-error)',
              }}
            >
              <AlertCircle size={16} className="mt-0.5 shrink-0" aria-hidden="true" />
              <span>{state.loadError}</span>
            </div>
          )}

          {state.loadedImage && (
            <>
              <FaviconOptionsPanel
                fit={state.fit}
                onFitChange={(next) => {
                  state.setFit(next);
                  state.clearResult();
                }}
                background={state.background}
                onBackgroundChange={(next) => {
                  state.setBackground(next);
                  state.clearResult();
                }}
                customColor={state.customColor}
                onCustomColorChange={(next) => {
                  state.setCustomColor(next);
                  state.setBackground(next);
                  state.clearResult();
                }}
                paddingPercent={state.paddingPercent}
                onPaddingPercentChange={(next) => {
                  state.setPaddingPercent(next);
                  state.clearResult();
                }}
                borderRadiusPercent={state.borderRadiusPercent}
                onBorderRadiusPercentChange={(next) => {
                  state.setBorderRadiusPercent(next);
                  state.clearResult();
                }}
                isProcessing={state.isProcessing}
              />
              {renderGenerateButton(
                'hidden min-h-[44px] w-full items-center justify-center gap-[var(--space-2)] rounded-[var(--radius-md)] px-[var(--space-5)] py-[var(--space-2)] font-medium text-white transition-opacity disabled:cursor-not-allowed disabled:opacity-45 lg:inline-flex'
              )}
            </>
          )}

          <ProcessingStatus
            state={state.status}
            progress={state.progress}
            message={state.statusMessage}
          />
          {state.packResult && state.status === 'success' && (
            <FaviconResultsPanel
              packResult={state.packResult}
              downloadMode={state.downloadMode}
              onDownloadModeChange={state.setDownloadMode}
              onDownloadAllSeparately={state.handleDownloadAllSeparately}
            />
          )}
        </div>
      }
      main={
        state.loadedImage ? (
          <FaviconPreviewPanel
            loadedImage={state.loadedImage}
            options={state.options}
            copied={state.copied}
            onCopySnippet={() => void state.handleCopySnippet()}
          />
        ) : (
          <ToolEmptyPreview />
        )
      }
      mobileActions={
        state.loadedImage
          ? renderGenerateButton(
              'inline-flex min-h-[44px] w-full items-center justify-center gap-[var(--space-2)] rounded-[var(--radius-md)] px-[var(--space-5)] py-[var(--space-2)] font-medium text-white transition-opacity disabled:cursor-not-allowed disabled:opacity-45'
            )
          : undefined
      }
    />
  );
}

export default ImageFaviconTool;
