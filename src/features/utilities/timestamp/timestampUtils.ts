export const IST_TIME_ZONE = 'Asia/Kolkata';

export type TimestampUnitMode = 'auto' | 'seconds' | 'milliseconds';
export type DateInputZone = 'ist' | 'utc' | 'local';

export interface ParsedTimestampResult {
  ms: number;
  seconds: number;
  detectedUnit: 'seconds' | 'milliseconds';
  date: Date;
}

export function getDeviceTimeZone(): string {
  try {
    return Intl.DateTimeFormat().resolvedOptions().timeZone || 'Local';
  } catch {
    return 'Local';
  }
}

function getZoneParts(
  date: Date,
  timeZone: string
): { year: string; month: string; day: string; hour: string; minute: string; second: string; weekday: string } {
  const formatter = new Intl.DateTimeFormat('en-GB', {
    timeZone,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    weekday: 'short',
    hour12: false,
  });
  const parts = formatter.formatToParts(date);
  const pick = (type: Intl.DateTimeFormatPartTypes): string =>
    parts.find((p) => p.type === type)?.value ?? '';
  // Normalize midnight "24" emitted by some ICU builds to "00"
  const rawHour = pick('hour');
  return {
    year: pick('year'),
    month: pick('month'),
    day: pick('day'),
    hour: rawHour === '24' ? '00' : rawHour,
    minute: pick('minute'),
    second: pick('second'),
    weekday: pick('weekday'),
  };
}

export function formatReadableDateTime(date: Date, timeZone: string): string {
  const p = getZoneParts(date, timeZone);
  return `${p.weekday}, ${p.day} ${formatShortMonth(Number(p.month))} ${p.year}, ${p.hour}:${p.minute}:${p.second}`;
}

export function formatIsoLikeInZone(date: Date, timeZone: string): string {
  const p = getZoneParts(date, timeZone);
  return `${p.year}-${p.month}-${p.day} ${p.hour}:${p.minute}:${p.second}`;
}

export function formatDateTimeInputValue(date: Date, zone: DateInputZone): string {
  if (zone === 'utc') {
    const p = getZoneParts(date, 'UTC');
    return `${p.year}-${p.month}-${p.day}T${p.hour}:${p.minute}:${p.second}`;
  }
  if (zone === 'ist') {
    const p = getZoneParts(date, IST_TIME_ZONE);
    return `${p.year}-${p.month}-${p.day}T${p.hour}:${p.minute}:${p.second}`;
  }
  const y = String(date.getFullYear()).padStart(4, '0');
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  const h = String(date.getHours()).padStart(2, '0');
  const min = String(date.getMinutes()).padStart(2, '0');
  const s = String(date.getSeconds()).padStart(2, '0');
  return `${y}-${m}-${d}T${h}:${min}:${s}`;
}

const SHORT_MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'] as const;

function formatShortMonth(month1Based: number): string {
  return SHORT_MONTHS[Math.max(0, Math.min(11, month1Based - 1))] ?? '';
}

export function formatIstAndUtc(date: Date): { ist: string; utc: string; isoUtc: string } {
  return {
    ist: `${formatReadableDateTime(date, IST_TIME_ZONE)} IST`,
    utc: `${formatReadableDateTime(date, 'UTC')} UTC`,
    isoUtc: date.toISOString(),
  };
}

export function formatRelativeTime(targetMs: number, nowMs: number = Date.now()): string {
  const diffSec = Math.round((targetMs - nowMs) / 1000);
  const abs = Math.abs(diffSec);
  if (abs < 5) return 'just now';

  const units: Array<{ label: string; seconds: number }> = [
    { label: 'year', seconds: 31536000 },
    { label: 'month', seconds: 2592000 },
    { label: 'day', seconds: 86400 },
    { label: 'hour', seconds: 3600 },
    { label: 'minute', seconds: 60 },
    { label: 'second', seconds: 1 },
  ];

  for (const unit of units) {
    if (abs >= unit.seconds) {
      const value = Math.floor(abs / unit.seconds);
      const plural = value === 1 ? unit.label : `${unit.label}s`;
      return diffSec > 0 ? `in ${value} ${plural}` : `${value} ${plural} ago`;
    }
  }
  return 'just now';
}

/**
 * Parses a Unix timestamp string in seconds, milliseconds, or auto-detected unit.
 * Supports negative (pre-1970) and fractional seconds.
 */
export function parseUnixTimestampInput(
  raw: string,
  unit: TimestampUnitMode = 'auto'
): { ok: true; value: ParsedTimestampResult } | { ok: false; error: string } {
  const trimmed = raw.trim().replace(/[_,]/g, '');
  if (!trimmed) {
    return { ok: false, error: 'Enter a Unix timestamp.' };
  }
  if (!/^-?\d+(\.\d+)?$/.test(trimmed)) {
    return { ok: false, error: 'Timestamp must be a valid number (for example, 1735689600).' };
  }

  const num = Number(trimmed);
  if (!Number.isFinite(num)) {
    return { ok: false, error: 'Timestamp is out of range.' };
  }

  let detectedUnit: 'seconds' | 'milliseconds';
  if (unit === 'auto') {
    // 1e11 ms is March 1973; 1e11 s is year 5138. Standard safe cutoff for auto detection.
    detectedUnit = Math.abs(num) >= 1e11 ? 'milliseconds' : 'seconds';
  } else {
    detectedUnit = unit;
  }

  const ms = detectedUnit === 'milliseconds' ? Math.round(num) : Math.round(num * 1000);
  const date = new Date(ms);
  if (Number.isNaN(date.getTime()) || Math.abs(ms) > 8.64e15) {
    return { ok: false, error: 'Timestamp is outside JavaScript Date range (±275,760 years).' };
  }

  return {
    ok: true,
    value: {
      ms,
      seconds: Math.floor(ms / 1000),
      detectedUnit,
      date,
    },
  };
}

/**
 * Parses a date/time string in IST (UTC+05:30), UTC, or device local time.
 * Explicit ISO offsets (e.g. `Z` or `+05:30`) always take precedence.
 */
export function parseDateInputToMs(
  raw: string,
  zone: DateInputZone
): { ok: true; ms: number; date: Date } | { ok: false; error: string } {
  const trimmed = raw.trim();
  if (!trimmed) {
    return { ok: false, error: 'Choose or enter a date and time.' };
  }

  // If input already includes an explicit timezone suffix (Z or ±HH:MM), parse directly
  if (/(?:Z|[+-]\d{2}:?\d{2})$/i.test(trimmed)) {
    const parsed = new Date(trimmed);
    if (Number.isNaN(parsed.getTime())) {
      return { ok: false, error: 'Could not parse that date/time string.' };
    }
    return { ok: true, ms: parsed.getTime(), date: parsed };
  }

  const match =
    /^(\d{4})-(\d{2})-(\d{2})(?:[T\s](\d{2}):(\d{2})(?::(\d{2})(?:\.(\d{1,3}))?)?)?$/.exec(trimmed);
  if (!match) {
    return { ok: false, error: 'Use format YYYY-MM-DD HH:mm:ss (or pick from the date control).' };
  }

  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);
  const hour = Number(match[4] ?? '0');
  const minute = Number(match[5] ?? '0');
  const second = Number(match[6] ?? '0');
  const millis = Number((match[7] ?? '0').padEnd(3, '0'));

  if (month < 1 || month > 12 || day < 1 || day > 31 || hour > 23 || minute > 59 || second > 59) {
    return { ok: false, error: 'Date or time values are out of range.' };
  }

  // Validate calendar day (reject e.g. 2026-02-30)
  const check = new Date(Date.UTC(year, month - 1, day, hour, minute, second, millis));
  if (
    check.getUTCFullYear() !== year ||
    check.getUTCMonth() !== month - 1 ||
    check.getUTCDate() !== day
  ) {
    return { ok: false, error: 'That calendar date does not exist.' };
  }

  let ms: number;
  if (zone === 'utc') {
    ms = check.getTime();
  } else if (zone === 'ist') {
    // IST is fixed at UTC+05:30 with no daylight saving time
    ms = check.getTime() - 330 * 60 * 1000;
  } else {
    ms = new Date(year, month - 1, day, hour, minute, second, millis).getTime();
  }

  const date = new Date(ms);
  if (Number.isNaN(date.getTime())) {
    return { ok: false, error: 'Could not convert that date to a timestamp.' };
  }

  return { ok: true, ms, date };
}
