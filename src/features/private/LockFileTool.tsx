import { useRef, useState, type FormEvent } from 'react';
import { Lock, ShieldCheck, Unlock } from 'lucide-react';
import { DownloadButton } from '../../components/DownloadButton';
import { FileDropzone } from '../../components/FileDropzone';
import { ProcessingStatus, type ProcessingState } from '../../components/ProcessingStatus';
import { ToolLayout } from '../../components/ToolLayout';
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

export interface LockFileToolProps {
  onBack: () => void;
}

const LARGE_FILE_THRESHOLD_BYTES = 250 * 1024 * 1024;

export function LockFileTool({ onBack }: LockFileToolProps) {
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
          ? 'Enter a password to lock this file.'
          : 'Enter the password to unlock this file.'
      );
      return;
    }

    if (mode === 'lock' && password !== confirmPassword) {
      setStatus('error');
      setProgress(0);
      setStatusMessage('Passwords do not match. Re-type to confirm.');
      return;
    }

    const secret = password;
    const nextFilename = outputFilename;

    clearResult();
    setStatus('processing');
    setProgress(5);
    setStatusMessage(mode === 'lock' ? 'Preparing to encrypt…' : 'Preparing to decrypt…');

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
      setStatusMessage(getFriendlyErrorMessage(err));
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
    clearResult();
  };

  return (
    <ToolLayout
      title="Lock & Unlock Any File"
      description="Password-protect any file type (Word, Excel, PDF, photos, ZIP, text) locally using AES-256-GCM encryption in your browser."
      onBack={onBack}
      backLabel="Privacy Tools"
      onReset={file || downloadBlob ? handleReset : undefined}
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
              Files are encrypted in browser memory using <strong>AES-256-GCM</strong> (PBKDF2-SHA256, 600,000 iterations). Original filename and type stay encrypted inside the <code>.locked</code> file; passwords are never stored or sent. Need a native PDF password that opens directly in PDF viewers? Use <strong>Lock PDF</strong> under PDF Tools.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="File lock action"
            className="grid max-w-xs grid-cols-2 gap-1 rounded-[var(--radius-md)] border p-1"
            style={{
              backgroundColor: 'var(--color-bg)',
              borderColor: 'var(--color-border)',
            }}
          >
            {(
              [
                { id: 'lock', label: 'Lock file' },
                { id: 'unlock', label: 'Unlock file' },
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
                ? 'Replace file'
                : mode === 'lock'
                  ? 'Choose any file to lock'
                  : 'Choose a .locked file to unlock'
            }
            hint={
              mode === 'lock'
                ? 'PDF, Word (.docx), Excel (.xlsx), images, ZIP, text, or any file · No uploads'
                : 'Drop a .locked file created here to restore the original file'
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
        </div>
      }
      settings={
        file && !awaitingLargeFileConfirm ? (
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
                ? 'Locking file…'
                : 'Unlocking file…'
              : mode === 'lock'
                ? 'Lock file'
                : 'Unlock file'}
          </span>
        </button>
      }
      result={
        status !== 'idle' || downloadBlob ? (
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
                      ? 'Encrypted with AES-256-GCM. Unlock this .locked file anytime right here.'
                      : 'Decrypted and verified in browser memory.'}
                  </p>
                </div>
                <DownloadButton
                  blob={downloadBlob}
                  filename={downloadName}
                  label={mode === 'lock' ? 'Download locked file' : 'Download unlocked file'}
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
