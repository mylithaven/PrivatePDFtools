import test from 'node:test';
import assert from 'node:assert/strict';
import {
  CSV_TO_JSON_ZIP_NAME,
  JSON_TO_CSV_ZIP_NAME,
  buildBatchCsvJsonFileNames,
  toCsvJsonOutputFilename,
} from './csvJsonBatchHelpers.ts';

test('toCsvJsonOutputFilename swaps extensions and falls back on empty names', () => {
  assert.equal(CSV_TO_JSON_ZIP_NAME, 'converted-json.zip');
  assert.equal(JSON_TO_CSV_ZIP_NAME, 'converted-csv.zip');
  assert.equal(toCsvJsonOutputFilename('sales.csv', 'csv-to-json'), 'sales.json');
  assert.equal(toCsvJsonOutputFilename('sales.tsv', 'csv-to-json'), 'sales.json');
  assert.equal(toCsvJsonOutputFilename('report.json', 'json-to-csv'), 'report.csv');
  assert.equal(toCsvJsonOutputFilename(null, 'csv-to-json'), 'converted.json');
  assert.equal(toCsvJsonOutputFilename('   ', 'json-to-csv'), 'converted.csv');
});

test('buildBatchCsvJsonFileNames deduplicates collisions case-insensitively', () => {
  const jsonNames = buildBatchCsvJsonFileNames(
    ['data.csv', 'data.csv', 'DATA.TSV', ''],
    'csv-to-json'
  );
  assert.deepEqual(jsonNames, [
    'data.json',
    'data-2.json',
    'DATA-3.json',
    'converted.json',
  ]);

  const csvNames = buildBatchCsvJsonFileNames(
    ['items.json', 'items.JSON', 'a:b?.json'],
    'json-to-csv'
  );
  assert.deepEqual(csvNames, ['items.csv', 'items-2.csv', 'ab.csv']);
});
