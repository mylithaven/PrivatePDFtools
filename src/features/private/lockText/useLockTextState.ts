import { useEffect, useState, type FormEvent } from 'react';
import type { ProcessingState } from '../../../components/ProcessingStatus';
import { useI18n } from '../../../i18n';
import { getFriendlyErrorMessage } from '../../../lib';
import {
  decryptTextWithPassphrase,
  encryptTextWithPassphrase,
  generateStrongFilePassword,
  looksLikeLockedText,
} from '../../../services/lockFileService';
import { getLockTextValidation, type TextCryptoMode } from './lockTextHelpers';

export interface UseLockTextStateOptions {
  resetSignal: number;
  onHasContentChange: (hasContent: boolean) => void;
}

export function useLockTextState({ resetSignal, onHasContentChange }: UseLockTextStateOptions) {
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
  const { mismatch, canSubmit } = getLockTextValidation({
    textMode,
    inputText,
    passphrase,
    confirmPassphrase,
    isProcessing,
  });
  const detectedEncryptedInEncryptMode =
    textMode === 'encrypt' && looksLikeLockedText(inputText);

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

  const handleInputChange = (value: string) => {
    setInputText(value);
    if (status === 'error') clearOutput();
  };

  const handleClearInput = () => {
    setInputText('');
    clearOutput();
  };

  const handlePassphraseChange = (value: string) => {
    setPassphrase(value);
    setPassphraseCopied(false);
    if (status === 'error') clearOutput();
  };

  const handleConfirmPassphraseChange = (value: string) => {
    setConfirmPassphrase(value);
    if (status === 'error') clearOutput();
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

  return {
    textMode,
    inputText,
    passphrase,
    confirmPassphrase,
    showPassphrase,
    setShowPassphrase,
    passphraseCopied,
    setPassphraseCopied,
    status,
    progress,
    statusMessage,
    outputText,
    outputCopied,
    setOutputCopied,
    isProcessing,
    mismatch,
    canSubmit,
    detectedEncryptedInEncryptMode,
    handleModeSwitch,
    handleInputChange,
    handleClearInput,
    handlePassphraseChange,
    handleConfirmPassphraseChange,
    handleGeneratePassphrase,
    handleCopyText,
    handleSubmit,
  };
}
