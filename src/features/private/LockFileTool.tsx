import { useState } from 'react';
import { AlertTriangle, Lock, ShieldCheck, Unlock } from 'lucide-react';
import { BatchDownloadControls } from '../../components/BatchDownloadControls';
import { FileDropzone } from '../../components/FileDropzone';
import { ProcessingStatus } from '../../components/ProcessingStatus';
import { ToolLayout } from '../../components/ToolLayout';
import { useI18n } from '../../i18n';
import { formatFileSize } from '../../lib';
import { buildLockedFileName } from '../../services/lockFileService';
import {
  LOCKED_ZIP_NAME,
  UNLOCKED_ZIP_NAME,
} from './lockFile/lockFileBatchHelpers';
import { LockFileQueueList } from './lockFile/LockFileQueueList';
import { useLockFileState } from './lockFile/useLockFileState';
import { LockFileFields } from './LockFileFields';
import { LockTextPanel } from './LockTextPanel';

export interface LockFileToolProps {
  onBack: () => void;
}

type LockTarget = 'file' | 'text';

export function LockFileTool({ onBack }: LockFileToolProps) {
  const { locale, t } = useI18n();
  const [target, setTarget] = useState<LockTarget>('file');
  const [textHasContent, setTextHasContent] = useState(false);
  const [textResetSignal, setTextResetSignal] = useState(0);
  const state = useLockFileState();

  const totalBytes = state.downloadItems.reduce((sum, item) => sum + item.blob.size, 0);
  const showResult = state.status !== 'idle' || state.downloadItems.length > 0;
  const canReset =
    target === 'file' ? state.items.length > 0 || showResult : textHasContent;

  const actionLabel = state.isProcessing
    ? state.mode === 'lock'
      ? t('lockFile.lockingBusy')
      : t('lockFile.unlockingBusy')
    : state.readyCount > 1
      ? (state.mode === 'lock'
          ? t('lockFile.action.lockMany')
          : t('lockFile.action.unlockMany')
        ).replace('{count}', String(state.readyCount))
      : state.mode === 'lock'
        ? t('lockFile.action.lock')
        : t('lockFile.action.unlock');

  const handleResetAll = () => {
    state.handleReset();
    setTextResetSignal((n) => n + 1);
  };

  return (
    <ToolLayout
      title={t('lockFile.title')}
      description={t('lockFile.description')}
      onBack={onBack}
      backLabel={t('private.backLabel')}
      onReset={canReset ? handleResetAll : undefined}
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
              {t('lockFile.infoBeforeAlgo')}{' '}
              <strong>
                {locale === 'en'
                  ? 'strong password-based encryption'
                  : locale === 'hi'
                    ? 'मज़बूत पासवर्ड-आधारित एन्क्रिप्शन'
                    : 'मजबूत पासवर्ड-आधारित एन्क्रिप्शन'}
              </strong>{' '}
              {t('lockFile.infoBetweenAlgo')} <code>.locked</code> {t('lockFile.infoAfterExt')}{' '}
              <strong>{t('lockFile.infoNoRecovery')}</strong> {t('lockFile.infoPdfHintBefore')}{' '}
              <strong>{t('lockFile.infoPdfHintBold')}</strong> {t('lockFile.infoPdfHintAfter')}
            </p>
          </div>

          <div
            role="tablist"
            aria-label={t('lockFile.targetAriaLabel')}
            className="grid max-w-xs grid-cols-2 gap-1 rounded-[var(--radius-md)] border p-1"
            style={{ backgroundColor: 'var(--color-bg)', borderColor: 'var(--color-border)' }}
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
                  disabled={state.isProcessing}
                  onClick={() => setTarget(opt.id)}
                  className="min-h-[44px] rounded-[var(--radius-sm)] px-3 text-[var(--text-sm)] font-medium transition-colors"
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
                style={{ backgroundColor: 'var(--color-bg)', borderColor: 'var(--color-border)' }}
              >
                {(
                  [
                    { id: 'lock', label: t('lockFile.action.lock') },
                    { id: 'unlock', label: t('lockFile.action.unlock') },
                  ] as const
                ).map((opt) => {
                  const active = state.mode === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      disabled={state.isProcessing}
                      onClick={() => state.handleModeSwitch(opt.id)}
                      className="min-h-[44px] rounded-[var(--radius-sm)] px-3 text-[var(--text-sm)] font-medium transition-colors"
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
                files={state.files}
                onFilesChange={state.handleFilesChange}
                multiple
                disabled={state.isProcessing}
                showFileList={false}
                label={
                  state.items.length > 0
                    ? t('lockFile.dropzone.addMore')
                    : state.mode === 'lock'
                      ? t('lockFile.dropzone.chooseLockMany')
                      : t('lockFile.dropzone.chooseUnlockMany')
                }
                hint={
                  state.mode === 'lock'
                    ? t('lockFile.dropzone.hintLockMany')
                    : t('lockFile.dropzone.hintUnlockMany')
                }
              />

              {state.hasMixedFiles && (
                <div
                  role="note"
                  className="flex items-start gap-2 rounded-[var(--radius-md)] border p-[var(--space-3)] text-[var(--text-xs)]"
                  style={{
                    backgroundColor: 'var(--color-warning-soft)',
                    borderColor: 'var(--color-warning)',
                    color: 'var(--color-warning)',
                  }}
                >
                  <AlertTriangle size={15} className="mt-0.5 shrink-0" aria-hidden="true" />
                  <p className="leading-snug">{t('lockFile.mixedDetectedNotice')}</p>
                </div>
              )}

              <LockFileQueueList
                items={state.items}
                mode={state.mode}
                disabled={state.isProcessing}
                showPerFileDownload={state.status === 'success' && state.downloadItems.length > 1}
                onContinueLargeFile={state.handleContinueLargeFile}
                onRemove={state.handleRemove}
              />
            </>
          )}
        </div>
      }
      settings={
        target === 'file' && state.readyCount > 0 ? (
          <form onSubmit={(e) => void state.handleSubmit(e)} className="space-y-[var(--space-4)]">
            <LockFileFields
              mode={state.mode}
              queueCount={state.items.length}
              password={state.password}
              onPasswordChange={state.handlePasswordChange}
              confirmPassword={state.confirmPassword}
              onConfirmPasswordChange={state.handleConfirmPasswordChange}
              showPassword={state.showPassword}
              onToggleShowPassword={state.handleToggleShowPassword}
              onGeneratePassword={state.handleGeneratePassword}
              passwordCopied={state.passwordCopied}
              onCopyPassword={() => void state.handleCopyPassword()}
              passwordMismatch={state.passwordMismatch}
              outputFilename={state.outputFilename}
              resolvedOutputFilename={
                state.items.length === 1
                  ? buildLockedFileName(state.items[0].file.name, state.outputFilename)
                  : ''
              }
              onOutputFilenameChange={state.handleOutputFilenameChange}
              disabled={state.isProcessing}
            />
          </form>
        ) : undefined
      }
      actions={
        target === 'file' ? (
          <>
            <button
              type="button"
              onClick={() => void state.handleSubmit()}
              disabled={!state.canSubmit}
              className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-[var(--radius-md)] px-[var(--space-6)] py-[var(--space-2)] font-medium transition-opacity duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 active:opacity-90 disabled:cursor-not-allowed disabled:opacity-45 sm:w-auto"
              style={{
                backgroundColor: 'var(--color-accent)',
                color: '#ffffff',
                fontSize: 'var(--text-sm)',
                outlineColor: 'var(--color-accent)',
              }}
            >
              {state.mode === 'lock' ? (
                <Lock size={16} strokeWidth={1.75} aria-hidden="true" />
              ) : (
                <Unlock size={16} strokeWidth={1.75} aria-hidden="true" />
              )}
              <span>{actionLabel}</span>
            </button>
            {state.isProcessing && (
              <button
                type="button"
                onClick={state.handleCancel}
                className="inline-flex min-h-[44px] w-full items-center justify-center rounded-[var(--radius-md)] border px-[var(--space-4)] font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 sm:w-auto"
                style={{
                  backgroundColor: 'var(--color-surface)',
                  borderColor: 'var(--color-border)',
                  color: 'var(--color-text)',
                  fontSize: 'var(--text-sm)',
                  outlineColor: 'var(--color-accent)',
                }}
              >
                {t('lockFile.cancel')}
              </button>
            )}
          </>
        ) : undefined
      }
      result={
        target === 'file' && showResult ? (
          <div className="space-y-[var(--space-4)]">
            <ProcessingStatus
              state={state.status}
              progress={state.progress}
              message={state.statusMessage}
            />
            {state.status === 'success' && state.downloadItems.length > 0 && (
              <div className="space-y-[var(--space-3)]">
                <p
                  className="tabular-nums"
                  style={{ color: 'var(--color-text-muted)', fontSize: 'var(--text-sm)' }}
                >
                  {state.downloadItems.length === 1 ? (
                    <>
                      {state.downloadItems[0].name} · {formatFileSize(state.downloadItems[0].blob.size)}
                    </>
                  ) : (
                    <>
                      {state.downloadItems.length}{' '}
                      {t(
                        state.mode === 'lock'
                          ? 'lockFile.batchLockedFilesLabel'
                          : 'lockFile.batchUnlockedFilesLabel'
                      )}{' '}
                      · {formatFileSize(totalBytes)}
                      {state.zipBlob ? ` · ZIP ${formatFileSize(state.zipBlob.size)}` : ''}
                    </>
                  )}
                </p>
                <BatchDownloadControls
                  items={state.downloadItems}
                  zipBlob={state.downloadItems.length > 1 ? state.zipBlob : null}
                  zipFilename={state.mode === 'lock' ? LOCKED_ZIP_NAME : UNLOCKED_ZIP_NAME}
                  downloadMode={state.downloadMode}
                  onDownloadModeChange={state.handleDownloadModeChange}
                  onDownloadAllSeparately={state.handleDownloadAllSeparately}
                  singleDownloadLabel={
                    state.mode === 'lock'
                      ? t('lockFile.downloadLocked')
                      : t('lockFile.downloadUnlocked')
                  }
                  editableName={state.downloadItems.length === 1}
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
