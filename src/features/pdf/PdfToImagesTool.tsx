import { FileDropzone } from '../../components/FileDropzone';
import { ToolLayout } from '../../components/ToolLayout';
import { useI18n } from '../../i18n';
import { PdfToImagesFileList } from './toImages/PdfToImagesFileList';
import { PdfToImagesResultPanel } from './toImages/PdfToImagesResultPanel';
import { PdfToImagesSettingsPanel } from './toImages/PdfToImagesSettingsPanel';
import { usePdfToImagesState } from './toImages/usePdfToImagesState';

export interface PdfToImagesToolProps {
  onBack: () => void;
}

export function PdfToImagesTool({ onBack }: PdfToImagesToolProps) {
  const { t } = useI18n();
  const {
    items,
    format,
    setFormat,
    dpi,
    setDpi,
    sizeMode,
    setSizeMode,
    quality,
    setQuality,
    targetValue,
    setTargetValue,
    targetUnit,
    setTargetUnit,
    downloadMode,
    setDownloadMode,
    status,
    progress,
    statusMessage,
    outputs,
    targetUnmetCount,
    zipBlob,
    zipFilename,
    isProcessing,
    canConvert,
    clearResult,
    loadItemMeta,
    handleFilesChange,
    handleRemoveItem,
    handleConvert,
    handleDownloadAllSeparately,
    handleCancel,
    handleReset,
  } = usePdfToImagesState();

  const formatLabel =
    format === 'image/png' ? 'PNG' : format === 'image/webp' ? 'WebP' : 'JPG';

  return (
    <ToolLayout
      title={t('pdfToImages.title')}
      description={t('pdfToImages.description')}
      onBack={onBack}
      backLabel={t('nav.pdf')}
      onReset={items.length > 0 || outputs.length > 0 ? handleReset : undefined}
      dropzone={
        <div className="space-y-[var(--space-4)]">
          <FileDropzone
            files={items.map((item) => item.file)}
            onFilesChange={handleFilesChange}
            accept="application/pdf,.pdf"
            multiple
            disabled={isProcessing}
            showFileList={false}
            label={
              items.length > 0
                ? t('pdfToImages.dropzone.addMore')
                : t('pdfToImages.dropzone.choose')
            }
            hint={t('pdfToImages.dropzone.hint')}
          />

          <PdfToImagesFileList
            items={items}
            disabled={isProcessing}
            onUnlock={loadItemMeta}
            onRemove={handleRemoveItem}
          />
        </div>
      }
      settings={
        items.length > 0 ? (
          <PdfToImagesSettingsPanel
            format={format}
            dpi={dpi}
            sizeMode={sizeMode}
            quality={quality}
            targetValue={targetValue}
            targetUnit={targetUnit}
            disabled={isProcessing}
            onFormatChange={(next) => {
              setFormat(next);
              clearResult();
            }}
            onDpiChange={(next) => {
              setDpi(next);
              clearResult();
            }}
            onSizeModeChange={(next) => {
              setSizeMode(next);
              clearResult();
            }}
            onQualityChange={(next) => {
              setQuality(next);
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
              disabled={!canConvert}
              className="inline-flex min-h-[44px] w-full items-center justify-center rounded-[var(--radius-md)] px-[var(--space-6)] py-[var(--space-2)] font-medium transition-opacity duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 active:opacity-90 disabled:cursor-not-allowed disabled:opacity-45 sm:w-auto"
              style={{
                backgroundColor: 'var(--color-accent)',
                color: '#ffffff',
                fontSize: 'var(--text-sm)',
                outlineColor: 'var(--color-accent)',
              }}
            >
              {isProcessing
                ? t('pdfToImages.actionConverting')
                : t('pdfToImages.actionConvert').replace('{format}', formatLabel)}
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
        status !== 'idle' || outputs.length > 0 ? (
          <PdfToImagesResultPanel
            status={status}
            progress={progress}
            statusMessage={statusMessage}
            format={format}
            outputs={outputs}
            targetUnmetCount={targetUnmetCount}
            zipBlob={zipBlob}
            zipFilename={zipFilename}
            downloadMode={downloadMode}
            onDownloadModeChange={setDownloadMode}
            onDownloadAllSeparately={handleDownloadAllSeparately}
          />
        ) : undefined
      }
    />
  );
}

export default PdfToImagesTool;
