import { FileDropzone } from '../../components/FileDropzone';
import { ToolLayout } from '../../components/ToolLayout';
import { useI18n } from '../../i18n';
import { ImagesToPdfList } from './imagesToPdf/ImagesToPdfList';
import { ImagesToPdfResultPanel } from './imagesToPdf/ImagesToPdfResultPanel';
import { ImagesToPdfSettingsPanel } from './imagesToPdf/ImagesToPdfSettingsPanel';
import { useImagesToPdfState } from './imagesToPdf/useImagesToPdfState';

export interface ImagesToPdfToolProps {
  onBack: () => void;
}

export function ImagesToPdfTool({ onBack }: ImagesToPdfToolProps) {
  const { t } = useI18n();
  const {
    items,
    pageSize,
    setPageSize,
    marginPt,
    setMarginPt,
    outputName,
    setOutputName,
    sizeMode,
    setSizeMode,
    targetValue,
    setTargetValue,
    targetUnit,
    setTargetUnit,
    status,
    progress,
    statusMessage,
    result,
    isProcessing,
    canCreate,
    clearResult,
    handleFilesChange,
    removeItem,
    moveItem,
    handleConvert,
    handleCancel,
    handleReset,
  } = useImagesToPdfState();

  return (
    <ToolLayout
      title={t('imagesToPdf.title')}
      description={t('imagesToPdf.description')}
      onBack={onBack}
      backLabel={t('nav.pdf')}
      onReset={items.length > 0 || result ? handleReset : undefined}
      dropzone={
        <div className="space-y-[var(--space-4)]">
          <FileDropzone
            files={items.map((i) => i.file)}
            onFilesChange={handleFilesChange}
            accept="image/*"
            multiple
            disabled={isProcessing}
            showFileList={false}
            label={t('imagesToPdf.dropzone.label')}
            hint={t('imagesToPdf.dropzone.hint')}
          />

          <ImagesToPdfList
            items={items}
            disabled={isProcessing}
            onMove={moveItem}
            onRemove={removeItem}
          />
        </div>
      }
      settings={
        items.length > 0 ? (
          <ImagesToPdfSettingsPanel
            pageSize={pageSize}
            marginPt={marginPt}
            outputName={outputName}
            sizeMode={sizeMode}
            targetValue={targetValue}
            targetUnit={targetUnit}
            disabled={isProcessing}
            onPageSizeChange={(next) => {
              setPageSize(next);
              clearResult();
            }}
            onMarginChange={(next) => {
              setMarginPt(next);
              clearResult();
            }}
            onOutputNameChange={(next) => {
              setOutputName(next);
              clearResult();
            }}
            onSizeModeChange={(next) => {
              setSizeMode(next);
              clearResult();
            }}
            onTargetValueChange={(next) => {
              setTargetValue(next);
              clearResult();
            }}
            onTargetUnitChange={(next) => {
              setTargetUnit(next);
              clearResult();
            }}
          />
        ) : undefined
      }
      actions={
        items.length > 0 ? (
          <>
            <button
              type="button"
              onClick={() => void handleConvert()}
              disabled={!canCreate}
              className="inline-flex min-h-[44px] w-full items-center justify-center rounded-[var(--radius-md)] px-[var(--space-6)] py-[var(--space-2)] font-medium transition-opacity duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 active:opacity-90 disabled:cursor-not-allowed disabled:opacity-45 sm:w-auto"
              style={{
                backgroundColor: 'var(--color-accent)',
                color: '#ffffff',
                fontSize: 'var(--text-sm)',
                outlineColor: 'var(--color-accent)',
              }}
            >
              {isProcessing ? t('imagesToPdf.actionCreating') : t('imagesToPdf.actionCreate')}
            </button>
            {isProcessing && (
              <button
                type="button"
                onClick={handleCancel}
                className="inline-flex min-h-[44px] w-full items-center justify-center rounded-[var(--radius-md)] border px-[var(--space-4)] font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 sm:w-auto"
                style={{
                  backgroundColor: 'var(--color-surface)',
                  borderColor: 'var(--color-border)',
                  color: 'var(--color-text)',
                  fontSize: 'var(--text-sm)',
                  outlineColor: 'var(--color-accent)',
                }}
              >
                {t('dropzone.cancel')}
              </button>
            )}
          </>
        ) : undefined
      }
      result={
        status !== 'idle' || result ? (
          <ImagesToPdfResultPanel
            status={status}
            progress={progress}
            statusMessage={statusMessage}
            result={result}
          />
        ) : undefined
      }
    />
  );
}

export default ImagesToPdfTool;
