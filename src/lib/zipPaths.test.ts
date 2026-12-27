import assert from 'node:assert/strict';
import test from 'node:test';
import {
  assertSafeZipPath,
  formatSizeDelta,
  formatZipSize,
  joinZipPath,
  matchZipGlob,
  sanitizeZipFolderPath,
  sanitizeZipPath,
} from './zipPaths';

test('sanitizeZipPath normalises safe relative paths', () => {
  assert.deepEqual(sanitizeZipPath('docs/report.pdf'), { ok: true, path: 'docs/report.pdf' });
  assert.deepEqual(sanitizeZipPath('./docs//sub/./file.txt'), { ok: true, path: 'docs/sub/file.txt' });
  assert.deepEqual(sanitizeZipPath('assets/', { allowTrailingSlash: true }), {
    ok: true,
    path: 'assets/',
  });
});

test('sanitizeZipPath rejects traversal, absolute paths, backslashes, null bytes, and empty paths', () => {
  assert.equal(sanitizeZipPath('').ok, false);
  assert.equal(sanitizeZipPath('   ').ok, false);
  assert.equal(sanitizeZipPath('..').ok, false);
  assert.equal(sanitizeZipPath('../secret.txt').ok, false);
  assert.equal(sanitizeZipPath('docs/../../secret.txt').ok, false);
  assert.equal(sanitizeZipPath('docs/..').ok, false);
  assert.equal(sanitizeZipPath('/etc/passwd').ok, false);
  assert.equal(sanitizeZipPath('C:/Windows/System32').ok, false);
  assert.equal(sanitizeZipPath('docs\\file.txt').ok, false);
  assert.equal(sanitizeZipPath('docs/bad\0name.txt').ok, false);

  assert.throws(() => assertSafeZipPath('../secret.txt'), /must not contain "\.\."/i);
  assert.throws(
    () => assertSafeZipPath('folder\\secret.txt'),
    (err: Error) => !err.message.includes('secret.txt')
  );
});

test('sanitizeZipFolderPath and joinZipPath guard target folders and file names', () => {
  assert.equal(sanitizeZipFolderPath(''), '');
  assert.equal(sanitizeZipFolderPath('images/2026'), 'images/2026/');
  assert.equal(sanitizeZipFolderPath('./images//2026/'), 'images/2026/');
  assert.throws(() => sanitizeZipFolderPath('../up'));

  assert.equal(joinZipPath('docs', 'note.txt'), 'docs/note.txt');
  assert.equal(joinZipPath('', 'root.txt'), 'root.txt');
  assert.throws(() => joinZipPath('docs', 'sub/nested.txt'));
  assert.throws(() => joinZipPath('docs', '..'));
});

test('matchZipGlob handles **, *, folder/ prefixes, literal characters, and case option', () => {
  assert.equal(matchZipGlob('notes.log', '*.log'), true);
  assert.equal(matchZipGlob('dir/notes.log', '*.log'), false);
  assert.equal(matchZipGlob('dir/notes.log', '**/*.log'), true);
  assert.equal(matchZipGlob('notes.log', '**/*.log'), true);
  assert.equal(matchZipGlob('a/b/c/file.test.ts', 'a/**/file.*.ts'), true);
  assert.equal(matchZipGlob('src/utils/a.js', 'src/**'), true);
  assert.equal(matchZipGlob('node_modules/', 'node_modules/'), true);
  assert.equal(matchZipGlob('node_modules/pkg/index.js', 'node_modules/'), true);
  assert.equal(matchZipGlob('node_modules_old/index.js', 'node_modules/'), false);
  assert.equal(matchZipGlob('report[1].pdf', 'report[1].pdf'), true);
  assert.equal(matchZipGlob('PHOTO.JPG', '*.jpg'), false);
  assert.equal(matchZipGlob('PHOTO.JPG', '*.jpg', { caseInsensitive: true }), true);
  assert.equal(matchZipGlob('../bad.txt', '**'), false);
});

test('formatZipSize and formatSizeDelta format sizes cleanly', () => {
  assert.equal(formatZipSize(0), '0 B');
  assert.equal(formatZipSize(512), '512 B');
  assert.equal(formatZipSize(1024), '1.00 KB');
  assert.equal(formatSizeDelta(1024, 512), '-512 B');
  assert.equal(formatSizeDelta(512, 1536), '+1.00 KB');
  assert.equal(formatSizeDelta(500, 500), '0 B');
});
