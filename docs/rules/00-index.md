# Rules index

Rule files live in docs/rules/. Every rule has an ID (for example PRIV-2). In a prompt I will name a file or IDs. Follow them exactly.

- 01-gemini-working.md (GEM): how to work and report
- 02-privacy-security.md (PRIV): files never leave the device
- 03-code-structure.md (CODE): file size, folders, shared helpers
- 04-adding-a-tool.md (TOOL): every step to add a tool
- 05-seo.md (SEO): titles, descriptions, sitemap, structured data
- 06-translation.md (TR): Hindi and Marathi
- 07-writing-style.md (WRITE): simple Indian English, honest text
- 08-ui-mobile.md (UI): mobile-first screens
- 09-testing-release.md (TEST): checks, docs, release
- 10-performance-offline.md (PERF): speed, memory, offline

## Golden rules

1. User files never leave the device.
2. Never claim something works unless it was checked.
3. Ask before deleting any file or feature.
4. Small, focused files.
5. Simple, honest language.

If two rules conflict, PRIV wins.

## Which rules for which job

- New tool: GEM, PRIV, CODE, TOOL, SEO, TR, WRITE, UI, TEST
- Refactor: GEM, CODE, TEST
- Text change: WRITE, TR
- SEO work: SEO, WRITE
- Translation work: TR, WRITE
- New library or file download: PRIV, PERF, GEM-5

## Example prompts

- "Follow docs/rules/04-adding-a-tool.md and SEO-1 to SEO-4. Add tool: ..."
- "Follow docs/rules/06-translation.md for these keys: ..."
- "Follow CODE-1 to CODE-4. Refactor: ..."
