import { Check, Copy, Eye, EyeOff, KeyRound } from 'lucide-react';

export type LockFileMode = 'lock' | 'unlock';

interface LockFileFieldsProps {
  mode: LockFileMode;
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
  onOutputFilenameChange: (value: string) => void;
  disabled: boolean;
}

const INPUT_CLASS =
  'min-h-[44px] w-full rounded-[var(--radius-md)] border px-[var(--space-3)] text-[var(--text-sm)] focus-visible:outline-2 focus-visible:outline-offset-2 disabled:opacity-60';

export function LockFileFields({
  mode,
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
  onOutputFilenameChange,
  disabled,
}: LockFileFieldsProps) {
  if (mode === 'unlock') {
    return (
      <div className="space-y-1.5">
        <label
          htmlFor="lock-file-unlock-password"
          className="block text-[var(--text-sm)] font-medium"
          style={{ color: 'var(--color-text)' }}
        >
          File password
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
            placeholder="Enter password used to lock this file"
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
            aria-label={showPassword ? 'Hide password' : 'Show password'}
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
          Restores the original filename and file type once unlocked.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-[var(--space-4)]">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-[var(--text-sm)] font-medium" style={{ color: 'var(--color-text)' }}>
          Encryption password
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
              <span>{passwordCopied ? 'Copied' : 'Copy password'}</span>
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
            <span>Generate strong</span>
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
            Password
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
              placeholder="Enter password to lock file"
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
              aria-label={showPassword ? 'Hide passwords' : 'Show passwords'}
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
            Confirm password
          </label>
          <input
            id="lock-file-confirm"
            type={showPassword ? 'text' : 'password'}
            value={confirmPassword}
            disabled={disabled}
            autoComplete="new-password"
            spellCheck={false}
            onChange={(e) => onConfirmPasswordChange(e.target.value)}
            placeholder="Re-enter password"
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
              Passwords do not match.
            </p>
          )}
        </div>
      </div>

      <div className="space-y-1.5">
        <label
          htmlFor="lock-file-output-name"
          className="block text-[var(--text-sm)] font-medium"
          style={{ color: 'var(--color-text)' }}
        >
          Output filename
        </label>
        <input
          id="lock-file-output-name"
          type="text"
          value={outputFilename}
          disabled={disabled}
          onChange={(e) => onOutputFilenameChange(e.target.value)}
          placeholder="document.docx.locked"
          className={INPUT_CLASS}
          style={{
            backgroundColor: 'var(--color-bg)',
            borderColor: 'var(--color-border)',
            color: 'var(--color-text)',
            outlineColor: 'var(--color-accent)',
          }}
        />
        <p className="text-[var(--text-xs)]" style={{ color: 'var(--color-text-muted)' }}>
          Save your password before locking—lost passwords cannot be recovered.
        </p>
      </div>
    </div>
  );
}
