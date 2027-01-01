Project rules live in docs/rules/ (start with docs/rules/00-index.md).

# Architecture

Private Toolkit is a client-side React + Vite + TypeScript app. All file processing runs in browser memory (plus local Web Workers and self-hosted WASM/model files under `public/`). No backend server or file uploads are used.

## Rule: Small, Focused Files

**No file over about 400 lines, one job per file.**

- Keep UI views, state/hooks, pure logic helpers, and heavy service calls in separate files.
- When a tool grows complex, split it into a subfolder (for example `src/features/pdf/sign/`).
- Keep thin re-export barrels (such as `src/routeMeta.ts`, `src/services/pdfService.ts`, `src/features/pdf/pdfToolContent.ts`, `src/guides/guideContent.ts`, `src/i18n/en.ts`, `src/i18n/hi.ts`, `src/i18n/mr.ts`) when build-time code or older imports depend on the original path.

## Folder Map

```
├── vite.config.ts              # Vite config + build-time SSG prerendering, sitemap.xml, robots.txt, SW precache
├── public/                     # Static assets, manifest.json, _headers, sw.js, local /tesseract/, /models/, /ort/
├── docs/                       # Copy notes and feature ideas
└── src/
    ├── main.tsx                # App entry point & service worker registration
    ├── App.tsx                 # Route shell, lazy tool info/guide loading, i18n provider
    ├── routes.tsx              # Lazy TOOL_COMPONENTS map, routing helpers, client-side SEO hook wiring
    ├── routeMeta.ts            # Thin barrel re-exporting src/routeMeta/* (including SITE_URL)
    ├── routeMeta/              # Route & SEO metadata split by category (types, staticPages, pdf, convert, image, qr, utilities, private)
    ├── components/             # Shared layout, nav, dropzone, search dialog, guide pages, category index pages
    ├── features/
    │   ├── smartdrop/          # Home Smart Drop zone, SmartDropPage workspace, local hint detection, and Quick Actions
    │   ├── pdf/                # PDF tool screens + sign/ refactor folder
    │   │   └── pdfToolContent/ # Lazy-loaded "How it works / Privacy / FAQ" copy grouped by tool category
    │   ├── convert/            # Word ↔ PDF and Markdown → PDF screens
    │   ├── image/              # Image tool screens + imageToolContent.ts
    │   ├── utilities/          # QR, barcode, ZIP, word counter, Base64, age calculator, JSON, diff screens
    │   └── private/            # Password generator, SHA-256, Clean URL, Lock File, Email Header screens
    ├── guides/                 # types.ts, meta.ts barrel + meta/ (guide slices & JSON-LD), toolLinks.ts, loadGuide.ts, articles/*.ts (13 lazy guides)
    ├── i18n/                   # Thin barrels (en.ts, lazy hi.ts & mr.ts, hiSeo.ts + hiSeo/, mrSeo.ts + mrSeo/), runtime.ts, dicts/{en,hi,mr}/ modules, seo.ts, index.tsx
    ├── lib/                    # Shared helpers (fileKinds.ts, smartMatch.ts, staticPagePrerender.ts, fileNames.ts, download.ts, limits.ts, format.ts, errors.ts, seo.ts, hubToolLabels.ts + hubToolLabels/, toolSearch*.ts) + *.test.ts
    ├── services/               # Processing engines (handoffStore.ts, OCR, image, EXIF, favicon, blur, watermark, redact, sign, unlock, zip, conversions)
    │   └── pdf/                # Modular PDF engine (loaders, merge, split, pages, convert, metadata, watermark, compress, text)
    ├── workers/                # Web Workers (image.worker.ts, pdfQuick.worker.ts, removeBg.worker.ts)
    ├── styles/tokens.css       # Design tokens
    └── types/                  # Ambient module declarations
```

## How to Add a Tool

1. **Pure logic / service (if needed):** Add a focused module in `src/services/` (or `src/lib/`), keeping heavy libraries dynamically imported so the main bundle stays small. Add unit tests as `*.test.ts` and run `npm test`.
2. **Tool component:** Create `src/features/<category>/<ToolName>Tool.tsx` (default export accepting `{ onBack: () => void }`). Use shared `ToolLayout`, `FileDropzone`, `DownloadButton`, `getBaseName` (`src/lib/fileNames.ts`), and `downloadBlob` (`src/lib/download.ts`).
3. **Register metadata:** Add the tool entry to the matching file in `src/routeMeta/` (`pdf.ts`, `convert.ts`, `image.ts`, `qr.ts`, `utilities.ts`, or `private.ts`) with `path`, `category`, `group`, `title`, `description`, `keywords`, `seoTitle`, `seoDescription`, and `staticDescription`.
4. **Register the lazy route:** Add `'<path>': lazy(() => import('./features/.../<ToolName>Tool'))` to `TOOL_COMPONENTS` in `src/routes.tsx`.
5. **Add tool info copy:** Add `steps`, `privacyLines`, and `faqs` to the matching group file in `src/features/pdf/pdfToolContent/` (and map its path in `src/features/pdf/pdfToolContent/loader.ts`), or in `src/features/image/imageToolContent.ts` for image tools.
6. **Add search synonyms/keywords (optional):** Update `src/lib/toolSearchKeywords.ts` if everyday phrasing or alternative names should match the tool.
7. **Update docs & verify:** Add the tool to `FEATURES.md`, then run `npm run lint`, `npm run build`, and `npm test`. Prerendered HTML and `sitemap.xml` update automatically from `routeMeta` and `pdfToolContent` at build time.

## How Translations Work

- **English (`en`):** `src/i18n/en.ts` re-exports domain slices from `src/i18n/dicts/en/` (`common`, `pages`, `pdf`, `pdfOrganize`, `pdfSecuritySign`, `image`, `qr`), is bundled statically, and acts as the source of `TranslationKey` and the fallback whenever a key is missing or still loading.
- **Hindi (`hi`) & Marathi (`mr`):** `src/i18n/hi.ts` and `src/i18n/mr.ts` re-export matching domain slices from `src/i18n/dicts/hi/` and `src/i18n/dicts/mr/`. They are dynamically imported on demand inside `src/i18n/index.tsx` (`loadLocaleDictionary`) and cached in memory after first load so English users never download them. Unreviewed draft tables (such as `docs/translations/smart-drop.md`) stay out of `hi`/`mr` slices as English fallbacks until reviewed (`TR-2`).
- **SEO metadata per locale:** Per-route localized titles and descriptions live in the tiny `src/i18n/hiSeo.ts` and `src/i18n/mrSeo.ts` files, imported by `src/i18n/seo.ts`. Keeping them separate from `hi.ts` / `mr.ts` prevents Rollup from bundling full UI dictionaries into the main chunk while still allowing synchronous `hreflang`, `<title>`, and `<meta>` generation both at runtime and during `vite.config.ts` prerendering.
- **Using translations:** Wrap components inside `I18nProvider` (done in `src/App.tsx`) and call `const { t, locale } = useI18n()` for translated strings and `localizePath(path, locale)` for internal links.
- **Adding a translation key:** Add the key and English string to the matching domain file under `src/i18n/dicts/en/`, then add matching values in `src/i18n/dicts/hi/` and `src/i18n/dicts/mr/` (keeping `hi.ts`/`mr.ts` exports identical in key set to `en.ts`, enforced by `src/i18n/keys.test.ts`).
