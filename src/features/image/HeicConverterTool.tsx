import { AlertTriangle, X } from 'lucide-react';
import { FileDropzone } from '../../components/FileDropzone';
import { ToolLayout } from '../../components/ToolLayout';
import { useI18n } from '../../i18n';
import { checkFileSizeLimits, formatFileSize } from '../../lib';
import { detectInputKind, HEIC_ACCEPTED_TYPES } from '../../services/heicConverterService';
import { HeicResultPanel } from './heic/HeicResultPanel';
import { HeicSettingsPanel } from './heic/HeicSettingsPanel';
import { getHeicFormatLabel, useHeicConverter } from './heic/useHeicConverter';

export interface HeicConverterToolProps {
  onBack: () => void;
}

export function HeicConverterTool({ onBack }: HeicConverterToolProps) {
  const { t } = useI18n();
  const {
    files,
    format,
    setFormat,
    sizeMode,
    setSizeMode,
    quality,
    setQuality,
    targetValue,
    setTargetValue,
    targetUnit,
    setTargetUnit,
    downloadMode,
    setDownloadMode,
    status,
    progress,
    statusMessage,
    results,
    failures,
    zipBlob,
    zipFilename,
    isProcessing,
    canConvert,
    isTargetMode,
    clearResults,
    handleFilesChange,
    handleRemoveFile,
    handleConvert,
    handleDownloadAllSeparately,
    handleCancel,
    handleReset,
  } = useHeicConverter();

  const sizeWarning = checkFileSizeLimits(files);
  const hasAnyHeic = files.some((f) => detectInputKind(f) === 'heic');
  const formatLabel = getHeicFormatLabel(format);
  const hasOutput = results.length > 0 || failures.length > 0 || zipBlob !== null;

  return (
    <ToolLayout
      title={t('heicConverter.title')}
      description={t('heicConverter.description')}
      onBack={onBack}
      backLabel={t('nav.image')}
      onReset={files.length > 0 || hasOutput ? handleReset : undefined}
      dropzone={
        <div className="space-y-[var(--space-4)]">
          <FileDropzone
            files={files}
            onFilesChange={handleFilesChange}
            accept={HEIC_ACCEPTED_TYPES}
            multiple
            disabled={isProcessing}
            showFileList={false}
            label={
              files.length > 0
                ? t('heicConverter.dropzone.replace')
                : t('heicConverter.dropzone.choose')
            }
            hint={t('heicConverter.dropzone.hint')}
          />

          {sizeWarning && (
            <div
              role="alert"
              className="flex items-start gap-2 rounded-[var(--radius-md)] border px-[var(--space-3)] py-[var(--space-2)] text-[var(--text-xs)]"
              style={{
                backgroundColor: 'var(--color-warning-soft)',
                borderColor: 'var(--color-warning)',
                color: 'var(--color-warning)',
              }}
            >
              <AlertTriangle size={15} className="mt-0.5 shrink-0" aria-hidden="true" />
              <span>{sizeWarning.message}</span>
            </div>
          )}

          {files.length > 0 && (
            <ul
              className="divide-y rounded-[var(--radius-lg)] border"
              style={{
                backgroundColor: 'var(--color-surface)',
                borderColor: 'var(--color-border)',
              }}
            >
              {files.map((file, idx) => (
                <li
                  key={`${file.name}-${idx}`}
                  className="flex items-center justify-between gap-3 px-[var(--space-3)] py-2 text-[var(--text-xs)]"
                  style={{ borderColor: 'var(--color-border)' }}
                >
                  <div className="min-w-0">
                    <p className="truncate font-medium" style={{ color: 'var(--color-text)' }}>
                      {file.name}
                    </p>
                    <p style={{ color: 'var(--color-text-muted)' }}>
                      {formatFileSize(file.size)} · {detectInputKind(file).toUpperCase()}
                    </p>
                  </div>
                  <button
                    type="button"
                    disabled={isProcessing}
                    onClick={() => handleRemoveFile(idx)}
                    aria-label={`${t('dropzone.removePrefix')}${file.name}`}
                    className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-[var(--radius-sm)] transition-colors hover:opacity-80 disabled:opacity-40"
                    style={{ color: 'var(--color-text-muted)' }}
                  >
                    <X size={16} aria-hidden="true" />
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      }
      settings={
        files.length > 0 ? (
          <HeicSettingsPanel
            format={format}
            sizeMode={sizeMode}
            quality={quality}
            targetValue={targetValue}
            targetUnit={targetUnit}
            hasAnyHeic={hasAnyHeic}
            disabled={isProcessing}
            onFormatChange={(next) => {
              setFormat(next);
              if (hasOutput) clearResults();
            }}
            onSizeModeChange={(next) => {
              setSizeMode(next);
              if (hasOutput) clearResults();
            }}
            onQualityChange={(next) => {
              setQuality(next);
              if (hasOutput) clearResults();
            }}
            onTargetValueChange={(next) => {
              setTargetValue(next);
              if (hasOutput) clearResults();
            }}
            onTargetUnitChange={(next) => {
              setTargetUnit(next);
              if (hasOutput) clearResults();
            }}
          />
        ) : undefined
      }
      actions={
        files.length > 0 ? (
          <>
            <button
              type="button"
              disabled={!canConvert}
              onClick={() => void handleConvert()}
              className="inline-flex min-h-[44px] w-full items-center justify-center rounded-[var(--radius-md)] px-[var(--space-6)] py-[var(--space-2)] text-[var(--text-sm)] font-semibold text-white transition-opacity disabled:cursor-not-allowed disabled:opacity-45 sm:w-auto"
              style={{ backgroundColor: 'var(--color-accent)' }}
            >
              {isProcessing
                ? t('heicConverter.actionConverting')
                : files.length > 1
                  ? `${t('heicConverter.actionConvertPrefix')} ${files.length} ${t('heicConverter.filePlural')} ${t('heicConverter.to')} ${formatLabel}`
                  : `${t('heicConverter.actionConvertPrefix')} ${t('heicConverter.to')} ${formatLabel}`}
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
        status !== 'idle' || hasOutput ? (
          <HeicResultPanel
            status={status}
            progress={progress}
            statusMessage={statusMessage}
            results={results}
            failures={failures}
            zipBlob={zipBlob}
            zipFilename={zipFilename}
            downloadMode={downloadMode}
            isTargetMode={isTargetMode}
            onDownloadModeChange={setDownloadMode}
            onDownloadAllSeparately={handleDownloadAllSeparately}
          />
        ) : undefined
      }
      privacyNote={t('heicConverter.privacyNote')}
    />
  );
}

export default HeicConverterTool;
