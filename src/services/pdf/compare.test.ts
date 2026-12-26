import assert from 'node:assert/strict';
import test from 'node:test';
import { PDF_COMPARE_PAGE_WARNING, comparePdfPageTexts } from './compare';

test('comparePdfPageTexts detects added/removed lines and page count differences', () => {
  const left = [
    { pageNumber: 1, text: 'Header\nAmount: 100\nFooter' },
    { pageNumber: 2, text: 'Unchanged page' },
  ];
  const right = [
    { pageNumber: 1, text: 'Header\nAmount: 250\nFooter' },
    { pageNumber: 2, text: 'Unchanged page' },
    { pageNumber: 3, text: 'Extra appendix' },
  ];

  const result = comparePdfPageTexts(left, right, {
    ignoreCase: false,
    ignoreWhitespace: false,
  });

  assert.equal(result.leftPageCount, 2);
  assert.equal(result.rightPageCount, 3);
  assert.equal(result.maxPageCount, 3);
  assert.equal(result.changedPages, 2);
  assert.equal(result.pages[0].hasChanges, true);
  assert.equal(result.pages[1].hasChanges, false);
  assert.equal(result.pages[2].hasChanges, true);
  assert.equal(result.pages[2].hasLeftPage, false);
  assert.equal(result.pages[2].hasRightPage, true);
  assert.equal(result.leftHasText, true);
  assert.equal(result.rightHasText, true);
  assert.equal(result.exceedsPageWarning, false);
  assert.ok(result.totalAdded >= 2);
  assert.ok(result.totalRemoved >= 1);
});

test('comparePdfPageTexts flags scanned PDFs without text layer and respects diff options', () => {
  const empty = [{ pageNumber: 1, text: '   ' }];
  const scanned = comparePdfPageTexts(empty, empty, {
    ignoreCase: false,
    ignoreWhitespace: false,
  });
  assert.equal(scanned.leftHasText, false);
  assert.equal(scanned.rightHasText, false);

  const opts = comparePdfPageTexts(
    [{ pageNumber: 1, text: 'Hello   World' }],
    [{ pageNumber: 1, text: 'hello world' }],
    { ignoreCase: true, ignoreWhitespace: true }
  );
  assert.equal(opts.changedPages, 0);
});

test('comparePdfPageTexts warns above 50 pages', () => {
  const fifty = Array.from({ length: PDF_COMPARE_PAGE_WARNING }, (_, i) => ({
    pageNumber: i + 1,
    text: `Page ${i + 1}`,
  }));
  assert.equal(
    comparePdfPageTexts(fifty, fifty, { ignoreCase: false, ignoreWhitespace: false }).exceedsPageWarning,
    false
  );

  const fiftyOne = [...fifty, { pageNumber: 51, text: 'Page 51' }];
  assert.equal(
    comparePdfPageTexts(fiftyOne, fiftyOne, { ignoreCase: false, ignoreWhitespace: false }).exceedsPageWarning,
    true
  );
});
