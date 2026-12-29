import { Suspense, useState } from 'react';
import { ShieldAlert } from 'lucide-react';
import { ErrorBoundary } from '../../../components/ErrorBoundary';
import { FileDropzone } from '../../../components/FileDropzone';
import { useI18n } from '../../../i18n';
import { lazyWithReload } from '../../../lib/chunkReload';
import { groupFilesByKind, type GroupedFileKinds } from '../../../lib/fileKinds';
import { setIncoming } from '../../../services/handoffStore';
import type { ToolPickerDialogProps } from '../../smartdrop/ToolPickerDialog';
import { ZipExtractView } from '../../smartdrop/ZipExtractView';

const ToolPickerDialogLazy = lazyWithReload<ToolPickerDialogProps>(() =>
  import('../../smartdrop/ToolPickerDialog').then((m) => ({ default: m.ToolPickerDialog }))
);

export interface ZipExtractPanelProps {
  zipFiles: File[];
  onZipFilesChange: (nextFiles: File[]) => void;
  onNavigate?: (path: string) => void;
}

export function ZipExtractPanel({
  zipFiles,
  onZipFilesChange,
  onNavigate,
}: ZipExtractPanelProps) {
  const { t } = useI18n();
  const [pickerGrouped, setPickerGrouped] = useState<GroupedFileKinds<File> | null>(null);
  const [pickerOpen, setPickerOpen] = useState(false);

  const activeZipFile = zipFiles[0] ?? null;

  const openToolPickerForFiles = async (files: File[]) => {
    if (files.length === 0) return;
    const grouped = await groupFilesByKind(files);
    if (grouped.totalCount === 0) return;
    setPickerGrouped(grouped);
    setPickerOpen(true);
  };

  const handleEditZip = (zip: File) => {
    setIncoming([zip]);
    onNavigate?.('/utilities/zip-editor');
  };

  const handleNavigate = (path: string) => {
    setPickerOpen(false);
    setPickerGrouped(null);
    onNavigate?.(path);
  };

  return (
    <div className="space-y-[var(--space-5)]">
      <div
        role="note"
        className="flex items-start gap-2.5 rounded-[var(--radius-md)] border px-[var(--space-4)] py-[var(--space-3)] text-[var(--text-xs)]"
        style={{
          backgroundColor: 'var(--color-accent-soft)',
          borderColor: 'var(--color-border)',
          color: 'var(--color-text)',
        }}
      >
        <ShieldAlert
          size={16}
          className="mt-0.5 shrink-0"
          style={{ color: 'var(--color-accent)' }}
          aria-hidden="true"
        />
        <p className="leading-snug">{t('zipTool.extract.limitsNote')}</p>
      </div>

      <FileDropzone
        files={zipFiles}
        onFilesChange={onZipFilesChange}
        accept=".zip,application/zip,application/x-zip-compressed"
        multiple={false}
        label={t('zipTool.extract.dropzoneLabel')}
        hint={t('zipTool.extract.dropzoneHint')}
      />

      {activeZipFile && (
        <div
          className="rounded-[var(--radius-lg)] border p-[var(--space-4)] sm:p-[var(--space-5)]"
          style={{
            backgroundColor: 'var(--color-surface)',
            borderColor: 'var(--color-border)',
          }}
        >
          <ZipExtractView
            zipFile={activeZipFile}
            allowSeparateDownload
            extractActionLabel={t('zipTool.extract.sendToTool')}
            onExtractedFiles={(files) => void openToolPickerForFiles(files)}
            onChainFiles={(files) => void openToolPickerForFiles(files)}
            onEditZip={handleEditZip}
          />
        </div>
      )}

      {pickerOpen && pickerGrouped && (
        <ErrorBoundary resetKey="zip-extract-tool-picker">
          <Suspense fallback={null}>
            <ToolPickerDialogLazy
              open={pickerOpen}
              grouped={pickerGrouped}
              onClose={() => setPickerOpen(false)}
              onNavigate={handleNavigate}
            />
          </Suspense>
        </ErrorBoundary>
      )}
    </div>
  );
}
