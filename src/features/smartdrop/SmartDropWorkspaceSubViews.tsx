import { useI18n } from '../../i18n';
import { getLocalizedToolSummary } from '../../lib/hubSeo';
import type { SmartMatchedTool } from '../../lib/smartMatch';
import { ToolPickerSingleFileStep } from './ToolPickerSingleFileStep';
import { ZipExtractView } from './ZipExtractView';

interface SmartDropZipSubViewProps {
  zipFile: File;
  onBack: () => void;
  onExtractedFiles: (files: File[]) => void;
  onChainFiles: (files: File[], kind: 'image' | 'pdf') => void;
  onEditZip: (zipFile: File) => void;
}

export function SmartDropZipSubView({
  zipFile,
  onBack,
  onExtractedFiles,
  onChainFiles,
  onEditZip,
}: SmartDropZipSubViewProps) {
  const { t } = useI18n();
  return (
    <div className="space-y-[var(--space-3)]">
      <h2 className="font-semibold tracking-tight" style={{ color: 'var(--color-text)', fontSize: 'var(--text-lg)' }}>
        {t('zipExtract.title')}
      </h2>
      <ZipExtractView
        zipFile={zipFile}
        onBack={onBack}
        onExtractedFiles={onExtractedFiles}
        onChainFiles={onChainFiles}
        onEditZip={onEditZip}
      />
    </div>
  );
}

interface SmartDropSingleFileSubViewProps {
  selectedTool: SmartMatchedTool;
  files: File[];
  onBack: () => void;
  onSelectFile: (file: File) => void;
}

export function SmartDropSingleFileSubView({
  selectedTool,
  files,
  onBack,
  onSelectFile,
}: SmartDropSingleFileSubViewProps) {
  const { locale, t } = useI18n();
  return (
    <div className="space-y-[var(--space-3)]">
      <h2 className="font-semibold tracking-tight" style={{ color: 'var(--color-text)', fontSize: 'var(--text-lg)' }}>
        {t('toolPicker.pickFileTitle').replace('{tool}', getLocalizedToolSummary(selectedTool.tool, locale).title)}
      </h2>
      <ToolPickerSingleFileStep
        selectedTool={selectedTool}
        files={files}
        onBack={onBack}
        onSelectFile={onSelectFile}
      />
    </div>
  );
}
