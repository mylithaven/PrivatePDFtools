import { AlertTriangle, Archive, FolderOpen, FolderOutput } from 'lucide-react';
import { ToolLayout } from '../../components/ToolLayout';
import { useI18n } from '../../i18n';
import { useZipToolState } from './zip/useZipToolState';
import { ZipCreatePanel } from './zip/ZipCreatePanel';
import { ZipExtractPanel } from './zip/ZipExtractPanel';
import { ZipOpenPanel } from './zip/ZipOpenPanel';

export interface ZipToolProps {
  onBack: () => void;
  onNavigate?: (path: string) => void;
}

export function ZipTool({ onBack, onNavigate }: ZipToolProps) {
  const { t } = useI18n();
  const state = useZipToolState();

  return (
    <ToolLayout
      title={t('zipTool.title')}
      description={t('zipTool.description')}
      onBack={onBack}
      backLabel={t('nav.more')}
      onReset={state.hasState ? state.handleReset : undefined}
      dropzone={
        <div className="space-y-[var(--space-5)]">
          {/* Clear password-protected ZIP notice */}
          <div
            role="note"
            className="flex items-start gap-2.5 rounded-[var(--radius-md)] border px-[var(--space-4)] py-[var(--space-3)] text-[var(--text-sm)]"
            style={{
              backgroundColor: 'rgba(217, 119, 6, 0.08)',
              borderColor: 'rgba(217, 119, 6, 0.35)',
              color: 'var(--color-text)',
            }}
          >
            <AlertTriangle
              size={18}
              className="mt-0.5 shrink-0"
              style={{ color: '#b45309' }}
              aria-hidden="true"
            />
            <p className="leading-snug">
              <strong>{t('zipTool.encryptedNoticeTitle')}</strong>{' '}
              {t('zipTool.encryptedNoticeBody')}
            </p>
          </div>

          {/* Mode switcher */}
          <div
            role="tablist"
            aria-label={t('zipTool.modeAriaLabel')}
            className="grid max-w-lg grid-cols-3 gap-1 rounded-[var(--radius-md)] border p-1"
            style={{
              backgroundColor: 'var(--color-bg)',
              borderColor: 'var(--color-border)',
            }}
          >
            {(
              [
                { id: 'create', label: t('zipTool.mode.create'), icon: Archive },
                { id: 'open', label: t('zipTool.mode.open'), icon: FolderOpen },
                { id: 'extract', label: t('zipTool.mode.extract'), icon: FolderOutput },
              ] as const
            ).map(({ id, label, icon: Icon }) => {
              const active = state.mode === id;
              return (
                <button
                  key={id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => state.setMode(id)}
                  className="inline-flex min-h-[40px] items-center justify-center gap-2 rounded-[var(--radius-sm)] px-3 text-[var(--text-sm)] font-medium transition-colors"
                  style={{
                    backgroundColor: active ? 'var(--color-surface)' : 'transparent',
                    color: active ? 'var(--color-text)' : 'var(--color-text-muted)',
                    boxShadow: active ? '0 1px 2px rgba(0, 0, 0, 0.06)' : 'none',
                  }}
                >
                  <Icon size={16} strokeWidth={1.75} aria-hidden="true" />
                  <span>{label}</span>
                </button>
              );
            })}
          </div>

          {state.mode === 'create' ? (
            <ZipCreatePanel
              createFiles={state.createFiles}
              totalCreateBytes={state.totalCreateBytes}
              archiveName={state.archiveName}
              onArchiveNameChange={state.setArchiveName}
              compression={state.compression}
              onCompressionChange={state.setCompression}
              creating={state.creating}
              createProgress={state.createProgress}
              createError={state.createError}
              zipBlob={state.zipBlob}
              zipOutputName={state.zipOutputName}
              onAddFiles={state.handleAddFiles}
              onRemoveFile={state.handleRemoveCreateFile}
              onCreateZip={() => void state.handleCreateZip()}
            />
          ) : state.mode === 'extract' ? (
            <ZipExtractPanel
              zipFiles={state.extractZipFiles}
              onZipFilesChange={state.handleExtractZipChange}
              onNavigate={onNavigate}
            />
          ) : (
            <ZipOpenPanel
              openFiles={state.openFiles}
              opening={state.opening}
              openError={state.openError}
              hasLoadedZip={Boolean(state.loadedZip)}
              entries={state.entries}
              extractingPath={state.extractingPath}
              onOpenZipChange={(next) => void state.handleOpenZipChange(next)}
              onDownloadEntry={(entry) => void state.handleDownloadEntry(entry)}
            />
          )}
        </div>
      }
    />
  );
}

export default ZipTool;
