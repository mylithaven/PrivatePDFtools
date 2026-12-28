import { useRef, useState, type FormEvent } from 'react';
import { Lock, ShieldCheck, Unlock } from 'lucide-react';
import { DownloadButton } from '../../components/DownloadButton';
import { FileDropzone } from '../../components/FileDropzone';
import { ProcessingStatus, type ProcessingState } from '../../components/ProcessingStatus';
import { ToolLayout } from '../../components/ToolLayout';
import { useI18n } from '../../i18n';
import { formatFileSize, getFriendlyErrorMessage } from '../../lib';
import {
  buildLockedFileName,
  generateStrongFilePassword,
  lockAnyFile,
  peekIsLockedFile,
  unlockAnyFile,
} from '../../services/lockFileService';
import { LockFileFields, type LockFileMode } from './LockFileFields';
import { LockFileSelectedInfo } from './LockFileSelectedInfo';
import { LockTextPanel } from './LockTextPanel';

export interface LockFileToolProps {
  onBack: () => void;
}

type LockTarget = 'file' | 'text';

const LARGE_FILE_THRESHOLD_BYTES = 250 * 1024 * 1024;

export function LockFileTool({ onBack }: LockFileToolProps) {
  const { locale, t } = useI18n();
  const [target, setTarget] = useState<LockTarget>('file');
  const [textHasContent, setTextHasContent] = useState(false);
  const [textResetSignal, setTextResetSignal] = useState(0);
  const [mode, setMode] = useState<LockFileMode>('lock');
  const [files, setFiles] = useState<File[]>([]);
  const [detectedLocked, setDetectedLocked] = useState<boolean | null>(null);
  const [confirmedLargeFile, setConfirmedLargeFile] = useState(false);

  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [passwordCopied, setPasswordCopied] = useState(false);
  const [outputFilename, setOutputFilename] = useState('');

  const [status, setStatus] = useState<ProcessingState>('idle');
  const [progress, setProgress] = useState(0);
  const [statusMessage, setStatusMessage] = useState('');
  const [downloadBlob, setDownloadBlob] = useState<Blob | null>(null);
  const [downloadName, setDownloadName] = useState('');

  const selectionIdRef = useRef(0);

  const file = files[0] ?? null;
  const isProcessing = status === 'processing';
  const isLargeFile = file !== null && file.size > LARGE_FILE_THRESHOLD_BYTES;
  const awaitingLargeFileConfirm = isLargeFile && !confirmedLargeFile;

  const passwordMismatch =
    mode === 'lock' &&
    password.length > 0 &&
    confirmPassword.length > 0 &&
    password !== confirmPassword;
  const missingConfirm =
    mode === 'lock' && password.length > 0 && confirmPassword.length === 0;
  const canSubmit =
    Boolean(file) &&
    !awaitingLargeFileConfirm &&
    password.length > 0 &&
    !passwordMismatch &&
    !missingConfirm &&
    !isProcessing;

  const clearResult = () => {
    setStatus('idle');
    setProgress(0);
    setStatusMessage('');
    setDownloadBlob(null);
    setDownloadName('');
  };

  const handleFilesChange = (nextFiles: File[]) => {
    selectionIdRef.current += 1;
    const currentSelectionId = selectionIdRef.current;

    clearResult();
    setConfirmedLargeFile(false);
    setPassword('');
    setConfirmPassword('');
    setPasswordCopied(false);

    const selected = nextFiles.slice(0, 1);
    setFiles(selected);

    if (selected.length === 0) {
      setDetectedLocked(null);
      setOutputFilename('');
      return;
    }

    const picked = selected[0];
    setOutputFilename(buildLockedFileName(picked.name));
    setDetectedLocked(null);

    void peekIsLockedFile(picked).then((isLocked) => {
      if (selectionIdRef.current !== currentSelectionId) return;
      setDetectedLocked(isLocked);
      setMode(isLocked ? 'unlock' : 'lock');
    });
  };

  const handleModeSwitch = (nextMode: LockFileMode) => {
    if (isProcessing || mode === nextMode) return;
    setMode(nextMode);
    setPassword('');
    setConfirmPassword('');
    setPasswordCopied(false);
    clearResult();
  };

  const handleGeneratePassword = () => {
    const generated = generateStrongFilePassword(20);
    setPassword(generated);
    setConfirmPassword(generated);
    setShowPassword(true);
    setPasswordCopied(false);
    if (status === 'error') clearResult();
  };

  const handleCopyPassword = async () => {
    if (!password) return;
    try {
      await navigator.clipboard.writeText(password);
      setPasswordCopied(true);
      window.setTimeout(() => setPasswordCopied(false), 1800);
    } catch {
      setPasswordCopied(false);
    }
  };

  const handleSubmit = async (e?: FormEvent) => {
    e?.preventDefault();
    if (!file || awaitingLargeFileConfirm || isProcessing) return;

    if (!password) {
      setStatus('error');
      setProgress(0);
      setStatusMessage(
        mode === 'lock'
          ? t('lockFile.error.missingLockPassword')
          : t('lockFile.error.missingUnlockPassword')
      );
      return;
    }

    if (mode === 'lock' && password !== confirmPassword) {
      setStatus('error');
      setProgress(0);
      setStatusMessage(t('lockFile.error.passwordMismatch'));
      return;
    }

    const secret = password;
    const nextFilename = outputFilename;

    clearResult();
    setStatus('processing');
    setProgress(5);
    setStatusMessage(mode === 'lock' ? t('lockFile.preparingEncrypt') : t('lockFile.preparingDecrypt'));

    try {
      if (mode === 'lock') {
        const res = await lockAnyFile(file, secret, nextFilename, (pct, msg) => {
          setProgress(pct);
          setStatusMessage(msg);
        });
        setDownloadBlob(res.blob);
        setDownloadName(res.name);
      } else {
        const res = await unlockAnyFile(file, secret, (pct, msg) => {
          setProgress(pct);
          setStatusMessage(msg);
        });
        setDownloadBlob(res.blob);
        setDownloadName(res.name);
      }

      setPassword('');
      setConfirmPassword('');
      setShowPassword(false);
      setPasswordCopied(false);
      setStatus('success');
    } catch (err) {
      setStatus('error');
      setProgress(0);
      setStatusMessage(getFriendlyErrorMessage(err, locale));
    }
  };

  const handleReset = () => {
    selectionIdRef.current += 1;
    setFiles([]);
    setDetectedLocked(null);
    setConfirmedLargeFile(false);
    setPassword('');
    setConfirmPassword('');
    setShowPassword(false);
    setPasswordCopied(false);
    setOutputFilename('');
    setTextResetSignal((n) => n + 1);
    clearResult();
  };

  const canReset = target === 'file' ? Boolean(file || downloadBlob) : textHasContent;

  return (
    <ToolLayout
      title={t('lockFile.title')}
      description={t('lockFile.description')}
      onBack={onBack}
      backLabel={t('private.backLabel')}
      onReset={canReset ? handleReset : undefined}
      dropzone={
        <div className="space-y-[var(--space-4)]">
          <div
            role="note"
            className="flex items-start gap-2.5 rounded-[var(--radius-md)] border px-[var(--space-3)] py-[var(--space-3)] text-[var(--text-xs)]"
            style={{
              backgroundColor: 'var(--color-accent-soft)',
              borderColor: 'var(--color-border)',
              color: 'var(--color-text)',
            }}
          >
            <ShieldCheck
              size={16}
              className="mt-0.5 shrink-0"
              style={{ color: 'var(--color-accent)' }}
              aria-hidden="true"
            />
            <p className="leading-snug">
              {t('lockFile.infoBeforeAlgo')} <strong>AES-256-GCM</strong> {t('lockFile.infoBetweenAlgo')}{' '}
              <code>.locked</code> {t('lockFile.infoAfterExt')}{' '}
              <strong>{t('lockFile.infoNoRecovery')}</strong> {t('lockFile.infoPdfHintBefore')}{' '}
              <strong>{t('lockFile.infoPdfHintBold')}</strong> {t('lockFile.infoPdfHintAfter')}
            </p>
          </div>

          <div
            role="tablist"
            aria-label={t('lockFile.targetAriaLabel')}
            className="grid max-w-xs grid-cols-2 gap-1 rounded-[var(--radius-md)] border p-1"
            style={{
              backgroundColor: 'var(--color-bg)',
              borderColor: 'var(--color-border)',
            }}
          >
            {(
              [
                { id: 'file', label: t('lockFile.target.file') },
                { id: 'text', label: t('lockFile.target.text') },
              ] as const
            ).map((opt) => {
              const active = target === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  disabled={isProcessing}
                  onClick={() => setTarget(opt.id)}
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

          {target === 'text' ? (
            <LockTextPanel
              resetSignal={textResetSignal}
              onHasContentChange={setTextHasContent}
            />
          ) : (
            <>
              <div
                role="tablist"
                aria-label={t('lockFile.actionAriaLabel')}
                className="grid max-w-xs grid-cols-2 gap-1 rounded-[var(--radius-md)] border p-1"
                style={{
                  backgroundColor: 'var(--color-bg)',
                  borderColor: 'var(--color-border)',
                }}
              >
                {(
                  [
                    { id: 'lock', label: t('lockFile.action.lock') },
                    { id: 'unlock', label: t('lockFile.action.unlock') },
                  ] as const
                ).map((opt) => {
                  const active = mode === opt.id;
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

              <FileDropzone
                files={files}
                onFilesChange={handleFilesChange}
                multiple={false}
                disabled={isProcessing}
                showFileList={false}
                label={
                  file
                    ? t('lockFile.dropzone.replace')
                    : mode === 'lock'
                      ? t('lockFile.dropzone.chooseLock')
                      : t('lockFile.dropzone.chooseUnlock')
                }
                hint={
                  mode === 'lock'
                    ? t('lockFile.dropzone.hintLock')
                    : t('lockFile.dropzone.hintUnlock')
                }
              />

              {file && (
                <LockFileSelectedInfo
                  file={file}
                  detectedLocked={detectedLocked}
                  awaitingLargeFileConfirm={awaitingLargeFileConfirm}
                  onContinueLargeFile={() => setConfirmedLargeFile(true)}
                  onRemoveFile={() => handleFilesChange([])}
                />
              )}
            </>
          )}
        </div>
      }
      settings={
        target === 'file' && file && !awaitingLargeFileConfirm ? (
          <form onSubmit={(e) => void handleSubmit(e)} className="space-y-[var(--space-4)]">
            <LockFileFields
              mode={mode}
              password={password}
              onPasswordChange={(val) => {
                setPassword(val);
                setPasswordCopied(false);
                if (status === 'error') clearResult();
              }}
              confirmPassword={confirmPassword}
              onConfirmPasswordChange={(val) => {
                setConfirmPassword(val);
                if (status === 'error') clearResult();
              }}
              showPassword={showPassword}
              onToggleShowPassword={() => setShowPassword((prev) => !prev)}
              onGeneratePassword={handleGeneratePassword}
              passwordCopied={passwordCopied}
              onCopyPassword={() => void handleCopyPassword()}
              passwordMismatch={passwordMismatch}
              outputFilename={outputFilename}
              resolvedOutputFilename={file ? buildLockedFileName(file.name, outputFilename) : ''}
              onOutputFilenameChange={(val) => {
                setOutputFilename(val);
                if (status === 'success') clearResult();
              }}
              disabled={isProcessing}
            />
          </form>
        ) : undefined
      }
      actions={
        target === 'file' ? (
          <button
            type="button"
            onClick={() => void handleSubmit()}
            disabled={!canSubmit}
            className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-[var(--radius-md)] px-[var(--space-6)] py-[var(--space-2)] font-medium transition-opacity duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 active:opacity-90 disabled:cursor-not-allowed disabled:opacity-45 sm:w-auto"
            style={{
              backgroundColor: 'var(--color-accent)',
              color: '#ffffff',
              fontSize: 'var(--text-sm)',
              outlineColor: 'var(--color-accent)',
            }}
          >
            {mode === 'lock' ? (
              <Lock size={16} strokeWidth={1.75} aria-hidden="true" />
            ) : (
              <Unlock size={16} strokeWidth={1.75} aria-hidden="true" />
            )}
            <span>
              {isProcessing
                ? mode === 'lock'
                  ? t('lockFile.lockingBusy')
                  : t('lockFile.unlockingBusy')
                : mode === 'lock'
                  ? t('lockFile.action.lock')
                  : t('lockFile.action.unlock')}
            </span>
          </button>
        ) : undefined
      }
      result={
        target === 'file' && (status !== 'idle' || downloadBlob) ? (
          <div className="space-y-[var(--space-4)]">
            <ProcessingStatus state={status} progress={progress} message={statusMessage} />
            {downloadBlob && status === 'success' && (
              <div className="flex flex-col gap-[var(--space-3)] sm:flex-row sm:items-center sm:justify-between">
                <div className="space-y-0.5">
                  <p className="tabular-nums" style={{ color: 'var(--color-text-muted)', fontSize: 'var(--text-sm)' }}>
                    {downloadName} · {formatFileSize(downloadBlob.size)}
                  </p>
                  <p className="text-[var(--text-xs)]" style={{ color: 'var(--color-text-muted)' }}>
                    {mode === 'lock'
                      ? t('lockFile.resultLockedNote')
                      : t('lockFile.resultUnlockedNote')}
                  </p>
                </div>
                <DownloadButton
                  blob={downloadBlob}
                  filename={downloadName}
                  label={mode === 'lock' ? t('lockFile.downloadLocked') : t('lockFile.downloadUnlocked')}
                />
              </div>
            )}
          </div>
        ) : undefined
      }
    />
  );
}

export default LockFileTool;
