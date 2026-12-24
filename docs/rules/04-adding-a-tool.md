# Adding a tool (TOOL)

- TOOL-1: Before building, check that it can run fully in the browser. Tell me the library size and licence (GEM-5). Choose the path: /pdf, /image, /convert, /qr, /utilities or /private.
- TOOL-2: Steps, in order:
  1. Logic in src/services or src/lib, with tests where possible.
  2. Screen at src/features/<category>/<Name>Tool.tsx. Default export, accepts { onBack }. Use ToolLayout, FileDropzone, DownloadButton.
  3. Metadata in src/routeMeta/<category>.ts (path, category, group, titles, descriptions, static description).
  4. Lazy route in TOOL_COMPONENTS in src/routes.tsx.
  5. Info text (steps, privacy lines, 3 FAQs) in the matching content file, and its mapping in the loader.
  6. Search words and synonyms in src/lib/toolSearchKeywords.ts.
  7. Screen text through t() with keys in src/i18n/en.ts (TR-1).
  8. Hindi and Marathi: SEO entries and drafts as per 06-translation.md.
  9. Update FEATURES.md and the limits text in README, About and Privacy.
  10. Add links from related guides or tools where useful.
- TOOL-3: Every tool shows: title, one-line purpose, file area or input, settings, progress, result preview, download, reset, a privacy note, and an honest limits note.
- TOOL-4: Label limits plainly (for example "Basic layout", "Text only", "Best for portraits").
- TOOL-5: Never show success before the output exists and is valid.
- TOOL-6: Tools that open PDFs must handle password-protected files with PdfPasswordPrompt.
- TOOL-7: Sensitive tools need a safety note (UPI: "Test with a Rs 1 payment before printing", JWT: tokens are secrets, encryption: lost passphrase cannot be recovered).
- TOOL-8: Report format: files changed, library added (size, licence), what I must test by hand.
