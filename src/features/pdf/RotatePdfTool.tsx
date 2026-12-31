import { useState } from 'react';
import { DownloadButton } from '../../components/DownloadButton';
import { FileDropzone } from '../../components/FileDropzone';
import { PdfPasswordPrompt } from '../../components/PdfPasswordPrompt';
import { ProcessingStatus } from '../../components/ProcessingStatus';
import { ToolLayout } from '../../components/ToolLayout';
import { useI18n } from '../../i18n';
import { formatFileSize } from '../../lib';
import {
  RotateBatchDropzone,
  RotateBatchResult,
  RotateBatchSettings,
} from './rotate/RotateBatchPanel';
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
      className="grid max-w-md grid-cols-2 gap-1 rounded-[var(--radius-md)] border p-1"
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

  return (
    <ToolLayout
      title={t('rotatePdf.title')}
      description={t('rotatePdf.description')}
      onBack={onBack}
      backLabel={t('nav.pdf')}
      onReset={hasReset ? handleReset : undefined}
      dropzone={
        <div className="space-y-[var(--space-4)]">
          {modeTabs}

          {mode === 'batch' ? (
            <RotateBatchDropzone
              items={batch.items}
              isProcessing={batch.isProcessing}
              onFilesChange={batch.handleFilesChange}
              onUnlock={batch.loadItemMeta}
              onRemove={batch.handleRemoveItem}
            />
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
                <RotateSingleGrid
                  pages={pages}
                  rotatedCount={rotatedCount}
                  disabled={loader.isProcessing}
                  onRotateAll={rotateAll}
                  onRotatePage={rotatePage}
                  onResetRotations={resetRotations}
                />
              )}
            </>
          )}
        </div>
      }
      settings={
        mode === 'batch' ? (
          batch.items.length > 0 ? (
            <RotateBatchSettings
              angle={batch.angle}
              isProcessing={batch.isProcessing}
              onAngleChange={batch.handleAngleChange}
            />
          ) : undefined
        ) : loader.hasLoadedPages ? (
          <div className="space-y-[var(--space-2)]">
            <label
              htmlFor="rotate-filename"
              className="block font-medium"
              style={{ color: 'var(--color-text)', fontSize: 'var(--text-sm)' }}
            >
              {t('rotatePdf.outputFilenameLabel')}
            </label>
            <div className="flex items-center gap-[var(--space-2)]">
              <input
                id="rotate-filename"
                type="text"
                value={loader.outputName}
                onChange={(e) => {
                  loader.setOutputName(e.target.value);
                  loader.clearResult();
                }}
                disabled={loader.isProcessing}
                placeholder="rotated"
                className="min-h-[44px] w-full rounded-[var(--radius-md)] border px-[var(--space-3)] text-[var(--text-sm)] focus-visible:outline-2 focus-visible:outline-offset-2 disabled:opacity-60"
                style={{
                  backgroundColor: 'var(--color-bg)',
                  borderColor: 'var(--color-border)',
                  color: 'var(--color-text)',
                  outlineColor: 'var(--color-accent)',
                }}
              />
              <span
                className="shrink-0 font-medium"
                style={{ color: 'var(--color-text-muted)', fontSize: 'var(--text-sm)' }}
              >
                .pdf
              </span>
            </div>
          </div>
        ) : undefined
      }
      actions={
        mode === 'batch' ? (
          batch.items.length > 0 ? (
            <>
              <button
                type="button"
                onClick={() => void batch.handleRotateBatch()}
                disabled={!batch.canRotate}
                className="inline-flex min-h-[44px] w-full items-center justify-center rounded-[var(--radius-md)] px-[var(--space-6)] py-[var(--space-2)] font-medium transition-opacity duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 active:opacity-90 disabled:cursor-not-allowed disabled:opacity-45 sm:w-auto"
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
        ) : loader.hasLoadedPages ? (
          <button
            type="button"
            onClick={() =>
              void loader.savePages(
                pages.map((p) => ({ sourcePageNumber: p.sourcePageNumber, rotation: p.rotation }))
              )
            }
            disabled={pages.length === 0 || loader.isProcessing}
            className="inline-flex min-h-[44px] w-full items-center justify-center rounded-[var(--radius-md)] px-[var(--space-6)] py-[var(--space-2)] font-medium transition-opacity duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 active:opacity-90 disabled:cursor-not-allowed disabled:opacity-45 sm:w-auto"
            style={{
              backgroundColor: 'var(--color-accent)',
              color: '#ffffff',
              fontSize: 'var(--text-sm)',
              outlineColor: 'var(--color-accent)',
            }}
          >
            {loader.isProcessing ? t('rotatePdf.actionSaving') : t('rotatePdf.actionSave')}
          </button>
        ) : undefined
      }
      result={
        mode === 'batch' ? (
          batch.status !== 'idle' || batch.results.length > 0 || batch.statusMessage ? (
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
          ) : undefined
        ) : loader.saveStatus !== 'idle' || loader.downloadBlob ? (
          <div className="space-y-[var(--space-4)]">
            <ProcessingStatus
              state={loader.saveStatus}
              progress={loader.saveProgress}
              message={loader.saveMessage}
            />
            {loader.downloadBlob && loader.saveStatus === 'success' && (
              <div className="flex flex-col gap-[var(--space-3)] sm:flex-row sm:items-end sm:justify-between">
                <p
                  className="tabular-nums"
                  style={{ color: 'var(--color-text-muted)', fontSize: 'var(--text-sm)' }}
                >
                  {loader.downloadName} · {loader.resultPages}{' '}
                  {loader.resultPages === 1 ? t('rotatePdf.pageSingular') : t('rotatePdf.pagePlural')} ·{' '}
                  {formatFileSize(loader.downloadBlob.size)}
                </p>
                <DownloadButton
                  blob={loader.downloadBlob}
                  filename={loader.downloadName}
                  label={t('rotatePdf.downloadPdf')}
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

export default RotatePdfTool;
