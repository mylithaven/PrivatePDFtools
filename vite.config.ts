import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import crypto from 'crypto';
import fs from 'fs';
import path from 'path';
import {defineConfig} from 'vite';
import {IMAGE_TOOL_CONTENT} from './src/features/image/imageToolContent';
import {PDF_TOOL_CONTENT, type ToolGuideContent} from './src/features/pdf/pdfToolContent';
import {
  SITE_URL,
  STATIC_PAGE_SEO,
  TOOL_ROUTE_META,
  buildToolBreadcrumbJsonLd,
  buildToolWebAppJsonLd,
  getRelatedTools,
  type ToolRouteMeta,
} from './src/routeMeta';
import {
  GUIDE_ENTRIES,
  GUIDES_INDEX_PATH,
  buildGuideArticleJsonLd,
  buildGuideBreadcrumbJsonLd,
  buildGuidesIndexBreadcrumbJsonLd,
  getLocalizedGuideEntry,
  getLocalizedGuideMeta,
  splitGuideTextWithToolLinks,
  type GuideEntry,
} from './src/guides/guideContent';
import {
  LOCALES,
  OG_LOCALES,
  buildHreflangAlternates,
  isRouteIndexable,
  localizePath,
  registerLocaleSeo,
  resolveLocalizedSeo,
  type AlternateLink,
  type Locale,
} from './src/i18n/seo';
import {en} from './src/i18n/en';
import {hi, hiSeo} from './src/i18n/hi';
import {mr, mrSeo} from './src/i18n/mr';
import {buildHomeJsonLd, buildStaticPageJsonLd} from './src/lib/homeSeo';
import {
  buildHubJsonLd,
  getHubContent,
  getLocalizedToolSummary,
  isHubPath,
} from './src/lib/hubSeo';
import {
  renderHubBodyHtml,
  renderLocalizedAboutBodyHtml,
  renderLocalizedHomeBodyHtml,
  renderLocalizedHomeHeroHtml,
  renderLocalizedPrivacyBodyHtml,
  renderLocalizedSmartDropBodyHtml,
} from './src/lib/staticPagePrerender';

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

interface PrerenderRoute {
  path: string;
  basePath: string;
  locale: Locale;
  heading: string;
  seoTitle: string;
  seoDescription: string;
  staticDescription: string;
  alternates: AlternateLink[];
  noindex: boolean;
  guide?: ToolGuideContent;
  relatedTools?: ToolRouteMeta[];
  jsonLd?: Array<Record<string, unknown>>;
  bodyHtml?: string;
}

function renderPrerenderNavbar(locale: Locale): string {
  const dict = locale === 'hi' ? hi : locale === 'mr' ? mr : en;
  const navItems: Array<{ label: string; path: string }> = [
    { label: dict['nav.home'] ?? en['nav.home'], path: '/' },
    { label: dict['nav.pdf'] ?? en['nav.pdf'], path: '/pdf' },
    { label: dict['nav.image'] ?? en['nav.image'], path: '/image' },
    { label: dict['nav.convert'] ?? en['nav.convert'], path: '/convert' },
    { label: dict['nav.qr'] ?? en['nav.qr'], path: '/qr' },
    { label: dict['nav.private'] ?? en['nav.private'], path: '/private' },
    { label: dict['nav.more'] ?? en['nav.more'], path: '/utilities' },
  ];
  const ariaLabel = dict['nav.ariaLabel'] ?? en['nav.ariaLabel'];
  const linksHtml = navItems
    .map(
      (item) =>
        `<a href="${escapeHtml(localizePath(item.path, locale))}" class="prerender-nav-link">${escapeHtml(item.label)}</a>`
    )
    .join('');
  return `<header class="prerender-header"><div class="prerender-header-inner"><a href="${escapeHtml(localizePath('/', locale))}" class="prerender-brand"><img src="/favicon.ico" alt="" width="24" height="24" class="prerender-brand-icon" /><span>Private Toolkit</span></a><nav aria-label="${escapeHtml(ariaLabel)}" class="prerender-nav">${linksHtml}</nav></div></header>`;
}

function renderGuidesIndexHtml(locale: Locale = 'en'): string {
  const ordered =
    locale === 'en'
      ? GUIDE_ENTRIES
      : [
          ...GUIDE_ENTRIES.filter((entry) => Boolean(locale === 'hi' ? entry.hi : entry.mr)),
          ...GUIDE_ENTRIES.filter((entry) => !Boolean(locale === 'hi' ? entry.hi : entry.mr)),
        ];
  const items = ordered
    .map((rawEntry) => {
      const hasLocalized =
        locale === 'en' || Boolean(locale === 'hi' ? rawEntry.hi : rawEntry.mr);
      const entry = getLocalizedGuideMeta(rawEntry, locale);
      const href = hasLocalized ? localizePath(entry.path, locale) : entry.path;
      return `<li><a href="${escapeHtml(href)}" class="prerender-guide-card"><span class="prerender-guide-card-title">${escapeHtml(entry.title)}</span><span class="prerender-guide-card-summary">${escapeHtml(entry.summary)}</span></a></li>`;
    })
    .join('');
  const dict = locale === 'hi' ? hi : locale === 'mr' ? mr : en;
  const navLabel = dict['footer.guides'] ?? en['footer.guides'];
  return `<nav aria-label="${escapeHtml(navLabel)}"><ul class="prerender-guides-grid">${items}</ul></nav>`;
}

function renderLinkedGuideText(text: string, locale: Locale = 'en'): string {
  return splitGuideTextWithToolLinks(text, locale)
    .map((segment) =>
      segment.href
        ? `<a href="${escapeHtml(localizePath(segment.href, locale))}" class="prerender-article-link">${escapeHtml(segment.text)}</a>`
        : escapeHtml(segment.text)
    )
    .join('');
}

function renderGuideArticleHtml(entry: GuideEntry, locale: Locale = 'en'): string {
  const sectionsHtml = entry.sections
    .map((section) => {
      const heading = section.heading
        ? `<h2 class="prerender-article-h2">${escapeHtml(section.heading)}</h2>`
        : '';
      const paragraphs = section.paragraphs
        .map((p) => `<p class="prerender-article-p">${renderLinkedGuideText(p, locale)}</p>`)
        .join('');
      const bullets =
        section.bullets && section.bullets.length > 0
          ? `<ul class="prerender-article-ul">${section.bullets.map((b) => `<li>${renderLinkedGuideText(b, locale)}</li>`).join('')}</ul>`
          : '';
      return `<section class="prerender-article-section">${heading}${paragraphs}${bullets}</section>`;
    })
    .join('');

  const secondaryHtml =
    entry.secondaryLinks && entry.secondaryLinks.length > 0
      ? `<ul class="prerender-article-ul">${entry.secondaryLinks
          .map(
            (link) =>
              `<li><a href="${escapeHtml(localizePath(link.path, locale))}" class="prerender-article-link">${escapeHtml(link.label)}</a></li>`
          )
          .join('')}</ul>`
      : '';

  const allGuidesLabel =
    locale === 'hi' ? 'सभी गाइड्स' : locale === 'mr' ? 'सर्व गाइड्स' : 'All guides';

  return `<div class="prerender-article-body">${sectionsHtml}<p class="prerender-article-p"><a href="${escapeHtml(localizePath(entry.toolPath, locale))}" class="prerender-article-link">${escapeHtml(entry.toolLabel)}</a></p>${secondaryHtml}<p class="prerender-article-p"><a href="${escapeHtml(localizePath(GUIDES_INDEX_PATH, locale))}" class="prerender-article-link">${escapeHtml(allGuidesLabel)}</a></p></div>`;
}

function renderToolGuideHtml(guide?: ToolGuideContent, locale: Locale = 'en'): string {
  if (!guide) {
    return '';
  }
  const isHindi = locale === 'hi' && Boolean(guide.hi);
  const isMarathi = locale === 'mr' && Boolean(guide.mr);
  const localized = isHindi && guide.hi ? guide.hi : isMarathi && guide.mr ? guide.mr : guide;
  const ariaLabel = isHindi
    ? 'टूल गाइड और प्राइवेसी जानकारी'
    : isMarathi
      ? 'टूल गाइड आणि प्रायव्हसी माहिती'
      : 'Tool guide and privacy details';
  const howItWorksHeading = isHindi
    ? 'कैसे काम करता है'
    : isMarathi
      ? 'कसं चालतं'
      : 'How it works';
  const whyPrivateHeading = isHindi
    ? 'यह प्राइवेट क्यों है'
    : isMarathi
      ? 'हे प्रायव्हेट का आहे'
      : "Why it's private";
  const faqHeading = isHindi
    ? 'अक्सर पूछे जाने वाले सवाल'
    : isMarathi
      ? 'नेहमी विचारले जाणारे प्रश्न'
      : 'Frequently asked questions';

  const stepsHtml = localized.steps.map((step) => `<li>${escapeHtml(step)}</li>`).join('');
  const privacyHtml = localized.privacyLines.map((line) => `<p>${escapeHtml(line)}</p>`).join('');
  const faqsHtml = localized.faqs
    .map(
      (faq) =>
        `<div><dt class="prerender-faq-q">${escapeHtml(faq.question)}</dt><dd class="prerender-faq-a">${escapeHtml(faq.answer)}</dd></div>`
    )
    .join('');

  return `<aside aria-label="${escapeHtml(ariaLabel)}" class="prerender-tool-aside"><div class="prerender-card prerender-card-divided"><section class="prerender-card-section"><h2 class="prerender-section-heading">${escapeHtml(howItWorksHeading)}</h2><ol class="prerender-steps">${stepsHtml}</ol></section><section class="prerender-card-section"><h2 class="prerender-section-heading">${escapeHtml(whyPrivateHeading)}</h2><div class="prerender-copy-stack">${privacyHtml}</div></section><section class="prerender-card-section"><h2 class="prerender-section-heading">${escapeHtml(faqHeading)}</h2><dl class="prerender-faq-list">${faqsHtml}</dl></section></div></aside>`;
}

function renderRelatedToolsHtml(
  tools?: ToolRouteMeta[],
  locale: Locale = 'en',
  useLocalizedHeading = false
): string {
  if (!tools || tools.length === 0) {
    return '';
  }
  const isLocalizedDevanagari = useLocalizedHeading && (locale === 'hi' || locale === 'mr');
  const dict = locale === 'hi' ? hi : locale === 'mr' ? mr : en;
  const heading = isLocalizedDevanagari
    ? (dict['relatedTools.heading'] ?? en['relatedTools.heading'])
    : en['relatedTools.heading'];
  const itemsHtml = tools
    .map((tool) => {
      const href = isLocalizedDevanagari ? localizePath(tool.path, locale) : tool.path;
      const summary = getLocalizedToolSummary(tool, isLocalizedDevanagari ? locale : 'en');
      return `<li><a href="${escapeHtml(href)}" class="prerender-related-card"><span class="prerender-related-title">${escapeHtml(summary.title)}</span><span class="prerender-related-desc">${escapeHtml(summary.description)}</span></a></li>`;
    })
    .join('');
  return `<nav aria-label="${escapeHtml(heading)}" class="prerender-tool-aside"><div class="prerender-card prerender-card-padded"><h2 class="prerender-section-heading">${escapeHtml(heading)}</h2><ul class="prerender-related-grid">${itemsHtml}</ul></div></nav>`;
}

function renderJsonLdScripts(items?: Array<Record<string, unknown>>): string {
  if (!items || items.length === 0) {
    return '';
  }
  return items
    .map(
      (item) =>
        `<script type="application/ld+json" data-seo-jsonld="true">${JSON.stringify(item).replace(/</g, '\\u003c')}</script>`
    )
    .join('\n');
}

function renderHreflangLinks(alternates: AlternateLink[]): string {
  return alternates
    .map(
      (alt) =>
        `<link rel="alternate" hreflang="${escapeHtml(alt.hreflang)}" href="${escapeHtml(alt.href)}" data-seo-hreflang="true" />`
    )
    .join('\n');
}

function renderMainContent(route: PrerenderRoute): string {
  const extraBodyHtml = route.bodyHtml ?? '';
  const heading = escapeHtml(route.heading);
  const desc = escapeHtml(route.staticDescription);

  if (route.basePath === '/') {
    const dict = route.locale === 'hi' ? hi : route.locale === 'mr' ? mr : en;
    return `<main class="prerender-container">${renderLocalizedHomeHeroHtml(route.locale, dict)}${extraBodyHtml}</main>`;
  }

  if (route.guide || (route.relatedTools && route.relatedTools.length > 0)) {
    const isLocalizedTranslated =
      (route.locale === 'hi' && Boolean(route.guide?.hi)) ||
      (route.locale === 'mr' && Boolean(route.guide?.mr));
    const guideHtml = renderToolGuideHtml(route.guide, route.locale);
    const relatedHtml = renderRelatedToolsHtml(
      route.relatedTools,
      route.locale,
      isLocalizedTranslated
    );
    return `<main><section class="prerender-tool-main"><header><h1 class="prerender-page-title">${heading}</h1><p class="prerender-page-desc">${desc}</p></header>${extraBodyHtml}</section>${guideHtml}${relatedHtml}</main>`;
  }

  if (route.basePath === GUIDES_INDEX_PATH) {
    return `<main><article class="prerender-article prerender-article--wide"><header class="prerender-article-header"><h1 class="prerender-article-title">${heading}</h1><p class="prerender-article-summary">${desc}</p></header>${extraBodyHtml}</article></main>`;
  }

  if (route.basePath.startsWith(`${GUIDES_INDEX_PATH}/`)) {
    return `<main><article class="prerender-article"><header class="prerender-article-header"><h1 class="prerender-article-title">${heading}</h1><p class="prerender-article-summary">${desc}</p></header>${extraBodyHtml}</article></main>`;
  }

  return `<main class="prerender-container"><header><h1 class="prerender-page-title">${heading}</h1><p class="prerender-page-desc">${desc}</p></header>${extraBodyHtml}</main>`;
}

function renderRouteHtml(templateHtml: string, route: PrerenderRoute): string {
  const cleanPath = route.path === '/' ? '/' : route.path;
  const canonicalUrl = `${SITE_URL}${cleanPath}`;
  const ogImageUrl = `${SITE_URL}/og-image.png`;
  const titleEscaped = escapeHtml(route.seoTitle);
  const descEscaped = escapeHtml(route.seoDescription);
  const urlEscaped = escapeHtml(canonicalUrl);
  const ogImageEscaped = escapeHtml(ogImageUrl);
  const ogLocaleEscaped = escapeHtml(OG_LOCALES[route.locale]);
  const jsonLdScripts = renderJsonLdScripts(route.jsonLd);
  const hreflangTags = renderHreflangLinks(route.alternates);
  const navbarHtml = renderPrerenderNavbar(route.locale);
  const mainHtml = renderMainContent(route);
  const rootMarkup = `<div id="root"><div class="prerender-shell">${navbarHtml}${mainHtml}</div></div>`;

  let html = templateHtml
    .replace(/<html\s+lang="[^"]*"/, `<html lang="${escapeHtml(route.locale)}"`)
    .replace(/<title>[\s\S]*?<\/title>/, `<title>${titleEscaped}</title>`)
    .replace(
      /<meta\s+name="description"\s+content="[^"]*"\s*\/?>/s,
      `<meta name="description" content="${descEscaped}" />`
    )
    .replace(
      /<meta\s+property="og:title"\s+content="[^"]*"\s*\/?>/s,
      `<meta property="og:title" content="${titleEscaped}" />`
    )
    .replace(
      /<meta\s+property="og:description"\s+content="[^"]*"\s*\/?>/s,
      `<meta property="og:description" content="${descEscaped}" />`
    )
    .replace(
      /<meta\s+property="og:url"\s+content="[^"]*"\s*\/?>/s,
      `<meta property="og:url" content="${urlEscaped}" />`
    )
    .replace(
      /<meta\s+property="og:image"\s+content="[^"]*"\s*\/?>/s,
      `<meta property="og:image" content="${ogImageEscaped}" />`
    )
    .replace(
      /<link\s+rel="canonical"\s+href="[^"]*"\s*\/?>/s,
      `<link rel="canonical" href="${urlEscaped}" />`
    )
    .replace(
      /<meta\s+name="twitter:title"\s+content="[^"]*"\s*\/?>/s,
      `<meta name="twitter:title" content="${titleEscaped}" />`
    )
    .replace(
      /<meta\s+name="twitter:description"\s+content="[^"]*"\s*\/?>/s,
      `<meta name="twitter:description" content="${descEscaped}" />`
    )
    .replace(
      /<meta\s+name="twitter:image"\s+content="[^"]*"\s*\/?>/s,
      `<meta name="twitter:image" content="${ogImageEscaped}" />`
    )
    .replace(/<div id="root"><\/div>/, rootMarkup);

  const headAdditions = [
    route.noindex ? '<meta name="robots" content="noindex" />' : '',
    `<meta property="og:locale" content="${ogLocaleEscaped}" />`,
    hreflangTags,
    jsonLdScripts,
  ]
    .filter(Boolean)
    .join('\n');

  if (headAdditions) {
    html = html.replace('</head>', `${headAdditions}\n</head>`);
  }

  return html;
}

function collectHashableDistFiles(dir: string, root: string): string[] {
  const results: string[] = [];
  for (const entry of fs.readdirSync(dir, {withFileTypes: true})) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      results.push(...collectHashableDistFiles(full, root));
      continue;
    }
    const rel = path.relative(root, full).split(path.sep).join('/');
    if (
      rel === 'sw.js' ||
      rel === '_headers' ||
      rel === 'google13220ef8171582fa.html' ||
      rel.endsWith('.map') ||
      rel.startsWith('models/') ||
      rel.startsWith('ort/') ||
      rel.startsWith('heif/') ||
      rel.startsWith('assets/aistudio/')
    ) {
      continue;
    }
    results.push(rel);
  }
  return results;
}

function collectMainShellUrls(distDir: string): string[] {
  const urls = new Set<string>(['/', '/index.html']);
  const indexHtmlPath = path.join(distDir, 'index.html');

  if (fs.existsSync(indexHtmlPath)) {
    const html = fs.readFileSync(indexHtmlPath, 'utf8');
    // Collect entry scripts, stylesheets, modulepreloads, manifest, and icons referenced by index.html
    const attrRegex = /\b(?:src|href)="(\/[^"]+)"/g;
    let match: RegExpExecArray | null;
    while ((match = attrRegex.exec(html)) !== null) {
      const candidate = match[1];
      const diskPath = path.join(distDir, candidate.replace(/^\/+/, ''));
      if (fs.existsSync(diskPath) && fs.statSync(diskPath).isFile()) {
        urls.add(candidate);
      }
    }
  }

  for (const iconPath of [
    '/manifest.json',
    '/favicon.ico',
    '/icon.svg',
    '/apple-touch-icon.png',
    '/pwa-192x192.png',
    '/pwa-512x512.png',
    '/pwa-maskable-512x512.png',
  ]) {
    const diskPath = path.join(distDir, iconPath.replace(/^\/+/, ''));
    if (fs.existsSync(diskPath) && fs.statSync(diskPath).isFile()) {
      urls.add(iconPath);
    }
  }

  return Array.from(urls).sort();
}

function computeDistContentHash(distDir: string): string {
  const hasher = crypto.createHash('sha256');
  const files = collectHashableDistFiles(distDir, distDir).sort();
  for (const rel of files) {
    hasher.update(rel);
    hasher.update('\0');
    hasher.update(fs.readFileSync(path.join(distDir, rel)));
    hasher.update('\0');
  }
  return hasher.digest('hex').slice(0, 10);
}

export default defineConfig(() => {
  return {
    plugins: [
      react(),
      tailwindcss(),
      // Copies only src/assets files actually referenced in the built output
      // (so internal design mockups or unused images are never published in dist/).
      {
        name: 'copy-unbundled-src-assets',
        apply: 'build',
        closeBundle(error?: Error): void {
          if (error) {
            return;
          }
          const distDir = path.resolve(__dirname, 'dist');
          const srcAssets = path.resolve(__dirname, 'src/assets');
          if (!fs.existsSync(distDir) || !fs.existsSync(srcAssets)) {
            return;
          }

          const referencedUrls = new Set<string>();
          const scanForRefs = (dir: string) => {
            for (const entry of fs.readdirSync(dir, {withFileTypes: true})) {
              const full = path.join(dir, entry.name);
              if (entry.isDirectory()) {
                scanForRefs(full);
                continue;
              }
              if (!/\.(?:html|js|css|json)$/i.test(entry.name)) {
                continue;
              }
              const content = fs.readFileSync(full, 'utf8');
              const matches = content.match(/\/src\/assets\/[A-Za-z0-9._/-]+/g);
              if (matches) {
                for (const m of matches) {
                  referencedUrls.add(m);
                }
              }
            }
          };
          scanForRefs(distDir);

          if (referencedUrls.size === 0) {
            return;
          }

          const copyUsedFiles = (dir: string) => {
            for (const entry of fs.readdirSync(dir, {withFileTypes: true})) {
              const full = path.join(dir, entry.name);
              if (entry.isDirectory()) {
                copyUsedFiles(full);
                continue;
              }
              const rel = path.relative(srcAssets, full).split(path.sep).join('/');
              if (referencedUrls.has(`/src/assets/${rel}`)) {
                const target = path.join(distDir, 'src/assets', rel);
                fs.mkdirSync(path.dirname(target), {recursive: true});
                fs.copyFileSync(full, target);
              }
            }
          };
          copyUsedFiles(srcAssets);
        },
      },
      // Prerenders per-route index.html snapshots and sitemap.xml before SW precache runs.
      {
        name: 'prerender-routes',
        apply: 'build',
        closeBundle(error?: Error): void {
          if (error) {
            return;
          }
          const distDir = path.resolve(__dirname, 'dist');
          const indexHtmlPath = path.join(distDir, 'index.html');
          if (!fs.existsSync(distDir) || !fs.existsSync(indexHtmlPath)) {
            return;
          }
          const templateHtml = fs.readFileSync(indexHtmlPath, 'utf8');

          const baseRoutes = [
            ...STATIC_PAGE_SEO.map((page) =>
              page.path === GUIDES_INDEX_PATH
                ? {
                    ...page,
                    bodyHtml: renderGuidesIndexHtml(),
                    jsonLd: [buildGuidesIndexBreadcrumbJsonLd(SITE_URL)],
                  }
                : page
            ),
            ...GUIDE_ENTRIES.map((entry) => ({
              path: entry.path,
              heading: entry.title,
              seoTitle: entry.seoTitle,
              seoDescription: entry.seoDescription,
              staticDescription: entry.summary,
              guideEntry: entry,
              bodyHtml: renderGuideArticleHtml(entry, 'en'),
              jsonLd: [
                buildGuideArticleJsonLd(SITE_URL, entry),
                buildGuideBreadcrumbJsonLd(SITE_URL, entry),
              ],
            })),
            ...TOOL_ROUTE_META.map((tool) => ({
              path: tool.path,
              heading: tool.title,
              seoTitle: tool.seoTitle,
              seoDescription: tool.seoDescription,
              staticDescription: tool.staticDescription,
              toolMeta: tool,
              hi: tool.hi,
              mr: tool.mr,
              guide: PDF_TOOL_CONTENT[tool.path] ?? IMAGE_TOOL_CONTENT[tool.path],
              relatedTools: getRelatedTools(tool, 4),
              jsonLd: [buildToolWebAppJsonLd(tool), buildToolBreadcrumbJsonLd(tool, 'en')],
            })),
          ];

          registerLocaleSeo('hi', hiSeo);
          registerLocaleSeo('mr', mrSeo);

          const routes: PrerenderRoute[] = baseRoutes.flatMap((base) => {
            const hreflangAlternates = buildHreflangAlternates(SITE_URL, base.path);
            return LOCALES.map((locale) => {
              const indexable = isRouteIndexable(base.path, locale);
              const { title, description } = resolveLocalizedSeo(
                base.path,
                locale,
                base.seoTitle,
                base.seoDescription
              );
              const localizedOverride =
                locale === 'hi' && 'hi' in base
                  ? base.hi
                  : locale === 'mr' && 'mr' in base
                    ? base.mr
                    : undefined;
              const dict = locale === 'hi' ? hi : locale === 'mr' ? mr : undefined;
              const staticLocalized =
                dict && (locale === 'hi' || locale === 'mr')
                  ? base.path === '/'
                    ? {
                        heading: dict['home.hero.title'] ?? base.heading,
                        staticDescription: dict['home.hero.subtitle'] ?? base.staticDescription,
                        bodyHtml: renderLocalizedHomeBodyHtml(locale, dict),
                        jsonLd: buildHomeJsonLd(SITE_URL),
                      }
                    : base.path === '/about'
                      ? {
                          heading: dict['about.title'] ?? base.heading,
                          staticDescription: dict['about.intro'] ?? base.staticDescription,
                          bodyHtml: renderLocalizedAboutBodyHtml(dict),
                        }
                      : base.path === '/privacy'
                        ? {
                            heading: dict['privacy.title'] ?? base.heading,
                            staticDescription: dict['privacy.intro'] ?? base.staticDescription,
                            bodyHtml: renderLocalizedPrivacyBodyHtml(dict),
                          }
                        : base.path === '/smartdrop'
                          ? {
                              heading: dict['smartDrop.page.heading'] ?? base.heading,
                              staticDescription: dict['smartDrop.page.staticDesc'] ?? base.staticDescription,
                              bodyHtml: renderLocalizedSmartDropBodyHtml(locale, dict),
                            }
                          : undefined
                  : undefined;
              const hubLocalized = isHubPath(base.path)
                ? (() => {
                    const hub = getHubContent(base.path, locale);
                    return {
                      heading: hub.heading,
                      staticDescription: hub.intro,
                      bodyHtml: renderHubBodyHtml(base.path, locale),
                      jsonLd: buildHubJsonLd(SITE_URL, base.path, locale),
                    };
                  })()
                : undefined;
              const guideLocalized =
                base.path === GUIDES_INDEX_PATH && locale !== 'en'
                  ? {
                      heading: 'गाइड्स',
                      staticDescription:
                        locale === 'hi'
                          ? 'अपने browser में PDF और फ़ोटो पर सुरक्षित काम करने के आसान और ईमानदार गाइड।'
                          : 'तुमच्या browser मध्ये PDF आणि फोटोवर सुरक्षित काम करण्याचे सोपे आणि खरे गाइड.',
                      bodyHtml: renderGuidesIndexHtml(locale),
                      jsonLd: [buildGuidesIndexBreadcrumbJsonLd(SITE_URL, locale)],
                    }
                  : 'guideEntry' in base && base.guideEntry && locale !== 'en'
                    ? (() => {
                        const rawEntry = base.guideEntry as GuideEntry;
                        const hasLocalized = Boolean(
                          locale === 'hi' ? rawEntry.hi : rawEntry.mr
                        );
                        if (!hasLocalized) {
                          return undefined;
                        }
                        const localizedEntry = getLocalizedGuideEntry(rawEntry, locale);
                        const localizedGuidePath = localizePath(rawEntry.path, locale) as `/guides/${string}`;
                        const jsonLdGuide = { ...localizedEntry, path: localizedGuidePath };
                        return {
                          heading: localizedEntry.title,
                          staticDescription: localizedEntry.summary,
                          bodyHtml: renderGuideArticleHtml(localizedEntry, locale),
                          jsonLd: [
                            buildGuideArticleJsonLd(SITE_URL, jsonLdGuide),
                            buildGuideBreadcrumbJsonLd(SITE_URL, jsonLdGuide, locale),
                          ],
                        };
                      })()
                    : undefined;
              const toolLocalizedJsonLd =
                locale !== 'en' && 'toolMeta' in base && base.toolMeta
                  ? [
                      buildToolWebAppJsonLd(base.toolMeta as ToolRouteMeta),
                      buildToolBreadcrumbJsonLd(base.toolMeta as ToolRouteMeta, locale),
                    ]
                  : undefined;
              const staticPageJsonLd =
                base.path === '/privacy' || base.path === '/about'
                  ? [buildStaticPageJsonLd(SITE_URL, base.path, locale, title, description)]
                  : undefined;
              return {
                ...base,
                basePath: base.path,
                path: localizePath(base.path, locale),
                locale,
                heading:
                  guideLocalized?.heading ??
                  hubLocalized?.heading ??
                  staticLocalized?.heading ??
                  (localizedOverride ? localizedOverride.heading : base.heading),
                staticDescription:
                  guideLocalized?.staticDescription ??
                  hubLocalized?.staticDescription ??
                  staticLocalized?.staticDescription ??
                  (localizedOverride ? localizedOverride.staticDescription : base.staticDescription),
                seoTitle: title,
                seoDescription: description,
                noindex: !indexable,
                alternates: indexable ? hreflangAlternates : [],
                ...(base.path === '/' && locale === 'en'
                  ? {
                      heading: en['home.hero.title'],
                      staticDescription: en['home.hero.subtitle'],
                      bodyHtml: renderLocalizedHomeBodyHtml('en', en),
                      jsonLd: buildHomeJsonLd(SITE_URL),
                    }
                  : base.path === '/about' && locale === 'en'
                    ? {
                        heading: en['about.title'],
                        staticDescription: en['about.intro'],
                        bodyHtml: renderLocalizedAboutBodyHtml(en),
                      }
                    : base.path === '/privacy' && locale === 'en'
                      ? {
                          heading: en['privacy.title'],
                          staticDescription: en['privacy.intro'],
                          bodyHtml: renderLocalizedPrivacyBodyHtml(en),
                        }
                      : base.path === '/smartdrop' && locale === 'en'
                        ? {
                            heading: en['smartDrop.page.heading'],
                            staticDescription: en['smartDrop.page.staticDesc'],
                            bodyHtml: renderLocalizedSmartDropBodyHtml('en', en),
                          }
                        : {}),
                ...(hubLocalized
                  ? {
                      bodyHtml: hubLocalized.bodyHtml,
                      jsonLd: hubLocalized.jsonLd,
                    }
                  : {}),
                ...(staticLocalized
                  ? {
                      bodyHtml: staticLocalized.bodyHtml,
                      ...(staticLocalized.jsonLd ? { jsonLd: staticLocalized.jsonLd } : {}),
                    }
                  : {}),
                ...(guideLocalized
                  ? {
                      bodyHtml: guideLocalized.bodyHtml,
                      ...('jsonLd' in guideLocalized && guideLocalized.jsonLd
                        ? { jsonLd: guideLocalized.jsonLd }
                        : {}),
                    }
                  : {}),
                ...(toolLocalizedJsonLd ? { jsonLd: toolLocalizedJsonLd } : {}),
                ...(staticPageJsonLd ? { jsonLd: staticPageJsonLd } : {}),
              };
            });
          });

          for (const route of routes) {
            const html = renderRouteHtml(templateHtml, route);
            const targetPath =
              route.path === '/'
                ? indexHtmlPath
                : path.join(distDir, route.path.replace(/^\/+/, ''), 'index.html');
            fs.mkdirSync(path.dirname(targetPath), {recursive: true});
            fs.writeFileSync(targetPath, html, 'utf8');
          }

          const buildDate = new Date().toISOString().slice(0, 10);
          const urlEntries = routes
            .filter((route) => !route.noindex)
            .map((route) => {
              const loc = `${SITE_URL}${route.path === '/' ? '/' : route.path}`;
              const xhtmlLinks = route.alternates
                .map(
                  (alt) =>
                    `    <xhtml:link rel="alternate" hreflang="${escapeHtml(alt.hreflang)}" href="${escapeHtml(alt.href)}" />`
                )
                .join('\n');
              return xhtmlLinks
                ? `  <url>\n    <loc>${escapeHtml(loc)}</loc>\n    <lastmod>${buildDate}</lastmod>\n${xhtmlLinks}\n  </url>`
                : `  <url>\n    <loc>${escapeHtml(loc)}</loc>\n    <lastmod>${buildDate}</lastmod>\n  </url>`;
            })
            .join('\n');
          const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urlEntries}\n</urlset>\n`;
          fs.writeFileSync(path.join(distDir, 'sitemap.xml'), sitemapXml, 'utf8');

          const robotsTxt = `User-agent: *\nAllow: /\n\nSitemap: ${SITE_URL}/sitemap.xml\n`;
          fs.writeFileSync(path.join(distDir, 'robots.txt'), robotsTxt, 'utf8');
        },
      },
      // Injects main app shell URLs and a content-based cache version hash into dist/sw.js.
      {
        name: 'generate-sw-precache',
        apply: 'build',
        closeBundle(error?: Error): void {
          if (error) {
            return;
          }
          const distDir = path.resolve(__dirname, 'dist');
          const swPath = path.join(distDir, 'sw.js');
          if (!fs.existsSync(distDir) || !fs.existsSync(swPath)) {
            return;
          }
          const urls = collectMainShellUrls(distDir);
          const hash = computeDistContentHash(distDir);
          let swContent = fs.readFileSync(swPath, 'utf8');
          swContent = swContent.replace(
            /const CACHE_NAME = '[^']*';/,
            `const CACHE_NAME = 'private-toolkit-${hash}';`
          );
          swContent = swContent.replace(
            /const PRECACHE_URLS = \[[\s\S]*?\];/,
            `const PRECACHE_URLS = ${JSON.stringify(urls, null, 2)};`
          );
          fs.writeFileSync(swPath, swContent, 'utf8');
        },
      },
      // In dev mode, replace /sw.js with a self-unregistering cleanup worker so any
      // previously registered SW stops serving stale cache-first Vite modules.
      {
        name: 'dev-sw-cleanup',
        apply: 'serve',
        configureServer(server) {
          server.middlewares.use('/sw.js', (_req, res) => {
            res.setHeader('Content-Type', 'application/javascript; charset=utf-8');
            res.setHeader('Cache-Control', 'no-store, no-cache, must-revalidate');
            res.end(`
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k.startsWith('private-toolkit-')).map((k) => caches.delete(k))))
      .then(() => self.registration.unregister())
      .then(() => self.clients.matchAll({ type: 'window' }))
      .then((clients) => Promise.all(clients.map((c) => c.navigate(c.url).catch(() => undefined))))
  );
});
`);
          });
        },
      },
      // Dev-only security headers so the preview iframe, Vite inline scripts,
      // and dev websockets run normally while public/_headers stays strict for production.
      {
        name: 'dev-security-headers',
        apply: 'serve',
        configureServer(server) {
          server.middlewares.use((_req, res, next) => {
            res.setHeader(
              'Content-Security-Policy',
              "default-src 'self'; script-src 'self' 'unsafe-inline' 'unsafe-eval' 'wasm-unsafe-eval'; style-src 'self' 'unsafe-inline'; img-src 'self' blob: data:; font-src 'self' data:; worker-src 'self' blob:; connect-src 'self' ws: wss:; object-src 'none'; base-uri 'self'; form-action 'self'; frame-ancestors *"
            );
            res.setHeader('X-Content-Type-Options', 'nosniff');
            res.setHeader('Referrer-Policy', 'no-referrer');
            next();
          });
        },
      },
    ],
    // Pre-bundle React and all lazy-loaded dependencies at boot so lazy discovery
    // with HMR disabled cannot split React across mismatched .vite/deps hashes.
    optimizeDeps: {
      include: [
        'react',
        'react/jsx-runtime',
        'react/jsx-dev-runtime',
        'react-dom',
        'react-dom/client',
        'lucide-react',
        'pdf-lib',
        'pdfjs-dist',
        'jszip',
        'tesseract.js',
        'mammoth',
        'docx',
        'qrcode',
      ],
    },
    resolve: {
      dedupe: ['react', 'react-dom'],
      alias: [
        { find: '@', replacement: path.resolve(__dirname, '.') },
        // Use the external-wasm build so Vite does not emit the unused 25.6 MB
        // ort-wasm-simd-threaded.asyncify.wasm; background removal loads from /ort/.
        {
          find: /^onnxruntime-web\/webgpu$/,
          replacement: path.resolve(
            __dirname,
            'node_modules/onnxruntime-web/dist/ort.webgpu.min.mjs'
          ),
        },
      ],
    },
    build: {
      rollupOptions: {
        output: {
          manualChunks(id) {
            if (
              id.includes('node_modules/react/') ||
              id.includes('node_modules/react-dom/') ||
              id.includes('node_modules/scheduler/')
            ) {
              return 'vendor-react';
            }
            return undefined;
          },
        },
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify—file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
