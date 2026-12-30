import { ToolLayout } from '../../components/ToolLayout';
import { useI18n } from '../../i18n';
import { EmailHeaderInputPanel } from './emailHeader/EmailHeaderInputPanel';
import { EmailHeaderResults } from './emailHeader/EmailHeaderResults';
import { useEmailHeaderState } from './emailHeader/useEmailHeaderState';

export interface EmailHeaderToolProps {
  onBack: () => void;
}

export function EmailHeaderTool({ onBack }: EmailHeaderToolProps) {
  const { t } = useI18n();
  const {
    rawInput,
    files,
    fileError,
    analysis,
    handleFilesChange,
    handleLoadSample,
    handleTextChange,
    handleReset,
  } = useEmailHeaderState();

  return (
    <ToolLayout
      title={t('emailHeader.title')}
      description={t('emailHeader.description')}
      onBack={onBack}
      backLabel={t('private.backLabel')}
      onReset={rawInput || files.length > 0 ? handleReset : undefined}
      privacyNote={t('emailHeader.privacyNote')}
      dropzone={
        <EmailHeaderInputPanel
          rawInput={rawInput}
          files={files}
          fileError={fileError}
          onFilesChange={(f) => void handleFilesChange(f)}
          onLoadSample={handleLoadSample}
          onTextChange={handleTextChange}
          onReset={handleReset}
        />
      }
      settings={analysis ? <EmailHeaderResults analysis={analysis} /> : null}
    />
  );
}

export default EmailHeaderTool;
