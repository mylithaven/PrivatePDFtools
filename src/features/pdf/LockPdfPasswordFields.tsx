import { Eye, EyeOff } from 'lucide-react';
import { useI18n } from '../../i18n';

interface LockPdfPasswordFieldsProps {
  encryptedState: 'unknown' | 'checking' | 'yes' | 'no';
  currentPassword: string;
  onCurrentPasswordChange: (value: string) => void;
  openPassword: string;
  onOpenPasswordChange: (value: string) => void;
  confirmPassword: string;
  onConfirmPasswordChange: (value: string) => void;
  showPasswords: boolean;
  onToggleShowPasswords: () => void;
  passwordMismatch: boolean;
  outputFilename: string;
  onOutputFilenameChange: (value: string) => void;
  disabled: boolean;
}

const INPUT_CLASS =
  'min-h-[44px] w-full rounded-[var(--radius-md)] border px-[var(--space-3)] text-[var(--text-sm)] focus-visible:outline-2 focus-visible:outline-offset-2 disabled:opacity-60';

export function LockPdfPasswordFields({
  encryptedState,
  currentPassword,
  onCurrentPasswordChange,
  openPassword,
  onOpenPasswordChange,
  confirmPassword,
  onConfirmPasswordChange,
  showPasswords,
  onToggleShowPasswords,
  passwordMismatch,
  outputFilename,
  onOutputFilenameChange,
  disabled,
}: LockPdfPasswordFieldsProps) {
  const { t } = useI18n();

  return (
    <>
      {encryptedState === 'yes' && (
        <div className="space-y-1.5">
          <label
            htmlFor="lock-current-password"
            className="block text-[var(--text-sm)] font-medium"
            style={{ color: 'var(--color-text)' }}
          >
            {t('lockPdf.currentPasswordLabel')}
          </label>
          <input
            id="lock-current-password"
            type={showPasswords ? 'text' : 'password'}
            value={currentPassword}
            disabled={disabled}
            autoComplete="off"
            spellCheck={false}
            onChange={(e) => onCurrentPasswordChange(e.target.value)}
            placeholder={t('lockPdf.currentPasswordPlaceholder')}
            className={INPUT_CLASS}
            style={{
              backgroundColor: 'var(--color-bg)',
              borderColor: 'var(--color-border)',
              color: 'var(--color-text)',
              outlineColor: 'var(--color-accent)',
            }}
          />
        </div>
      )}

      <div className="grid grid-cols-1 gap-[var(--space-4)] sm:grid-cols-2">
        <div className="space-y-1.5">
          <label
            htmlFor="lock-open-password"
            className="block text-[var(--text-sm)] font-medium"
            style={{ color: 'var(--color-text)' }}
          >
            {t('lockPdf.openPasswordLabel')}
          </label>
          <div className="relative flex items-center">
            <input
              id="lock-open-password"
              type={showPasswords ? 'text' : 'password'}
              value={openPassword}
              disabled={disabled}
              autoComplete="new-password"
              spellCheck={false}
              onChange={(e) => onOpenPasswordChange(e.target.value)}
              placeholder={t('lockPdf.openPasswordPlaceholder')}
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
              onClick={onToggleShowPasswords}
              aria-label={showPasswords ? t('lockPdf.hidePasswords') : t('lockPdf.showPasswords')}
              className="absolute right-1.5 flex h-9 w-9 items-center justify-center rounded-[var(--radius-sm)] focus-visible:outline-2 focus-visible:outline-offset-2"
              style={{ color: 'var(--color-text-muted)', outlineColor: 'var(--color-accent)' }}
            >
              {showPasswords ? (
                <EyeOff size={16} strokeWidth={1.75} aria-hidden="true" />
              ) : (
                <Eye size={16} strokeWidth={1.75} aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        <div className="space-y-1.5">
          <label
            htmlFor="lock-confirm-password"
            className="block text-[var(--text-sm)] font-medium"
            style={{ color: 'var(--color-text)' }}
          >
            {t('lockPdf.confirmPasswordLabel')}
          </label>
          <input
            id="lock-confirm-password"
            type={showPasswords ? 'text' : 'password'}
            value={confirmPassword}
            disabled={disabled}
            autoComplete="new-password"
            spellCheck={false}
            onChange={(e) => onConfirmPasswordChange(e.target.value)}
            placeholder={t('lockPdf.confirmPasswordPlaceholder')}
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
              {t('lockPdf.passwordMismatchInline')}
            </p>
          )}
        </div>
      </div>

      <div className="space-y-1.5">
        <label
          htmlFor="lock-pdf-filename"
          className="block text-[var(--text-sm)] font-medium"
          style={{ color: 'var(--color-text)' }}
        >
          {t('lockPdf.outputFilenameLabel')}
        </label>
        <input
          id="lock-pdf-filename"
          type="text"
          value={outputFilename}
          disabled={disabled}
          onChange={(e) => onOutputFilenameChange(e.target.value)}
          placeholder="document-locked"
          className={INPUT_CLASS}
          style={{
            backgroundColor: 'var(--color-bg)',
            borderColor: 'var(--color-border)',
            color: 'var(--color-text)',
            outlineColor: 'var(--color-accent)',
          }}
        />
        <p className="text-[var(--text-xs)]" style={{ color: 'var(--color-text-muted)' }}>
          {t('lockPdf.memoryWarning')}
        </p>
      </div>
    </>
  );
}
