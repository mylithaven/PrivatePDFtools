import { Suspense, useId, useRef, type ChangeEvent } from 'react';
import { AlertCircle, Lock, Upload } from 'lucide-react';
import { ErrorBoundary } from '../../components/ErrorBoundary';
import { useI18n } from '../../i18n';
import { lazyWithReload } from '../../lib/chunkReload';
import { setIncoming } from '../../services/handoffStore';
import { SmartDropFileList } from './SmartDropFileList';
import type { SmartDropHint } from './smartDropHints';
import type { ToolPickerDialogProps } from './ToolPickerDialog';
import { useSmartDropZone } from './useSmartDropZone';
import '../../styles/motion-hero.css';

const ToolPickerDialogLazy = lazyWithReload<ToolPickerDialogProps>(() =>
  import('./ToolPickerDialog').then((m) => ({ default: m.ToolPickerDialog }))
);

export interface SmartDropZoneProps {
  onNavigate: (path: string) => void;
}

export function SmartDropZone({ onNavigate }: SmartDropZoneProps) {
  const { t } = useI18n();
  const inputId = useId();
  const inputRef = useRef<HTMLInputElement>(null);
  const {
    files,
    entries,
    grouped,
    detecting,
    hints,
    detectingHints,
    skippedCount,
    error,
    isDraggingOverZone,
    draggedItemCount,
    isPageDragging,
    pickerOpen,
    openToolPicker,
    closeToolPicker,
    addFiles,
    removeFile,
    removeIndices,
    clearFiles,
    handleZoneDragOver,
    handleZoneDragLeave,
    handleZoneDrop,
  } = useSmartDropZone();

  const handleInputChange = (e: ChangeEvent<HTMLInputElement>) => {
    const selected = e.target.files ? Array.from(e.target.files) : [];
    if (selected.length > 0) {
      addFiles(selected);
    }
    e.target.value = '';
  };

  const openPicker = () => {
    inputRef.current?.click();
  };

  const handleHintClick = (hint: SmartDropHint) => {
    if (hint.id === 'duplicate-files' && hint.duplicateIndices?.length) {
      removeIndices(hint.duplicateIndices);
      return;
    }
    if (!hint.targetPath) return;
    setIncoming(hint.matchedFiles);
    closeToolPicker();
    onNavigate(hint.targetPath);
  };

  const hasFiles = files.length > 0;
  const dragLabel =
    draggedItemCount === 1
      ? t('smartDrop.dragAddOne')
      : draggedItemCount !== null && draggedItemCount > 1
        ? t('smartDrop.dragAddMany').replace('{count}', String(draggedItemCount))
        : t('smartDrop.dragAddFiles');

  return (
    <>
      <aside
        aria-label={t('smartDrop.ariaLabel')}
        className="flex min-w-0 flex-col justify-between rounded-[var(--radius-lg)] border p-[var(--space-4)] lg:col-span-6"
        style={{
          backgroundColor: 'var(--color-surface)',
          borderColor: 'var(--color-border)',
        }}
      >
        <div>
          <input
            ref={inputRef}
            id={inputId}
            type="file"
            multiple
            onChange={handleInputChange}
            className="sr-only"
            tabIndex={-1}
          />

          <div
            onDragOver={handleZoneDragOver}
            onDragLeave={handleZoneDragLeave}
            onDrop={handleZoneDrop}
            className={`flex w-full flex-col items-center justify-center rounded-[var(--radius-md)] border text-center ${
              isDraggingOverZone ? 'sd-drag' : 'border-dashed transition-colors duration-150'
            } ${
              hasFiles
                ? 'px-[var(--space-4)] py-[var(--space-4)]'
                : 'min-h-[216px] px-[var(--space-5)] py-[var(--space-6)]'
            }`}
            style={
              isDraggingOverZone
                ? undefined
                : {
                    backgroundColor: 'var(--color-bg)',
                    borderColor: 'var(--color-border)',
                  }
            }
          >
            <div
              className={
                hasFiles
                  ? 'flex flex-wrap items-center justify-center gap-[var(--space-3)]'
                  : 'flex flex-col items-center'
              }
            >
              <span
                className={`sd-drag-icon flex shrink-0 items-center justify-center rounded-full ${
                  hasFiles
                    ? 'h-9 w-9'
                    : `mb-[var(--space-3)] h-11 w-11 ${isDraggingOverZone ? '' : 'sd-float'}`
                }`}
                style={{
                  backgroundColor: 'var(--color-accent-soft)',
                  color: 'var(--color-accent)',
                }}
                aria-hidden="true"
              >
                <Upload size={hasFiles ? 18 : 20} strokeWidth={1.75} />
              </span>

              <div className={hasFiles ? 'min-w-0 text-left' : 'text-center'}>
                <h2
                  className="grid font-semibold tracking-tight"
                  style={{
                    color: isDraggingOverZone ? 'var(--color-accent)' : 'var(--color-text)',
                    fontSize: hasFiles ? 'var(--text-sm)' : 'var(--text-base)',
                  }}
                >
                  <span
                    className={`[grid-area:1/1] ${isDraggingOverZone ? 'invisible' : ''}`}
                    aria-hidden={isDraggingOverZone || undefined}
                  >
                    {t('smartDrop.title')}
                  </span>
                  <span
                    className={`[grid-area:1/1] ${isDraggingOverZone ? '' : 'invisible'}`}
                    aria-hidden={!isDraggingOverZone || undefined}
                  >
                    {dragLabel}
                  </span>
                </h2>
                {!hasFiles && (
                  <p
                    className="mx-auto mt-1 max-w-sm leading-relaxed"
                    style={{ color: 'var(--color-text-muted)', fontSize: 'var(--text-xs)' }}
                  >
                    {t('smartDrop.subtitle')}
                  </p>
                )}
              </div>

              <button
                type="button"
                onClick={openPicker}
                className={`inline-flex min-h-[44px] shrink-0 items-center justify-center rounded-[var(--radius-md)] px-[var(--space-4)] text-[var(--text-sm)] font-medium transition-opacity duration-150 hover:opacity-95 focus-visible:outline-2 focus-visible:outline-offset-2 active:opacity-90 ${
                  hasFiles ? '' : 'mt-[var(--space-4)]'
                }`}
                style={{
                  backgroundColor: 'var(--color-accent)',
                  color: '#ffffff',
                  outlineColor: 'var(--color-accent)',
                }}
              >
                {t('smartDrop.chooseFiles')}
              </button>
            </div>

            {!hasFiles && (
              <p
                className="mt-[var(--space-3)]"
                style={{ color: 'var(--color-text-muted)', fontSize: 'var(--text-xs)' }}
              >
                {t('smartDrop.pasteHint')}
              </p>
            )}
          </div>

          {error && (
            <div
              role="alert"
              className="mt-[var(--space-3)] flex items-start gap-[var(--space-2)] rounded-[var(--radius-md)] px-[var(--space-3)] py-[var(--space-2)] text-[var(--text-xs)]"
              style={{
                backgroundColor: 'var(--color-error-soft)',
                color: 'var(--color-error)',
              }}
            >
              <AlertCircle size={16} strokeWidth={1.75} className="mt-0.5 shrink-0" aria-hidden="true" />
              <span>{error}</span>
            </div>
          )}

          {hasFiles && (
            <SmartDropFileList
              files={files}
              entries={entries}
              grouped={grouped}
              detecting={detecting}
              hints={hints}
              detectingHints={detectingHints}
              skippedCount={skippedCount}
              onRemoveFile={removeFile}
              onClear={clearFiles}
              onOpenToolPicker={openToolPicker}
              onHintClick={handleHintClick}
            />
          )}
        </div>

        <div
          className="mt-[var(--space-3)] flex items-center gap-2 border-t pt-[var(--space-3)] text-[var(--text-xs)]"
          style={{
            borderColor: 'var(--color-border)',
            color: 'var(--color-text-muted)',
          }}
        >
          <Lock
            size={13}
            strokeWidth={1.75}
            className="shrink-0"
            style={{ color: 'var(--color-accent)' }}
            aria-hidden="true"
          />
          <span>{t('home.quickStart.footer')}</span>
        </div>
      </aside>

      {pickerOpen && grouped && hasFiles && (
        <ErrorBoundary resetKey="tool-picker">
          <Suspense fallback={null}>
            <ToolPickerDialogLazy
              open={pickerOpen}
              grouped={grouped}
              onClose={closeToolPicker}
              onNavigate={onNavigate}
              onAddFiles={addFiles}
            />
          </Suspense>
        </ErrorBoundary>
      )}

      {isPageDragging && (
        <div
          aria-live="polite"
          className="pointer-events-none fixed inset-0 z-50 flex items-center justify-center p-[var(--space-6)]"
          style={{
            backgroundColor: 'rgba(0, 0, 0, 0.36)',
            backdropFilter: 'blur(3px)',
          }}
        >
          <div
            className="flex max-w-md flex-col items-center rounded-[var(--radius-xl)] border-2 border-dashed px-[var(--space-8)] py-[var(--space-8)] text-center"
            style={{
              backgroundColor: 'var(--color-surface)',
              borderColor: 'var(--color-accent)',
            }}
          >
            <span
              className="mb-[var(--space-3)] flex h-12 w-12 items-center justify-center rounded-full"
              style={{
                backgroundColor: 'var(--color-accent-soft)',
                color: 'var(--color-accent)',
              }}
              aria-hidden="true"
            >
              <Upload size={22} strokeWidth={1.75} />
            </span>
            <p
              className="font-semibold"
              style={{ color: 'var(--color-text)', fontSize: 'var(--text-lg)' }}
            >
              {t('smartDrop.overlay.title')}
            </p>
            <p
              className="mt-1"
              style={{ color: 'var(--color-text-muted)', fontSize: 'var(--text-sm)' }}
            >
              {t('smartDrop.overlay.hint')}
            </p>
          </div>
        </div>
      )}
    </>
  );
}
