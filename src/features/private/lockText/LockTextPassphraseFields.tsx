import { Check, Copy, Eye, EyeOff, KeyRound } from 'lucide-react';
import { useI18n } from '../../../i18n';
import type { TextCryptoMode } from './lockTextHelpers';

export interface LockTextPassphraseFieldsProps {
  textMode: TextCryptoMode;
  passphrase: string;
  confirmPassphrase: string;
  showPassphrase: boolean;
  passphraseCopied: boolean;
  isProcessing: boolean;
  mismatch: boolean;
  onPassphraseChange: (value: string) => void;
  onConfirmPassphraseChange: (value: string) => void;
  onToggleShowPassphrase: () => void;
  onCopyPassphrase: () => void;
  onGeneratePassphrase: () => void;
}

export function LockTextPassphraseFields({
  textMode,
  passphrase,
  confirmPassphrase,
  showPassphrase,
  passphraseCopied,
  isProcessing,
  mismatch,
  onPassphraseChange,
  onConfirmPassphraseChange,
  onToggleShowPassphrase,
  onCopyPassphrase,
  onGeneratePassphrase,
}: LockTextPassphraseFieldsProps) {
  const { t } = useI18n();

  return (
    <div className="space-y-[var(--space-3)]">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-[var(--text-sm)] font-medium" style={{ color: 'var(--color-text)' }}>
          {t('lockFile.text.passphraseHeading')}
        </span>
        {textMode === 'encrypt' && (
          <div className="flex items-center gap-2">
            {passphrase && (
              <button
                type="button"
                disabled={isProcessing}
                onClick={onCopyPassphrase}
                className="inline-flex min-h-[34px] items-center gap-1.5 rounded-[var(--radius-sm)] border px-2.5 text-[var(--text-xs)] font-medium transition-colors disabled:opacity-50"
                style={{
                  backgroundColor: 'var(--color-bg)',
                  borderColor: 'var(--color-border)',
                  color: 'var(--color-text)',
                }}
              >
                {passphraseCopied ? (
                  <Check size={13} aria-hidden="true" />
                ) : (
                  <Copy size={13} aria-hidden="true" />
                )}
                <span>
                  {passphraseCopied
                    ? t('lockFile.fields.copied')
                    : t('lockFile.text.copyPassphrase')}
                </span>
              </button>
            )}
            <button
              type="button"
              disabled={isProcessing}
              onClick={onGeneratePassphrase}
              className="inline-flex min-h-[34px] items-center gap-1.5 rounded-[var(--radius-sm)] border px-2.5 text-[var(--text-xs)] font-medium transition-colors disabled:opacity-50"
              style={{
                backgroundColor: 'var(--color-accent-soft)',
                borderColor: 'var(--color-border)',
                color: 'var(--color-accent)',
              }}
            >
              <KeyRound size={13} aria-hidden="true" />
              <span>{t('lockFile.fields.generateStrong')}</span>
            </button>
          </div>
        )}
      </div>

      <div
        className={
          textMode === 'encrypt'
            ? 'grid grid-cols-1 gap-[var(--space-4)] sm:grid-cols-2'
            : 'max-w-md'
        }
      >
        <div className="space-y-1.5">
          <label
            htmlFor="lock-text-passphrase"
            className="block text-[var(--text-xs)] font-medium"
            style={{ color: 'var(--color-text-muted)' }}
          >
            {textMode === 'encrypt'
              ? t('lockFile.text.enterPassphrase')
              : t('lockFile.text.passphraseUsed')}
          </label>
          <div className="relative flex items-center">
            <input
              id="lock-text-passphrase"
              type={showPassphrase ? 'text' : 'password'}
              value={passphrase}
              disabled={isProcessing}
              autoComplete={textMode === 'encrypt' ? 'new-password' : 'off'}
              spellCheck={false}
              onChange={(e) => onPassphraseChange(e.target.value)}
              placeholder={
                textMode === 'encrypt'
                  ? t('lockFile.text.enterStrongPassphrase')
                  : t('lockFile.text.enterPassphrase')
              }
              className="min-h-[44px] w-full rounded-[var(--radius-md)] border py-2 pr-11 pl-[var(--space-3)] text-[var(--text-sm)] focus-visible:outline-2 focus-visible:outline-offset-2 disabled:opacity-60"
              style={{
                backgroundColor: 'var(--color-bg)',
                borderColor: 'var(--color-border)',
                color: 'var(--color-text)',
                outlineColor: 'var(--color-accent)',
              }}
            />
            <button
              type="button"
              onClick={onToggleShowPassphrase}
              aria-label={
                showPassphrase
                  ? t('lockFile.text.hidePassphrase')
                  : t('lockFile.text.showPassphrase')
              }
              className="absolute right-1.5 flex h-9 w-9 items-center justify-center rounded-[var(--radius-sm)] focus-visible:outline-2 focus-visible:outline-offset-2"
              style={{ color: 'var(--color-text-muted)', outlineColor: 'var(--color-accent)' }}
            >
              {showPassphrase ? (
                <EyeOff size={16} strokeWidth={1.75} aria-hidden="true" />
              ) : (
                <Eye size={16} strokeWidth={1.75} aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {textMode === 'encrypt' && (
          <div className="space-y-1.5">
            <label
              htmlFor="lock-text-confirm-passphrase"
              className="block text-[var(--text-xs)] font-medium"
              style={{ color: 'var(--color-text-muted)' }}
            >
              {t('lockFile.text.confirmPassphrase')}
            </label>
            <input
              id="lock-text-confirm-passphrase"
              type={showPassphrase ? 'text' : 'password'}
              value={confirmPassphrase}
              disabled={isProcessing}
              autoComplete="new-password"
              spellCheck={false}
              onChange={(e) => onConfirmPassphraseChange(e.target.value)}
              placeholder={t('lockFile.text.reenterPassphrase')}
              className="min-h-[44px] w-full rounded-[var(--radius-md)] border px-[var(--space-3)] text-[var(--text-sm)] focus-visible:outline-2 focus-visible:outline-offset-2 disabled:opacity-60"
              style={{
                backgroundColor: 'var(--color-bg)',
                borderColor: mismatch ? 'var(--color-error)' : 'var(--color-border)',
                color: 'var(--color-text)',
                outlineColor: 'var(--color-accent)',
              }}
            />
            {mismatch && (
              <p className="text-[var(--text-xs)]" style={{ color: 'var(--color-error)' }}>
                {t('lockFile.text.passphrasesMismatch')}
              </p>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
