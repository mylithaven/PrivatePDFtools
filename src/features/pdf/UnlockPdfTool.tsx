import { CheckCircle2, Eye, EyeOff, Info, LockOpen } from 'lucide-react';
import { FileDropzone } from '../../components/FileDropzone';
import { ToolLayout } from '../../components/ToolLayout';
import { useI18n } from '../../i18n';
import { UnlockPdfFileList } from './unlock/UnlockPdfFileList';
import { UnlockPdfResultPanel } from './unlock/UnlockPdfResultPanel';
import { useUnlockPdfState } from './unlock/useUnlockPdfState';

export interface UnlockPdfToolProps {
  onBack: () => void;
}

export function UnlockPdfTool({ onBack }: UnlockPdfToolProps) {
  const { locale, t } = useI18n();
  const {
    items,
    password,
    setPassword,
    showPassword,
    setShowPassword,
    outputFilename,
    setOutputFilename,
    downloadMode,
    setDownloadMode,
    status,
    progress,
    statusMessage,
    results,
    zipBlob,
    isProcessing,
    canUnlock,
    clearResults,
    toggleIndividualPrompt,
    unlockSingleItem,
    handleFilesChange,
    handleRemoveItem,
    handleUnlock,
    handleDownloadAllSeparately,
    handleCancel,
    handleReset,
  } = useUnlockPdfState();

  const hasReadyFiles = items.some((item) => !item.metaError);
  const singleNoPassword =
    items.length === 1 && items[0].encryptedState === 'no' && status === 'idle';
  const singlePageCount =
    results.length === 1 ? (results[0].pageCount || items[0]?.pageCount || null) : null;

  return (
    <ToolLayout
      title={t('unlockPdf.title')}
      description={t('unlockPdf.description')}
      onBack={onBack}
      backLabel={t('nav.pdf')}
      onReset={items.length > 0 || results.length > 0 ? handleReset : undefined}
      dropzone={
        <div className="space-y-[var(--space-4)]">
          <div
            role="note"
            className="flex items-start gap-[var(--space-2)] rounded-[var(--radius-md)] border p-[var(--space-3)] text-[var(--text-xs)]"
            style={{
              backgroundColor: 'var(--color-surface)',
              borderColor: 'var(--color-border)',
              color: 'var(--color-text-muted)',
            }}
          >
            <Info
              size={15}
              strokeWidth={1.75}
              className="mt-0.5 shrink-0"
              style={{ color: 'var(--color-accent)' }}
              aria-hidden="true"
            />
            <p className="leading-snug">
              {t('unlockPdf.noticeBeforeCode')}{' '}
              {locale === 'en'
                ? 'a small local file'
                : locale === 'hi'
                  ? 'एक छोटी लोकल फ़ाइल'
                  : 'एक छोटी लोकल फाइल'}{' '}
              {t('unlockPdf.noticeAfterCode')}
            </p>
          </div>

          <FileDropzone
            files={items.map((item) => item.file)}
            onFilesChange={handleFilesChange}
            accept="application/pdf,.pdf"
            multiple
            disabled={isProcessing}
            showFileList={false}
            label={
              items.length > 0 ? t('unlockPdf.dropzone.addMore') : t('unlockPdf.dropzone.choose')
            }
            hint={t('unlockPdf.dropzone.hint')}
          />

          <UnlockPdfFileList
            items={items}
            disabled={isProcessing}
            onUnlockSingleItem={unlockSingleItem}
            onToggleIndividualPrompt={toggleIndividualPrompt}
            onRemove={handleRemoveItem}
          />

          {singleNoPassword && (
            <div
              className="flex items-start gap-[var(--space-2)] rounded-[var(--radius-md)] border p-[var(--space-3)] text-[var(--text-xs)]"
              style={{
                backgroundColor: 'var(--color-surface)',
                borderColor: 'var(--color-border)',
                color: 'var(--color-text-muted)',
              }}
            >
              <CheckCircle2
                size={15}
                strokeWidth={1.75}
                className="mt-0.5 shrink-0"
                style={{ color: 'var(--color-success)' }}
                aria-hidden="true"
              />
              <p className="leading-snug">{t('unlockPdf.noOpenPasswordNote')}</p>
            </div>
          )}
        </div>
      }
      settings={
        hasReadyFiles ? (
          <form onSubmit={(e) => void handleUnlock(e)} className="space-y-[var(--space-4)]">
            <div
              className={`grid grid-cols-1 gap-[var(--space-4)] ${
                items.length === 1 ? 'sm:grid-cols-2' : ''
              }`}
            >
              <div className="space-y-1.5">
                <label
                  htmlFor="unlock-pdf-password"
                  className="block text-[var(--text-sm)] font-medium"
                  style={{ color: 'var(--color-text)' }}
                >
                  {items.length > 1
                    ? t('unlockPdf.sharedPasswordLabel')
                    : t('unlockPdf.passwordLabel')}
                </label>
                <div className="relative flex items-center">
                  <input
                    id="unlock-pdf-password"
                    type={showPassword ? 'text' : 'password'}
                    value={password}
                    disabled={isProcessing}
                    autoComplete="off"
                    spellCheck={false}
                    onChange={(e) => {
                      setPassword(e.target.value);
                      if (status === 'error') clearResults();
                    }}
                    placeholder={t('unlockPdf.passwordPlaceholder')}
                    className="min-h-[44px] w-full rounded-[var(--radius-md)] border py-2 pr-12 pl-[var(--space-3)] text-[var(--text-sm)] focus-visible:outline-2 focus-visible:outline-offset-2 disabled:opacity-60"
                    style={{
                      backgroundColor: 'var(--color-bg)',
                      borderColor: 'var(--color-border)',
                      color: 'var(--color-text)',
                      outlineColor: 'var(--color-accent)',
                    }}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    aria-label={
                      showPassword ? t('unlockPdf.hidePassword') : t('unlockPdf.showPassword')
                    }
                    className="absolute right-0.5 flex h-11 w-11 items-center justify-center rounded-[var(--radius-sm)] focus-visible:outline-2 focus-visible:outline-offset-2"
                    style={{
                      color: 'var(--color-text-muted)',
                      outlineColor: 'var(--color-accent)',
                    }}
                  >
                    {showPassword ? (
                      <EyeOff size={16} strokeWidth={1.75} aria-hidden="true" />
                    ) : (
                      <Eye size={16} strokeWidth={1.75} aria-hidden="true" />
                    )}
                  </button>
                </div>
                <p className="text-[var(--text-xs)]" style={{ color: 'var(--color-text-muted)' }}>
                  {items.length > 1
                    ? t('unlockPdf.sharedPasswordHint')
                    : t('unlockPdf.passwordHint')}
                </p>
              </div>

              {items.length === 1 && (
                <div className="space-y-1.5">
                  <label
                    htmlFor="unlock-pdf-filename"
                    className="block text-[var(--text-sm)] font-medium"
                    style={{ color: 'var(--color-text)' }}
                  >
                    {t('unlockPdf.outputFilenameLabel')}
                  </label>
                  <input
                    id="unlock-pdf-filename"
                    type="text"
                    value={outputFilename}
                    disabled={isProcessing}
                    onChange={(e) => {
                      setOutputFilename(e.target.value);
                      if (status === 'success') clearResults();
                    }}
                    placeholder="unlocked-document"
                    className="min-h-[44px] w-full rounded-[var(--radius-md)] border px-[var(--space-3)] text-[var(--text-sm)] focus-visible:outline-2 focus-visible:outline-offset-2 disabled:opacity-60"
                    style={{
                      backgroundColor: 'var(--color-bg)',
                      borderColor: 'var(--color-border)',
                      color: 'var(--color-text)',
                      outlineColor: 'var(--color-accent)',
                    }}
                  />
                </div>
              )}
            </div>
          </form>
        ) : undefined
      }
      actions={
        items.length > 0 ? (
          <>
            <button
              type="button"
              onClick={() => void handleUnlock()}
              disabled={!canUnlock}
              className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-[var(--radius-md)] px-[var(--space-6)] py-[var(--space-2)] font-medium transition-opacity duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 active:opacity-90 disabled:cursor-not-allowed disabled:opacity-45 sm:w-auto"
              style={{
                backgroundColor: 'var(--color-accent)',
                color: '#ffffff',
                fontSize: 'var(--text-sm)',
                outlineColor: 'var(--color-accent)',
              }}
            >
              <LockOpen size={16} strokeWidth={1.75} aria-hidden="true" />
              <span>
                {isProcessing
                  ? t('unlockPdf.actionUnlocking')
                  : items.length === 1
                    ? t('unlockPdf.actionUnlock')
                    : t('unlockPdf.actionUnlockMany').replace('{count}', String(items.length))}
              </span>
            </button>
            {isProcessing && (
              <button
                type="button"
                onClick={handleCancel}
                className="inline-flex min-h-[44px] w-full items-center justify-center rounded-[var(--radius-md)] border px-[var(--space-4)] font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 sm:w-auto"
                style={{
                  backgroundColor: 'var(--color-surface)',
                  borderColor: 'var(--color-border)',
                  color: 'var(--color-text)',
                  fontSize: 'var(--text-sm)',
                  outlineColor: 'var(--color-accent)',
                }}
              >
                {t('dropzone.cancel')}
              </button>
            )}
          </>
        ) : undefined
      }
      result={
        status !== 'idle' || results.length > 0 ? (
          <UnlockPdfResultPanel
            status={status}
            progress={progress}
            statusMessage={statusMessage}
            results={results}
            pageCount={singlePageCount}
            zipBlob={zipBlob}
            downloadMode={downloadMode}
            onDownloadModeChange={setDownloadMode}
            onDownloadAllSeparately={handleDownloadAllSeparately}
          />
        ) : undefined
      }
    />
  );
}

export default UnlockPdfTool;
