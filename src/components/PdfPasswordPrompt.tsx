import { useId, useState, type FormEvent } from 'react';
import { Eye, EyeOff, Lock } from 'lucide-react';
import { useI18n } from '../i18n';

export interface PdfPasswordPromptProps {
  fileName?: string;
  error?: string | null;
  busy?: boolean;
  note?: string;
  onSubmit: (password: string) => void;
}

export function PdfPasswordPrompt({
  fileName,
  error,
  busy = false,
  note,
  onSubmit,
}: PdfPasswordPromptProps) {
  const { t } = useI18n();
  const resolvedNote = note ?? t('passwordPrompt.defaultNote');
  const inputId = useId();
  const [value, setValue] = useState('');
  const [visible, setVisible] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!value || busy) return;
    onSubmit(value);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="w-full space-y-[var(--space-3)] rounded-[var(--radius-md)] border p-[var(--space-3)]"
      style={{
        backgroundColor: 'var(--color-surface)',
        borderColor: error ? 'var(--color-error)' : 'var(--color-border)',
      }}
    >
      <div className="flex items-start gap-[var(--space-2)]">
        <Lock
          size={15}
          strokeWidth={1.75}
          className="mt-0.5 shrink-0"
          style={{ color: 'var(--color-accent)' }}
          aria-hidden="true"
        />
        <div className="min-w-0">
          <label
            htmlFor={inputId}
            className="block font-medium"
            style={{ color: 'var(--color-text)', fontSize: 'var(--text-sm)' }}
          >
            {fileName
              ? `${t('passwordPrompt.labelWithFilePrefix')}${fileName}`
              : t('passwordPrompt.labelDefault')}
          </label>
          <p
            className="mt-0.5 leading-snug"
            style={{ color: 'var(--color-text-muted)', fontSize: 'var(--text-xs)' }}
          >
            {resolvedNote}
          </p>
        </div>
      </div>

      <div className="flex flex-col gap-[var(--space-2)] sm:flex-row">
        <div className="relative flex-1">
          <input
            id={inputId}
            type={visible ? 'text' : 'password'}
            value={value}
            onChange={(e) => setValue(e.target.value)}
            disabled={busy}
            autoComplete="off"
            spellCheck={false}
            placeholder={t('passwordPrompt.placeholder')}
            className="min-h-[44px] w-full rounded-[var(--radius-md)] border pl-[var(--space-3)] pr-12 text-[var(--text-sm)] focus-visible:outline-2 focus-visible:outline-offset-2 disabled:opacity-60"
            style={{
              backgroundColor: 'var(--color-bg)',
              borderColor: error ? 'var(--color-error)' : 'var(--color-border)',
              color: 'var(--color-text)',
              outlineColor: 'var(--color-accent)',
            }}
          />
          <button
            type="button"
            onClick={() => setVisible((v) => !v)}
            disabled={busy}
            aria-label={visible ? t('passwordPrompt.hidePassword') : t('passwordPrompt.showPassword')}
            className="absolute right-0 top-0 flex h-11 w-11 items-center justify-center rounded-[var(--radius-md)] focus-visible:outline-2 focus-visible:outline-offset-[-2px] disabled:opacity-50"
            style={{ color: 'var(--color-text-muted)', outlineColor: 'var(--color-accent)' }}
          >
            {visible ? (
              <EyeOff size={16} strokeWidth={1.75} aria-hidden="true" />
            ) : (
              <Eye size={16} strokeWidth={1.75} aria-hidden="true" />
            )}
          </button>
        </div>

        <button
          type="submit"
          disabled={!value || busy}
          className="inline-flex min-h-[44px] shrink-0 items-center justify-center rounded-[var(--radius-md)] px-[var(--space-5)] text-[var(--text-sm)] font-medium transition-opacity duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 active:opacity-90 disabled:cursor-not-allowed disabled:opacity-45"
          style={{
            backgroundColor: 'var(--color-accent)',
            color: '#ffffff',
            outlineColor: 'var(--color-accent)',
          }}
        >
          {busy ? t('passwordPrompt.unlocking') : t('passwordPrompt.unlock')}
        </button>
      </div>

      {error && (
        <p
          role="alert"
          className="text-[var(--text-xs)] font-medium"
          style={{ color: 'var(--color-error)' }}
        >
          {error}
        </p>
      )}
    </form>
  );
}
