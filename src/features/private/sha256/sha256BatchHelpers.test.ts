import assert from 'node:assert/strict';
import { test } from 'node:test';
import {
  CHECKSUM_FILE_NAME,
  formatChecksumList,
  matchFileChecksum,
  parseChecksumList,
  summarizeChecksumMatches,
} from './sha256BatchHelpers';

const HASH_A = 'e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855';
const HASH_B = '2cf24dba5fb0a30e26e83b2ac5b9e29e1b161e5c1fa7425e73043362938b9824';
const HASH_C = '486ea46224d1bb4fb680f34f7c9ad96a8f24ec88be73ea8e5a6c65260e9cb8a7';

test('parseChecksumList parses two-space, binary asterisk, tab, BOM, and ignores comments', () => {
  const input = [
    `\uFEFF# Generated checksums`,
    ``,
    `${HASH_A.toUpperCase()}  empty.txt`,
    `${HASH_B} *./dir/hello world.txt`,
    `${HASH_C}\tsub\\archive.zip`,
    `not a valid checksum line`,
    `1234  too-short.bin`,
  ].join('\n');

  const parsed = parseChecksumList(input);
  assert.equal(parsed.entries.length, 3);
  assert.equal(parsed.invalidLines, 2);
  assert.equal(parsed.byPath.get('empty.txt'), HASH_A);
  assert.equal(parsed.byPath.get('dir/hello world.txt'), HASH_B);
  assert.equal(parsed.byBasename.get('hello world.txt'), HASH_B);
  assert.equal(parsed.byBasename.get('archive.zip'), HASH_C);
});

test('matchFileChecksum reports match, different, missing, and none accurately', () => {
  const parsed = parseChecksumList([
    `${HASH_A}  report.pdf`,
    `${HASH_B} *./folder/notes.txt`,
  ].join('\n'));

  assert.equal(matchFileChecksum('report.pdf', HASH_A, parsed), 'match');
  assert.equal(matchFileChecksum('REPORT.PDF', HASH_A.toUpperCase(), parsed), 'match');
  assert.equal(matchFileChecksum('notes.txt', HASH_B, parsed), 'match');
  assert.equal(matchFileChecksum('report.pdf', HASH_C, parsed), 'different');
  assert.equal(matchFileChecksum('unlisted.bin', HASH_A, parsed), 'missing');
  assert.equal(matchFileChecksum('report.pdf', '', parsed), 'none');
  assert.equal(matchFileChecksum('report.pdf', HASH_A, parseChecksumList('')), 'none');

  assert.deepEqual(
    summarizeChecksumMatches([
      { matchStatus: 'match' },
      { matchStatus: 'match' },
      { matchStatus: 'different' },
      { matchStatus: 'missing' },
      { matchStatus: 'none' },
    ]),
    { match: 2, different: 1, missing: 1 }
  );
});

test('formatChecksumList outputs standard hash-two-spaces-filename lines and respects uppercase', () => {
  assert.equal(CHECKSUM_FILE_NAME, 'checksums.sha256');
  const rows = [
    { hash: HASH_A, name: 'empty.txt' },
    { hash: HASH_B, name: 'hello world.txt' },
    { hash: '', name: 'skipped.bin' },
  ];

  assert.equal(
    formatChecksumList(rows, false),
    `${HASH_A}  empty.txt\n${HASH_B}  hello world.txt`
  );
  assert.equal(
    formatChecksumList(rows, true),
    `${HASH_A.toUpperCase()}  empty.txt\n${HASH_B.toUpperCase()}  hello world.txt`
  );
});
