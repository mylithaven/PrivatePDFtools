export interface CalendarDate {
  y: number;
  m: number; // 1–12
  d: number; // 1–31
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

export type AgeDateErrorCode = 'invalidDob' | 'invalidAsOn' | 'asOnBeforeDob';

export type EligibilityEvaluation =
  | { status: 'invalid'; reason: 'invalidYears' | 'minGreaterThanMax' }
  | { status: 'fail'; reason: 'belowMin' | 'aboveMax'; threshold: number }
  | { status: 'pass' };

export function isLeapYear(year: number): boolean {
  return (year % 4 === 0 && year % 100 !== 0) || year % 400 === 0;
}

export function daysInMonth(year: number, month: number): number {
  if (month === 2) return isLeapYear(year) ? 29 : 28;
  if (month === 4 || month === 6 || month === 9 || month === 11) return 30;
  return 31;
}

export function getTodayIso(): string {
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

export function toUtcDays(date: CalendarDate): number {
  return Math.floor(Date.UTC(date.y, date.m - 1, date.d) / 86_400_000);
}

export function validateAgeDates(
  dobInput: string,
  asOnInput: string,
  dobDate: CalendarDate | null,
  asOnDate: CalendarDate | null
): AgeDateErrorCode | null {
  if (!dobInput || !asOnInput) return null;
  if (!dobDate) return 'invalidDob';
  if (!asOnDate) return 'invalidAsOn';
  if (toUtcDays(asOnDate) < toUtcDays(dobDate)) return 'asOnBeforeDob';
  return null;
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

export function evaluateAgeEligibility(
  result: AgeResult | null,
  minAgeInput: string,
  maxAgeInput: string
): EligibilityEvaluation | null {
  if (!result) return null;
  const minVal = minAgeInput.trim() === '' ? null : Number(minAgeInput);
  const maxVal = maxAgeInput.trim() === '' ? null : Number(maxAgeInput);
  if (minVal === null && maxVal === null) return null;

  if (
    (minVal !== null && (!Number.isFinite(minVal) || minVal < 0)) ||
    (maxVal !== null && (!Number.isFinite(maxVal) || maxVal < 0))
  ) {
    return { status: 'invalid', reason: 'invalidYears' };
  }
  if (minVal !== null && maxVal !== null && minVal > maxVal) {
    return { status: 'invalid', reason: 'minGreaterThanMax' };
  }

  const belowMin = minVal !== null && result.years < minVal;
  const aboveMax =
    maxVal !== null &&
    (result.years > maxVal ||
      (result.years === maxVal && (result.months > 0 || result.days > 0)));

  if (belowMin && minVal !== null) {
    return { status: 'fail', reason: 'belowMin', threshold: minVal };
  }
  if (aboveMax && maxVal !== null) {
    return { status: 'fail', reason: 'aboveMax', threshold: maxVal };
  }
  return { status: 'pass' };
}
