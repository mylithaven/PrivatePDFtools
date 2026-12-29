import { AlertTriangle } from 'lucide-react';
import { FileDropzone } from '../../components/FileDropzone';
import { OcrOfflineCard } from '../../components/OcrOfflineCard';
import { ToolLayout } from '../../components/ToolLayout';
import { useI18n, type TranslationKey } from '../../i18n';
import { OCR_LANGUAGES, type OcrLanguage } from '../../services/ocrService';
import { ImageOcrFileList } from './ocr/ImageOcrFileList';
import { ImageOcrResultPanel } from './ocr/ImageOcrResultPanel';
import { ImageOcrSettingsPanel } from './ocr/ImageOcrSettingsPanel';
import { useImageOcrState } from './ocr/useImageOcrState';

const IMAGE_OCR_TOOL_COPY: Record<
  OcrLanguage,
  {
    titleKey: TranslationKey;
    descriptionKey: TranslationKey;
    langNameKey: TranslationKey;
    downloadSuffix: string;
    zipFilename: string;
  }
> = {
  eng: {
    titleKey: 'imageOcr.eng.title',
    descriptionKey: 'imageOcr.eng.description',
    langNameKey: 'ocrOffline.lang.eng',
    downloadSuffix: '.txt',
    zipFilename: 'image-ocr.zip',
  },
  hin: {
    titleKey: 'imageOcr.hin.title',
    descriptionKey: 'imageOcr.hin.description',
    langNameKey: 'ocrOffline.lang.hin',
    downloadSuffix: '-hindi.txt',
    zipFilename: 'hindi-image-ocr.zip',
  },
  mar: {
    titleKey: 'imageOcr.mar.title',
    descriptionKey: 'imageOcr.mar.description',
    langNameKey: 'ocrOffline.lang.mar',
    downloadSuffix: '-marathi.txt',
    zipFilename: 'marathi-image-ocr.zip',
  },
};

export interface ImageOcrToolProps {
  onBack: () => void;
  language?: OcrLanguage;
}

export function ImageOcrTool({ onBack, language = 'eng' }: ImageOcrToolProps) {
  const { t } = useI18n();
  const langConfig = OCR_LANGUAGES[language];
  const copy = IMAGE_OCR_TOOL_COPY[language];
  const localizedLangName = t(copy.langNameKey);
  const displayLangLabel =
    langConfig.nativeLabel !== localizedLangName && langConfig.nativeLabel !== langConfig.label
      ? `${localizedLangName} (${langConfig.nativeLabel})`
      : localizedLangName;

  const state = useImageOcrState(language, copy.downloadSuffix, localizedLangName);
  const showPerFileDownload = state.outputMode === 'per-file' && state.downloadItems.length > 1;
  const showFilename =
    state.items.length === 1 || (state.items.length > 1 && state.outputMode === 'combined');

  return (
    <ToolLayout
      title={t(copy.titleKey)}
      description={t(copy.descriptionKey)}
      onBack={onBack}
      backLabel={t('nav.image')}
      onReset={state.items.length > 0 || state.entries.length > 0 ? state.handleReset : undefined}
      dropzone={
        <div className="space-y-[var(--space-4)]">
          <OcrOfflineCard language={language} />

          <div
            role="note"
            className="flex items-start gap-[var(--space-2)] rounded-[var(--radius-md)] border p-[var(--space-3)] text-[var(--text-xs)]"
            style={{
              backgroundColor: 'var(--color-warning-soft)',
              borderColor: 'var(--color-warning)',
              color: 'var(--color-warning)',
            }}
          >
            <AlertTriangle size={15} strokeWidth={1.75} className="mt-0.5 shrink-0" aria-hidden="true" />
            <p className="leading-snug">{t('imageOcr.accuracyWarning')}</p>
          </div>

          <FileDropzone
            files={state.items.map((item) => item.file)}
            onFilesChange={state.handleFilesChange}
            accept="image/*"
            multiple
            disabled={state.isProcessing}
            showFileList={false}
            label={
              state.items.length > 0
                ? t('imageOcr.dropzone.addMore')
                : t('imageOcr.dropzone.choose')
            }
            hint={t('imageOcr.dropzone.hint')}
          />

          <ImageOcrFileList
            items={state.items}
            disabled={state.isProcessing}
            perFileDownloads={state.perFileDownloads}
            showPerFileDownload={showPerFileDownload}
            onRemove={state.handleRemoveItem}
          />
        </div>
      }
      settings={
        state.items.length > 0 ? (
          <ImageOcrSettingsPanel
            displayLangLabel={displayLangLabel}
            localizedLangName={localizedLangName}
            traineddataSizeLabel={langConfig.traineddataSizeLabel}
            showOutputMode={state.items.length > 1}
            outputMode={state.outputMode}
            onOutputModeChange={state.handleOutputModeChange}
            showFilename={showFilename}
            filename={state.filename}
            filenameSuffix={copy.downloadSuffix}
            onFilenameChange={state.setFilename}
            disabled={state.isProcessing}
          />
        ) : undefined
      }
      actions={
        state.items.length > 0 ? (
          <>
            <button
              type="button"
              onClick={() => void state.handleRunOcr()}
              disabled={state.isProcessing}
              className="inline-flex min-h-[44px] w-full items-center justify-center rounded-[var(--radius-md)] px-[var(--space-6)] py-[var(--space-2)] font-medium transition-opacity duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 active:opacity-90 disabled:cursor-not-allowed disabled:opacity-45 sm:w-auto"
              style={{
                backgroundColor: 'var(--color-accent)',
                color: '#ffffff',
                fontSize: 'var(--text-sm)',
                outlineColor: 'var(--color-accent)',
              }}
            >
              {state.isProcessing
                ? t('imageOcr.actionRunning')
                : state.items.length > 1
                  ? t('imageOcr.actionRunMany').replace('{count}', String(state.items.length))
                  : t('imageOcr.actionRun')}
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
                {t('imageOcr.cancel')}
              </button>
            )}
          </>
        ) : undefined
      }
      result={
        state.status !== 'idle' || state.entries.length > 0 || state.noTextCount > 0 ? (
          <ImageOcrResultPanel
            language={language}
            localizedLangName={localizedLangName}
            status={state.status}
            progress={state.progress}
            statusMessage={state.statusMessage}
            outputMode={state.outputMode}
            succeededCount={state.entries.length}
            noTextCount={state.noTextCount}
            totalQueuedInRun={state.totalQueuedInRun}
            wordCount={state.stats.wordCount}
            avgConfidence={state.stats.avgConfidence}
            downloadItems={state.downloadItems}
            zipBlob={state.zipBlob}
            zipFilename={copy.zipFilename}
            downloadMode={state.downloadMode}
            onDownloadModeChange={state.setDownloadMode}
            onDownloadAllSeparately={state.handleDownloadAllSeparately}
            previewText={state.previewText}
            copied={state.copied}
            onCopy={() => void state.handleCopy()}
          />
        ) : undefined
      }
    />
  );
}

export default ImageOcrTool;
