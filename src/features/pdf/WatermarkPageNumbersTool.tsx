import { FileDropzone } from '../../components/FileDropzone';
import { ToolLayout } from '../../components/ToolLayout';
import { useI18n } from '../../i18n';
import { PageNumberSettingsPanel } from './watermarkPageNumbers/PageNumberSettingsPanel';
import { PageRangeField } from './watermarkPageNumbers/PageRangeField';
import { useWatermarkPageNumbersState } from './watermarkPageNumbers/useWatermarkPageNumbersState';
import { WatermarkFileList } from './watermarkPageNumbers/WatermarkFileList';
import { WatermarkResultPanel } from './watermarkPageNumbers/WatermarkResultPanel';
import { WatermarkSettingsPanel } from './watermarkPageNumbers/WatermarkSettingsPanel';

export interface WatermarkPageNumbersToolProps {
  onBack: () => void;
}

export function WatermarkPageNumbersTool({ onBack }: WatermarkPageNumbersToolProps) {
  const { t } = useI18n();
  const state = useWatermarkPageNumbersState();
  const readyToConfigure = state.maxPageCount > 0;

  return (
    <ToolLayout
      title={t('watermarkPdf.title')}
      description={t('watermarkPdf.description')}
      onBack={onBack}
      backLabel={t('nav.pdf')}
      onReset={state.items.length > 0 || state.results.length > 0 ? state.handleReset : undefined}
      dropzone={
        <div className="space-y-[var(--space-4)]">
          <FileDropzone
            files={state.items.map((item) => item.file)}
            onFilesChange={state.handleFilesChange}
            accept="application/pdf,.pdf"
            multiple
            disabled={state.isProcessing}
            showFileList={false}
            label={
              state.items.length > 0
                ? t('watermarkPdf.dropzone.addMore')
                : t('watermarkPdf.dropzone.choose')
            }
            hint={t('watermarkPdf.dropzone.hint')}
          />

          <WatermarkFileList
            items={state.items}
            disabled={state.isProcessing}
            onUnlock={(id, file, pwd) => state.loadItemMeta(id, file, pwd)}
            onRemove={state.handleRemoveItem}
          />
        </div>
      }
      settings={
        readyToConfigure ? (
          <div className="space-y-[var(--space-6)]">
            <PageRangeField
              pageCount={state.maxPageCount}
              fileCount={state.items.length}
              rangeMode={state.rangeMode}
              onRangeModeChange={(mode) => {
                state.setRangeMode(mode);
                state.clearResult();
              }}
              rangeInput={state.rangeInput}
              onRangeInputChange={(value) => {
                state.setRangeInput(value);
                state.clearResult();
              }}
              parsedRange={state.parsedRange}
              disabled={state.isProcessing}
            />

            <WatermarkSettingsPanel
              enabled={state.wmEnabled}
              onToggle={() => {
                state.setWmEnabled((v) => !v);
                state.clearResult();
              }}
              text={state.wmText}
              onTextChange={(value) => {
                state.setWmText(value);
                state.clearResult();
              }}
              opacity={state.wmOpacity}
              onOpacityChange={(value) => {
                state.setWmOpacity(value);
                state.clearResult();
              }}
              size={state.wmSize}
              onSizeChange={(value) => {
                state.setWmSize(value);
                state.clearResult();
              }}
              rotation={state.wmRotation}
              onRotationChange={(value) => {
                state.setWmRotation(value);
                state.clearResult();
              }}
              position={state.wmPosition}
              onPositionChange={(position) => {
                state.setWmPosition(position);
                state.clearResult();
              }}
              disabled={state.isProcessing}
            />

            <PageNumberSettingsPanel
              enabled={state.pnEnabled}
              onToggle={() => {
                state.setPnEnabled((v) => !v);
                state.clearResult();
              }}
              position={state.pnPosition}
              onPositionChange={(position) => {
                state.setPnPosition(position);
                state.clearResult();
              }}
              startNumber={state.pnStart}
              onStartNumberChange={(value) => {
                state.setPnStart(value);
                state.clearResult();
              }}
              format={state.pnFormat}
              onFormatChange={(format) => {
                state.setPnFormat(format);
                state.clearResult();
              }}
              disabled={state.isProcessing}
            />
          </div>
        ) : undefined
      }
      actions={
        state.items.length > 0 ? (
          <>
            <button
              type="button"
              onClick={() => void state.handleApply()}
              disabled={!state.canApply}
              className="inline-flex min-h-[44px] w-full items-center justify-center rounded-[var(--radius-md)] px-[var(--space-6)] py-[var(--space-2)] font-medium transition-opacity duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 active:opacity-90 disabled:cursor-not-allowed disabled:opacity-45 sm:w-auto"
              style={{
                backgroundColor: 'var(--color-accent)',
                color: '#ffffff',
                fontSize: 'var(--text-sm)',
                outlineColor: 'var(--color-accent)',
              }}
            >
              {state.isProcessing
                ? t('watermarkPdf.actionApplying')
                : state.items.length > 1
                  ? t('watermarkPdf.actionApplyMany').replace('{count}', String(state.items.length))
                  : t('watermarkPdf.actionApply')}
            </button>
            {state.isProcessing && (
              <button
                type="button"
                onClick={state.handleCancel}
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
        state.status !== 'idle' || state.results.length > 0 ? (
          <WatermarkResultPanel
            status={state.status}
            progress={state.progress}
            statusMessage={state.statusMessage}
            results={state.results}
            zipBlob={state.zipBlob}
            downloadMode={state.downloadMode}
            onDownloadModeChange={state.setDownloadMode}
            onDownloadAllSeparately={state.handleDownloadAllSeparately}
          />
        ) : undefined
      }
    />
  );
}

export default WatermarkPageNumbersTool;
