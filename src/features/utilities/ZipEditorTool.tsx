import { ToolLayout } from '../../components/ToolLayout';
import { useI18n } from '../../i18n';
import { ZipEditorActionsPanel } from './zipEditor/ZipEditorActionsPanel';
import { ZipEditorDropzonePanel } from './zipEditor/ZipEditorDropzonePanel';
import { ZipEditorResultPanel } from './zipEditor/ZipEditorResultPanel';
import { ZipEditorSettingsPanel } from './zipEditor/ZipEditorSettingsPanel';
import { useZipEditor } from './zipEditor/useZipEditor';

export interface ZipEditorToolProps {
  onBack: () => void;
}

export function ZipEditorTool({ onBack }: ZipEditorToolProps) {
  const { t } = useI18n();
  const editor = useZipEditor();

  const busy = editor.isOpening || editor.isRemoving || editor.isExporting;
  const hasLoadedZip = editor.file !== null && !editor.isOpening && editor.hasSession;

  return (
    <ToolLayout
      title={t('zipEditor.title')}
      description={t('zipEditor.description')}
      dropzone={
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
      }
      settings={hasLoadedZip ? <ZipEditorSettingsPanel editor={editor} busy={busy} /> : undefined}
      actions={
        hasLoadedZip ? (
          <ZipEditorActionsPanel
            showUnremovedPrompt={editor.showUnremovedPrompt}
            selectedCount={editor.selectedPaths.size}
            isExporting={editor.isExporting}
            exportMessage={editor.exportMessage}
            exportProgress={editor.exportProgress}
            busy={busy}
            onExportZip={() => void editor.exportZip()}
            onRemoveAndExport={() => void editor.removeAndExport()}
            onExportWithoutRemoving={() => void editor.exportWithoutRemoving()}
          />
        ) : undefined
      }
      result={
        editor.exported ? (
          <ZipEditorResultPanel
            exported={editor.exported}
            outputFilename={editor.outputFilename}
            lastExportRemovedCount={editor.lastExportRemovedCount}
            onDownload={editor.downloadExport}
          />
        ) : undefined
      }
      onReset={editor.file || editor.pendingLargeFile || editor.error ? editor.reset : undefined}
      privacyNote={t('zipEditor.privacyNote')}
      onBack={onBack}
    />
  );
}

export default ZipEditorTool;
