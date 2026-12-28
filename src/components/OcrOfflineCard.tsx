import { useEffect, useState } from 'react';
import { CheckCircle2, Download } from 'lucide-react';
import { useI18n, type TranslationKey } from '../i18n';
import { getFriendlyErrorMessage } from '../lib/errors';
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

const OCR_LANGUAGE_LABEL_KEYS: Record<OcrLanguage, TranslationKey> = {
  eng: 'ocrOffline.lang.eng',
  hin: 'ocrOffline.lang.hin',
  mar: 'ocrOffline.lang.mar',
};

export function OcrOfflineCard({ language = 'eng' }: OcrOfflineCardProps) {
  const { locale, t } = useI18n();
  const [offlineReady, setOfflineReady] = useState(false);
  const [offlineStatus, setOfflineStatus] = useState<ProcessingState>('idle');
  const [offlineProgress, setOfflineProgress] = useState(0);
  const [offlineMessage, setOfflineMessage] = useState('');
  const langConfig = OCR_LANGUAGES[language];
  const localizedLangName = t(OCR_LANGUAGE_LABEL_KEYS[language]);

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
    setOfflineMessage(t('ocrOffline.preparing'));
    try {
      await cacheOcrAssetsOffline(language, (pct, msg, meta) => {
        setOfflineProgress(pct);
        if (meta?.phase === 'caching') {
          setOfflineMessage(
            t('ocrOffline.cachingFile')
              .replace('{filename}', meta.filename ?? '')
              .replace('{index}', String(meta.index))
              .replace('{total}', String(meta.total))
          );
        } else if (meta?.phase === 'cached') {
          setOfflineMessage(
            t('ocrOffline.cachedFile')
              .replace('{filename}', meta.filename ?? '')
              .replace('{index}', String(meta.index))
              .replace('{total}', String(meta.total))
          );
        } else if (meta?.phase === 'ready') {
          setOfflineMessage(t('ocrOffline.readyBadge'));
        } else {
          setOfflineMessage(msg);
        }
      });
      setOfflineReady(true);
      setOfflineStatus('success');
    } catch (err) {
      setOfflineStatus('error');
      setOfflineProgress(0);
      setOfflineMessage(getFriendlyErrorMessage(err, locale));
    }
  };

  const descriptionText = (offlineReady
    ? t('ocrOffline.readyDesc')
    : t('ocrOffline.notReadyDesc')
  )
    .replace('{lang}', localizedLangName)
    .replace('{size}', langConfig.totalOfflineSizeLabel);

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
          {descriptionText}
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
            <span>{t('ocrOffline.readyBadge')}</span>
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
                ? t('ocrOffline.caching')
                : t('ocrOffline.makeOffline')}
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
