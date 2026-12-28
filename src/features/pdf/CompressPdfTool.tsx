import { AlertTriangle } from 'lucide-react';
import { FileDropzone } from '../../components/FileDropzone';
import { ToolLayout } from '../../components/ToolLayout';
import { useI18n } from '../../i18n';
import { CompressPdfFileList } from './compress/CompressPdfFileList';
import { CompressPdfResultPanel } from './compress/CompressPdfResultPanel';
import { CompressPdfSettings } from './compress/CompressPdfSettings';
import { useCompressPdf } from './compress/useCompressPdf';

export interface CompressPdfToolProps {
  onBack: () => void;
}

export function CompressPdfTool({ onBack }: CompressPdfToolProps) {
  const { t } = useI18n();
  const {
    items,
    mode,
    setMode,
    dpi,
    setDpi,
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
    batchResult,
    zipBlob,
    isProcessing,
    canCompress,
    clearResults,
    loadItemMeta,
    handleFilesChange,
    handleRemoveItem,
    handleCompress,
    handleDownloadAllSeparately,
    handleCancel,
    handleReset,
  } = useCompressPdf();

  const singleFile = items.length === 1 ? items[0].file : null;

  return (
    <ToolLayout
      title={t('compressPdf.title')}
      description={t('compressPdf.description')}
      onBack={onBack}
      backLabel={t('nav.pdf')}
      onReset={items.length > 0 || batchResult ? handleReset : undefined}
      dropzone={
        <div className="space-y-[var(--space-4)]">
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
              <strong>{t('compressPdf.warningTitle')}</strong> {t('compressPdf.warningBody')}
            </p>
          </div>

          <FileDropzone
            files={items.map((item) => item.file)}
            onFilesChange={handleFilesChange}
            accept="application/pdf,.pdf"
            multiple
            disabled={isProcessing}
            showFileList={false}
            label={
              items.length > 0
                ? t('compressPdf.dropzone.replace')
                : t('compressPdf.dropzone.choose')
            }
            hint={t('compressPdf.dropzone.hint')}
          />

          <CompressPdfFileList
            items={items}
            disabled={isProcessing}
            isTargetMode={mode === 'target'}
            onUnlock={loadItemMeta}
            onRemove={handleRemoveItem}
          />
        </div>
      }
      settings={
        items.length > 0 ? (
          <CompressPdfSettings
            fileCount={items.length}
            mode={mode}
            dpi={dpi}
            quality={quality}
            targetValue={targetValue}
            targetUnit={targetUnit}
            downloadMode={downloadMode}
            disabled={isProcessing}
            onModeChange={(next) => {
              setMode(next);
              clearResults();
            }}
            onDpiChange={(next) => {
              setDpi(next);
              clearResults();
            }}
            onQualityChange={(next) => {
              setQuality(next);
              clearResults();
            }}
            onTargetValueChange={(next) => {
              setTargetValue(next);
              clearResults();
            }}
            onTargetUnitChange={(next) => {
              setTargetUnit(next);
              clearResults();
            }}
            onDownloadModeChange={setDownloadMode}
          />
        ) : undefined
      }
      actions={
        items.length > 0 ? (
          <>
            <button
              type="button"
              onClick={() => void handleCompress()}
              disabled={!canCompress}
              className="inline-flex min-h-[44px] w-full items-center justify-center rounded-[var(--radius-md)] px-[var(--space-6)] py-[var(--space-2)] font-medium transition-opacity duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 active:opacity-90 disabled:cursor-not-allowed disabled:opacity-45 sm:w-auto"
              style={{
                backgroundColor: 'var(--color-accent)',
                color: '#ffffff',
                fontSize: 'var(--text-sm)',
                outlineColor: 'var(--color-accent)',
              }}
            >
              {isProcessing
                ? t('compressPdf.actionCompressing')
                : items.length === 1
                  ? t('compressPdf.actionCompress')
                  : `${t('compressPdf.actionCompressManyPrefix')} ${items.length} ${t('compressPdf.actionCompressManySuffix')}`}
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
                {t('compressPdf.actionCancel')}
              </button>
            )}
          </>
        ) : undefined
      }
      result={
        status !== 'idle' || batchResult ? (
          <CompressPdfResultPanel
            status={status}
            progress={progress}
            statusMessage={statusMessage}
            batchResult={batchResult}
            singleFile={singleFile}
            zipBlob={zipBlob}
            downloadMode={downloadMode}
            onDownloadAllSeparately={handleDownloadAllSeparately}
          />
        ) : undefined
      }
    />
  );
}

export default CompressPdfTool;
