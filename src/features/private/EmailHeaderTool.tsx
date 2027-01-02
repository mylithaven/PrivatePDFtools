import { ToolEmptyPreview, ToolLayout } from '../../components/ToolLayout';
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
    fileItems,
    selectedId,
    activeLabel,
    fileError,
    analysis,
    reportEntries,
    handleFilesChange,
    handleSelectItem,
    handleRemoveItem,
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
      left={
        <EmailHeaderInputPanel
          rawInput={rawInput}
          files={files}
          fileItems={fileItems}
          selectedId={selectedId}
          fileError={fileError}
          onFilesChange={(f) => void handleFilesChange(f)}
          onSelectItem={handleSelectItem}
          onRemoveItem={handleRemoveItem}
          onLoadSample={handleLoadSample}
          onTextChange={handleTextChange}
          onReset={handleReset}
        />
      }
      right={
        analysis ? (
          <div
            className="rounded-[var(--radius-lg)] border p-[var(--space-4)] md:p-[var(--space-5)]"
            style={{
              backgroundColor: 'var(--color-surface)',
              borderColor: 'var(--color-border)',
            }}
          >
            <EmailHeaderResults
              analysis={analysis}
              activeLabel={activeLabel}
              reportEntries={reportEntries}
            />
          </div>
        ) : (
          <ToolEmptyPreview />
        )
      }
    />
  );
}

export default EmailHeaderTool;
