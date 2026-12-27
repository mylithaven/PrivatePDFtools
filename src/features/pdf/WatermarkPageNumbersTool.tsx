import { AlertCircle, FileText, Loader2 } from 'lucide-react';
import { DownloadButton } from '../../components/DownloadButton';
import { FileDropzone } from '../../components/FileDropzone';
import { PdfPasswordPrompt } from '../../components/PdfPasswordPrompt';
import { ProcessingStatus } from '../../components/ProcessingStatus';
import { ToolLayout } from '../../components/ToolLayout';
import { useI18n } from '../../i18n';
import { formatFileSize } from '../../lib';
import { PageNumberSettingsPanel } from './watermarkPageNumbers/PageNumberSettingsPanel';
import { PageRangeField } from './watermarkPageNumbers/PageRangeField';
import { useWatermarkPageNumbersState } from './watermarkPageNumbers/useWatermarkPageNumbersState';
import { WatermarkSettingsPanel } from './watermarkPageNumbers/WatermarkSettingsPanel';

export interface WatermarkPageNumbersToolProps {
  onBack: () => void;
}

export function WatermarkPageNumbersTool({ onBack }: WatermarkPageNumbersToolProps) {
  const { t } = useI18n();
  const state = useWatermarkPageNumbersState();
  const { file, pageCount } = state;

  return (
    <ToolLayout
      title={t('watermarkPdf.title')}
      description={t('watermarkPdf.description')}
      onBack={onBack}
      backLabel={t('nav.pdf')}
      onReset={file || state.downloadBlob ? state.handleReset : undefined}
      dropzone={
        <div className="space-y-[var(--space-4)]">
          <FileDropzone
            files={state.files}
            onFilesChange={state.handleFilesChange}
            accept="application/pdf,.pdf"
            multiple={false}
            disabled={state.isProcessing}
            showFileList={false}
            label={file ? t('watermarkPdf.dropzone.replace') : t('watermarkPdf.dropzone.choose')}
            hint={t('watermarkPdf.dropzone.hint')}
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
                className="flex h-16 w-12 shrink-0 items-center justify-center overflow-hidden rounded-[var(--radius-sm)] border"
                style={{
                  backgroundColor: 'var(--color-bg)',
                  borderColor: 'var(--color-border)',
                }}
              >
                {state.metaLoading && (
                  <Loader2
                    size={16}
                    strokeWidth={2}
                    className="animate-spin"
                    style={{ color: 'var(--color-text-muted)' }}
                    aria-hidden="true"
                  />
                )}
                {!state.metaLoading && state.thumbnailUrl && (
                  <img
                    src={state.thumbnailUrl}
                    alt={t('watermarkPdf.previewAlt').replace('{name}', file.name)}
                    className="h-full w-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                )}
                {!state.metaLoading && !state.thumbnailUrl && (
                  state.metaError ? (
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
                  )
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
                  {pageCount !== null && (
                    <>
                      {' · '}
                      {pageCount}{' '}
                      {pageCount === 1
                        ? t('watermarkPdf.pageSingular')
                        : t('watermarkPdf.pagePlural')}
                    </>
                  )}
                </p>
                {state.metaError && (
                  <p className="mt-1 text-[var(--text-xs)]" style={{ color: 'var(--color-error)' }}>
                    {state.metaError}
                  </p>
                )}
              </div>
            </div>
          )}

          {file && state.needsPassword && (
            <PdfPasswordPrompt
              error={state.passwordError}
              busy={state.metaLoading}
              note={t('watermarkPdf.passwordNote')}
              onSubmit={(pwd) => state.loadPdfMeta(file, pwd)}
            />
          )}
        </div>
      }
      settings={
        file && pageCount && !state.metaError ? (
          <div className="space-y-[var(--space-6)]">
            <PageRangeField
              pageCount={pageCount}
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
        file && pageCount && !state.metaError ? (
          <button
            type="button"
            onClick={state.handleApply}
            disabled={!state.canApply}
            className="inline-flex min-h-[44px] w-full items-center justify-center rounded-[var(--radius-md)] px-[var(--space-6)] py-[var(--space-2)] font-medium transition-opacity duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 active:opacity-90 disabled:cursor-not-allowed disabled:opacity-45 sm:w-auto"
            style={{
              backgroundColor: 'var(--color-accent)',
              color: '#ffffff',
              fontSize: 'var(--text-sm)',
              outlineColor: 'var(--color-accent)',
            }}
          >
            {state.isProcessing ? t('watermarkPdf.actionApplying') : t('watermarkPdf.actionApply')}
          </button>
        ) : undefined
      }
      result={
        state.status !== 'idle' || state.downloadBlob ? (
          <div className="space-y-[var(--space-4)]">
            <ProcessingStatus
              state={state.status}
              progress={state.progress}
              message={state.statusMessage}
            />
            {state.downloadBlob && state.status === 'success' && (
              <div className="flex flex-col gap-[var(--space-3)] sm:flex-row sm:items-center sm:justify-between">
                <p
                  className="tabular-nums"
                  style={{ color: 'var(--color-text-muted)', fontSize: 'var(--text-sm)' }}
                >
                  {state.downloadName} · {formatFileSize(state.downloadBlob.size)}
                </p>
                <DownloadButton
                  blob={state.downloadBlob}
                  filename={state.downloadName}
                  label={t('watermarkPdf.downloadPdf')}
                />
              </div>
            )}
          </div>
        ) : undefined
      }
    />
  );
}

export default WatermarkPageNumbersTool;
