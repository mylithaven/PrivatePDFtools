import assert from 'node:assert/strict';
import { test } from 'node:test';
import {
  CsvJsonError,
  csvToJson,
  detectCsvDelimiter,
  jsonToCsv,
  parseCsv,
} from './csvJson';

test('detectCsvDelimiter identifies comma, semicolon, tab, and pipe across rows', () => {
  assert.equal(detectCsvDelimiter('name,age,city\nAsha,29,Pune\nRohan,34,Nashik'), ',');
  assert.equal(detectCsvDelimiter('name;age;city\nAsha;29;Pune\nRohan;34;Nashik'), ';');
  assert.equal(detectCsvDelimiter('name\tage\tcity\nAsha\t29\tPune\nRohan\t34\tNashik'), '\t');
  assert.equal(detectCsvDelimiter('name|age|city\nAsha|29|Pune\nRohan|34|Nashik'), '|');
  // Ignores delimiters inside quoted fields
  assert.equal(detectCsvDelimiter('"a,b";c\n"1,2";3\n"4,5";6'), ';');
});

test('parseCsv handles UTF-8 BOM, CRLF, escaped quotes, and multiline quoted cells', () => {
  const input =
    '\uFEFFname,note,city\r\n"Sharma, Asha","Line 1\nLine ""2""",Pune\r\nमराठी,साधे,नागपूर\r\n';
  const parsed = parseCsv(input, 'auto');

  assert.equal(parsed.delimiter, ',');
  assert.deepEqual(parsed.rows, [
    ['name', 'note', 'city'],
    ['Sharma, Asha', 'Line 1\nLine "2"', 'Pune'],
    ['मराठी', 'साधे', 'नागपूर'],
  ]);
});

test('parseCsv throws CsvJsonError with line number for unclosed quotes', () => {
  assert.throws(
    () => parseCsv('a,b\n1,"unclosed\n3,4', ','),
    (err: unknown) => err instanceof CsvJsonError && err.line === 2
  );
});

test('csvToJson converts headers, infers safe types without mangling leading-zero IDs, and deduplicates headers', () => {
  const input = 'name,pin,pin,active,score,bigId\nAsha,411001,00123,true,-12.5,9007199254740993123';
  const res = csvToJson(input, {
    delimiter: 'auto',
    hasHeader: true,
    inferTypes: true,
    indent: '2',
  });

  assert.equal(res.rowCount, 1);
  assert.equal(res.columnCount, 6);
  assert.deepEqual(JSON.parse(res.output), [
    {
      name: 'Asha',
      pin: 411001,
      'pin (2)': '00123',
      active: true,
      score: -12.5,
      bigId: '9007199254740993123',
    },
  ]);
});

test('csvToJson supports headerless mode returning arrays', () => {
  const res = csvToJson('10;20;30\n40;50;60', {
    delimiter: 'auto',
    hasHeader: false,
    inferTypes: true,
    indent: 'compact',
  });

  assert.equal(res.delimiterUsed, ';');
  assert.equal(res.output, '[[10,20,30],[40,50,60]]');
});

test('jsonToCsv flattens nested objects, preserves uneven keys, and escapes delimiters cleanly', () => {
  const input = JSON.stringify([
    { id: 1, user: { name: 'Asha, K.', role: 'admin' }, tags: ['a', 'b'] },
    { id: 2, user: { name: 'Rohan "R"' }, active: false },
  ]);

  const res = jsonToCsv(input, {
    delimiter: ',',
    flattenNested: true,
    includeHeader: true,
  });

  assert.equal(res.rowCount, 2);
  assert.equal(res.columnCount, 5);
  assert.deepEqual(res.headers, ['id', 'user.name', 'user.role', 'tags', 'active']);
  assert.equal(
    res.output,
    [
      'id,user.name,user.role,tags,active',
      '1,"Asha, K.",admin,"[""a"",""b""]",',
      '2,"Rohan ""R""",,,false',
    ].join('\n')
  );
});

test('jsonToCsv supports single objects, array of arrays, and rejects primitive roots', () => {
  const single = jsonToCsv('{"city":"Mumbai","code":"022"}', {
    delimiter: '|',
    flattenNested: false,
    includeHeader: true,
  });
  assert.equal(single.output, 'city|code\nMumbai|022');

  const matrix = jsonToCsv('[["a","b"],[1,2]]', {
    delimiter: ',',
    flattenNested: true,
    includeHeader: true,
  });
  assert.equal(matrix.rowCount, 1);
  assert.equal(matrix.output, 'a,b\n1,2');

  assert.throws(() =>
    jsonToCsv('42', { delimiter: ',', flattenNested: true, includeHeader: true })
  );
  assert.throws(
    () =>
      jsonToCsv('{\n  "a": \n}', { delimiter: ',', flattenNested: true, includeHeader: true }),
    (err: unknown) => err instanceof CsvJsonError && err.message.length > 0
  );
  assert.throws(
    () =>
      jsonToCsv('{\n  "a": 1', { delimiter: ',', flattenNested: true, includeHeader: true }),
    (err: unknown) => err instanceof CsvJsonError && err.line === 2
  );
});

test('CSV -> JSON -> CSV round-trip preserves special characters and Devanagari text', () => {
  const originalCsv = 'item,notes,qty\n"Tea, Masala","Warm ""special""\ncup",2\nचहा,साखर,5';
  const asJson = csvToJson(originalCsv, {
    delimiter: ',',
    hasHeader: true,
    inferTypes: true,
    indent: '2',
  });
  const backToCsv = jsonToCsv(asJson.output, {
    delimiter: ',',
    flattenNested: false,
    includeHeader: true,
  });
  assert.equal(backToCsv.output, originalCsv);
});
