import assert from 'node:assert/strict';
import { test } from 'node:test';
import { DEFAULT_MARKDOWN_FILENAME, getMarkdownBaseFilename } from './markdownSample';

test('getMarkdownBaseFilename strips markdown/text extensions and falls back when empty', () => {
  assert.equal(getMarkdownBaseFilename('notes.md'), 'notes');
  assert.equal(getMarkdownBaseFilename('README.MARKDOWN'), 'README');
  assert.equal(getMarkdownBaseFilename('draft.txt'), 'draft');
  assert.equal(getMarkdownBaseFilename('  guide  '), 'guide');
  assert.equal(getMarkdownBaseFilename('.md'), DEFAULT_MARKDOWN_FILENAME);
  assert.equal(getMarkdownBaseFilename('   '), DEFAULT_MARKDOWN_FILENAME);
  assert.equal(getMarkdownBaseFilename('report.v1.pdf'), 'report.v1.pdf');
});
