import { ShieldAlert } from 'lucide-react';
import { FileDropzone } from '../../../components/FileDropzone';
import { useI18n } from '../../../i18n';
import { setIncoming } from '../../../services/handoffStore';
import { ZipExtractView } from '../../smartdrop/ZipExtractView';
import { sendExtractedFilesToSmartDrop } from './zipExtractHandoff';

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

  const activeZipFile = zipFiles[0] ?? null;

  const handleSendToSmartDrop = (files: File[]) => {
    sendExtractedFilesToSmartDrop(files, onNavigate);
  };

  const handleEditZip = (zip: File) => {
    setIncoming([zip]);
    onNavigate?.('/utilities/zip-editor');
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
            onExtractedFiles={handleSendToSmartDrop}
            onChainFiles={handleSendToSmartDrop}
            onEditZip={handleEditZip}
          />
        </div>
      )}
    </div>
  );
}
