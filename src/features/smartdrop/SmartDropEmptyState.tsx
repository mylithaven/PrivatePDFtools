import type { DragEvent, MouseEvent } from 'react';
import { AlertCircle, ArrowLeft, Upload } from 'lucide-react';
import { localizePath, useI18n } from '../../i18n';
import { isModifiedLinkClick } from '../../routes';
import type { SmartDropUndoReason } from '../../services/smartDropSession';
import { SmartDropUndoNotice } from './SmartDropUndoNotice';

export interface SmartDropEmptyStateProps {
  isDraggingOverZone: boolean;
  dragLabel: string;
  error: string | null;
  canUndo?: boolean;
  undoReason?: SmartDropUndoReason | null;
  onUndo?: () => void;
  onOpenPicker: () => void;
  onNavigate: (path: string) => void;
  onZoneDragOver: (e: DragEvent<HTMLDivElement>) => void;
  onZoneDragLeave: (e: DragEvent<HTMLDivElement>) => void;
  onZoneDrop: (e: DragEvent<HTMLDivElement>) => void;
}

const HUB_LINKS = [
  { path: '/pdf', labelKey: 'nav.pdf' },
  { path: '/image', labelKey: 'nav.image' },
  { path: '/convert', labelKey: 'nav.convert' },
  { path: '/qr', labelKey: 'nav.qr' },
] as const;

/**
 * Calm empty state shown on direct visits to /smartdrop or after a refresh
 * (since files never persist to browser storage).
 */
export function SmartDropEmptyState({
  isDraggingOverZone,
  dragLabel,
  error,
  canUndo = false,
  undoReason = null,
  onUndo,
  onOpenPicker,
  onNavigate,
  onZoneDragOver,
  onZoneDragLeave,
  onZoneDrop,
}: SmartDropEmptyStateProps) {
  const { locale, t } = useI18n();

  const handleLinkClick = (e: MouseEvent<HTMLAnchorElement>, path: string) => {
    if (isModifiedLinkClick(e)) return;
    e.preventDefault();
    onNavigate(path);
  };

  return (
    <>
      <nav
        aria-label={t('smartDrop.page.breadcrumbHome')}
        className="mb-[var(--space-5)] flex items-center gap-2 text-[var(--text-xs)]"
      >
        <a
          href={localizePath('/', locale)}
          onClick={(e) => handleLinkClick(e, '/')}
          className="inline-flex min-h-[44px] items-center gap-1.5 underline-offset-2 hover:underline md:min-h-0"
          style={{ color: 'var(--color-text-muted)' }}
        >
          <ArrowLeft size={14} strokeWidth={1.75} aria-hidden="true" />
          <span>{t('smartDrop.page.breadcrumbHome')}</span>
        </a>
        <span style={{ color: 'var(--color-text-muted)' }} aria-hidden="true">
          /
        </span>
        <span className="font-medium" style={{ color: 'var(--color-text)' }}>
          {t('smartDrop.page.heading')}
        </span>
      </nav>

      {canUndo && onUndo && (
        <SmartDropUndoNotice
          canUndo={canUndo}
          undoReason={undoReason}
          onUndo={onUndo}
          className="mx-auto mb-[var(--space-4)] max-w-3xl"
        />
      )}

      <section
        aria-label={t('smartDrop.ariaLabel')}
        className="mx-auto max-w-3xl overflow-hidden rounded-[var(--radius-lg)] border"
        style={{
          backgroundColor: 'var(--color-surface)',
          borderColor: 'var(--color-border)',
        }}
      >
        <div className="p-[var(--space-4)] sm:p-[var(--space-6)]">
          <div
            onClick={onOpenPicker}
            onDragOver={onZoneDragOver}
            onDragLeave={onZoneDragLeave}
            onDrop={onZoneDrop}
            className={`flex min-h-[280px] w-full cursor-pointer flex-col items-center justify-center rounded-[var(--radius-md)] border px-[var(--space-5)] py-[var(--space-8)] text-center sm:min-h-[320px] ${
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
            <span
              className={`sd-drag-icon mb-[var(--space-4)] flex h-14 w-14 items-center justify-center rounded-full ${
                isDraggingOverZone ? '' : 'sd-float'
              }`}
              style={{
                backgroundColor: 'var(--color-accent-soft)',
                color: 'var(--color-accent)',
              }}
              aria-hidden="true"
            >
              <Upload size={24} strokeWidth={1.75} />
            </span>

            <h1
              className="grid font-bold tracking-tight"
              style={{
                color: isDraggingOverZone ? 'var(--color-accent)' : 'var(--color-text)',
                fontSize: 'var(--text-2xl)',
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
            </h1>

            <p
              className="mt-[var(--space-2)] max-w-md leading-relaxed"
              style={{ color: 'var(--color-text-muted)', fontSize: 'var(--text-sm)' }}
            >
              {t('smartDrop.pasteHint')}
            </p>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onOpenPicker();
              }}
              className="mt-[var(--space-5)] inline-flex min-h-[44px] items-center justify-center rounded-[var(--radius-md)] px-[var(--space-6)] text-[var(--text-sm)] font-semibold transition-opacity duration-150 hover:opacity-95 focus-visible:outline-2 focus-visible:outline-offset-2 active:opacity-90"
              style={{
                backgroundColor: 'var(--color-accent)',
                color: '#ffffff',
                outlineColor: 'var(--color-accent)',
              }}
            >
              {t('smartDrop.chooseFiles')}
            </button>

            <p
              className="mt-[var(--space-4)] max-w-lg leading-relaxed"
              style={{ color: 'var(--color-text-muted)', fontSize: 'var(--text-xs)' }}
            >
              {t('smartDrop.page.refreshNote')}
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
          className="border-t px-[var(--space-4)] py-[var(--space-3)] text-center sm:px-[var(--space-6)]"
          style={{
            backgroundColor: 'var(--color-bg)',
            borderColor: 'var(--color-border)',
            color: 'var(--color-text-muted)',
            fontSize: 'var(--text-xs)',
          }}
        >
          {t('smartDrop.page.supportedFormats')}
        </div>
      </section>

      <nav
        aria-label={t('smartDrop.page.browseHubsHeading')}
        className="mt-[var(--space-5)] flex flex-wrap items-center justify-center gap-x-[var(--space-3)] gap-y-1 text-[var(--text-xs)]"
      >
        <span style={{ color: 'var(--color-text-muted)' }}>
          {t('smartDrop.page.browseHubsHeading')}
        </span>
        {HUB_LINKS.map((hub) => (
          <a
            key={hub.path}
            href={localizePath(hub.path, locale)}
            onClick={(e) => handleLinkClick(e, hub.path)}
            className="inline-flex min-h-[44px] items-center font-medium underline-offset-2 hover:underline md:min-h-0"
            style={{ color: 'var(--color-text)' }}
          >
            {t(hub.labelKey)}
          </a>
        ))}
      </nav>
    </>
  );
}
