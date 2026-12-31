import assert from 'node:assert/strict';
import test from 'node:test';
import {
  getIndentValue,
  offsetToLineCol,
  parseJsonError,
  processJsonText,
  sortKeysDeep,
} from './jsonFormatterUtils';

test('offsetToLineCol maps character offsets to 1-based line and column', () => {
  const sample = '{\n  "a": 1,\n  "b": 2\n}';
  assert.deepEqual(offsetToLineCol(sample, 0), { line: 1, column: 1 });
  assert.deepEqual(offsetToLineCol(sample, 4), { line: 2, column: 3 });
  assert.deepEqual(offsetToLineCol(sample, 14), { line: 3, column: 3 });
  assert.deepEqual(offsetToLineCol(sample, -5), { line: 1, column: 1 });
  assert.deepEqual(offsetToLineCol(sample, 999), { line: 4, column: 2 });
});

test('getIndentValue maps indent options correctly', () => {
  assert.equal(getIndentValue('2'), 2);
  assert.equal(getIndentValue('4'), 4);
  assert.equal(getIndentValue('tab'), '\t');
});

test('sortKeysDeep recursively sorts object keys while preserving array order', () => {
  const input = { z: 1, a: [{ d: 4, b: 2 }, { y: 9, c: 3 }] };
  const sorted = sortKeysDeep(input);
  assert.equal(
    JSON.stringify(sorted),
    '{"a":[{"b":2,"d":4},{"c":3,"y":9}],"z":1}'
  );
});

test('parseJsonError extracts line, column, and snippet from error messages', () => {
  const input = '{\n  "a": 1\n  "b": 2\n}';
  const infoFromLineCol = parseJsonError(
    input,
    new SyntaxError('Expected comma at line 3 column 3')
  );
  assert.equal(infoFromLineCol.line, 3);
  assert.equal(infoFromLineCol.column, 3);
  assert.equal(infoFromLineCol.snippet, '  "b": 2');

  const infoFromPos = parseJsonError(
    input,
    new SyntaxError('Unexpected token at position 13')
  );
  assert.equal(infoFromPos.line, 3);
  assert.equal(infoFromPos.column, 3);
});

test('processJsonText handles format, minify, validate, sortKeys, empty, and invalid inputs', () => {
  const raw = '{"b":1,"a":{"d":4,"c":3}}';

  const formatted = processJsonText(raw, 'format', '2', true);
  assert.equal(formatted.ok, true);
  assert.equal(formatted.error, null);
  assert.equal(formatted.outputText, '{\n  "a": {\n    "c": 3,\n    "d": 4\n  },\n  "b": 1\n}');

  const minified = processJsonText(formatted.outputText, 'minify', '2', false);
  assert.equal(minified.ok, true);
  assert.equal(minified.outputText, '{"a":{"c":3,"d":4},"b":1}');

  const validated = processJsonText(raw, 'validate', '2', false);
  assert.equal(validated.ok, true);
  assert.equal(validated.outputText, raw);

  const empty = processJsonText('   \n  ', 'format', '2', false);
  assert.equal(empty.ok, false);
  assert.equal(empty.error?.message, 'Empty JSON input.');

  const invalid = processJsonText('{"a":}', 'format', '2', false);
  assert.equal(invalid.ok, false);
  assert.ok(invalid.error !== null);
  assert.equal(invalid.outputText, '');
});
