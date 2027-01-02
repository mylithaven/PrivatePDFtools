import { Check, Clock, Copy, Pause, Play } from 'lucide-react';
import { useI18n } from '../../../i18n';
import { IST_TIME_ZONE, formatIsoLikeInZone } from './timestampUtils';

export interface TimestampCopyButtonProps {
  id: string;
  value: string;
  copiedKey: string | null;
  onCopy: (key: string, text: string) => void;
}

export function TimestampCopyButton({
  id,
  value,
  copiedKey,
  onCopy,
}: TimestampCopyButtonProps) {
  const { t } = useI18n();
  const isCopied = copiedKey === id;

  return (
    <button
      type="button"
      onClick={() => onCopy(id, value)}
      aria-label={t('timestamp.copyAria').replace('{value}', value)}
      className="inline-flex h-8 shrink-0 items-center gap-1 rounded-[var(--radius-sm)] border px-2 text-[var(--text-xs)] transition-colors hover:border-[var(--color-accent)]"
      style={{
        backgroundColor: 'var(--color-surface)',
        borderColor: 'var(--color-border)',
        color: isCopied ? 'var(--color-accent)' : 'var(--color-text-muted)',
      }}
    >
      {isCopied ? <Check size={12} aria-hidden="true" /> : <Copy size={12} aria-hidden="true" />}
      <span>{isCopied ? t('timestamp.copied') : t('timestamp.copy')}</span>
    </button>
  );
}

export interface TimestampCurrentClockProps {
  nowDate: Date;
  nowMs: number;
  nowSec: number;
  deviceTz: string;
  clockPaused: boolean;
  copiedKey: string | null;
  onCopy: (key: string, text: string) => void;
  onUseNow: () => void;
  onTogglePause: () => void;
}

export function TimestampCurrentClock({
  nowDate,
  nowMs,
  nowSec,
  deviceTz,
  clockPaused,
  copiedKey,
  onCopy,
  onUseNow,
  onTogglePause,
}: TimestampCurrentClockProps) {
  const { t } = useI18n();

  return (
    <div
      className="space-y-[var(--space-3)] rounded-[var(--radius-lg)] border p-[var(--space-4)]"
      style={{
        backgroundColor: 'var(--color-surface)',
        borderColor: 'var(--color-border)',
      }}
    >
      <div className="flex flex-wrap items-center justify-between gap-[var(--space-2)]">
        <div className="flex items-center gap-2">
          <Clock size={16} style={{ color: 'var(--color-accent)' }} aria-hidden="true" />
          <span className="text-[var(--text-sm)] font-semibold" style={{ color: 'var(--color-text)' }}>
            {t('timestamp.currentTime')}
          </span>
        </div>
        <div className="flex items-center gap-[var(--space-2)]">
          <button
            type="button"
            onClick={onUseNow}
            className="min-h-[32px] rounded-[var(--radius-sm)] border px-2.5 text-[var(--text-xs)] font-medium transition-colors hover:border-[var(--color-accent)]"
            style={{
              backgroundColor: 'var(--color-bg)',
              borderColor: 'var(--color-border)',
              color: 'var(--color-text)',
            }}
          >
            {t('timestamp.useNow')}
          </button>
          <button
            type="button"
            onClick={onTogglePause}
            className="inline-flex min-h-[32px] items-center gap-1 rounded-[var(--radius-sm)] border px-2.5 text-[var(--text-xs)] font-medium transition-colors hover:border-[var(--color-accent)]"
            style={{
              backgroundColor: 'var(--color-bg)',
              borderColor: 'var(--color-border)',
              color: 'var(--color-text)',
            }}
          >
            {clockPaused ? <Play size={12} aria-hidden="true" /> : <Pause size={12} aria-hidden="true" />}
            <span>{clockPaused ? t('timestamp.resume') : t('timestamp.pause')}</span>
          </button>
        </div>
      </div>

      <div className="grid gap-[var(--space-2)] sm:grid-cols-2">
        <div
          className="flex items-center justify-between gap-2 rounded-[var(--radius-md)] border px-3 py-2"
          style={{ backgroundColor: 'var(--color-bg)', borderColor: 'var(--color-border)' }}
        >
          <div className="min-w-0">
            <p className="text-[var(--text-xs)]" style={{ color: 'var(--color-text-muted)' }}>
              {t('timestamp.unixSeconds')}
            </p>
            <p
              className="font-mono text-[var(--text-sm)] font-medium tabular-nums"
              style={{ color: 'var(--color-text)' }}
            >
              {nowSec}
            </p>
          </div>
          <TimestampCopyButton id="now-sec" value={String(nowSec)} copiedKey={copiedKey} onCopy={onCopy} />
        </div>

        <div
          className="flex items-center justify-between gap-2 rounded-[var(--radius-md)] border px-3 py-2"
          style={{ backgroundColor: 'var(--color-bg)', borderColor: 'var(--color-border)' }}
        >
          <div className="min-w-0">
            <p className="text-[var(--text-xs)]" style={{ color: 'var(--color-text-muted)' }}>
              {t('timestamp.unixMilliseconds')}
            </p>
            <p
              className="font-mono text-[var(--text-sm)] font-medium tabular-nums"
              style={{ color: 'var(--color-text)' }}
            >
              {nowMs}
            </p>
          </div>
          <TimestampCopyButton id="now-ms" value={String(nowMs)} copiedKey={copiedKey} onCopy={onCopy} />
        </div>
      </div>

      <p className="text-[var(--text-xs)] tabular-nums" style={{ color: 'var(--color-text-muted)' }}>
        IST: {formatIsoLikeInZone(nowDate, IST_TIME_ZONE)} · UTC:{' '}
        {formatIsoLikeInZone(nowDate, 'UTC')} · {t('timestamp.deviceLabel')} ({deviceTz}):{' '}
        {formatIsoLikeInZone(nowDate, deviceTz === 'Local' ? 'UTC' : deviceTz)}
      </p>
    </div>
  );
}
