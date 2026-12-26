import assert from 'node:assert/strict';
import test from 'node:test';
import { en } from './en';
import { hi } from './hi';
import { mr } from './mr';

function diffKeys(expected: readonly string[], actual: readonly string[]) {
  const expectedSet = new Set(expected);
  const actualSet = new Set(actual);
  const missing = expected.filter((key) => !actualSet.has(key));
  const extra = actual.filter((key) => !expectedSet.has(key));
  return { missing, extra };
}

test('hi.ts and mr.ts have the exact same translation keys as en.ts', () => {
  const enKeys = Object.keys(en);

  for (const [locale, dict] of [
    ['hi', hi],
    ['mr', mr],
  ] as const) {
    const localeKeys = Object.keys(dict);
    const { missing, extra } = diffKeys(enKeys, localeKeys);
    assert.deepEqual(
      { missing, extra },
      { missing: [], extra: [] },
      `${locale}.ts keys do not match en.ts (missing: ${missing.length}, extra: ${extra.length})`
    );
  }
});
