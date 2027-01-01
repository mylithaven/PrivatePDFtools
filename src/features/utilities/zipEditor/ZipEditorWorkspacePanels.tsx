import { Archive, Trash2, Undo2 } from 'lucide-react';
import { useId } from 'react';
import { useI18n } from '../../../i18n';
import { formatFileSize } from '../../../lib/format';
import { ZipAddFilesPanel } from './ZipAddFilesPanel';
import { ZipChangesPanel } from './ZipChangesPanel';
import { COMPRESSION_OPTIONS, type CompressionChoice } from './zipEditorHelpers';
import type { useZipEditor } from './useZipEditor';
import { ZipQuickSelectBar } from './ZipQuickSelectBar';
import { ZipSavedPatterns } from './ZipSavedPatterns';
import { ZipTreeView } from './ZipTreeView';

export interface ZipEditorWorkspacePanelProps {
  editor: ReturnType<typeof useZipEditor>;
  busy: boolean;
}

export function ZipEditorRailControls({ editor, busy }: ZipEditorWorkspacePanelProps) {
  const { t } = useI18n();
  const compressionId = useId();

  return (
    <div className="min-w-0 space-y-[var(--space-4)]">
      <ZipAddFilesPanel
        targetFolder={editor.addFlow.targetFolder}
        onTargetFolderChange={editor.addFlow.setTargetFolder}
        existingFolders={editor.allFolderPaths}
        onIncomingAdd={editor.addFlow.handleIncomingAdd}
        pendingConflict={editor.addFlow.pendingConflict}
        onReplaceExisting={editor.addFlow.confirmReplaceExisting}
        onSkipExisting={editor.addFlow.skipExistingFiles}
        onCancelConflict={editor.addFlow.cancelPendingAdd}
        addStatus={editor.addFlow.addStatus}
        disabled={busy}
      />

      <ZipSavedPatterns
        patterns={editor.savedPatternsState.savedPatterns}
        patternInput={editor.savedPatternsState.patternInput}
        onPatternInputChange={editor.savedPatternsState.setPatternInput}
        onAddPattern={editor.savedPatternsState.addSavedPattern}
        onRemovePattern={editor.savedPatternsState.removeSavedPattern}
        onApplyPattern={editor.applySavedPattern}
        status={editor.savedPatternsState.patternStatus}
        disabled={busy}
      />

      <ZipQuickSelectBar
        searchQuery={editor.searchQuery}
        onSearchChange={editor.setSearchQuery}
        minSizeMb={editor.minSizeMb}
        onMinSizeMbChange={editor.setMinSizeMb}
        onApplyLargerThan={editor.applyLargerThan}
        pattern={editor.pattern}
        onPatternChange={editor.setPattern}
        onApplyPattern={editor.applyPattern}
        onApplyTopLargest={editor.applyTopLargest}
        selectedCount={editor.selectedPaths.size}
        onClearSelection={editor.clearSelection}
        disabled={busy}
        quickSelectNote={editor.quickSelectNote}
      />

      <div className="min-w-0 space-y-1">
        <label
          htmlFor={compressionId}
          className="block font-medium"
          style={{ color: 'var(--color-text)', fontSize: 'var(--text-sm)' }}
        >
          {t('zipEditor.compressionLabel')}
        </label>
        <select
          id={compressionId}
          value={editor.compressionLevel}
          onChange={(e) =>
            editor.setCompressionLevel(Number(e.target.value) as CompressionChoice)
          }
          disabled={busy}
          className="min-h-[44px] w-full rounded-[var(--radius-md)] border px-3 text-[var(--text-sm)] focus-visible:outline-2 focus-visible:outline-offset-2 disabled:opacity-60"
          style={{
            backgroundColor: 'var(--color-bg)',
            borderColor: 'var(--color-border)',
            color: 'var(--color-text)',
            outlineColor: 'var(--color-accent)',
          }}
        >
          {COMPRESSION_OPTIONS.map((option) => (
            <option key={option.value} value={option.value}>
              {t(option.labelKey)}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
}

export function ZipEditorMainPanel({ editor, busy }: ZipEditorWorkspacePanelProps) {
  const { t } = useI18n();

  return (
    <div
      className="min-w-0 space-y-[var(--space-4)] rounded-[var(--radius-lg)] border p-[var(--space-4)] md:p-[var(--space-5)]"
      style={{
        backgroundColor: 'var(--color-surface)',
        borderColor: 'var(--color-border)',
      }}
    >
      <div
        className="flex flex-wrap items-center justify-between gap-2 border-b pb-3"
        style={{ borderColor: 'var(--color-border)' }}
      >
        <div className="flex min-w-0 items-center gap-2">
          <Archive
            size={18}
            strokeWidth={1.75}
            className="shrink-0"
            style={{ color: 'var(--color-accent)' }}
            aria-hidden="true"
          />
          <p
            className="truncate font-semibold"
            style={{ color: 'var(--color-text)', fontSize: 'var(--text-sm)' }}
            title={editor.file?.name}
          >
            {editor.file?.name}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <p
            className="tabular-nums"
            style={{ color: 'var(--color-text-muted)', fontSize: 'var(--text-xs)' }}
          >
            {editor.totals.fileCount}{' '}
            {editor.totals.fileCount === 1 ? t('zipEditor.fileWord') : t('zipEditor.filesWord')}
            {' · '}
            <strong style={{ color: 'var(--color-text)' }}>
              {formatFileSize(editor.totals.totalSize)}
            </strong>
          </p>

          {editor.allFolderPaths.length > 0 && (
            <button
              type="button"
              onClick={editor.toggleExpandAll}
              className="inline-flex min-h-[36px] items-center rounded-[var(--radius-sm)] px-2 font-medium underline-offset-2 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2"
              style={{
                color: 'var(--color-accent)',
                fontSize: 'var(--text-xs)',
                outlineColor: 'var(--color-accent)',
              }}
            >
              {editor.allExpanded ? t('zipEditor.collapseAll') : t('zipEditor.expandAll')}
            </button>
          )}
        </div>
      </div>

      <ZipTreeView
        nodes={editor.filteredTree}
        selectedPaths={editor.selectedPaths}
        expandedFolders={editor.expandedFolders}
        isSearching={editor.searchQuery.trim().length > 0}
        onToggleFolderExpanded={editor.toggleFolderExpanded}
        onToggleFolderSelection={editor.toggleFolderSelection}
        onToggleFileSelection={editor.toggleFileSelection}
        disabled={busy}
      />

      <div
        className="flex flex-col gap-3 rounded-[var(--radius-md)] border p-3 sm:flex-row sm:items-center sm:justify-between"
        style={{
          backgroundColor: 'var(--color-bg)',
          borderColor: 'var(--color-border)',
        }}
      >
        <p
          role="status"
          aria-live="polite"
          className="text-[var(--text-sm)] tabular-nums"
          style={{ color: 'var(--color-text)' }}
        >
          {editor.savings.selectedCount > 0 ? (
            <>
              {t('zipEditor.youWillSavePrefix')}{' '}
              <strong style={{ color: 'var(--color-accent)' }}>
                {formatFileSize(editor.savings.selectedBytes)}
              </strong>{' '}
              ({editor.savings.selectedCount}{' '}
              {editor.savings.selectedCount === 1
                ? t('zipEditor.fileWord')
                : t('zipEditor.filesWord')}
              )
            </>
          ) : (
            <span style={{ color: 'var(--color-text-muted)' }}>
              {t('zipEditor.selectHint')}
            </span>
          )}
        </p>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => void editor.removeSelected()}
            disabled={busy || editor.selectedPaths.size === 0}
            className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-[var(--radius-md)] border px-4 font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
            style={{
              backgroundColor: 'var(--color-error-soft)',
              borderColor: 'var(--color-border)',
              color: 'var(--color-error)',
              fontSize: 'var(--text-sm)',
              outlineColor: 'var(--color-accent)',
            }}
          >
            <Trash2 size={16} strokeWidth={1.75} aria-hidden="true" />
            <span>{t('zipEditor.removeSelected')}</span>
          </button>

          <button
            type="button"
            onClick={editor.undoLastRemoval}
            disabled={busy || editor.undoDepth === 0}
            className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-[var(--radius-md)] border px-4 font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
            style={{
              backgroundColor: 'var(--color-surface)',
              borderColor: 'var(--color-border)',
              color: 'var(--color-text)',
              fontSize: 'var(--text-sm)',
              outlineColor: 'var(--color-accent)',
            }}
          >
            <Undo2 size={16} strokeWidth={1.75} aria-hidden="true" />
            <span>{t('zipEditor.undo')}</span>
          </button>
        </div>
      </div>

      <ZipChangesPanel changes={editor.changes} />
    </div>
  );
}
