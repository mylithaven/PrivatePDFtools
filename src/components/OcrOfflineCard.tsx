import { useEffect, useState } from 'react';
import { CheckCircle2, Download } from 'lucide-react';
import { getFriendlyErrorMessage } from '../lib';
import {
  OCR_LANGUAGES,
  areOcrAssetsCached,
  cacheOcrAssetsOffline,
  type OcrLanguage,
} from '../services/ocrService';
import { ProcessingStatus, type ProcessingState } from './ProcessingStatus';

export interface OcrOfflineCardProps {
  language?: OcrLanguage;
}

export function OcrOfflineCard({ language = 'eng' }: OcrOfflineCardProps) {
  const [offlineReady, setOfflineReady] = useState(false);
  const [offlineStatus, setOfflineStatus] = useState<ProcessingState>('idle');
  const [offlineProgress, setOfflineProgress] = useState(0);
  const [offlineMessage, setOfflineMessage] = useState('');
  const langConfig = OCR_LANGUAGES[language];

  useEffect(() => {
    let active = true;
    setOfflineReady(false);
    void areOcrAssetsCached(language).then((cached) => {
      if (active && cached) {
        setOfflineReady(true);
      }
    });
    return () => {
      active = false;
    };
  }, [language]);

  const handleMakeOffline = async () => {
    if (offlineStatus === 'processing' || offlineReady) return;
    setOfflineStatus('processing');
    setOfflineProgress(0);
    setOfflineMessage('Preparing OCR files…');
    try {
      await cacheOcrAssetsOffline(language, (pct, msg) => {
        setOfflineProgress(pct);
        setOfflineMessage(msg);
      });
      setOfflineReady(true);
      setOfflineStatus('success');
    } catch (err) {
      setOfflineStatus('error');
      setOfflineProgress(0);
      setOfflineMessage(getFriendlyErrorMessage(err));
    }
  };

  return (
    <div
      className="space-y-[var(--space-3)] rounded-[var(--radius-lg)] border p-[var(--space-3)]"
      style={{
        backgroundColor: 'var(--color-surface)',
        borderColor: 'var(--color-border)',
      }}
    >
      <div className="flex flex-col gap-[var(--space-3)] sm:flex-row sm:items-center sm:justify-between">
        <p className="text-[var(--text-xs)] leading-snug" style={{ color: 'var(--color-text-muted)' }}>
          {offlineReady
            ? `OCR worker, WASM cores, and ${langConfig.label} language data (${langConfig.totalOfflineSizeLabel}) are cached on this device. Connect to the internet the first time you use this tool. Your files are not uploaded.`
            : `Connect to the internet the first time you use this tool. Your files are not uploaded. Cache the local ${langConfig.label} OCR files (${langConfig.totalOfflineSizeLabel}) in browser storage for use without a connection.`}
        </p>

        {offlineReady ? (
          <span
            className="inline-flex min-h-[36px] shrink-0 items-center gap-1.5 rounded-[var(--radius-sm)] px-3 text-[var(--text-xs)] font-medium"
            style={{
              backgroundColor: 'var(--color-success-soft)',
              color: 'var(--color-success)',
            }}
          >
            <CheckCircle2 size={14} strokeWidth={1.75} aria-hidden="true" />
            <span>Ready offline</span>
          </span>
        ) : (
          <button
            type="button"
            onClick={() => void handleMakeOffline()}
            disabled={offlineStatus === 'processing'}
            className="inline-flex min-h-[40px] shrink-0 items-center justify-center gap-1.5 rounded-[var(--radius-sm)] border px-3 text-[var(--text-xs)] font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 disabled:opacity-60"
            style={{
              backgroundColor: 'var(--color-bg)',
              borderColor: 'var(--color-border)',
              color: 'var(--color-text)',
              outlineColor: 'var(--color-accent)',
            }}
          >
            <Download size={14} strokeWidth={1.75} aria-hidden="true" />
            <span className="whitespace-nowrap">
              {offlineStatus === 'processing'
                ? 'Caching…'
                : 'Make OCR available offline'}
            </span>
          </button>
        )}
      </div>

      {offlineStatus !== 'idle' && !offlineReady && (
        <ProcessingStatus
          state={offlineStatus}
          progress={offlineProgress}
          message={offlineMessage}
        />
      )}
    </div>
  );
}
