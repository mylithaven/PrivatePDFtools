import { Check, Copy } from 'lucide-react';
import { ProcessingStatus, type ProcessingState } from '../../../components/ProcessingStatus';
import { useI18n } from '../../../i18n';
import { TEXT_ENVELOPE_PREFIX } from '../../../services/lockFileService';
import { TEXTAREA_CLASS, type TextCryptoMode } from './lockTextHelpers';

export interface LockTextOutputCardProps {
  textMode: TextCryptoMode;
  status: ProcessingState;
  progress: number;
  statusMessage: string;
  outputText: string;
  outputCopied: boolean;
  onCopyOutput: () => void;
}

export function LockTextOutputCard({
  textMode,
  status,
  progress,
  statusMessage,
  outputText,
  outputCopied,
  onCopyOutput,
}: LockTextOutputCardProps) {
  const { t } = useI18n();

  return (
    <div
      className="space-y-[var(--space-3)] rounded-[var(--radius-lg)] border p-[var(--space-4)]"
      style={{
        backgroundColor: 'var(--color-surface)',
        borderColor: 'var(--color-border)',
      }}
    >
      <ProcessingStatus state={status} progress={progress} message={statusMessage} />
      {outputText && status === 'success' && (
        <div className="space-y-2">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <label
              htmlFor="lock-text-output"
              className="text-[var(--text-sm)] font-medium"
              style={{ color: 'var(--color-text)' }}
            >
              {textMode === 'encrypt'
                ? t('lockFile.text.outputEncryptLabel')
                : t('lockFile.text.outputDecryptLabel')}
            </label>
            <button
              type="button"
              onClick={onCopyOutput}
              className="inline-flex min-h-[36px] items-center gap-1.5 rounded-[var(--radius-sm)] border px-3 text-[var(--text-xs)] font-medium transition-colors"
              style={{
                backgroundColor: 'var(--color-accent-soft)',
                borderColor: 'var(--color-border)',
                color: 'var(--color-accent)',
              }}
            >
              {outputCopied ? (
                <Check size={14} aria-hidden="true" />
              ) : (
                <Copy size={14} aria-hidden="true" />
              )}
              <span>
                {outputCopied ? t('lockFile.fields.copied') : t('lockFile.text.copyOutput')}
              </span>
            </button>
          </div>
          <textarea
            id="lock-text-output"
            readOnly
            rows={textMode === 'encrypt' ? 4 : 5}
            value={outputText}
            onFocus={(e) => e.currentTarget.select()}
            className={TEXTAREA_CLASS}
            style={{
              backgroundColor: 'var(--color-bg)',
              borderColor: 'var(--color-border)',
              color: 'var(--color-text)',
              outlineColor: 'var(--color-accent)',
            }}
          />
          {textMode === 'encrypt' && (
            <p className="text-[var(--text-xs)]" style={{ color: 'var(--color-text-muted)' }}>
              {t('lockFile.text.keepPrefixBefore')} <code>{TEXT_ENVELOPE_PREFIX}</code>.{' '}
              {t('lockFile.text.keepPrefixAfter')}
            </p>
          )}
        </div>
      )}
    </div>
  );
}
