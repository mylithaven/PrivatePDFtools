import { useState } from 'react';
import { FileDropzone } from '../../components/FileDropzone';
import { PdfPasswordPrompt } from '../../components/PdfPasswordPrompt';
import { ProcessingStatus } from '../../components/ProcessingStatus';
import { ToolEmptyPreview, ToolLayout } from '../../components/ToolLayout';
import { useI18n } from '../../i18n';
import {
  RotateBatchDropzone,
  RotateBatchResult,
  RotateBatchSettings,
} from './rotate/RotateBatchPanel';
import {
  RotateSingleControlsCard,
  RotateSingleResultCard,
} from './rotate/RotateSingleControls';
import { RotateSingleGrid, type RotatablePage } from './rotate/RotateSingleGrid';
import { useRotateBatchState } from './rotate/useRotateBatchState';
import { usePdfPagesLoader } from './usePdfPagesLoader';

export interface RotatePdfToolProps {
  onBack: () => void;
}

type RotateMode = 'single' | 'batch';

function normalizeRotation(angle: number): number {
  return ((angle % 360) + 360) % 360;
}

export function RotatePdfTool({ onBack }: RotatePdfToolProps) {
  const { t } = useI18n();
  const [mode, setMode] = useState<RotateMode>('single');
  const [pages, setPages] = useState<RotatablePage[]>([]);

  const loader = usePdfPagesLoader({
    outputSuffix: 'rotated',
    onLoaded: (thumbs) => {
      setPages(
        thumbs.map((thumb) => ({
          sourcePageNumber: thumb.pageNumber,
          thumbnailUrl: thumb.thumbnailUrl,
          rotation: 0,
        }))
      );
    },
    onCleared: () => {
      setPages([]);
    },
  });

  const batch = useRotateBatchState();

  const rotatePage = (pageNumber: number, delta: number) => {
    loader.clearResult();
    setPages((prev) =>
      prev.map((p) =>
        p.sourcePageNumber === pageNumber
          ? { ...p, rotation: normalizeRotation(p.rotation + delta) }
          : p
      )
    );
  };

  const rotateAll = (delta: number) => {
    loader.clearResult();
    setPages((prev) =>
      prev.map((p) => ({ ...p, rotation: normalizeRotation(p.rotation + delta) }))
    );
  };

  const resetRotations = () => {
    loader.clearResult();
    setPages((prev) => prev.map((p) => ({ ...p, rotation: 0 })));
  };

  const rotatedCount = pages.filter((p) => p.rotation !== 0).length;
  const hasReset =
    mode === 'batch'
      ? batch.items.length > 0 || batch.results.length > 0
      : Boolean(loader.file || loader.downloadBlob);

  const handleReset = () => {
    if (mode === 'batch') {
      batch.handleReset();
      return;
    }
    loader.resetAll();
  };

  const handleModeChange = (nextMode: RotateMode) => {
    if (nextMode === mode || loader.isProcessing || batch.isProcessing) return;
    setMode(nextMode);
  };

  const modeTabs = (
    <div
      role="tablist"
      aria-label={t('rotatePdf.modeAriaLabel')}
      className="grid grid-cols-2 gap-1 rounded-[var(--radius-md)] border p-1"
      style={{
        backgroundColor: 'var(--color-bg)',
        borderColor: 'var(--color-border)',
      }}
    >
      {(
        [
          { id: 'single', label: t('rotatePdf.mode.single') },
          { id: 'batch', label: t('rotatePdf.mode.batch') },
        ] as const
      ).map((opt) => {
        const active = mode === opt.id;
        return (
          <button
            key={opt.id}
            type="button"
            role="tab"
            aria-selected={active}
            disabled={loader.isProcessing || batch.isProcessing}
            onClick={() => handleModeChange(opt.id)}
            className="min-h-[40px] rounded-[var(--radius-sm)] px-3 text-[var(--text-sm)] font-medium transition-colors disabled:opacity-50"
            style={{
              backgroundColor: active ? 'var(--color-surface)' : 'transparent',
              color: active ? 'var(--color-text)' : 'var(--color-text-muted)',
              boxShadow: active ? '0 1px 2px rgba(0, 0, 0, 0.06)' : 'none',
            }}
          >
            {opt.label}
          </button>
        );
      })}
    </div>
  );

  const renderPrimaryActions = (mobile: boolean) => {
    if (mode === 'batch') {
      if (batch.items.length === 0) return null;
      return (
        <div
          className={
            mobile
              ? 'flex w-full flex-col gap-[var(--space-2)] sm:flex-row sm:justify-end'
              : 'hidden flex-col gap-[var(--space-2)] lg:flex'
          }
        >
          <button
            type="button"
            onClick={() => void batch.handleRotateBatch()}
            disabled={!batch.canRotate}
            className={`inline-flex min-h-[44px] items-center justify-center rounded-[var(--radius-md)] px-[var(--space-6)] py-[var(--space-2)] font-medium transition-opacity duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 active:opacity-90 disabled:cursor-not-allowed disabled:opacity-45 ${
              mobile ? 'w-full sm:w-auto' : 'w-full'
            }`}
            style={{
              backgroundColor: 'var(--color-accent)',
              color: '#ffffff',
              fontSize: 'var(--text-sm)',
              outlineColor: 'var(--color-accent)',
            }}
          >
            {batch.isProcessing
              ? t('rotatePdf.batch.actionRotating')
              : batch.items.length === 1
                ? t('rotatePdf.batch.actionRotateOne')
                : t('rotatePdf.batch.actionRotateMany').replace(
                    '{count}',
                    String(batch.items.length)
                  )}
          </button>
          {batch.isProcessing && (
            <button
              type="button"
              onClick={batch.handleCancel}
              className={`inline-flex min-h-[44px] items-center justify-center rounded-[var(--radius-md)] border px-[var(--space-4)] font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 ${
                mobile ? 'w-full sm:w-auto' : 'w-full'
              }`}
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
        </div>
      );
    }

    if (!loader.hasLoadedPages) return null;
    return (
      <button
        type="button"
        onClick={() =>
          void loader.savePages(
            pages.map((p) => ({ sourcePageNumber: p.sourcePageNumber, rotation: p.rotation }))
          )
        }
        disabled={pages.length === 0 || loader.isProcessing}
        className={`min-h-[44px] items-center justify-center rounded-[var(--radius-md)] px-[var(--space-6)] py-[var(--space-2)] font-medium transition-opacity duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 active:opacity-90 disabled:cursor-not-allowed disabled:opacity-45 ${
          mobile ? 'inline-flex w-full sm:w-auto' : 'hidden w-full lg:inline-flex'
        }`}
        style={{
          backgroundColor: 'var(--color-accent)',
          color: '#ffffff',
          fontSize: 'var(--text-sm)',
          outlineColor: 'var(--color-accent)',
        }}
      >
        {loader.isProcessing ? t('rotatePdf.actionSaving') : t('rotatePdf.actionSave')}
      </button>
    );
  };

  const hasBatchResults =
    batch.status !== 'idle' || batch.results.length > 0 || Boolean(batch.statusMessage);

  return (
    <ToolLayout
      title={t('rotatePdf.title')}
      description={t('rotatePdf.description')}
      onBack={onBack}
      backLabel={t('nav.pdf')}
      onReset={hasReset ? handleReset : undefined}
      railSticky
      rail={
        <div className="space-y-[var(--space-4)]">
          {modeTabs}

          {mode === 'batch' ? (
            <>
              <RotateBatchDropzone
                items={batch.items}
                isProcessing={batch.isProcessing}
                onFilesChange={batch.handleFilesChange}
                onUnlock={batch.loadItemMeta}
                onRemove={batch.handleRemoveItem}
              />

              {batch.items.length > 0 && (
                <div
                  className="space-y-[var(--space-4)] rounded-[var(--radius-lg)] border p-[var(--space-4)]"
                  style={{
                    backgroundColor: 'var(--color-surface)',
                    borderColor: 'var(--color-border)',
                  }}
                >
                  <RotateBatchSettings
                    angle={batch.angle}
                    isProcessing={batch.isProcessing}
                    onAngleChange={batch.handleAngleChange}
                  />
                  {renderPrimaryActions(false)}
                </div>
              )}
            </>
          ) : (
            <>
              <FileDropzone
                files={loader.files}
                onFilesChange={loader.handleFilesChange}
                accept="application/pdf,.pdf"
                multiple={false}
                disabled={loader.isProcessing}
                showFileList={false}
                label={loader.file ? t('rotatePdf.dropzone.replace') : t('rotatePdf.dropzone.choose')}
                hint={t('rotatePdf.dropzone.hint')}
              />

              {loader.thumbStatus !== 'idle' && (
                <ProcessingStatus
                  state={loader.thumbStatus}
                  progress={loader.thumbStatus === 'processing' ? loader.thumbProgress : undefined}
                  message={loader.thumbMessage}
                />
              )}

              {loader.file && loader.needsPassword && (
                <PdfPasswordPrompt
                  fileName={loader.file.name}
                  error={loader.passwordError}
                  busy={loader.thumbStatus === 'processing'}
                  note={t('rotatePdf.passwordNote')}
                  onSubmit={(pwd) => loader.loadThumbnails(loader.file!, pwd)}
                />
              )}

              {loader.hasLoadedPages && (
                <RotateSingleControlsCard
                  pageCount={pages.length}
                  rotatedCount={rotatedCount}
                  outputName={loader.outputName}
                  disabled={loader.isProcessing}
                  isProcessing={loader.isProcessing}
                  onRotateAll={rotateAll}
                  onResetRotations={resetRotations}
                  onOutputNameChange={(name) => {
                    loader.setOutputName(name);
                    loader.clearResult();
                  }}
                  desktopSaveAction={renderPrimaryActions(false)}
                />
              )}

              <RotateSingleResultCard
                saveStatus={loader.saveStatus}
                saveProgress={loader.saveProgress}
                saveMessage={loader.saveMessage}
                downloadBlob={loader.downloadBlob}
                downloadName={loader.downloadName}
                resultPages={loader.resultPages}
              />
            </>
          )}
        </div>
      }
      main={
        mode === 'batch' ? (
          hasBatchResults ? (
            <RotateBatchResult
              status={batch.status}
              progress={batch.progress}
              statusMessage={batch.statusMessage}
              results={batch.results}
              zipBlob={batch.zipBlob}
              downloadMode={batch.downloadMode}
              onDownloadModeChange={batch.setDownloadMode}
              onDownloadAllSeparately={batch.handleDownloadAllSeparately}
            />
          ) : (
            <ToolEmptyPreview />
          )
        ) : loader.hasLoadedPages ? (
          <RotateSingleGrid
            pages={pages}
            rotatedCount={rotatedCount}
            disabled={loader.isProcessing}
            onRotateAll={rotateAll}
            onRotatePage={rotatePage}
            onResetRotations={resetRotations}
            showToolbar={false}
          />
        ) : (
          <ToolEmptyPreview />
        )
      }
      mobileActions={renderPrimaryActions(true)}
    />
  );
}

export default RotatePdfTool;
