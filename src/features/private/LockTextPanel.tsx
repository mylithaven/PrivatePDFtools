import { useEffect, useState, type FormEvent } from 'react';
import {
  AlertTriangle,
  Check,
  Copy,
  Eye,
  EyeOff,
  KeyRound,
  Lock,
  Unlock,
} from 'lucide-react';
import { ProcessingStatus, type ProcessingState } from '../../components/ProcessingStatus';
import { useI18n } from '../../i18n';
import { getFriendlyErrorMessage } from '../../lib';
import {
  TEXT_ENVELOPE_PREFIX,
  decryptTextWithPassphrase,
  encryptTextWithPassphrase,
  generateStrongFilePassword,
  looksLikeLockedText,
} from '../../services/lockFileService';

export type TextCryptoMode = 'encrypt' | 'decrypt';

interface LockTextPanelProps {
  resetSignal: number;
  onHasContentChange: (hasContent: boolean) => void;
}

const TEXTAREA_CLASS =
  'w-full rounded-[var(--radius-md)] border p-[var(--space-3)] font-mono text-[var(--text-xs)] leading-relaxed focus-visible:outline-2 focus-visible:outline-offset-2 disabled:opacity-60 sm:text-[var(--text-sm)]';

export function LockTextPanel({ resetSignal, onHasContentChange }: LockTextPanelProps) {
  const { locale, t } = useI18n();
  const [textMode, setTextMode] = useState<TextCryptoMode>('encrypt');
  const [inputText, setInputText] = useState('');
  const [passphrase, setPassphrase] = useState('');
  const [confirmPassphrase, setConfirmPassphrase] = useState('');
  const [showPassphrase, setShowPassphrase] = useState(false);
  const [passphraseCopied, setPassphraseCopied] = useState(false);

  const [status, setStatus] = useState<ProcessingState>('idle');
  const [progress, setProgress] = useState(0);
  const [statusMessage, setStatusMessage] = useState('');
  const [outputText, setOutputText] = useState('');
  const [outputCopied, setOutputCopied] = useState(false);

  useEffect(() => {
    onHasContentChange(Boolean(inputText || passphrase || outputText));
  }, [inputText, passphrase, outputText, onHasContentChange]);

  useEffect(() => {
    if (resetSignal === 0) return;
    setInputText('');
    setPassphrase('');
    setConfirmPassphrase('');
    setShowPassphrase(false);
    setPassphraseCopied(false);
    setOutputText('');
    setOutputCopied(false);
    setStatus('idle');
    setProgress(0);
    setStatusMessage('');
  }, [resetSignal]);

  const isProcessing = status === 'processing';
  const mismatch =
    textMode === 'encrypt' &&
    passphrase.length > 0 &&
    confirmPassphrase.length > 0 &&
    passphrase !== confirmPassphrase;
  const missingConfirm =
    textMode === 'encrypt' && passphrase.length > 0 && confirmPassphrase.length === 0;
  const detectedEncryptedInEncryptMode =
    textMode === 'encrypt' && looksLikeLockedText(inputText);

  const canSubmit =
    inputText.length > 0 &&
    passphrase.length > 0 &&
    !mismatch &&
    !missingConfirm &&
    !isProcessing;

  const clearOutput = () => {
    setOutputText('');
    setOutputCopied(false);
    setStatus('idle');
    setProgress(0);
    setStatusMessage('');
  };

  const handleModeSwitch = (next: TextCryptoMode) => {
    if (isProcessing || textMode === next) return;
    setTextMode(next);
    setPassphrase('');
    setConfirmPassphrase('');
    setPassphraseCopied(false);
    clearOutput();
  };

  const handleGeneratePassphrase = () => {
    const generated = generateStrongFilePassword(24);
    setPassphrase(generated);
    setConfirmPassphrase(generated);
    setShowPassphrase(true);
    setPassphraseCopied(false);
    if (status === 'error') clearOutput();
  };

  const handleCopyText = async (
    value: string,
    setFlag: (val: boolean) => void
  ) => {
    if (!value) return;
    try {
      await navigator.clipboard.writeText(value);
      setFlag(true);
      window.setTimeout(() => setFlag(false), 1800);
    } catch {
      setFlag(false);
    }
  };

  const handleSubmit = async (e?: FormEvent) => {
    e?.preventDefault();
    if (!canSubmit) return;

    const currentInput = inputText;
    const currentPassphrase = passphrase;

    clearOutput();
    setStatus('processing');
    setProgress(35);
    setStatusMessage(
      textMode === 'encrypt'
        ? t('lockFile.text.derivingEncrypt')
        : t('lockFile.text.derivingDecrypt')
    );

    try {
      if (textMode === 'encrypt') {
        const encrypted = await encryptTextWithPassphrase(currentInput, currentPassphrase);
        setOutputText(encrypted);
        setProgress(100);
        setStatus('success');
        setStatusMessage(t('lockFile.text.encryptedSuccess'));
      } else {
        const decrypted = await decryptTextWithPassphrase(currentInput, currentPassphrase);
        setOutputText(decrypted);
        setPassphrase('');
        setConfirmPassphrase('');
        setShowPassphrase(false);
        setProgress(100);
        setStatus('success');
        setStatusMessage(t('lockFile.text.decryptedSuccess'));
      }
    } catch (err) {
      setStatus('error');
      setProgress(0);
      setStatusMessage(getFriendlyErrorMessage(err, locale));
    }
  };

  return (
    <form onSubmit={(e) => void handleSubmit(e)} className="space-y-[var(--space-4)]">
      <div
        role="alert"
        className="flex items-start gap-2.5 rounded-[var(--radius-md)] border px-[var(--space-3)] py-[var(--space-3)] text-[var(--text-xs)]"
        style={{
          backgroundColor: 'var(--color-warning-soft)',
          borderColor: 'var(--color-warning)',
          color: 'var(--color-text)',
        }}
      >
        <AlertTriangle
          size={16}
          className="mt-0.5 shrink-0"
          style={{ color: 'var(--color-warning)' }}
          aria-hidden="true"
        />
        <p className="leading-snug">
          <strong>{t('lockFile.text.warningStrong')}</strong>{' '}
          {t('lockFile.text.warningBeforeAlgo')}{' '}
          <strong>AES-256-GCM</strong>, {t('lockFile.text.warningAnd')}{' '}
          <strong>{t('lockFile.text.algoIterations')}</strong>.{' '}
          {t('lockFile.text.warningAfterAlgo')}
        </p>
      </div>

      <div
        role="tablist"
        aria-label={t('lockFile.text.actionAriaLabel')}
        className="grid max-w-xs grid-cols-2 gap-1 rounded-[var(--radius-md)] border p-1"
        style={{
          backgroundColor: 'var(--color-bg)',
          borderColor: 'var(--color-border)',
        }}
      >
        {(
          [
            { id: 'encrypt', label: t('lockFile.text.encrypt') },
            { id: 'decrypt', label: t('lockFile.text.decrypt') },
          ] as const
        ).map((opt) => {
          const active = textMode === opt.id;
          return (
            <button
              key={opt.id}
              type="button"
              role="tab"
              aria-selected={active}
              disabled={isProcessing}
              onClick={() => handleModeSwitch(opt.id)}
              className="min-h-[40px] rounded-[var(--radius-sm)] px-3 text-[var(--text-sm)] font-medium transition-colors"
              style={{
                backgroundColor: active ? 'var(--color-surface)' : 'transparent',
                color: active ? 'var(--color-text)' : 'var(--color-text-muted)',
                boxShadow: active ? '0 1px 2px rgba(0, 0, 0, 0.06)' : 'none',
              }}
            >
              {opt.label}
            </button>
          );
        })}
      </div>

      <div className="space-y-1.5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <label
            htmlFor="lock-text-input"
            className="text-[var(--text-sm)] font-medium"
            style={{ color: 'var(--color-text)' }}
          >
            {textMode === 'encrypt'
              ? t('lockFile.text.inputEncryptLabel')
              : t('lockFile.text.inputDecryptLabel')}
          </label>
          <div className="flex items-center gap-3 text-[var(--text-xs)]" style={{ color: 'var(--color-text-muted)' }}>
            <span className="tabular-nums">
              {t('lockFile.text.charCount').replace('{count}', inputText.length.toLocaleString('en-US'))}
            </span>
            {inputText && (
              <button
                type="button"
                disabled={isProcessing}
                onClick={() => {
                  setInputText('');
                  clearOutput();
                }}
                className="font-medium underline-offset-2 hover:underline disabled:opacity-50"
                style={{ color: 'var(--color-accent)' }}
              >
                {t('lockFile.text.clear')}
              </button>
            )}
          </div>
        </div>
        <textarea
          id="lock-text-input"
          rows={5}
          value={inputText}
          disabled={isProcessing}
          spellCheck={textMode === 'encrypt'}
          onChange={(e) => {
            setInputText(e.target.value);
            if (status === 'error') clearOutput();
          }}
          placeholder={
            textMode === 'encrypt'
              ? t('lockFile.text.inputEncryptPlaceholder')
              : t('lockFile.text.inputDecryptPlaceholder').replace('{prefix}', TEXT_ENVELOPE_PREFIX)
          }
          className={TEXTAREA_CLASS}
          style={{
            backgroundColor: 'var(--color-bg)',
            borderColor: 'var(--color-border)',
            color: 'var(--color-text)',
            outlineColor: 'var(--color-accent)',
          }}
        />
        {detectedEncryptedInEncryptMode && (
          <div
            className="flex flex-wrap items-center justify-between gap-2 rounded-[var(--radius-sm)] border px-3 py-2 text-[var(--text-xs)]"
            style={{
              backgroundColor: 'var(--color-accent-soft)',
              borderColor: 'var(--color-border)',
              color: 'var(--color-text)',
            }}
          >
            <span>
              {t('lockFile.text.detectedEncrypted').replace('{prefix}', TEXT_ENVELOPE_PREFIX)}
            </span>
            <button
              type="button"
              onClick={() => handleModeSwitch('decrypt')}
              className="font-semibold underline underline-offset-2"
              style={{ color: 'var(--color-accent)' }}
            >
              {t('lockFile.text.switchToDecrypt')}
            </button>
          </div>
        )}
      </div>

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
                  onClick={() => void handleCopyText(passphrase, setPassphraseCopied)}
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
                onClick={handleGeneratePassphrase}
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
                onChange={(e) => {
                  setPassphrase(e.target.value);
                  setPassphraseCopied(false);
                  if (status === 'error') clearOutput();
                }}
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
                onClick={() => setShowPassphrase((prev) => !prev)}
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
                onChange={(e) => {
                  setConfirmPassphrase(e.target.value);
                  if (status === 'error') clearOutput();
                }}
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

      <div>
        <button
          type="submit"
          disabled={!canSubmit}
          className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-[var(--radius-md)] px-[var(--space-6)] py-[var(--space-2)] font-medium transition-opacity duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 active:opacity-90 disabled:cursor-not-allowed disabled:opacity-45 sm:w-auto"
          style={{
            backgroundColor: 'var(--color-accent)',
            color: '#ffffff',
            fontSize: 'var(--text-sm)',
            outlineColor: 'var(--color-accent)',
          }}
        >
          {textMode === 'encrypt' ? (
            <Lock size={16} strokeWidth={1.75} aria-hidden="true" />
          ) : (
            <Unlock size={16} strokeWidth={1.75} aria-hidden="true" />
          )}
          <span>
            {isProcessing
              ? textMode === 'encrypt'
                ? t('lockFile.text.encrypting')
                : t('lockFile.text.decrypting')
              : textMode === 'encrypt'
                ? t('lockFile.text.encrypt')
                : t('lockFile.text.decrypt')}
          </span>
        </button>
      </div>

      {(status !== 'idle' || outputText) && (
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
                  onClick={() => void handleCopyText(outputText, setOutputCopied)}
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
      )}
    </form>
  );
}
