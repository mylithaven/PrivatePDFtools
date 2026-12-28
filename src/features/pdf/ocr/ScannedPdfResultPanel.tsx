import { AlertTriangle, Check, Copy } from 'lucide-react';
import { DownloadButton } from '../../../components/DownloadButton';
import { ProcessingStatus, type ProcessingState } from '../../../components/ProcessingStatus';
import { useI18n } from '../../../i18n';
import type { OcrLanguage, ScannedPdfOcrResult } from '../../../services/ocrService';

export interface ScannedPdfResultPanelProps {
  language: OcrLanguage;
  localizedLangName: string;
  status: ProcessingState;
  progress: number;
  statusMessage: string;
  result: ScannedPdfOcrResult | null;
  combinedText: string;
  txtBlob: Blob | null;
  downloadName: string;
  copied: boolean;
  onCopy: () => void;
}

export function ScannedPdfResultPanel({
  language,
  localizedLangName,
  status,
  progress,
  statusMessage,
  result,
  combinedText,
  txtBlob,
  downloadName,
  copied,
  onCopy,
}: ScannedPdfResultPanelProps) {
  const { t } = useI18n();

  return (
    <div className="space-y-[var(--space-4)]">
      <ProcessingStatus state={status} progress={progress} message={statusMessage} />

      {result && status === 'success' && !result.hasText && (
        <div
          className="flex items-start gap-[var(--space-2)] rounded-[var(--radius-md)] border p-[var(--space-3)] text-[var(--text-sm)]"
          style={{
            backgroundColor: 'var(--color-warning-soft)',
            borderColor: 'var(--color-warning)',
            color: 'var(--color-warning)',
          }}
        >
          <AlertTriangle size={16} strokeWidth={1.75} className="mt-0.5 shrink-0" aria-hidden="true" />
          <p className="leading-snug">
            {(result.pageCount === 1
              ? t('pdfOcr.noTextOnePage')
              : t('pdfOcr.noTextManyPages')
            )
              .replace('{lang}', localizedLangName)
              .replace('{count}', String(result.pageCount))}
          </p>
        </div>
      )}

      {result && status === 'success' && result.hasText && (
        <div className="space-y-[var(--space-3)]">
          <div className="flex flex-col gap-[var(--space-3)] sm:flex-row sm:items-center sm:justify-between">
            <p
              className="tabular-nums"
              style={{ color: 'var(--color-text-muted)', fontSize: 'var(--text-sm)' }}
            >
              {result.wordCount.toLocaleString()}{' '}
              {result.wordCount === 1
                ? t('pdfOcr.wordSingular')
                : t('pdfOcr.wordPlural')}
              {' · '}
              {t('pdfOcr.avgConfidence').replace('{confidence}', String(result.confidence))}
            </p>
            <div className="flex flex-col gap-[var(--space-2)] sm:flex-row">
              <button
                type="button"
                onClick={onCopy}
                className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-[var(--radius-md)] border px-[var(--space-4)] text-[var(--text-sm)] font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2"
                style={{
                  backgroundColor: 'var(--color-surface)',
                  borderColor: copied ? 'var(--color-success)' : 'var(--color-border)',
                  color: copied ? 'var(--color-success)' : 'var(--color-text)',
                  outlineColor: 'var(--color-accent)',
                }}
              >
                {copied ? (
                  <>
                    <Check size={16} strokeWidth={1.75} aria-hidden="true" />
                    <span>{t('pdfOcr.copied')}</span>
                  </>
                ) : (
                  <>
                    <Copy size={16} strokeWidth={1.75} aria-hidden="true" />
                    <span>{t('pdfOcr.copyText')}</span>
                  </>
                )}
              </button>
              {txtBlob && (
                <DownloadButton
                  blob={txtBlob}
                  filename={downloadName}
                  label={t('pdfOcr.downloadTxt')}
                />
              )}
            </div>
          </div>

          <textarea
            readOnly
            value={combinedText}
            aria-label={t('pdfOcr.textareaAria')}
            rows={12}
            className="w-full resize-y rounded-[var(--radius-md)] border p-[var(--space-3)] leading-relaxed focus-visible:outline-2 focus-visible:outline-offset-2"
            style={{
              backgroundColor: 'var(--color-surface)',
              borderColor: 'var(--color-border)',
              color: 'var(--color-text)',
              fontSize: 'var(--text-sm)',
              fontFamily: language === 'eng' ? 'var(--font-mono)' : 'var(--font-sans)',
              outlineColor: 'var(--color-accent)',
            }}
          />
        </div>
      )}
    </div>
  );
}
