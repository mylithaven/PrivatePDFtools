import assert from 'node:assert/strict';
import test from 'node:test';
import { TOOL_ROUTE_META } from '../routeMeta';
import { SMART_MATCH_GROUPS_ORDER, matchTools } from './smartMatch';

test('every tool in TOOL_ROUTE_META defines valid accepts and inputMode metadata', () => {
  for (const tool of TOOL_ROUTE_META) {
    assert.ok(Array.isArray(tool.accepts), `${tool.path} missing accepts array`);
    if (tool.inputMode === 'text') {
      assert.equal(tool.accepts.length, 0, `${tool.path} with text inputMode must have empty accepts`);
    } else {
      assert.ok(tool.accepts.length > 0, `${tool.path} (${tool.inputMode}) must accept at least one FileKind`);
    }
  }
});

test('no-file and text tools from developer, qr, utilities, and private are excluded from file drops', () => {
  const result = matchTools(
    ['pdf', 'image', 'zip', 'docx', 'xlsx', 'pptx', 'text', 'audio', 'video', 'unknown'],
    1
  );
  const allMatchedPaths = new Set(
    result.groups
      .filter((g) => g.name !== 'Popular')
      .flatMap((g) => g.tools.map((item) => item.tool.path))
  );

  for (const textOnlyPath of [
    '/developer/jwt-decoder',
    '/developer/uuid-ulid',
    '/developer/timestamp-converter',
    '/qr/qr-generator',
    '/qr/upi-qr',
    '/qr/wifi-qr',
    '/qr/contact-qr',
    '/qr/barcode-generator',
    '/utilities/word-counter',
    '/utilities/age-calculator',
    '/utilities/diff-checker',
    '/private/password-generator',
    '/private/clean-url',
  ]) {
    assert.equal(allMatchedPaths.has(textOnlyPath), false, `${textOnlyPath} should not match dropped files`);
  }
});

test('matches single PDF across Popular, Edit, Convert, Secure, and Other in smartDropRank order', () => {
  const result = matchTools(['pdf'], 1);

  assert.deepEqual(
    result.groups.map((g) => g.name),
    [...SMART_MATCH_GROUPS_ORDER]
  );

  const popularPaths = result.byGroup.Popular.map((m) => m.tool.path);
  assert.deepEqual(popularPaths, [
    '/pdf/split',
    '/pdf/compress',
    '/pdf/rotate',
    '/pdf/delete-pages',
    '/pdf/extract',
    '/pdf/editor',
  ]);

  const editPaths = result.byGroup.Edit.map((m) => m.tool.path);
  assert.equal(editPaths.includes('/pdf/merge'), false);
  assert.equal(editPaths.includes('/pdf/compare'), false);

  const multiPdf = matchTools(['pdf'], 2);
  assert.equal(multiPdf.byGroup.Popular[0]?.tool.path, '/pdf/merge');
  assert.ok(multiPdf.byGroup.Edit.some((m) => m.tool.path === '/pdf/merge'));

  const convertPaths = result.byGroup.Convert.map((m) => m.tool.path);
  assert.equal(convertPaths[0], '/pdf/to-images');
  assert.ok(convertPaths.includes('/convert/pdf-to-word'));
  assert.ok(convertPaths.includes('/pdf/to-text'));
  assert.ok(convertPaths.includes('/pdf/ocr'));

  const securePaths = result.byGroup.Secure.map((m) => m.tool.path);
  assert.equal(securePaths[0], '/pdf/sign');
  assert.ok(securePaths.includes('/pdf/lock'));
  assert.ok(securePaths.includes('/pdf/unlock'));
  assert.ok(securePaths.includes('/pdf/redact'));
  assert.ok(securePaths.includes('/private/sha256'));
  assert.ok(securePaths.includes('/private/lock-file'));

  const otherPaths = result.byGroup.Other.map((m) => m.tool.path);
  assert.ok(otherPaths.includes('/utilities/zip'));
  assert.ok(otherPaths.includes('/developer/base64'));
});

test('flags single-file tools while keeping multiple and two-file tools unflagged', () => {
  const result = matchTools(['pdf'], 3);
  const byPath = new Map(
    result.groups
      .filter((g) => g.name !== 'Popular')
      .flatMap((g) => g.tools.map((item) => [item.tool.path, item] as const))
  );

  assert.equal(byPath.get('/pdf/merge')?.singleFileOnly, false);
  assert.equal(byPath.get('/pdf/compare')?.singleFileOnly, false);
  assert.equal(byPath.get('/pdf/compress')?.singleFileOnly, false);
  assert.equal(byPath.get('/pdf/to-images')?.tool.inputMode, 'multiple');
  assert.equal(byPath.get('/pdf/to-images')?.singleFileOnly, false);
  assert.equal(byPath.get('/pdf/lock')?.tool.inputMode, 'multiple');
  assert.equal(byPath.get('/pdf/lock')?.singleFileOnly, false);
  assert.equal(byPath.get('/pdf/unlock')?.tool.inputMode, 'multiple');
  assert.equal(byPath.get('/pdf/unlock')?.singleFileOnly, false);
  assert.equal(byPath.get('/pdf/reverse')?.tool.inputMode, 'multiple');
  assert.equal(byPath.get('/pdf/reverse')?.singleFileOnly, false);
  assert.equal(byPath.get('/pdf/rotate')?.tool.inputMode, 'multiple');
  assert.equal(byPath.get('/pdf/rotate')?.singleFileOnly, false);
  assert.equal(byPath.get('/pdf/watermark')?.tool.inputMode, 'multiple');
  assert.equal(byPath.get('/pdf/watermark')?.singleFileOnly, false);
  assert.equal(byPath.get('/pdf/metadata')?.tool.inputMode, 'multiple');
  assert.equal(byPath.get('/pdf/metadata')?.singleFileOnly, false);
  assert.equal(byPath.get('/pdf/to-text')?.tool.inputMode, 'multiple');
  assert.equal(byPath.get('/pdf/to-text')?.singleFileOnly, false);
  assert.equal(byPath.get('/pdf/ocr')?.tool.inputMode, 'multiple');
  assert.equal(byPath.get('/pdf/ocr')?.singleFileOnly, false);
  assert.equal(byPath.get('/pdf/hindi-ocr')?.tool.inputMode, 'multiple');
  assert.equal(byPath.get('/pdf/hindi-ocr')?.singleFileOnly, false);
  assert.equal(byPath.get('/pdf/marathi-ocr')?.tool.inputMode, 'multiple');
  assert.equal(byPath.get('/pdf/marathi-ocr')?.singleFileOnly, false);
  assert.equal(byPath.get('/pdf/page-tools')?.tool.inputMode, 'multiple');
  assert.equal(byPath.get('/pdf/page-tools')?.singleFileOnly, false);
  assert.equal(byPath.get('/pdf/split')?.singleFileOnly, true);
  assert.equal(byPath.get('/convert/pdf-to-word')?.tool.inputMode, 'multiple');
  assert.equal(byPath.get('/convert/pdf-to-word')?.singleFileOnly, false);
  assert.equal(byPath.get('/utilities/zip')?.singleFileOnly, false);
});

test('enforces minFiles: 2 on two-file tools and boosts them when count === 2', () => {
  const pdfOne = matchTools(['pdf'], 1);
  assert.equal(pdfOne.byGroup.Edit.some((m) => m.tool.path === '/pdf/compare'), false);

  const pdfTwo = matchTools(['pdf'], 2);
  assert.equal(pdfTwo.byGroup.Popular[0]?.tool.path, '/pdf/merge');
  assert.equal(pdfTwo.byGroup.Popular[1]?.tool.path, '/pdf/compare');
  assert.equal(
    pdfTwo.byGroup.Edit.find((m) => m.tool.path === '/pdf/compare')?.singleFileOnly,
    false
  );

  const pdfThree = matchTools(['pdf'], 3);
  assert.equal(pdfThree.byGroup.Popular.some((m) => m.tool.path === '/pdf/compare'), false);
  assert.ok(pdfThree.byGroup.Edit.some((m) => m.tool.path === '/pdf/compare'));

  const imageOne = matchTools(['image'], 1);
  assert.equal(imageOne.byGroup.Edit.some((m) => m.tool.path === '/image/id-card-merger'), false);

  const imageTwo = matchTools(['image'], 2);
  assert.equal(imageTwo.byGroup.Popular[0]?.tool.path, '/pdf/images-to-pdf');
  assert.equal(imageTwo.byGroup.Popular[1]?.tool.path, '/image/id-card-merger');
  assert.equal(
    imageTwo.byGroup.Edit.find((m) => m.tool.path === '/image/id-card-merger')?.singleFileOnly,
    false
  );

  const imageThree = matchTools(['image'], 3);
  assert.equal(
    imageThree.byGroup.Popular.some((m) => m.tool.path === '/image/id-card-merger'),
    false
  );
  assert.ok(imageThree.byGroup.Edit.some((m) => m.tool.path === '/image/id-card-merger'));
});

test('matches image, qr-reader, docx, text, and zip tools across groups with single-file flags', () => {
  const docxMatch = matchTools(['docx'], 1);
  assert.equal(docxMatch.byGroup.Popular[0]?.tool.path, '/convert/word-to-pdf');
  assert.ok(docxMatch.byGroup.Convert.some((m) => m.tool.path === '/convert/word-to-pdf'));

  const multiDocx = matchTools(['docx'], 3);
  const wordTool = multiDocx.byGroup.Convert.find((m) => m.tool.path === '/convert/word-to-pdf');
  assert.equal(wordTool?.tool.inputMode, 'multiple');
  assert.equal(wordTool?.singleFileOnly, false);

  const textMatch = matchTools(['text'], 1);
  assert.deepEqual(
    textMatch.byGroup.Popular.map((m) => m.tool.path),
    ['/developer/csv-json', '/convert/markdown-to-pdf', '/pdf/text-to-pdf', '/private/email-header']
  );
  assert.equal(textMatch.byGroup.Secure[0]?.tool.path, '/private/email-header');
  assert.equal(textMatch.byGroup.Secure[0]?.tool.inputMode, 'multiple');
  assert.equal(textMatch.byGroup.Secure[0]?.singleFileOnly, false);

  const multiText = matchTools(['text'], 3);
  const mdTool = multiText.byGroup.Convert.find((m) => m.tool.path === '/convert/markdown-to-pdf');
  const txtTool = multiText.byGroup.Convert.find((m) => m.tool.path === '/pdf/text-to-pdf');
  const jsonTool = multiText.byGroup.Other.find((m) => m.tool.path === '/developer/json-formatter');
  assert.equal(mdTool?.tool.inputMode, 'multiple');
  assert.equal(mdTool?.singleFileOnly, false);
  assert.equal(txtTool?.tool.inputMode, 'multiple');
  assert.equal(txtTool?.singleFileOnly, false);
  assert.equal(jsonTool?.tool.inputMode, 'multiple');
  assert.equal(jsonTool?.singleFileOnly, false);

  const zipMatch = matchTools(['zip'], 1);
  assert.equal(zipMatch.byGroup.Popular[0]?.tool.path, '/utilities/zip-editor');
  assert.equal(zipMatch.byGroup.Popular[0]?.singleFileOnly, true);
  assert.ok(zipMatch.byGroup.Edit.some((m) => m.tool.path === '/utilities/zip-editor'));
  assert.ok(zipMatch.byGroup.Other.some((m) => m.tool.path === '/utilities/zip' && !m.singleFileOnly));

  const imageMatch = matchTools(['image'], 4);
  assert.deepEqual(
    imageMatch.byGroup.Popular.map((m) => m.tool.path),
    [
      '/pdf/images-to-pdf',
      '/image/compress',
      '/image/resize',
      '/image/convert',
      '/image/editor',
      '/image/remove-background',
    ]
  );
  const imageByPath = new Map(
    imageMatch.groups
      .filter((g) => g.name !== 'Popular')
      .flatMap((g) => g.tools.map((item) => [item.tool.path, item] as const))
  );

  assert.equal(imageByPath.get('/pdf/images-to-pdf')?.singleFileOnly, false);
  assert.equal(imageByPath.get('/image/compress')?.tool.inputMode, 'multiple');
  assert.equal(imageByPath.get('/image/compress')?.singleFileOnly, false);
  assert.equal(imageByPath.get('/image/resize')?.tool.inputMode, 'multiple');
  assert.equal(imageByPath.get('/image/resize')?.singleFileOnly, false);
  assert.equal(imageByPath.get('/image/convert')?.tool.inputMode, 'multiple');
  assert.equal(imageByPath.get('/image/convert')?.singleFileOnly, false);
  assert.equal(imageByPath.get('/image/watermark')?.tool.inputMode, 'multiple');
  assert.equal(imageByPath.get('/image/watermark')?.singleFileOnly, false);
  assert.equal(imageByPath.get('/image/heic-converter')?.tool.inputMode, 'multiple');
  assert.equal(imageByPath.get('/image/heic-converter')?.singleFileOnly, false);
  assert.equal(imageByPath.get('/image/remove-background')?.tool.inputMode, 'multiple');
  assert.equal(imageByPath.get('/image/remove-background')?.singleFileOnly, false);
  assert.equal(imageByPath.get('/image/favicon')?.singleFileOnly, true);
  assert.equal(imageByPath.get('/image/passport-photo-sheet')?.singleFileOnly, true);
  assert.equal(imageByPath.get('/image/screenshot-splitter')?.singleFileOnly, true);
  assert.equal(imageByPath.get('/image/blur')?.group, 'Secure');
  assert.equal(imageByPath.get('/image/metadata')?.group, 'Secure');
  assert.equal(imageByPath.get('/image/metadata')?.tool.inputMode, 'multiple');
  assert.equal(imageByPath.get('/image/metadata')?.singleFileOnly, false);
  assert.equal(imageByPath.get('/image/ocr')?.group, 'Convert');
  assert.equal(imageByPath.get('/image/ocr')?.tool.inputMode, 'multiple');
  assert.equal(imageByPath.get('/image/ocr')?.singleFileOnly, false);
  assert.equal(imageByPath.get('/image/hindi-ocr')?.tool.inputMode, 'multiple');
  assert.equal(imageByPath.get('/image/hindi-ocr')?.singleFileOnly, false);
  assert.equal(imageByPath.get('/image/marathi-ocr')?.tool.inputMode, 'multiple');
  assert.equal(imageByPath.get('/image/marathi-ocr')?.singleFileOnly, false);
  assert.equal(imageByPath.get('/qr/qr-reader')?.group, 'Other');
  assert.equal(imageByPath.get('/qr/qr-reader')?.tool.inputMode, 'multiple');
  assert.equal(imageByPath.get('/qr/qr-reader')?.singleFileOnly, false);
});

test('universal file tools (zip, sha256, lock-file, base64) handle audio, video, office, and unknown files', () => {
  for (const kind of ['audio', 'video', 'xlsx', 'pptx', 'unknown'] as const) {
    const match = matchTools([kind], 2);
    assert.deepEqual(match.byGroup.Popular, []);
    assert.deepEqual(match.byGroup.Edit, []);
    assert.deepEqual(match.byGroup.Convert, []);
    assert.deepEqual(
      match.byGroup.Secure.map((m) => m.tool.path),
      ['/private/sha256', '/private/lock-file']
    );
    assert.equal(match.byGroup.Secure[0]?.tool.inputMode, 'multiple');
    assert.equal(match.byGroup.Secure[0]?.singleFileOnly, false);
    assert.equal(match.byGroup.Secure[1]?.tool.inputMode, 'multiple');
    assert.equal(match.byGroup.Secure[1]?.singleFileOnly, false);
    assert.deepEqual(
      match.byGroup.Other.map((m) => m.tool.path),
      ['/utilities/zip', '/developer/base64']
    );
    assert.equal(match.byGroup.Other[0]?.singleFileOnly, false);
    assert.equal(match.byGroup.Other[1]?.tool.inputMode, 'multiple');
    assert.equal(match.byGroup.Other[1]?.singleFileOnly, false);
  }

  const textMatch = matchTools(['text'], 3);
  const csvJsonTool = textMatch.groups
    .flatMap((g) => g.tools)
    .find((m) => m.tool.path === '/developer/csv-json');
  assert.equal(csvJsonTool?.tool.inputMode, 'multiple');
  assert.equal(csvJsonTool?.singleFileOnly, false);
});

test('handles mixed kinds, popularLimit option, and invalid counts safely', () => {
  const empty = matchTools([], 2);
  assert.equal(empty.totalMatches, 0);
  assert.deepEqual(empty.byGroup.Popular, []);

  assert.equal(matchTools(['pdf'], 0).totalMatches, 0);
  assert.equal(matchTools(['pdf'], -3).totalMatches, 0);
  assert.equal(matchTools(['pdf'], Number.NaN).totalMatches, 0);

  const limitedPopular = matchTools(['pdf'], 1, { popularLimit: 3 });
  assert.equal(limitedPopular.byGroup.Popular.length, 3);

  const mixed = matchTools(['pdf', 'image', 'pdf'], 2);
  assert.deepEqual(mixed.kinds, ['pdf', 'image']);
  const zipTool = mixed.byGroup.Other.find((m) => m.tool.path === '/utilities/zip');
  assert.equal(zipTool?.acceptsAllKinds, true);
  assert.deepEqual(zipTool?.matchedKinds, ['pdf', 'image']);

  const mergeTool = mixed.byGroup.Edit.find((m) => m.tool.path === '/pdf/merge');
  assert.equal(mergeTool?.acceptsAllKinds, false);
  assert.deepEqual(mergeTool?.matchedKinds, ['pdf']);
});

test('ranks tools by file subtype for ptlock, text subtypes, HEIC/HEIF/AVIF, and SVG', () => {
  const ptlock = matchTools(['unknown'], 1, { subtypes: ['ptlock'] });
  assert.equal(ptlock.byGroup.Popular[0]?.tool.path, '/private/lock-file');

  const eml = matchTools(['text'], 1, { subtypes: ['eml'] });
  assert.deepEqual(
    eml.byGroup.Popular.map((m) => m.tool.path),
    ['/private/email-header']
  );

  const json = matchTools(['text'], 1, { subtypes: ['json'] });
  assert.deepEqual(
    json.byGroup.Popular.map((m) => m.tool.path),
    ['/developer/json-formatter', '/developer/csv-json']
  );

  const csv = matchTools(['text'], 1, { subtypes: ['csv'] });
  assert.deepEqual(
    csv.byGroup.Popular.map((m) => m.tool.path),
    ['/developer/csv-json']
  );

  const md = matchTools(['text'], 1, { subtypes: ['md'] });
  assert.deepEqual(
    md.byGroup.Popular.map((m) => m.tool.path),
    ['/convert/markdown-to-pdf', '/pdf/text-to-pdf']
  );

  const txt = matchTools(['text'], 1, { subtypes: ['txt'] });
  assert.deepEqual(
    txt.byGroup.Popular.map((m) => m.tool.path),
    ['/pdf/text-to-pdf', '/convert/markdown-to-pdf']
  );

  const mixedText = matchTools(['text'], 2, { subtypes: ['txt', 'json'] });
  const mixedTextPopular = mixedText.byGroup.Popular.map((m) => m.tool.path);
  assert.ok(mixedTextPopular.includes('/developer/json-formatter'));
  assert.ok(mixedTextPopular.includes('/pdf/text-to-pdf'));
  assert.equal(mixedTextPopular.includes('/private/email-header'), false);

  for (const sub of ['heic', 'heif', 'avif'] as const) {
    const res = matchTools(['image'], 1, { subtypes: [sub] });
    assert.equal(res.byGroup.Popular[0]?.tool.path, '/image/heic-converter');
  }

  const mixedHeicJpg = matchTools(['image'], 2, { subtypes: ['heic', 'jpg'] });
  assert.equal(mixedHeicJpg.byGroup.Popular[0]?.tool.path, '/image/heic-converter');
  assert.ok(mixedHeicJpg.byGroup.Popular.some((m) => m.tool.path === '/image/compress'));

  const svg = matchTools(['image'], 1, { subtypes: ['svg'] });
  assert.deepEqual(
    svg.byGroup.Popular.slice(0, 3).map((m) => m.tool.path),
    ['/image/convert', '/image/editor', '/image/heic-converter']
  );
  assert.equal(svg.byGroup.Popular[3]?.tool.path, '/pdf/images-to-pdf');
});
