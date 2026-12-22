import { useMemo, useState } from 'react';
import { AlertCircle, CheckCircle2, Info, XCircle } from 'lucide-react';
import { ToolLayout } from '../../components/ToolLayout';

export interface AgeCalculatorToolProps {
  onBack: () => void;
}

export interface CalendarDate {
  y: number;
  m: number; // 1–12
  d: number; // 1–31
}

export function isLeapYear(year: number): boolean {
  return (year % 4 === 0 && year % 100 !== 0) || year % 400 === 0;
}

export function daysInMonth(year: number, month: number): number {
  if (month === 2) return isLeapYear(year) ? 29 : 28;
  if (month === 4 || month === 6 || month === 9 || month === 11) return 30;
  return 31;
}

function getTodayIso(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function parseIsoDate(value: string): CalendarDate | null {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value.trim());
  if (!match) return null;
  const y = Number(match[1]);
  const m = Number(match[2]);
  const d = Number(match[3]);
  if (m < 1 || m > 12) return null;
  if (d < 1 || d > daysInMonth(y, m)) return null;
  return { y, m, d };
}

function toUtcDays(date: CalendarDate): number {
  return Math.floor(Date.UTC(date.y, date.m - 1, date.d) / 86_400_000);
}

export interface AgeResult {
  years: number;
  months: number;
  days: number;
  totalDays: number;
  totalWeeks: number;
  remainingDaysAfterWeeks: number;
  totalMonths: number;
  isLeapDayBirth: boolean;
  isBirthdayToday: boolean;
}

export function calculateAge(dob: CalendarDate, asOn: CalendarDate): AgeResult | null {
  const dobUtc = toUtcDays(dob);
  const asOnUtc = toUtcDays(asOn);
  if (asOnUtc < dobUtc) return null;

  let years = asOn.y - dob.y;
  let months = asOn.m - dob.m;
  let days = asOn.d - dob.d;

  if (days < 0) {
    months -= 1;
    const prevMonth = asOn.m === 1 ? 12 : asOn.m - 1;
    const prevYear = asOn.m === 1 ? asOn.y - 1 : asOn.y;
    const dim = daysInMonth(prevYear, prevMonth);
    days = asOn.d + (dim - Math.min(dob.d, dim));
  }

  if (months < 0) {
    years -= 1;
    months += 12;
  }

  const totalDays = asOnUtc - dobUtc;
  const totalWeeks = Math.floor(totalDays / 7);
  const remainingDaysAfterWeeks = totalDays % 7;
  const totalMonths = years * 12 + months;
  const isLeapDayBirth = dob.m === 2 && dob.d === 29;
  const isBirthdayToday =
    (asOn.m === dob.m && asOn.d === dob.d) ||
    (isLeapDayBirth && !isLeapYear(asOn.y) && asOn.m === 2 && asOn.d === 28);

  return {
    years,
    months,
    days,
    totalDays,
    totalWeeks,
    remainingDaysAfterWeeks,
    totalMonths,
    isLeapDayBirth,
    isBirthdayToday,
  };
}

export function AgeCalculatorTool({ onBack }: AgeCalculatorToolProps) {
  const [dobInput, setDobInput] = useState('');
  const [asOnInput, setAsOnInput] = useState(() => getTodayIso());
  const [minAgeInput, setMinAgeInput] = useState('');
  const [maxAgeInput, setMaxAgeInput] = useState('');

  const dobDate = useMemo(() => parseIsoDate(dobInput), [dobInput]);
  const asOnDate = useMemo(() => parseIsoDate(asOnInput), [asOnInput]);

  const error = useMemo(() => {
    if (!dobInput || !asOnInput) return null;
    if (!dobDate) return 'Please enter a valid date of birth.';
    if (!asOnDate) return 'Please enter a valid “Age as on” date.';
    if (toUtcDays(asOnDate) < toUtcDays(dobDate)) {
      return '“Age as on” date must be on or after the date of birth.';
    }
    return null;
  }, [dobInput, asOnInput, dobDate, asOnDate]);

  const result = useMemo(() => {
    if (!dobDate || !asOnDate || error) return null;
    return calculateAge(dobDate, asOnDate);
  }, [dobDate, asOnDate, error]);

  const eligibility = useMemo(() => {
    if (!result) return null;
    const minVal = minAgeInput.trim() === '' ? null : Number(minAgeInput);
    const maxVal = maxAgeInput.trim() === '' ? null : Number(maxAgeInput);
    if (minVal === null && maxVal === null) return null;
    if (
      (minVal !== null && (!Number.isFinite(minVal) || minVal < 0)) ||
      (maxVal !== null && (!Number.isFinite(maxVal) || maxVal < 0))
    ) {
      return {
        status: 'invalid' as const,
        message: 'Enter valid non-negative years for minimum and maximum age.',
      };
    }
    if (minVal !== null && maxVal !== null && minVal > maxVal) {
      return {
        status: 'invalid' as const,
        message: 'Minimum age cannot be greater than maximum age.',
      };
    }

    const belowMin = minVal !== null && result.years < minVal;
    const aboveMax =
      maxVal !== null &&
      (result.years > maxVal ||
        (result.years === maxVal && (result.months > 0 || result.days > 0)));

    if (belowMin) {
      return {
        status: 'fail' as const,
        message: `Below minimum age (${minVal} years).`,
      };
    }
    if (aboveMax) {
      return {
        status: 'fail' as const,
        message: `Above maximum age (${maxVal} years).`,
      };
    }
    return {
      status: 'pass' as const,
      message: 'Meets the entered age limit.',
    };
  }, [result, minAgeInput, maxAgeInput]);

  const handleReset = () => {
    setDobInput('');
    setAsOnInput(getTodayIso());
    setMinAgeInput('');
    setMaxAgeInput('');
  };

  return (
    <ToolLayout
      title="Age Calculator"
      description="Calculate exact age in years, months, and days on any cutoff date, with optional minimum and maximum age checks for exam or job forms."
      onBack={onBack}
      backLabel="More Tools"
      onReset={dobInput || minAgeInput || maxAgeInput ? handleReset : undefined}
      dropzone={
        <div className="space-y-[var(--space-5)]">
          {/* Date inputs */}
          <div
            className="grid grid-cols-1 gap-[var(--space-4)] rounded-[var(--radius-lg)] border p-[var(--space-5)] sm:grid-cols-2"
            style={{
              backgroundColor: 'var(--color-surface)',
              borderColor: 'var(--color-border)',
            }}
          >
            <div className="space-y-1.5">
              <label
                htmlFor="age-dob"
                className="block text-[var(--text-sm)] font-medium"
                style={{ color: 'var(--color-text)' }}
              >
                Date of birth
              </label>
              <input
                id="age-dob"
                type="date"
                value={dobInput}
                onChange={(e) => setDobInput(e.target.value)}
                className="min-h-[44px] w-full rounded-[var(--radius-md)] border px-3 text-[var(--text-sm)] focus-visible:outline-2 focus-visible:outline-offset-2"
                style={{
                  backgroundColor: 'var(--color-bg)',
                  borderColor: 'var(--color-border)',
                  color: 'var(--color-text)',
                  outlineColor: 'var(--color-accent)',
                }}
              />
            </div>

            <div className="space-y-1.5">
              <div className="flex items-center justify-between gap-2">
                <label
                  htmlFor="age-as-on"
                  className="block text-[var(--text-sm)] font-medium"
                  style={{ color: 'var(--color-text)' }}
                >
                  Age as on
                </label>
                <button
                  type="button"
                  onClick={() => setAsOnInput(getTodayIso())}
                  className="text-[var(--text-xs)] font-medium underline underline-offset-2"
                  style={{ color: 'var(--color-accent)' }}
                >
                  Today
                </button>
              </div>
              <input
                id="age-as-on"
                type="date"
                value={asOnInput}
                onChange={(e) => setAsOnInput(e.target.value)}
                className="min-h-[44px] w-full rounded-[var(--radius-md)] border px-3 text-[var(--text-sm)] focus-visible:outline-2 focus-visible:outline-offset-2"
                style={{
                  backgroundColor: 'var(--color-bg)',
                  borderColor: 'var(--color-border)',
                  color: 'var(--color-text)',
                  outlineColor: 'var(--color-accent)',
                }}
              />
            </div>
          </div>

          {/* Optional eligibility check */}
          <div
            className="space-y-3 rounded-[var(--radius-lg)] border p-[var(--space-5)]"
            style={{
              backgroundColor: 'var(--color-surface)',
              borderColor: 'var(--color-border)',
            }}
          >
            <h2
              className="text-[var(--text-sm)] font-semibold"
              style={{ color: 'var(--color-text)' }}
            >
              Optional exam / job age check (in years)
            </h2>
            <div className="grid grid-cols-1 gap-[var(--space-4)] sm:grid-cols-2">
              <div className="space-y-1">
                <label
                  htmlFor="age-min"
                  className="block text-[var(--text-xs)] font-medium"
                  style={{ color: 'var(--color-text-muted)' }}
                >
                  Minimum age (years)
                </label>
                <input
                  id="age-min"
                  type="number"
                  min={0}
                  max={150}
                  step={1}
                  inputMode="numeric"
                  value={minAgeInput}
                  onChange={(e) => setMinAgeInput(e.target.value)}
                  placeholder="e.g. 18"
                  className="min-h-[42px] w-full rounded-[var(--radius-md)] border px-3 text-[var(--text-sm)] tabular-nums"
                  style={{
                    backgroundColor: 'var(--color-bg)',
                    borderColor: 'var(--color-border)',
                    color: 'var(--color-text)',
                  }}
                />
              </div>
              <div className="space-y-1">
                <label
                  htmlFor="age-max"
                  className="block text-[var(--text-xs)] font-medium"
                  style={{ color: 'var(--color-text-muted)' }}
                >
                  Maximum age (years)
                </label>
                <input
                  id="age-max"
                  type="number"
                  min={0}
                  max={150}
                  step={1}
                  inputMode="numeric"
                  value={maxAgeInput}
                  onChange={(e) => setMaxAgeInput(e.target.value)}
                  placeholder="e.g. 30"
                  className="min-h-[42px] w-full rounded-[var(--radius-md)] border px-3 text-[var(--text-sm)] tabular-nums"
                  style={{
                    backgroundColor: 'var(--color-bg)',
                    borderColor: 'var(--color-border)',
                    color: 'var(--color-text)',
                  }}
                />
              </div>
            </div>
          </div>

          {/* Error state */}
          {error && (
            <div
              role="alert"
              className="flex items-start gap-2 rounded-[var(--radius-md)] px-3 py-2.5 text-[var(--text-xs)] font-medium"
              style={{
                backgroundColor: 'var(--color-error-soft)',
                color: 'var(--color-error)',
              }}
            >
              <AlertCircle size={15} className="mt-0.5 shrink-0" aria-hidden="true" />
              <span>{error}</span>
            </div>
          )}

          {/* Result card */}
          {result && (
            <div
              className="space-y-[var(--space-4)] rounded-[var(--radius-lg)] border p-[var(--space-5)]"
              style={{
                backgroundColor: 'var(--color-surface)',
                borderColor: 'var(--color-border)',
              }}
            >
              <div className="grid grid-cols-3 gap-[var(--space-3)] text-center">
                {[
                  { label: 'Years', value: result.years },
                  { label: 'Months', value: result.months },
                  { label: 'Days', value: result.days },
                ].map((item) => (
                  <div
                    key={item.label}
                    className="rounded-[var(--radius-md)] border px-3 py-4"
                    style={{
                      backgroundColor: 'var(--color-bg)',
                      borderColor: 'var(--color-border)',
                    }}
                  >
                    <div
                      className="text-2xl font-semibold tabular-nums sm:text-3xl"
                      style={{ color: 'var(--color-accent)' }}
                    >
                      {item.value}
                    </div>
                    <div
                      className="mt-1 text-[var(--text-xs)] font-medium"
                      style={{ color: 'var(--color-text-muted)' }}
                    >
                      {item.label}
                    </div>
                  </div>
                ))}
              </div>

              <div
                className="flex flex-wrap gap-x-5 gap-y-1 text-[var(--text-xs)] tabular-nums"
                style={{ color: 'var(--color-text-muted)' }}
              >
                <span>Total months: {result.totalMonths.toLocaleString()}</span>
                <span>
                  Total weeks: {result.totalWeeks.toLocaleString()} weeks, {result.remainingDaysAfterWeeks} day{result.remainingDaysAfterWeeks === 1 ? '' : 's'}
                </span>
                <span>Total days: {result.totalDays.toLocaleString()}</span>
              </div>

              {result.isLeapDayBirth && (
                <p
                  className="rounded-[var(--radius-md)] border px-3 py-2 text-[var(--text-xs)] leading-snug"
                  style={{
                    backgroundColor: 'var(--color-bg)',
                    borderColor: 'var(--color-border)',
                    color: 'var(--color-text-muted)',
                  }}
                >
                  Leap-year date of birth (29 February) detected. Month and day differences use exact calendar days for each month and year.
                </p>
              )}

              {eligibility && (
                <div
                  role="status"
                  aria-live="polite"
                  className="flex items-center gap-2 rounded-[var(--radius-md)] px-3 py-2.5 text-[var(--text-sm)] font-semibold"
                  style={{
                    backgroundColor:
                      eligibility.status === 'pass'
                        ? 'rgba(21, 128, 61, 0.12)'
                        : eligibility.status === 'fail'
                          ? 'var(--color-error-soft)'
                          : 'var(--color-warning-soft)',
                    color:
                      eligibility.status === 'pass'
                        ? '#15803d'
                        : eligibility.status === 'fail'
                          ? 'var(--color-error)'
                          : 'var(--color-warning)',
                  }}
                >
                  {eligibility.status === 'pass' ? (
                    <CheckCircle2 size={18} className="shrink-0" aria-hidden="true" />
                  ) : eligibility.status === 'fail' ? (
                    <XCircle size={18} className="shrink-0" aria-hidden="true" />
                  ) : (
                    <AlertCircle size={18} className="shrink-0" aria-hidden="true" />
                  )}
                  <span>{eligibility.message}</span>
                </div>
              )}
            </div>
          )}

          {/* Mandatory disclaimer */}
          <div
            role="note"
            className="flex items-start gap-2.5 rounded-[var(--radius-md)] border px-[var(--space-4)] py-[var(--space-3)] text-[var(--text-xs)]"
            style={{
              backgroundColor: 'var(--color-accent-soft)',
              borderColor: 'var(--color-border)',
              color: 'var(--color-text)',
            }}
          >
            <Info
              size={15}
              className="mt-0.5 shrink-0"
              style={{ color: 'var(--color-accent)' }}
              aria-hidden="true"
            />
            <p className="leading-snug">
              <strong>Always check the official notification.</strong> Rules for cutoff dates, leap-day birthdays, and category age relaxations vary by exam or employer.
            </p>
          </div>
        </div>
      }
    />
  );
}

export default AgeCalculatorTool;
