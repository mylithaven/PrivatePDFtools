import { useEffect, useRef, useState } from 'react';
import { AlertTriangle, Check, Copy, ExternalLink } from 'lucide-react';
import { useI18n } from '../../../i18n';
import { copyTextToClipboard, getSafeHttpUrl } from './qrReaderBatchHelpers';

interface QrCameraResultsProps {
  values: string[];
}

export function QrCameraResults({ values }: QrCameraResultsProps) {
  const { t } = useI18n();
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    };
  }, []);

  if (values.length === 0) return null;

  const handleCopy = async (text: string, idx: number) => {
    await copyTextToClipboard(text);
    setCopiedIndex(idx);
    if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(() => setCopiedIndex(null), 2000);
  };

  return (
    <div className="space-y-[var(--space-2)]">
      <p className="text-[var(--text-sm)] font-semibold" style={{ color: 'var(--color-text)' }}>
        {t('qrReader.resultsHeading')}
      </p>
      <div
        role="note"
        className="flex items-start gap-2 rounded-[var(--radius-md)] border px-3 py-2 text-[var(--text-xs)]"
        style={{
          backgroundColor: 'var(--color-warning-soft)',
          borderColor: 'var(--color-border)',
          color: 'var(--color-warning)',
        }}
      >
        <AlertTriangle size={15} className="mt-0.5 shrink-0" aria-hidden="true" />
        <p className="leading-snug">{t('qrReader.untrustedNote')}</p>
      </div>
      {values.map((value, idx) => {
        const safeUrl = getSafeHttpUrl(value);
        const isCopied = copiedIndex === idx;
        return (
          <div
            key={`${idx}-${value}`}
            className="flex flex-col gap-[var(--space-3)] rounded-[var(--radius-lg)] border p-[var(--space-4)] sm:flex-row sm:items-center sm:justify-between"
            style={{
              backgroundColor: 'var(--color-surface)',
              borderColor: 'var(--color-border)',
            }}
          >
            <p
              className="min-w-0 flex-1 break-all font-mono text-[var(--text-sm)]"
              style={{ color: 'var(--color-text)' }}
            >
              {value}
            </p>
            <div className="flex shrink-0 items-center gap-2">
              <button
                type="button"
                onClick={() => void handleCopy(value, idx)}
                className="inline-flex min-h-[38px] items-center gap-1.5 rounded-[var(--radius-sm)] border px-3 text-[var(--text-xs)] font-medium focus-visible:outline-2 focus-visible:outline-offset-2"
                style={{
                  backgroundColor: 'var(--color-bg)',
                  borderColor: isCopied ? 'var(--color-success)' : 'var(--color-border)',
                  color: isCopied ? 'var(--color-success)' : 'var(--color-text)',
                  outlineColor: 'var(--color-accent)',
                }}
              >
                {isCopied ? (
                  <>
                    <Check size={14} strokeWidth={1.75} aria-hidden="true" />
                    <span>{t('qrReader.copied')}</span>
                  </>
                ) : (
                  <>
                    <Copy size={14} strokeWidth={1.75} aria-hidden="true" />
                    <span>{t('qrReader.copy')}</span>
                  </>
                )}
              </button>
              {safeUrl && (
                <a
                  href={safeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[38px] items-center gap-1.5 rounded-[var(--radius-sm)] px-3 text-[var(--text-xs)] font-medium focus-visible:outline-2 focus-visible:outline-offset-2"
                  style={{
                    backgroundColor: 'var(--color-accent)',
                    color: '#ffffff',
                    outlineColor: 'var(--color-accent)',
                  }}
                >
                  <span>{t('qrReader.openLink')}</span>
                  <ExternalLink size={13} strokeWidth={1.75} aria-hidden="true" />
                </a>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}
