import { useEffect, useMemo, useState } from 'react';
import { AlertCircle, Check, Clock, Copy, Pause, Play } from 'lucide-react';
import { ToolLayout } from '../../components/ToolLayout';
import { useI18n } from '../../i18n';
import { localizeRelativeTime, localizeTimestampError } from './devI18nHelpers';
import {
  IST_TIME_ZONE,
  formatDateTimeInputValue,
  formatIsoLikeInZone,
  formatReadableDateTime,
  formatRelativeTime,
  getDeviceTimeZone,
  parseDateInputToMs,
  parseUnixTimestampInput,
  type DateInputZone,
  type TimestampUnitMode,
} from './timestamp/timestampUtils';

export interface TimestampConverterToolProps {
  onBack: () => void;
}

export function TimestampConverterTool({ onBack }: TimestampConverterToolProps) {
  const { t } = useI18n();
  const deviceTz = useMemo(() => getDeviceTimeZone(), []);
  const [nowMs, setNowMs] = useState<number>(() => Date.now());
  const [clockPaused, setClockPaused] = useState<boolean>(false);

  const [tsInput, setTsInput] = useState<string>(() => String(Math.floor(Date.now() / 1000)));
  const [tsUnit, setTsUnit] = useState<TimestampUnitMode>('auto');

  const [dateZone, setDateZone] = useState<DateInputZone>('ist');
  const [dateInput, setDateInput] = useState<string>(() =>
    formatDateTimeInputValue(new Date(), 'ist')
  );

  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  useEffect(() => {
    if (clockPaused) return;
    const id = window.setInterval(() => setNowMs(Date.now()), 1000);
    return () => window.clearInterval(id);
  }, [clockPaused]);

  const copyValue = async (key: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(key);
      window.setTimeout(() => {
        setCopiedKey((prev) => (prev === key ? null : prev));
      }, 1500);
    } catch {
      // Clipboard API unavailable
    }
  };

  const tsResult = useMemo(() => parseUnixTimestampInput(tsInput, tsUnit), [tsInput, tsUnit]);
  const dateResult = useMemo(() => parseDateInputToMs(dateInput, dateZone), [dateInput, dateZone]);

  const nowDate = useMemo(() => new Date(nowMs), [nowMs]);
  const nowSec = Math.floor(nowMs / 1000);

  const handleUseNow = () => {
    const current = Date.now();
    setNowMs(current);
    setTsInput(tsUnit === 'milliseconds' ? String(current) : String(Math.floor(current / 1000)));
    setDateInput(formatDateTimeInputValue(new Date(current), dateZone));
  };

  const handleDateZoneSwitch = (nextZone: DateInputZone) => {
    if (dateResult.ok) {
      setDateInput(formatDateTimeInputValue(dateResult.date, nextZone));
    }
    setDateZone(nextZone);
  };

  const CopyBtn = ({ id, value }: { id: string; value: string }) => (
    <button
      type="button"
      onClick={() => void copyValue(id, value)}
      aria-label={t('timestamp.copyAria').replace('{value}', value)}
      className="inline-flex h-8 shrink-0 items-center gap-1 rounded-[var(--radius-sm)] border px-2 text-[var(--text-xs)] transition-colors hover:border-[var(--color-accent)]"
      style={{
        backgroundColor: 'var(--color-surface)',
        borderColor: 'var(--color-border)',
        color: copiedKey === id ? 'var(--color-accent)' : 'var(--color-text-muted)',
      }}
    >
      {copiedKey === id ? <Check size={12} aria-hidden="true" /> : <Copy size={12} aria-hidden="true" />}
      <span>{copiedKey === id ? t('timestamp.copied') : t('timestamp.copy')}</span>
    </button>
  );

  return (
    <ToolLayout
      title={t('timestamp.title')}
      description={t('timestamp.description')}
      onBack={onBack}
      backLabel={t('nav.more')}
      privacyNote={t('timestamp.privacyNote')}
      dropzone={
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
                onClick={handleUseNow}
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
                onClick={() => setClockPaused((prev) => !prev)}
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
                <p className="font-mono text-[var(--text-sm)] font-medium tabular-nums" style={{ color: 'var(--color-text)' }}>
                  {nowSec}
                </p>
              </div>
              <CopyBtn id="now-sec" value={String(nowSec)} />
            </div>

            <div
              className="flex items-center justify-between gap-2 rounded-[var(--radius-md)] border px-3 py-2"
              style={{ backgroundColor: 'var(--color-bg)', borderColor: 'var(--color-border)' }}
            >
              <div className="min-w-0">
                <p className="text-[var(--text-xs)]" style={{ color: 'var(--color-text-muted)' }}>
                  {t('timestamp.unixMilliseconds')}
                </p>
                <p className="font-mono text-[var(--text-sm)] font-medium tabular-nums" style={{ color: 'var(--color-text)' }}>
                  {nowMs}
                </p>
              </div>
              <CopyBtn id="now-ms" value={String(nowMs)} />
            </div>
          </div>

          <p className="text-[var(--text-xs)] tabular-nums" style={{ color: 'var(--color-text-muted)' }}>
            IST: {formatIsoLikeInZone(nowDate, IST_TIME_ZONE)} · UTC: {formatIsoLikeInZone(nowDate, 'UTC')} · {t('timestamp.deviceLabel')} ({deviceTz}):{' '}
            {formatIsoLikeInZone(nowDate, deviceTz === 'Local' ? 'UTC' : deviceTz)}
          </p>
        </div>
      }
      settings={
        <div className="space-y-[var(--space-6)]">
          {/* Timestamp -> Date */}
          <section className="space-y-[var(--space-3)]" aria-labelledby="ts-to-date-heading">
            <div className="flex flex-wrap items-center justify-between gap-[var(--space-2)]">
              <h2 id="ts-to-date-heading" className="text-[var(--text-sm)] font-semibold" style={{ color: 'var(--color-text)' }}>
                {t('timestamp.tsToDateHeading')}
              </h2>
              <div className="flex flex-wrap items-center gap-1">
                {(['auto', 'seconds', 'milliseconds'] as const).map((unit) => {
                  const active = tsUnit === unit;
                  return (
                    <button
                      key={unit}
                      type="button"
                      onClick={() => setTsUnit(unit)}
                      className="min-h-[32px] rounded-[var(--radius-sm)] border px-2.5 text-[var(--text-xs)] font-medium transition-colors"
                      style={{
                        backgroundColor: active ? 'var(--color-accent-soft)' : 'var(--color-bg)',
                        borderColor: active ? 'var(--color-accent)' : 'var(--color-border)',
                        color: active ? 'var(--color-accent)' : 'var(--color-text)',
                      }}
                    >
                      {t(`timestamp.unit.${unit}`)}
                    </button>
                  );
                })}
              </div>
            </div>

            <input
              type="text"
              inputMode="decimal"
              value={tsInput}
              onChange={(e) => setTsInput(e.target.value)}
              placeholder={t('timestamp.tsInputPlaceholder')}
              aria-label={t('timestamp.tsInputAria')}
              className="min-h-[44px] w-full rounded-[var(--radius-md)] border px-[var(--space-3)] font-mono text-[var(--text-sm)] tabular-nums focus-visible:outline-2 focus-visible:outline-offset-2"
              style={{
                backgroundColor: 'var(--color-bg)',
                borderColor: 'var(--color-border)',
                color: 'var(--color-text)',
                outlineColor: 'var(--color-accent)',
              }}
            />

            {!tsResult.ok ? (
              <div
                role="alert"
                className="flex items-start gap-2 rounded-[var(--radius-md)] border px-3 py-2 text-[var(--text-xs)]"
                style={{
                  backgroundColor: 'var(--color-error-soft)',
                  borderColor: 'var(--color-error)',
                  color: 'var(--color-error)',
                }}
              >
                <AlertCircle size={14} className="mt-0.5 shrink-0" aria-hidden="true" />
                <span>{localizeTimestampError(tsResult.error, t)}</span>
              </div>
            ) : (
              <div className="space-y-[var(--space-2)]">
                <p className="text-[var(--text-xs)]" style={{ color: 'var(--color-text-muted)' }}>
                  {t('timestamp.interpretedAs')}{' '}
                  <strong>{t(`timestamp.unit.${tsResult.value.detectedUnit}`)}</strong> ·{' '}
                  {localizeRelativeTime(formatRelativeTime(tsResult.value.ms, nowMs), t)}
                </p>

                <div className="grid gap-[var(--space-2)]">
                  {[
                    {
                      id: 'ts-ist',
                      label: t('timestamp.rowIst'),
                      value: `${formatReadableDateTime(tsResult.value.date, IST_TIME_ZONE)} IST`,
                    },
                    {
                      id: 'ts-utc',
                      label: t('timestamp.rowUtc'),
                      value: `${formatReadableDateTime(tsResult.value.date, 'UTC')} UTC`,
                    },
                    {
                      id: 'ts-device',
                      label: t('timestamp.rowDevice').replace('{tz}', deviceTz),
                      value: formatReadableDateTime(
                        tsResult.value.date,
                        deviceTz === 'Local' ? 'UTC' : deviceTz
                      ),
                    },
                    {
                      id: 'ts-iso',
                      label: t('timestamp.rowIso'),
                      value: tsResult.value.date.toISOString(),
                    },
                  ].map((row) => (
                    <div
                      key={row.id}
                      className="flex items-center justify-between gap-2 rounded-[var(--radius-md)] border px-3 py-2"
                      style={{ backgroundColor: 'var(--color-bg)', borderColor: 'var(--color-border)' }}
                    >
                      <div className="min-w-0">
                        <p className="text-[var(--text-xs)]" style={{ color: 'var(--color-text-muted)' }}>
                          {row.label}
                        </p>
                        <p className="break-all font-mono text-[var(--text-xs)] tabular-nums sm:text-[var(--text-sm)]" style={{ color: 'var(--color-text)' }}>
                          {row.value}
                        </p>
                      </div>
                      <CopyBtn id={row.id} value={row.value} />
                    </div>
                  ))}
                </div>
              </div>
            )}
          </section>

          <hr style={{ borderColor: 'var(--color-border)' }} />

          {/* Date -> Timestamp */}
          <section className="space-y-[var(--space-3)]" aria-labelledby="date-to-ts-heading">
            <div className="flex flex-wrap items-center justify-between gap-[var(--space-2)]">
              <h2 id="date-to-ts-heading" className="text-[var(--text-sm)] font-semibold" style={{ color: 'var(--color-text)' }}>
                {t('timestamp.dateToTsHeading')}
              </h2>
              <div className="flex flex-wrap items-center gap-1">
                {(
                  [
                    { id: 'ist', label: t('timestamp.zone.ist') },
                    { id: 'utc', label: t('timestamp.zone.utc') },
                    { id: 'local', label: t('timestamp.zone.device') },
                  ] as const
                ).map((opt) => {
                  const active = dateZone === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => handleDateZoneSwitch(opt.id)}
                      className="min-h-[32px] rounded-[var(--radius-sm)] border px-2.5 text-[var(--text-xs)] font-medium transition-colors"
                      style={{
                        backgroundColor: active ? 'var(--color-accent-soft)' : 'var(--color-bg)',
                        borderColor: active ? 'var(--color-accent)' : 'var(--color-border)',
                        color: active ? 'var(--color-accent)' : 'var(--color-text)',
                      }}
                    >
                      {opt.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <input
              type="text"
              value={dateInput}
              onChange={(e) => setDateInput(e.target.value)}
              placeholder="YYYY-MM-DDTHH:mm:ss"
              aria-label={t('timestamp.dateInputAria')}
              className="min-h-[44px] w-full rounded-[var(--radius-md)] border px-[var(--space-3)] font-mono text-[var(--text-sm)] tabular-nums focus-visible:outline-2 focus-visible:outline-offset-2"
              style={{
                backgroundColor: 'var(--color-bg)',
                borderColor: 'var(--color-border)',
                color: 'var(--color-text)',
                outlineColor: 'var(--color-accent)',
              }}
            />

            {!dateResult.ok ? (
              <div
                role="alert"
                className="flex items-start gap-2 rounded-[var(--radius-md)] border px-3 py-2 text-[var(--text-xs)]"
                style={{
                  backgroundColor: 'var(--color-error-soft)',
                  borderColor: 'var(--color-error)',
                  color: 'var(--color-error)',
                }}
              >
                <AlertCircle size={14} className="mt-0.5 shrink-0" aria-hidden="true" />
                <span>{localizeTimestampError(dateResult.error, t)}</span>
              </div>
            ) : (
              <div className="grid gap-[var(--space-2)] sm:grid-cols-2">
                <div
                  className="flex items-center justify-between gap-2 rounded-[var(--radius-md)] border px-3 py-2"
                  style={{ backgroundColor: 'var(--color-bg)', borderColor: 'var(--color-border)' }}
                >
                  <div className="min-w-0">
                    <p className="text-[var(--text-xs)]" style={{ color: 'var(--color-text-muted)' }}>
                      {t('timestamp.secondsLabel')}
                    </p>
                    <p className="font-mono text-[var(--text-sm)] font-medium tabular-nums" style={{ color: 'var(--color-text)' }}>
                      {Math.floor(dateResult.ms / 1000)}
                    </p>
                  </div>
                  <CopyBtn id="date-sec" value={String(Math.floor(dateResult.ms / 1000))} />
                </div>

                <div
                  className="flex items-center justify-between gap-2 rounded-[var(--radius-md)] border px-3 py-2"
                  style={{ backgroundColor: 'var(--color-bg)', borderColor: 'var(--color-border)' }}
                >
                  <div className="min-w-0">
                    <p className="text-[var(--text-xs)]" style={{ color: 'var(--color-text-muted)' }}>
                      {t('timestamp.millisecondsLabel')}
                    </p>
                    <p className="font-mono text-[var(--text-sm)] font-medium tabular-nums" style={{ color: 'var(--color-text)' }}>
                      {dateResult.ms}
                    </p>
                  </div>
                  <CopyBtn id="date-ms" value={String(dateResult.ms)} />
                </div>

                <div
                  className="rounded-[var(--radius-md)] border px-3 py-2 text-[var(--text-xs)] sm:col-span-2"
                  style={{
                    backgroundColor: 'var(--color-bg)',
                    borderColor: 'var(--color-border)',
                    color: 'var(--color-text-muted)',
                  }}
                >
                  <p className="font-mono tabular-nums">
                    IST: {formatReadableDateTime(dateResult.date, IST_TIME_ZONE)} IST
                  </p>
                  <p className="mt-0.5 font-mono tabular-nums">
                    UTC: {formatReadableDateTime(dateResult.date, 'UTC')} UTC
                  </p>
                  <p className="mt-0.5 font-mono tabular-nums">
                    {t('timestamp.deviceLabel')} ({deviceTz}):{' '}
                    {formatReadableDateTime(dateResult.date, deviceTz === 'Local' ? 'UTC' : deviceTz)}
                  </p>
                </div>
              </div>
            )}
          </section>
        </div>
      }
    />
  );
}

export default TimestampConverterTool;
