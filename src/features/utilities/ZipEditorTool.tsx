import { ToolEmptyPreview, ToolLayout } from '../../components/ToolLayout';
import { useI18n } from '../../i18n';
import { ZipEditorActionsPanel } from './zipEditor/ZipEditorActionsPanel';
import { ZipEditorDropzonePanel } from './zipEditor/ZipEditorDropzonePanel';
import { ZipEditorResultPanel } from './zipEditor/ZipEditorResultPanel';
import {
  ZipEditorMainPanel,
  ZipEditorRailControls,
} from './zipEditor/ZipEditorWorkspacePanels';
import { useZipEditor } from './zipEditor/useZipEditor';

export interface ZipEditorToolProps {
  onBack: () => void;
}

export function ZipEditorTool({ onBack }: ZipEditorToolProps) {
  const { t } = useI18n();
  const editor = useZipEditor();

  const busy = editor.isOpening || editor.isRemoving || editor.isExporting;
  const hasLoadedZip = editor.file !== null && !editor.isOpening && editor.hasSession;

  const renderActions = (fullWidth: boolean) => (
    <ZipEditorActionsPanel
      showUnremovedPrompt={editor.showUnremovedPrompt}
      selectedCount={editor.selectedPaths.size}
      isExporting={editor.isExporting}
      exportMessage={editor.exportMessage}
      exportProgress={editor.exportProgress}
      busy={busy}
      fullWidth={fullWidth}
      onExportZip={() => void editor.exportZip()}
      onRemoveAndExport={() => void editor.removeAndExport()}
      onExportWithoutRemoving={() => void editor.exportWithoutRemoving()}
    />
  );

  return (
    <ToolLayout
      title={t('zipEditor.title')}
      description={t('zipEditor.description')}
      railSticky
      rail={
        <div className="space-y-[var(--space-4)]">
          <ZipEditorDropzonePanel
            file={editor.file}
            pendingLargeFile={editor.pendingLargeFile}
            isOpening={editor.isOpening}
            error={editor.error}
            busy={busy}
            onFilesSelected={editor.handleFilesSelected}
            onConfirmLargeFile={editor.confirmLargeFile}
            onCancelLargeFile={editor.cancelLargeFile}
          />

          {hasLoadedZip && (
            <div
              className="space-y-[var(--space-4)] rounded-[var(--radius-lg)] border p-[var(--space-4)]"
              style={{
                backgroundColor: 'var(--color-surface)',
                borderColor: 'var(--color-border)',
              }}
            >
              <ZipEditorRailControls editor={editor} busy={busy} />
              <div className="hidden lg:block">{renderActions(true)}</div>
            </div>
          )}

          {editor.exported && (
            <ZipEditorResultPanel
              exported={editor.exported}
              outputFilename={editor.outputFilename}
              lastExportRemovedCount={editor.lastExportRemovedCount}
            />
          )}
        </div>
      }
      main={
        hasLoadedZip ? (
          <ZipEditorMainPanel editor={editor} busy={busy} />
        ) : (
          <ToolEmptyPreview />
        )
      }
      mobileActions={hasLoadedZip ? renderActions(true) : undefined}
      onReset={editor.file || editor.pendingLargeFile || editor.error ? editor.reset : undefined}
      privacyNote={t('zipEditor.privacyNote')}
      onBack={onBack}
    />
  );
}

export default ZipEditorTool;
