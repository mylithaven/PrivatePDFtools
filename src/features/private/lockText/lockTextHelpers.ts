export type TextCryptoMode = 'encrypt' | 'decrypt';

export const TEXTAREA_CLASS =
  'w-full rounded-[var(--radius-md)] border p-[var(--space-3)] font-mono text-[var(--text-xs)] leading-relaxed focus-visible:outline-2 focus-visible:outline-offset-2 disabled:opacity-60 sm:text-[var(--text-sm)]';

export interface LockTextValidationInput {
  textMode: TextCryptoMode;
  inputText: string;
  passphrase: string;
  confirmPassphrase: string;
  isProcessing: boolean;
}

export interface LockTextValidationResult {
  mismatch: boolean;
  missingConfirm: boolean;
  canSubmit: boolean;
}

export function getLockTextValidation({
  textMode,
  inputText,
  passphrase,
  confirmPassphrase,
  isProcessing,
}: LockTextValidationInput): LockTextValidationResult {
  const mismatch =
    textMode === 'encrypt' &&
    passphrase.length > 0 &&
    confirmPassphrase.length > 0 &&
    passphrase !== confirmPassphrase;
  const missingConfirm =
    textMode === 'encrypt' && passphrase.length > 0 && confirmPassphrase.length === 0;
  const canSubmit =
    inputText.length > 0 &&
    passphrase.length > 0 &&
    !mismatch &&
    !missingConfirm &&
    !isProcessing;

  return { mismatch, missingConfirm, canSubmit };
}
