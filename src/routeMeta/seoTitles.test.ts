import assert from 'node:assert/strict';
import test from 'node:test';
import { STATIC_PAGE_SEO, TOOL_ROUTE_META } from '../routeMeta';

test('every English tool page title ends with "| Private Toolkit" and is 30 to 60 characters', () => {
  for (const tool of TOOL_ROUTE_META) {
    assert.ok(
      tool.seoTitle.endsWith('| Private Toolkit'),
      `${tool.path} title must end with "| Private Toolkit": ${tool.seoTitle}`
    );
    assert.ok(
      tool.seoTitle.length >= 30 && tool.seoTitle.length <= 60,
      `${tool.path} title length must be 30–60 (got ${tool.seoTitle.length}): ${tool.seoTitle}`
    );
  }
});

test('every non-home English static page title ends with "| Private Toolkit" and is 30 to 60 characters', () => {
  for (const page of STATIC_PAGE_SEO) {
    if (page.path === '/') continue;
    assert.ok(
      page.seoTitle.endsWith('| Private Toolkit'),
      `${page.path} title must end with "| Private Toolkit": ${page.seoTitle}`
    );
    assert.ok(
      page.seoTitle.length >= 30 && page.seoTitle.length <= 60,
      `${page.path} title length must be 30–60 (got ${page.seoTitle.length}): ${page.seoTitle}`
    );
  }
});

test('all English static and tool page titles are unique and omit "100% private"', () => {
  const seen = new Map<string, string>();
  const allEntries = [...STATIC_PAGE_SEO, ...TOOL_ROUTE_META];

  for (const entry of allEntries) {
    const prev = seen.get(entry.seoTitle);
    assert.equal(prev, undefined, `Duplicate seoTitle between ${prev} and ${entry.path}: ${entry.seoTitle}`);
    seen.set(entry.seoTitle, entry.path);

    for (const field of [entry.seoTitle, entry.seoDescription, entry.staticDescription]) {
      assert.equal(
        /100%\s+private/i.test(field),
        false,
        `${entry.path} must not use "100% private": ${field}`
      );
    }
  }
});
