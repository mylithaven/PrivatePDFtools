import { Scissors, ShieldCheck } from 'lucide-react';
import { FileDropzone } from '../../../components/FileDropzone';
import { ToolEmptyPreview, ToolLayout } from '../../../components/ToolLayout';
import { useI18n } from '../../../i18n';
import { ScreenshotSplitterPreview } from './ScreenshotSplitterPreview';
import { ScreenshotSplitterResultPanel } from './ScreenshotSplitterResultPanel';
import { ScreenshotSplitterSettingsPanel } from './ScreenshotSplitterSettingsPanel';
import { useScreenshotSplitterState } from './useScreenshotSplitterState';

export interface ScreenshotSplitterToolViewProps {
  onBack: () => void;
}

export function ScreenshotSplitterToolView({ onBack }: ScreenshotSplitterToolViewProps) {
  const { t } = useI18n();
  const state = useScreenshotSplitterState();

  const renderActionButtons = () => (
    <>
      <button
        type="button"
        onClick={() => void state.handleExport()}
        disabled={!state.canExport}
        className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-[var(--radius-md)] px-[var(--space-5)] py-[var(--space-2)] font-medium transition-opacity duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 active:opacity-90 disabled:cursor-not-allowed disabled:opacity-45"
        style={{
          backgroundColor: 'var(--color-accent)',
          color: '#ffffff',
          fontSize: 'var(--text-sm)',
          outlineColor: 'var(--color-accent)',
        }}
      >
        <Scissors size={16} strokeWidth={1.75} aria-hidden="true" />
        <span>
          {state.isProcessing
            ? t('screenshotSplitter.actionBusy')
            : state.outputFormat === 'zip'
              ? t('screenshotSplitter.actionZip').replace(
                  '{count}',
                  String(state.splitCalc.tiles.length || 0)
                )
              : t('screenshotSplitter.actionPdf').replace(
                  '{count}',
                  String(state.splitCalc.tiles.length || 0)
                )}
        </span>
      </button>

      {state.isProcessing && (
        <button
          type="button"
          onClick={state.handleCancel}
          className="inline-flex min-h-[44px] w-full items-center justify-center rounded-[var(--radius-md)] border px-[var(--space-4)] py-[var(--space-2)] font-medium transition-opacity duration-150 focus-visible:outline-2 focus-visible:outline-offset-2"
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
  );

  return (
    <ToolLayout
      title={t('screenshotSplitter.title')}
      description={t('screenshotSplitter.description')}
      onBack={onBack}
      backLabel={t('nav.image')}
      onReset={state.loaded || state.exportResult ? state.handleReset : undefined}
      railSticky
      rail={
        <div className="space-y-[var(--space-4)]">
          <div
            role="note"
            className="flex items-start gap-2.5 rounded-[var(--radius-md)] border px-[var(--space-3)] py-[var(--space-3)] text-[var(--text-xs)]"
            style={{
              backgroundColor: 'var(--color-accent-soft)',
              borderColor: 'var(--color-border)',
              color: 'var(--color-text)',
            }}
          >
            <ShieldCheck
              size={16}
              className="mt-0.5 shrink-0"
              style={{ color: 'var(--color-accent)' }}
              aria-hidden="true"
            />
            <p className="leading-snug">
              {t('screenshotSplitter.privacyBeforeStrong')}{' '}
              <strong>Canvas</strong>, <strong>JSZip</strong>{' '}
              {t('screenshotSplitter.privacyAnd')} <strong>pdf-lib</strong>.{' '}
              {t('screenshotSplitter.privacyAfterStrong')}
            </p>
          </div>

          <FileDropzone
            files={state.files}
            onFilesChange={(next) => void state.handleFilesChange(next)}
            accept="image/png,image/jpeg,image/webp,image/*"
            multiple={false}
            disabled={state.isProcessing}
            showFileList={false}
            label={
              state.loaded
                ? t('screenshotSplitter.dropzone.replace')
                : t('screenshotSplitter.dropzone.choose')
            }
            hint={t('screenshotSplitter.dropzone.hint')}
          />

          {state.loaded && (
            <div
              className="rounded-[var(--radius-lg)] border p-[var(--space-4)]"
              style={{
                backgroundColor: 'var(--color-surface)',
                borderColor: 'var(--color-border)',
              }}
            >
              <ScreenshotSplitterSettingsPanel
                direction={state.direction}
                onDirectionChange={state.handleDirectionChange}
                splitMode={state.splitMode}
                onSplitModeChange={(next) => {
                  state.setSplitMode(next);
                  state.clearResult();
                }}
                parts={state.parts}
                onPartsChange={(next) => {
                  state.setParts(next);
                  state.clearResult();
                }}
                tileSizePx={state.tileSizePx}
                onTileSizePxChange={(next) => {
                  state.setTileSizePx(next);
                  state.clearResult();
                }}
                primaryMaxPx={state.primaryMaxPx}
                axisLabel={state.axisLabel}
                outputFormat={state.outputFormat}
                onOutputFormatChange={(next) => {
                  state.setOutputFormat(next);
                  state.clearResult();
                }}
                imageFormat={state.imageFormat}
                onImageFormatChange={(next) => {
                  state.setImageFormat(next);
                  state.clearResult();
                }}
                pdfOrientation={state.pdfOrientation}
                onPdfOrientationChange={(next) => {
                  state.setPdfOrientation(next);
                  state.clearResult();
                }}
                pdfMarginMm={state.pdfMarginMm}
                onPdfMarginMmChange={(next) => {
                  state.setPdfMarginMm(next);
                  state.clearResult();
                }}
                isProcessing={state.isProcessing}
              />
            </div>
          )}

          {(state.loaded || state.isProcessing) && (
            <div className="hidden flex-col gap-[var(--space-2)] lg:flex">
              {renderActionButtons()}
            </div>
          )}

          <ScreenshotSplitterResultPanel
            status={state.status}
            progress={state.progress}
            statusMessage={state.statusMessage}
            exportResult={state.exportResult}
            downloadMode={state.downloadMode}
            onDownloadModeChange={state.setDownloadMode}
            onDownloadAllSeparately={state.handleDownloadAllSeparately}
          />
        </div>
      }
      main={
        state.loaded ? (
          <ScreenshotSplitterPreview
            imageUrl={state.loaded.objectUrl}
            imageWidth={state.loaded.width}
            imageHeight={state.loaded.height}
            direction={state.direction}
            tiles={state.splitCalc.tiles}
            warning={state.localizedWarning}
          />
        ) : (
          <ToolEmptyPreview />
        )
      }
      mobileActions={
        state.loaded || state.isProcessing ? (
          <div className="flex flex-col gap-[var(--space-2)]">{renderActionButtons()}</div>
        ) : undefined
      }
    />
  );
}
