import { AlertCircle, ShieldAlert, Trash2 } from 'lucide-react';
import { FileDropzone } from '../../../components/FileDropzone';
import { useI18n } from '../../../i18n';
import { EmailHeaderFileList, type EmailHeaderFileItem } from './EmailHeaderFileList';

export interface EmailHeaderInputPanelProps {
  rawInput: string;
  files: File[];
  fileItems: readonly EmailHeaderFileItem[];
  selectedId: string | null;
  fileError: string | null;
  onFilesChange: (incoming: File[]) => void;
  onSelectItem: (id: string) => void;
  onRemoveItem: (id: string) => void;
  onLoadSample: () => void;
  onTextChange: (nextValue: string) => void;
  onReset: () => void;
}

export function EmailHeaderInputPanel({
  rawInput,
  files,
  fileItems,
  selectedId,
  fileError,
  onFilesChange,
  onSelectItem,
  onRemoveItem,
  onLoadSample,
  onTextChange,
  onReset,
}: EmailHeaderInputPanelProps) {
  const { t } = useI18n();

  return (
    <div className="space-y-[var(--space-4)]">
      {/* Mandatory verification disclaimer */}
      <div
        role="alert"
        className="flex items-start gap-[var(--space-3)] rounded-[var(--radius-md)] border px-[var(--space-4)] py-[var(--space-3)] text-[var(--text-sm)] leading-relaxed"
        style={{
          backgroundColor: 'var(--color-warning-soft)',
          borderColor: 'var(--color-warning)',
          color: 'var(--color-text)',
        }}
      >
        <ShieldAlert
          size={18}
          className="mt-0.5 shrink-0"
          style={{ color: 'var(--color-warning)' }}
          aria-hidden="true"
        />
        <p>
          <strong>{t('emailHeader.disclaimerStrong')}</strong>{' '}
          {t('emailHeader.disclaimerBeforeCode')}{' '}
          <code className="font-mono text-[var(--text-xs)]">Authentication-Results</code>{' '}
          {t('emailHeader.disclaimerAfterCode')}
        </p>
      </div>

      <FileDropzone
        files={files}
        onFilesChange={onFilesChange}
        accept=".eml,.txt,message/rfc822,text/plain"
        multiple
        label={fileItems.length > 0 ? t('emailHeader.dropzone.addMore') : t('emailHeader.dropzone.choose')}
        hint={t('emailHeader.dropzone.hint')}
        showFileList={false}
      />

      {fileItems.length > 0 && (
        <EmailHeaderFileList
          items={fileItems}
          selectedId={selectedId}
          onSelect={onSelectItem}
          onRemove={onRemoveItem}
        />
      )}

      {fileError && (
        <div
          role="alert"
          className="flex items-start gap-2 rounded-[var(--radius-md)] border px-3 py-2 text-[var(--text-sm)]"
          style={{
            backgroundColor: 'var(--color-error-soft)',
            borderColor: 'var(--color-error)',
            color: 'var(--color-error)',
          }}
        >
          <AlertCircle size={16} className="mt-0.5 shrink-0" aria-hidden="true" />
          <span>{fileError}</span>
        </div>
      )}

      <div className="space-y-[var(--space-2)]">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <label
            htmlFor="email-header-input"
            className="text-[var(--text-sm)] font-medium"
            style={{ color: 'var(--color-text)' }}
          >
            {t('emailHeader.pasteLabel')}
          </label>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onLoadSample}
              className="min-h-[32px] rounded-[var(--radius-sm)] border px-2.5 text-[var(--text-xs)] font-medium transition-colors hover:border-[var(--color-accent)]"
              style={{
                backgroundColor: 'var(--color-surface)',
                borderColor: 'var(--color-border)',
                color: 'var(--color-text)',
              }}
            >
              {t('emailHeader.loadSample')}
            </button>
            {rawInput && (
              <button
                type="button"
                onClick={onReset}
                className="inline-flex min-h-[32px] items-center gap-1 rounded-[var(--radius-sm)] border px-2.5 text-[var(--text-xs)] font-medium hover:border-[var(--color-error)]"
                style={{
                  backgroundColor: 'var(--color-surface)',
                  borderColor: 'var(--color-border)',
                  color: 'var(--color-text-muted)',
                }}
              >
                <Trash2 size={13} aria-hidden="true" />
                <span>{t('emailHeader.clear')}</span>
              </button>
            )}
          </div>
        </div>

        <textarea
          id="email-header-input"
          rows={7}
          value={rawInput}
          onChange={(e) => onTextChange(e.target.value)}
          spellCheck={false}
          placeholder={t('emailHeader.placeholder')}
          className="w-full resize-y rounded-[var(--radius-md)] border p-[var(--space-3)] font-mono text-[var(--text-xs)] leading-relaxed focus-visible:outline-2 focus-visible:outline-offset-2"
          style={{
            backgroundColor: 'var(--color-surface)',
            borderColor: 'var(--color-border)',
            color: 'var(--color-text)',
            outlineColor: 'var(--color-accent)',
          }}
        />
      </div>
    </div>
  );
}
