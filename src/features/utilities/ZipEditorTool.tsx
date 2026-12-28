import {
  AlertCircle,
  AlertTriangle,
  Archive,
  CheckCircle2,
  Download,
  Loader2,
  Trash2,
  Undo2,
} from 'lucide-react';
import { useId } from 'react';
import { FileDropzone } from '../../components/FileDropzone';
import { ToolLayout } from '../../components/ToolLayout';
import { useI18n } from '../../i18n';
import { formatFileSize } from '../../lib/format';
import { formatSizeDelta } from '../../lib/zipPaths';
import { ZipAddFilesPanel } from './zipEditor/ZipAddFilesPanel';
import { ZipChangesPanel } from './zipEditor/ZipChangesPanel';
import { ZipQuickSelectBar } from './zipEditor/ZipQuickSelectBar';
import { ZipSavedPatterns } from './zipEditor/ZipSavedPatterns';
import { ZipTreeView } from './zipEditor/ZipTreeView';
import { useZipEditor, type CompressionChoice } from './zipEditor/useZipEditor';

export interface ZipEditorToolProps {
  onBack: () => void;
}

const COMPRESSION_OPTIONS: ReadonlyArray<{
  value: CompressionChoice;
  labelKey:
    | 'zipEditor.compStore'
    | 'zipEditor.compFast'
    | 'zipEditor.compBalanced'
    | 'zipEditor.compSmallest';
}> = [
  { value: 0, labelKey: 'zipEditor.compStore' },
  { value: 3, labelKey: 'zipEditor.compFast' },
  { value: 6, labelKey: 'zipEditor.compBalanced' },
  { value: 9, labelKey: 'zipEditor.compSmallest' },
];

export function ZipEditorTool({ onBack }: ZipEditorToolProps) {
  const { t } = useI18n();
  const compressionId = useId();
  const editor = useZipEditor();

  const busy = editor.isOpening || editor.isRemoving || editor.isExporting;
  const hasLoadedZip = editor.file !== null && !editor.isOpening && editor.hasSession;

  const dropzoneSection = (
    <div className="min-w-0 space-y-[var(--space-3)]">
      <FileDropzone
        files={editor.file ? [editor.file] : []}
        onFilesChange={editor.handleFilesSelected}
        accept=".zip,application/zip"
        multiple={false}
        disabled={busy}
        showFileList={false}
        disableSizeWarning
        label={editor.file ? t('zipEditor.replaceZip') : t('zipEditor.dropLabel')}
        hint={t('zipEditor.dropHint')}
      />

      {editor.pendingLargeFile && (
        <div
          role="alert"
          className="space-y-[var(--space-2)] rounded-[var(--radius-md)] border p-[var(--space-3)]"
          style={{
            backgroundColor: 'var(--color-warning-soft)',
            borderColor: 'var(--color-border)',
            color: 'var(--color-warning)',
            fontSize: 'var(--text-xs)',
          }}
        >
          <div className="flex items-start gap-2">
            <AlertTriangle size={16} strokeWidth={1.75} className="mt-0.5 shrink-0" aria-hidden="true" />
            <p className="leading-snug">
              {t('zipEditor.largeFileWarning').replace(
                '{size}',
                formatFileSize(editor.pendingLargeFile.size)
              )}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2 pl-6">
            <button
              type="button"
              onClick={editor.confirmLargeFile}
              className="inline-flex min-h-[44px] items-center justify-center rounded-[var(--radius-sm)] px-4 font-medium focus-visible:outline-2 focus-visible:outline-offset-2"
              style={{
                backgroundColor: 'var(--color-warning)',
                color: '#ffffff',
                outlineColor: 'var(--color-accent)',
              }}
            >
              {t('dropzone.continueAnyway')}
            </button>
            <button
              type="button"
              onClick={editor.cancelLargeFile}
              className="inline-flex min-h-[44px] items-center justify-center rounded-[var(--radius-sm)] px-4 font-medium focus-visible:outline-2 focus-visible:outline-offset-2"
              style={{
                color: 'var(--color-warning)',
                outlineColor: 'var(--color-accent)',
              }}
            >
              {t('dropzone.cancel')}
            </button>
          </div>
        </div>
      )}

      {editor.isOpening && (
        <div
          role="status"
          className="flex items-center gap-2 rounded-[var(--radius-md)] border px-3 py-3 text-[var(--text-sm)]"
          style={{
            backgroundColor: 'var(--color-surface)',
            borderColor: 'var(--color-border)',
            color: 'var(--color-text-muted)',
          }}
        >
          <Loader2 size={16} strokeWidth={1.75} className="animate-spin shrink-0" aria-hidden="true" />
          <span>{t('zipEditor.openingZip')}</span>
        </div>
      )}

      {editor.error && (
        <div
          role="alert"
          className="flex items-start gap-2 rounded-[var(--radius-md)] px-3 py-3 text-[var(--text-sm)]"
          style={{
            backgroundColor: 'var(--color-error-soft)',
            color: 'var(--color-error)',
          }}
        >
          <AlertCircle size={18} strokeWidth={1.75} className="mt-0.5 shrink-0" aria-hidden="true" />
          <span>{editor.error}</span>
        </div>
      )}
    </div>
  );

  const settingsSection = hasLoadedZip ? (
    <div className="min-w-0 space-y-[var(--space-4)]">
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

      <div className="min-w-0 max-w-xs space-y-1">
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
  ) : undefined;

  const actionsSection = hasLoadedZip ? (
    <div className="w-full space-y-3">
      {editor.showUnremovedPrompt ? (
        <div
          className="space-y-3 rounded-[var(--radius-md)] border p-4"
          style={{
            backgroundColor: 'var(--color-surface)',
            borderColor: 'var(--color-border)',
          }}
        >
          <p style={{ color: 'var(--color-text)', fontSize: 'var(--text-sm)' }}>
            {editor.selectedPaths.size === 1
              ? t('zipEditor.selectedUnremovedOne').replace('{count}', String(editor.selectedPaths.size))
              : t('zipEditor.selectedUnremovedMany').replace('{count}', String(editor.selectedPaths.size))}
          </p>
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => void editor.removeAndExport()}
              disabled={busy}
              className="inline-flex min-h-[44px] items-center justify-center rounded-[var(--radius-md)] px-4 font-medium transition-opacity duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 disabled:opacity-50"
              style={{
                backgroundColor: 'var(--color-accent)',
                color: '#ffffff',
                fontSize: 'var(--text-sm)',
                outlineColor: 'var(--color-accent)',
              }}
            >
              {t('zipEditor.removeAndExport')}
            </button>
            <button
              type="button"
              onClick={() => void editor.exportWithoutRemoving()}
              disabled={busy}
              className="inline-flex min-h-[44px] items-center justify-center rounded-[var(--radius-md)] border px-4 font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 disabled:opacity-50"
              style={{
                backgroundColor: 'var(--color-surface)',
                borderColor: 'var(--color-border)',
                color: 'var(--color-text)',
                fontSize: 'var(--text-sm)',
                outlineColor: 'var(--color-accent)',
              }}
            >
              {t('zipEditor.exportWithoutRemoving')}
            </button>
          </div>
        </div>
      ) : (
        <button
          type="button"
          onClick={() => void editor.exportZip()}
          disabled={busy}
          className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-[var(--radius-md)] px-5 font-semibold transition-opacity duration-150 sm:w-auto focus-visible:outline-2 focus-visible:outline-offset-2 disabled:cursor-not-allowed disabled:opacity-60"
          style={{
            backgroundColor: 'var(--color-accent)',
            color: '#ffffff',
            fontSize: 'var(--text-sm)',
            outlineColor: 'var(--color-accent)',
          }}
        >
          {editor.isExporting ? (
            <Loader2 size={17} strokeWidth={2} className="animate-spin" aria-hidden="true" />
          ) : (
            <Archive size={17} strokeWidth={2} aria-hidden="true" />
          )}
          <span>
            {editor.isExporting ? t('zipEditor.exporting') : t('zipEditor.exportZip')}
          </span>
        </button>
      )}

      {editor.isExporting && (
        <div role="status" aria-live="polite" className="space-y-1.5">
          <div className="flex items-center justify-between gap-2 text-[var(--text-xs)]">
            <span style={{ color: 'var(--color-text-muted)' }}>
              {editor.exportMessage}
            </span>
            <span className="tabular-nums font-medium" style={{ color: 'var(--color-text)' }}>
              {editor.exportProgress}%
            </span>
          </div>
          <div
            className="h-2 w-full overflow-hidden rounded-full"
            style={{ backgroundColor: 'var(--color-border)' }}
          >
            <div
              className="h-full rounded-full transition-[width] duration-150"
              style={{
                width: `${editor.exportProgress}%`,
                backgroundColor: 'var(--color-accent)',
              }}
            />
          </div>
        </div>
      )}
    </div>
  ) : undefined;

  const resultSection = editor.exported ? (
    <div
      className="space-y-3 rounded-[var(--radius-lg)] border p-4"
      style={{
        backgroundColor: 'var(--color-surface)',
        borderColor: 'var(--color-border)',
      }}
    >
      <div className="flex items-start gap-2.5">
        <CheckCircle2
          size={20}
          strokeWidth={1.75}
          className="mt-0.5 shrink-0"
          style={{ color: 'var(--color-success)' }}
          aria-hidden="true"
        />
        <div className="min-w-0 space-y-1">
          <p
            className="break-all font-semibold"
            style={{ color: 'var(--color-text)', fontSize: 'var(--text-sm)' }}
          >
            {editor.outputFilename}
          </p>
          <p
            className="tabular-nums"
            style={{ color: 'var(--color-text-muted)', fontSize: 'var(--text-xs)' }}
          >
            {formatFileSize(editor.exported.archiveBytesBefore)}
            {' → '}
            <strong style={{ color: 'var(--color-text)' }}>
              {formatFileSize(editor.exported.archiveBytesAfter)}
            </strong>
            {' ('}
            {formatSizeDelta(
              editor.exported.archiveBytesBefore,
              editor.exported.archiveBytesAfter
            )}
            {') · '}
            {editor.exported.fileCount}{' '}
            {editor.exported.fileCount === 1
              ? t('zipEditor.fileWord')
              : t('zipEditor.filesWord')}
          </p>
          {editor.lastExportRemovedCount !== null && editor.lastExportRemovedCount > 0 && (
            <p className="text-[var(--text-xs)] font-medium" style={{ color: 'var(--color-success)' }}>
              {editor.lastExportRemovedCount === 1
                ? t('zipEditor.removedCountOne').replace('{count}', String(editor.lastExportRemovedCount))
                : t('zipEditor.removedCountMany').replace('{count}', String(editor.lastExportRemovedCount))}
            </p>
          )}
        </div>
      </div>

      <button
        type="button"
        onClick={editor.downloadExport}
        className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-[var(--radius-md)] px-5 font-semibold sm:w-auto focus-visible:outline-2 focus-visible:outline-offset-2"
        style={{
          backgroundColor: 'var(--color-accent)',
          color: '#ffffff',
          fontSize: 'var(--text-sm)',
          outlineColor: 'var(--color-accent)',
        }}
      >
        <Download size={17} strokeWidth={2} aria-hidden="true" />
        <span>{t('zipEditor.download')}</span>
      </button>
    </div>
  ) : undefined;

  return (
    <ToolLayout
      title={t('zipEditor.title')}
      description={t('zipEditor.description')}
      dropzone={dropzoneSection}
      settings={settingsSection}
      actions={actionsSection}
      result={resultSection}
      onReset={editor.file || editor.pendingLargeFile || editor.error ? editor.reset : undefined}
      privacyNote={t('zipEditor.privacyNote')}
      onBack={onBack}
    />
  );
}

export default ZipEditorTool;
