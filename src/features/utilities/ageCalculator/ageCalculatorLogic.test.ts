import assert from 'node:assert/strict';
import test from 'node:test';
import {
  calculateAge,
  daysInMonth,
  evaluateAgeEligibility,
  isLeapYear,
  parseIsoDate,
  validateAgeDates,
} from './ageCalculatorLogic';

test('isLeapYear and daysInMonth handle century and leap-year rules', () => {
  assert.equal(isLeapYear(2000), true);
  assert.equal(isLeapYear(1900), false);
  assert.equal(isLeapYear(2024), true);
  assert.equal(isLeapYear(2025), false);
  assert.equal(daysInMonth(2024, 2), 29);
  assert.equal(daysInMonth(2023, 2), 28);
  assert.equal(daysInMonth(2025, 4), 30);
  assert.equal(daysInMonth(2025, 12), 31);
});

test('parseIsoDate and validateAgeDates reject invalid formats, bad dates, and inverted order', () => {
  assert.equal(parseIsoDate('2023-02-29'), null);
  assert.equal(parseIsoDate('2024-13-01'), null);
  assert.equal(parseIsoDate('01-01-2024'), null);
  assert.deepEqual(parseIsoDate(' 2024-02-29 '), { y: 2024, m: 2, d: 29 });

  const dob = { y: 2020, m: 5, d: 10 };
  const asOn = { y: 2025, m: 5, d: 10 };
  assert.equal(validateAgeDates('', '2025-05-10', null, asOn), null);
  assert.equal(validateAgeDates('bad', '2025-05-10', null, asOn), 'invalidDob');
  assert.equal(validateAgeDates('2020-05-10', 'bad', dob, null), 'invalidAsOn');
  assert.equal(validateAgeDates('2025-05-10', '2020-05-10', asOn, dob), 'asOnBeforeDob');
  assert.equal(validateAgeDates('2020-05-10', '2025-05-10', dob, asOn), null);
});

test('calculateAge computes exact years, months, days, weeks, and leap-day birthday flag', () => {
  const leap = calculateAge({ y: 2000, m: 2, d: 29 }, { y: 2025, m: 2, d: 28 });
  assert.ok(leap);
  assert.equal(leap.years, 24);
  assert.equal(leap.isLeapDayBirth, true);
  assert.equal(leap.isBirthdayToday, true);

  const regular = calculateAge({ y: 1995, m: 6, d: 15 }, { y: 2025, m: 8, d: 20 });
  assert.ok(regular);
  assert.equal(regular.years, 30);
  assert.equal(regular.months, 2);
  assert.equal(regular.days, 5);
  assert.equal(regular.totalMonths, 362);
  assert.equal(calculateAge({ y: 2025, m: 1, d: 2 }, { y: 2025, m: 1, d: 1 }), null);
});

test('evaluateAgeEligibility checks bounds, exact max-age overflow, and invalid inputs', () => {
  const exact25 = calculateAge({ y: 2000, m: 1, d: 1 }, { y: 2025, m: 1, d: 1 });
  const over25 = calculateAge({ y: 2000, m: 1, d: 1 }, { y: 2025, m: 1, d: 2 });
  assert.ok(exact25 && over25);

  assert.equal(evaluateAgeEligibility(null, '18', '30'), null);
  assert.equal(evaluateAgeEligibility(exact25, '', ''), null);
  assert.deepEqual(evaluateAgeEligibility(exact25, '-1', '30'), {
    status: 'invalid',
    reason: 'invalidYears',
  });
  assert.deepEqual(evaluateAgeEligibility(exact25, '30', '18'), {
    status: 'invalid',
    reason: 'minGreaterThanMax',
  });
  assert.deepEqual(evaluateAgeEligibility(exact25, '26', '30'), {
    status: 'fail',
    reason: 'belowMin',
    threshold: 26,
  });
  assert.deepEqual(evaluateAgeEligibility(over25, '18', '25'), {
    status: 'fail',
    reason: 'aboveMax',
    threshold: 25,
  });
  assert.deepEqual(evaluateAgeEligibility(exact25, '18', '25'), {
    status: 'pass',
  });
});
