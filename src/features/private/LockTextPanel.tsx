import { AlertTriangle, Lock, Unlock } from 'lucide-react';
import { useI18n } from '../../i18n';
import { TEXT_ENVELOPE_PREFIX } from '../../services/lockFileService';
import { TEXTAREA_CLASS, type TextCryptoMode } from './lockText/lockTextHelpers';
import { LockTextOutputCard } from './lockText/LockTextOutputCard';
import { LockTextPassphraseFields } from './lockText/LockTextPassphraseFields';
import { useLockTextState } from './lockText/useLockTextState';

export type { TextCryptoMode };

interface LockTextPanelProps {
  resetSignal: number;
  onHasContentChange: (hasContent: boolean) => void;
}

export function LockTextPanel({ resetSignal, onHasContentChange }: LockTextPanelProps) {
  const { locale, t } = useI18n();
  const state = useLockTextState({ resetSignal, onHasContentChange });

  return (
    <form onSubmit={(e) => void state.handleSubmit(e)} className="space-y-[var(--space-4)]">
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
          <strong>
            {locale === 'en'
              ? 'strong password-based encryption'
              : locale === 'hi'
                ? 'मज़बूत पासवर्ड-आधारित एन्क्रिप्शन'
                : 'मजबूत पासवर्ड-आधारित एन्क्रिप्शन'}
          </strong>
          , {t('lockFile.text.warningAnd')}{' '}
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
          const active = state.textMode === opt.id;
          return (
            <button
              key={opt.id}
              type="button"
              role="tab"
              aria-selected={active}
              disabled={state.isProcessing}
              onClick={() => state.handleModeSwitch(opt.id)}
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
            {state.textMode === 'encrypt'
              ? t('lockFile.text.inputEncryptLabel')
              : t('lockFile.text.inputDecryptLabel')}
          </label>
          <div className="flex items-center gap-3 text-[var(--text-xs)]" style={{ color: 'var(--color-text-muted)' }}>
            <span className="tabular-nums">
              {t('lockFile.text.charCount').replace('{count}', state.inputText.length.toLocaleString('en-US'))}
            </span>
            {state.inputText && (
              <button
                type="button"
                disabled={state.isProcessing}
                onClick={state.handleClearInput}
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
          value={state.inputText}
          disabled={state.isProcessing}
          spellCheck={state.textMode === 'encrypt'}
          onChange={(e) => state.handleInputChange(e.target.value)}
          placeholder={
            state.textMode === 'encrypt'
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
        {state.detectedEncryptedInEncryptMode && (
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
              onClick={() => state.handleModeSwitch('decrypt')}
              className="font-semibold underline underline-offset-2"
              style={{ color: 'var(--color-accent)' }}
            >
              {t('lockFile.text.switchToDecrypt')}
            </button>
          </div>
        )}
      </div>

      <LockTextPassphraseFields
        textMode={state.textMode}
        passphrase={state.passphrase}
        confirmPassphrase={state.confirmPassphrase}
        showPassphrase={state.showPassphrase}
        passphraseCopied={state.passphraseCopied}
        isProcessing={state.isProcessing}
        mismatch={state.mismatch}
        onPassphraseChange={state.handlePassphraseChange}
        onConfirmPassphraseChange={state.handleConfirmPassphraseChange}
        onToggleShowPassphrase={() => state.setShowPassphrase((prev) => !prev)}
        onCopyPassphrase={() => void state.handleCopyText(state.passphrase, state.setPassphraseCopied)}
        onGeneratePassphrase={state.handleGeneratePassphrase}
      />

      <div>
        <button
          type="submit"
          disabled={!state.canSubmit}
          className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-[var(--radius-md)] px-[var(--space-6)] py-[var(--space-2)] font-medium transition-opacity duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 active:opacity-90 disabled:cursor-not-allowed disabled:opacity-45 sm:w-auto"
          style={{
            backgroundColor: 'var(--color-accent)',
            color: '#ffffff',
            fontSize: 'var(--text-sm)',
            outlineColor: 'var(--color-accent)',
          }}
        >
          {state.textMode === 'encrypt' ? (
            <Lock size={16} strokeWidth={1.75} aria-hidden="true" />
          ) : (
            <Unlock size={16} strokeWidth={1.75} aria-hidden="true" />
          )}
          <span>
            {state.isProcessing
              ? state.textMode === 'encrypt'
                ? t('lockFile.text.encrypting')
                : t('lockFile.text.decrypting')
              : state.textMode === 'encrypt'
                ? t('lockFile.text.encrypt')
                : t('lockFile.text.decrypt')}
          </span>
        </button>
      </div>

      {(state.status !== 'idle' || state.outputText) && (
        <LockTextOutputCard
          textMode={state.textMode}
          status={state.status}
          progress={state.progress}
          statusMessage={state.statusMessage}
          outputText={state.outputText}
          outputCopied={state.outputCopied}
          onCopyOutput={() => void state.handleCopyText(state.outputText, state.setOutputCopied)}
        />
      )}
    </form>
  );
}
