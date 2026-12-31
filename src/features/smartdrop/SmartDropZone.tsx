import { useCallback, useId, useRef, type ChangeEvent } from 'react';
import { AlertCircle, Lock, Upload } from 'lucide-react';
import { useI18n } from '../../i18n';
import { setSmartDropSession } from '../../services/smartDropSession';
import { useSmartDropZone } from './useSmartDropZone';
import '../../styles/motion-hero.css';

export interface SmartDropZoneProps {
  onNavigate: (path: string) => void;
}

export function SmartDropZone({ onNavigate }: SmartDropZoneProps) {
  const { t } = useI18n();
  const inputId = useId();
  const inputRef = useRef<HTMLInputElement>(null);

  const handleFilesAccepted = useCallback(
    (incoming: readonly File[]) => {
      setSmartDropSession(incoming);
      onNavigate('/smartdrop');
    },
    [onNavigate]
  );

  const {
    error,
    isDraggingOverZone,
    draggedItemCount,
    isPageDragging,
    addFiles,
    handleZoneDragOver,
    handleZoneDragLeave,
    handleZoneDrop,
  } = useSmartDropZone({ onFilesAccepted: handleFilesAccepted });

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
            onClick={openPicker}
            onDragOver={handleZoneDragOver}
            onDragLeave={handleZoneDragLeave}
            onDrop={handleZoneDrop}
            className={`flex min-h-[216px] w-full cursor-pointer flex-col items-center justify-center rounded-[var(--radius-md)] border px-[var(--space-5)] py-[var(--space-6)] text-center ${
              isDraggingOverZone
                ? 'sd-drag'
                : 'border-dashed transition-colors duration-150 hover:border-[var(--color-accent)]'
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
            <div className="flex flex-col items-center">
              <span
                className={`sd-drag-icon mb-[var(--space-3)] flex h-11 w-11 shrink-0 items-center justify-center rounded-full ${
                  isDraggingOverZone ? '' : 'sd-float'
                }`}
                style={{
                  backgroundColor: 'var(--color-accent-soft)',
                  color: 'var(--color-accent)',
                }}
                aria-hidden="true"
              >
                <Upload size={20} strokeWidth={1.75} />
              </span>

              <div className="text-center">
                <h2
                  className="grid font-semibold tracking-tight"
                  style={{
                    color: isDraggingOverZone ? 'var(--color-accent)' : 'var(--color-text)',
                    fontSize: 'var(--text-base)',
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
              </div>

              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  openPicker();
                }}
                className="mt-[var(--space-4)] inline-flex min-h-[44px] shrink-0 items-center justify-center rounded-[var(--radius-md)] px-[var(--space-4)] text-[var(--text-sm)] font-medium transition-opacity duration-150 hover:opacity-95 focus-visible:outline-2 focus-visible:outline-offset-2 active:opacity-90"
                style={{
                  backgroundColor: 'var(--color-accent)',
                  color: '#ffffff',
                  outlineColor: 'var(--color-accent)',
                }}
              >
                {t('smartDrop.chooseFiles')}
              </button>
            </div>

            <p
              className="mt-[var(--space-3)]"
              style={{ color: 'var(--color-text-muted)', fontSize: 'var(--text-xs)' }}
            >
              {t('smartDrop.pasteHint')}
            </p>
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
