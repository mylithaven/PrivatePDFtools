import assert from 'node:assert/strict';
import { test } from 'node:test';
import { getLockTextValidation } from './lockTextHelpers';

test('getLockTextValidation validates encrypt confirm/mismatch and decrypt submission states', () => {
  assert.deepEqual(
    getLockTextValidation({
      textMode: 'encrypt',
      inputText: 'secret',
      passphrase: 'abc',
      confirmPassphrase: '',
      isProcessing: false,
    }),
    { mismatch: false, missingConfirm: true, canSubmit: false }
  );

  assert.deepEqual(
    getLockTextValidation({
      textMode: 'encrypt',
      inputText: 'secret',
      passphrase: 'abc',
      confirmPassphrase: 'xyz',
      isProcessing: false,
    }),
    { mismatch: true, missingConfirm: false, canSubmit: false }
  );

  assert.deepEqual(
    getLockTextValidation({
      textMode: 'encrypt',
      inputText: 'secret',
      passphrase: 'abc',
      confirmPassphrase: 'abc',
      isProcessing: false,
    }),
    { mismatch: false, missingConfirm: false, canSubmit: true }
  );

  assert.deepEqual(
    getLockTextValidation({
      textMode: 'decrypt',
      inputText: 'payload',
      passphrase: 'abc',
      confirmPassphrase: '',
      isProcessing: false,
    }),
    { mismatch: false, missingConfirm: false, canSubmit: true }
  );

  assert.equal(
    getLockTextValidation({
      textMode: 'decrypt',
      inputText: 'payload',
      passphrase: 'abc',
      confirmPassphrase: '',
      isProcessing: true,
    }).canSubmit,
    false
  );
});
