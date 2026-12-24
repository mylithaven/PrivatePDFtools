# Bundle Size & Cleanup Notes

Date: 2026-12-24
Scope: Read-only findings (`PERF-1`, `CODE-5`, `GEM-2`). No code was changed and nothing was deleted.

## 1. Why the main `index` chunk is ~575 KB

Production build (`NODE_ENV=production`): **575.5 KB raw** (`575,472` UTF-8 bytes) / **154.1 KB gzip**.
No heavy processing libraries (`pdf-lib`, `pdfjs-dist`, `tesseract.js`, `qpdf`, or `@huggingface/transformers`) are in the main chunk.

The 3 biggest causes (pre-minify UTF-8 sizes inside the production `index` chunk):

1. **React runtime inlined in `index` (~563 KB unminified: `react`, `react-dom`, `scheduler`)**
   - `vite.config.ts` has no chunk splitting, so the main chunk has zero static imports and bundles all of React inside itself.
   - **Fix:** Add `build.rollupOptions.output.manualChunks` in `vite.config.ts` to split `react`, `react-dom`, and `scheduler` into a separate `vendor-react` chunk. This shrinks `index` and keeps React cached across updates, though first-load total bytes stay similar.

2. **All route metadata, hub labels, search keywords, and Hindi/Marathi SEO strings loaded eagerly (~235 KB unminified: `src/lib/*` 91 KB, `src/routeMeta/*` 85 KB, `src/i18n/*` 60 KB)**
   - `src/i18n/seo.ts` statically imports `hiSeo.ts` (14.4 KB) and `mrSeo.ts` (14.8 KB).
   - `src/routes.tsx` statically imports `hubSeo.ts` (23.8 KB), which imports `hubToolLabels.ts` (31.9 KB).
   - `toolSearchKeywords.ts` (16.7 KB) loads even before search opens.
   - `src/routeMeta/*` ships all `hi`/`mr` overrides upfront.
   - **Fix:** Dynamically import `hiSeo.ts`, `mrSeo.ts`, and `routeMeta` locale text only for non-English routes, load `toolSearchKeywords.ts` only when search opens, and load `hubToolLabels.ts` only on hub routes.

3. **Eagerly imported image guide content and secondary pages (~147 KB unminified: `src/components/*` 92 KB + `src/features/image/imageToolContent/*` 55 KB)**
   - Unlike `PDF_TOOL_CONTENT` (already lazy-loaded via `src/features/pdf/pdfToolContent/loader.ts`), `src/App.tsx` eagerly imports `IMAGE_TOOL_CONTENT`.
   - `src/App.tsx` also eagerly imports `AboutPage`, `PrivacyPage`, `GuidesPage`, `GuideArticlePage`, and `ToolSearchDialog`.
   - **Fix:** Lazy-load `imageToolContent/*` (mirroring `pdfToolContent/loader.ts`) and wrap secondary pages and `ToolSearchDialog` in `React.lazy`.

---

## 2. `docs/` vs `documents/` (nothing deleted)

- **Keep `docs/`**
  - Actively referenced by `ARCHITECTURE.md` and `CONTRIBUTING.md`.
  - Holds all `docs/rules/` files (`00-index.md` through `10-performance-offline.md`).
  - Contains newer copy: `docs/hi-copy.md` and `docs/mr-copy.md` match current `nav.qr` / `QR Tools` in `src/i18n/en.ts`.
  - Also contains `heic-decoder-notes.md`, `hi-guides.md`, `mr-guides.md`, `hi-ui-copy*.md`, `mr-ui-copy*.md`, `privacy-and-everyday-tool-ideas.md`, `redact-pdf-copy-drafts.md`, and `docs/images/hero-design-1-dropzone.jpg`.

- **Suggest removing `documents/`** (after review; now added to `.gitignore` as `/documents/`)
  - Zero references anywhere in the repo.
  - `documents/hi-copy.md` and `documents/mr-copy.md` are older drafts (66 diff lines each; still use `nav.utilities` / `Utilities`).
  - `documents/images/hero-design-1-dropzone.jpg` (411 KB) is byte-for-byte identical to `docs/images/hero-design-1-dropzone.jpg`.
  - Other files in `documents/` (`hero-design-2-bento.jpg`, `hero-design-3-task-tabs.jpg`, `route-meta-copy.md`, `site-copy-rewrite.md`, `tool-content-copy.md`, `utilities-ideas.md`) are unreferenced — move any you still want into `docs/` before deleting.

---

## 3. `bun.lock` vs `package-lock.json` (nothing deleted)

- **Keep `package-lock.json`** (49.0 KB)
  - Matches `package.json` with 0 dependency diffs.
  - Repo docs and scripts use `npm` (`npm run lint`, `npm test`, `npm run build`).

- **Suggest removing `bun.lock`** (65.7 KB)
  - Zero references anywhere in `package.json`, scripts, or docs.
  - Keeping two lockfiles risks them drifting out of sync when installing packages with `npm install`.
  - Only keep `bun.lock` instead of `package-lock.json` if you intentionally install packages with `bun`.
