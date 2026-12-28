import assert from 'node:assert/strict';
import { webcrypto } from 'node:crypto';
import { test } from 'node:test';
import {
  AMBIGUOUS,
  calculateEntropyBits,
  cryptoRandomInt,
  generatePassphrase,
  generatePassword,
  getStrengthMeta,
} from './passwordGeneratorHelpers';

const MESSAGES = {
  invalidRange: 'invalid range',
  cryptoUnavailable: 'crypto unavailable',
  selectCharType: 'select char type',
};

test('generatePassword obeys length, selected groups, ambiguous filter, and empty error', () => {
  const pw = generatePassword(
    {
      length: 20,
      includeUpper: true,
      includeLower: true,
      includeNumbers: true,
      includeSymbols: false,
      avoidAmbiguous: true,
    },
    MESSAGES,
    webcrypto
  );

  assert.equal(pw.length, 20);
  assert.equal(AMBIGUOUS.test(pw), false);
  assert.match(pw, /[A-Z]/);
  assert.match(pw, /[a-z]/);
  assert.match(pw, /[0-9]/);

  assert.throws(
    () =>
      generatePassword(
        {
          length: 12,
          includeUpper: false,
          includeLower: false,
          includeNumbers: false,
          includeSymbols: false,
          avoidAmbiguous: false,
        },
        MESSAGES,
        webcrypto
      ),
    /select char type/
  );
});

test('generatePassphrase and cryptoRandomInt handle options and bounds', () => {
  const phrase = generatePassphrase(
    {
      wordCount: 5,
      separator: '-',
      capitalizeWords: true,
      appendNumber: true,
    },
    MESSAGES,
    webcrypto
  );
  const parts = phrase.split('-');
  assert.equal(parts.length, 5);
  assert.match(parts[4], /^[A-Z][a-z]+\d{2}$/);

  const spaced = generatePassphrase(
    {
      wordCount: 4,
      separator: ' ',
      capitalizeWords: false,
      appendNumber: true,
    },
    MESSAGES,
    webcrypto
  );
  const spacedParts = spaced.split(' ');
  assert.equal(spacedParts.length, 5);
  assert.match(spacedParts[4], /^\d{2}$/);

  assert.throws(() => cryptoRandomInt(0, MESSAGES, webcrypto), /invalid range/);
});

test('calculateEntropyBits and getStrengthMeta return expected values', () => {
  const passphraseEntropy = calculateEntropyBits(
    'passphrase',
    {
      length: 16,
      includeUpper: true,
      includeLower: true,
      includeNumbers: true,
      includeSymbols: true,
      avoidAmbiguous: false,
    },
    {
      wordCount: 5,
      separator: '-',
      capitalizeWords: true,
      appendNumber: true,
    }
  );
  assert.equal(passphraseEntropy, Math.round(5 * Math.log2(256) + Math.log2(90)));
  assert.equal(getStrengthMeta(passphraseEntropy).key, 'passwordGen.strength.good');
  assert.equal(getStrengthMeta(80).key, 'passwordGen.strength.veryStrong');
  assert.equal(getStrengthMeta(60).key, 'passwordGen.strength.strong');
  assert.equal(getStrengthMeta(30).key, 'passwordGen.strength.weak');

  assert.equal(
    calculateEntropyBits(
      'password',
      {
        length: 12,
        includeUpper: false,
        includeLower: false,
        includeNumbers: false,
        includeSymbols: false,
        avoidAmbiguous: false,
      },
      { wordCount: 4, separator: '-', capitalizeWords: false, appendNumber: false }
    ),
    0
  );
});
