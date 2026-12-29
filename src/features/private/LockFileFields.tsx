import { Check, Copy, Eye, EyeOff, KeyRound } from 'lucide-react';
import { useI18n } from '../../i18n';

export type LockFileMode = 'lock' | 'unlock';

interface LockFileFieldsProps {
  mode: LockFileMode;
  queueCount?: number;
  password: string;
  onPasswordChange: (value: string) => void;
  confirmPassword: string;
  onConfirmPasswordChange: (value: string) => void;
  showPassword: boolean;
  onToggleShowPassword: () => void;
  onGeneratePassword: () => void;
  passwordCopied: boolean;
  onCopyPassword: () => void;
  passwordMismatch: boolean;
  outputFilename: string;
  resolvedOutputFilename: string;
  onOutputFilenameChange: (value: string) => void;
  disabled: boolean;
}

const INPUT_CLASS =
  'min-h-[44px] w-full rounded-[var(--radius-md)] border px-[var(--space-3)] text-[var(--text-sm)] focus-visible:outline-2 focus-visible:outline-offset-2 disabled:opacity-60';

export function LockFileFields({
  mode,
  queueCount = 1,
  password,
  onPasswordChange,
  confirmPassword,
  onConfirmPasswordChange,
  showPassword,
  onToggleShowPassword,
  onGeneratePassword,
  passwordCopied,
  onCopyPassword,
  passwordMismatch,
  outputFilename,
  resolvedOutputFilename,
  onOutputFilenameChange,
  disabled,
}: LockFileFieldsProps) {
  const { t } = useI18n();
  const isBatch = queueCount > 1;

  if (mode === 'unlock') {
    return (
      <div className="space-y-1.5">
        <label
          htmlFor="lock-file-unlock-password"
          className="block text-[var(--text-sm)] font-medium"
          style={{ color: 'var(--color-text)' }}
        >
          {t('lockFile.fields.filePassword')}
        </label>
        <div className="relative flex items-center">
          <input
            id="lock-file-unlock-password"
            type={showPassword ? 'text' : 'password'}
            value={password}
            disabled={disabled}
            autoComplete="off"
            spellCheck={false}
            onChange={(e) => onPasswordChange(e.target.value)}
            placeholder={t('lockFile.fields.unlockPlaceholder')}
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
            onClick={onToggleShowPassword}
            aria-label={
              showPassword ? t('lockFile.fields.hidePassword') : t('lockFile.fields.showPassword')
            }
            className="absolute right-1.5 flex h-9 w-9 items-center justify-center rounded-[var(--radius-sm)] focus-visible:outline-2 focus-visible:outline-offset-2"
            style={{ color: 'var(--color-text-muted)', outlineColor: 'var(--color-accent)' }}
          >
            {showPassword ? (
              <EyeOff size={16} strokeWidth={1.75} aria-hidden="true" />
            ) : (
              <Eye size={16} strokeWidth={1.75} aria-hidden="true" />
            )}
          </button>
        </div>
        <p className="text-[var(--text-xs)]" style={{ color: 'var(--color-text-muted)' }}>
          {isBatch ? t('lockFile.fields.sharedUnlockHint') : t('lockFile.fields.unlockHint')}
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-[var(--space-4)]">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-[var(--text-sm)] font-medium" style={{ color: 'var(--color-text)' }}>
          {t('lockFile.fields.encryptionPassword')}
        </span>
        <div className="flex items-center gap-2">
          {password && (
            <button
              type="button"
              disabled={disabled}
              onClick={onCopyPassword}
              className="inline-flex min-h-[34px] items-center gap-1.5 rounded-[var(--radius-sm)] border px-2.5 text-[var(--text-xs)] font-medium transition-colors disabled:opacity-50"
              style={{
                backgroundColor: 'var(--color-bg)',
                borderColor: 'var(--color-border)',
                color: 'var(--color-text)',
              }}
            >
              {passwordCopied ? <Check size={13} aria-hidden="true" /> : <Copy size={13} aria-hidden="true" />}
              <span>{passwordCopied ? t('lockFile.fields.copied') : t('lockFile.fields.copyPassword')}</span>
            </button>
          )}
          <button
            type="button"
            disabled={disabled}
            onClick={onGeneratePassword}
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
      </div>

      <div className="grid grid-cols-1 gap-[var(--space-4)] sm:grid-cols-2">
        <div className="space-y-1.5">
          <label
            htmlFor="lock-file-password"
            className="block text-[var(--text-sm)] font-medium"
            style={{ color: 'var(--color-text)' }}
          >
            {t('lockFile.fields.password')}
          </label>
          <div className="relative flex items-center">
            <input
              id="lock-file-password"
              type={showPassword ? 'text' : 'password'}
              value={password}
              disabled={disabled}
              autoComplete="new-password"
              spellCheck={false}
              onChange={(e) => onPasswordChange(e.target.value)}
              placeholder={t('lockFile.fields.lockPlaceholder')}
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
              onClick={onToggleShowPassword}
              aria-label={
                showPassword ? t('lockFile.fields.hidePasswords') : t('lockFile.fields.showPasswords')
              }
              className="absolute right-1.5 flex h-9 w-9 items-center justify-center rounded-[var(--radius-sm)] focus-visible:outline-2 focus-visible:outline-offset-2"
              style={{ color: 'var(--color-text-muted)', outlineColor: 'var(--color-accent)' }}
            >
              {showPassword ? (
                <EyeOff size={16} strokeWidth={1.75} aria-hidden="true" />
              ) : (
                <Eye size={16} strokeWidth={1.75} aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        <div className="space-y-1.5">
          <label
            htmlFor="lock-file-confirm"
            className="block text-[var(--text-sm)] font-medium"
            style={{ color: 'var(--color-text)' }}
          >
            {t('lockFile.fields.confirmPassword')}
          </label>
          <input
            id="lock-file-confirm"
            type={showPassword ? 'text' : 'password'}
            value={confirmPassword}
            disabled={disabled}
            autoComplete="new-password"
            spellCheck={false}
            onChange={(e) => onConfirmPasswordChange(e.target.value)}
            placeholder={t('lockFile.fields.confirmPlaceholder')}
            className={INPUT_CLASS}
            style={{
              backgroundColor: 'var(--color-bg)',
              borderColor: passwordMismatch ? 'var(--color-error)' : 'var(--color-border)',
              color: 'var(--color-text)',
              outlineColor: 'var(--color-accent)',
            }}
          />
          {passwordMismatch && (
            <p className="text-[var(--text-xs)]" style={{ color: 'var(--color-error)' }}>
              {t('lockFile.fields.passwordsMismatch')}
            </p>
          )}
        </div>
      </div>

      {isBatch ? (
        <div className="space-y-1 text-[var(--text-xs)]" style={{ color: 'var(--color-text-muted)' }}>
          <p>{t('lockFile.fields.sharedLockHint')}</p>
          <p>{t('lockFile.fields.lockedContainerNote')}</p>
          <p className="font-medium" style={{ color: 'var(--color-warning)' }}>
            {t('lockFile.fields.saveWarning')}
          </p>
        </div>
      ) : (
        <div className="space-y-1.5">
          <label
            htmlFor="lock-file-output-name"
            className="block text-[var(--text-sm)] font-medium"
            style={{ color: 'var(--color-text)' }}
          >
            {t('lockFile.fields.outputFilename')}
          </label>
          <input
            id="lock-file-output-name"
            type="text"
            value={outputFilename}
            disabled={disabled}
            onChange={(e) => onOutputFilenameChange(e.target.value)}
            placeholder={t('lockFile.fields.outputPlaceholder')}
            className={INPUT_CLASS}
            style={{
              backgroundColor: 'var(--color-bg)',
              borderColor: 'var(--color-border)',
              color: 'var(--color-text)',
              outlineColor: 'var(--color-accent)',
            }}
          />
          {resolvedOutputFilename && (
            <p className="text-[var(--text-xs)]" style={{ color: 'var(--color-text)' }}>
              <span style={{ color: 'var(--color-text-muted)' }}>
                {t('lockFile.fields.savedAsLabel')}{' '}
              </span>
              <span className="font-mono break-all">{resolvedOutputFilename}</span>
            </p>
          )}
          <p className="text-[var(--text-xs)]" style={{ color: 'var(--color-text-muted)' }}>
            {t('lockFile.fields.lockedContainerNote')}
          </p>
          <p className="text-[var(--text-xs)] font-medium" style={{ color: 'var(--color-warning)' }}>
            {t('lockFile.fields.saveWarning')}
          </p>
        </div>
      )}
    </div>
  );
}
