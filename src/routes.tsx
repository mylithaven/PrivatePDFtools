import { useCallback, useEffect, useState, type ComponentType, type LazyExoticComponent, type MouseEvent } from 'react';
import type { NavItemId } from './components/Navbar';
import { lazyWithReload } from './lib/chunkReload';
import { buildHomeJsonLd, buildStaticPageJsonLd } from './lib/homeSeo';
import { buildHubJsonLd, isHubPath } from './lib/hubSeo';
import { type UseSeoOptions } from './lib/seo';
import {
  SITE_URL,
  STATIC_PAGE_SEO,
  TOOL_ROUTE_META,
  buildToolBreadcrumbJsonLd,
  buildToolWebAppJsonLd,
  type ToolRouteMeta,
} from './routeMeta';
import { GUIDES_INDEX_PATH } from './guides/meta/paths';
import type { GuideMeta } from './guides/types';
import {
  OG_LOCALES,
  buildHreflangAlternates,
  isRouteIndexable,
  localizePath,
  resolveLocalizedSeo,
  stripLocalePrefix,
  type Locale,
} from './i18n/seo';

export function isModifiedLinkClick(e: MouseEvent<HTMLAnchorElement>): boolean {
  return e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0;
}

export interface ToolRouteProps {
  onBack: () => void;
  onNavigate?: (path: string) => void;
}

export interface ToolRoute extends ToolRouteMeta {
  component: LazyExoticComponent<ComponentType<ToolRouteProps>>;
}

const TOOL_COMPONENTS: Record<string, LazyExoticComponent<ComponentType<ToolRouteProps>>> = {
  '/pdf/merge': lazyWithReload(() => import('./features/pdf/MergePdfTool')),
  '/pdf/split': lazyWithReload(() => import('./features/pdf/SplitPdfTool')),
  '/pdf/extract': lazyWithReload(() => import('./features/pdf/ExtractPagesTool')),
  '/pdf/rotate': lazyWithReload(() => import('./features/pdf/RotatePdfTool')),
  '/pdf/delete-pages': lazyWithReload(() => import('./features/pdf/DeletePdfPagesTool')),
  '/pdf/reorder': lazyWithReload(() => import('./features/pdf/ReorderPdfPagesTool')),
  '/pdf/duplicate-pages': lazyWithReload(() => import('./features/pdf/DuplicatePdfPagesTool')),
  '/pdf/reverse': lazyWithReload(() => import('./features/pdf/ReversePdfPagesTool')),
  '/pdf/editor': lazyWithReload(() => import('./features/pdf/PageEditorTool')),
  '/pdf/page-tools': lazyWithReload(() => import('./features/pdf/PageToolsTool')),
  '/pdf/crop': lazyWithReload(() => import('./features/pdf/CropPdfTool')),
  '/pdf/images-to-pdf': lazyWithReload(() => import('./features/pdf/ImagesToPdfTool')),
  '/pdf/to-images': lazyWithReload(() => import('./features/pdf/PdfToImagesTool')),
  '/pdf/metadata': lazyWithReload(() => import('./features/pdf/PdfMetadataTool')),
  '/pdf/watermark': lazyWithReload(() => import('./features/pdf/WatermarkPageNumbersTool')),
  '/pdf/sign': lazyWithReload(() => import('./features/pdf/SignPdfTool')),
  '/pdf/redact': lazyWithReload(() => import('./features/pdf/RedactPdfTool')),
  '/pdf/lock': lazyWithReload(() => import('./features/pdf/LockPdfTool')),
  '/pdf/unlock': lazyWithReload(() => import('./features/pdf/UnlockPdfTool')),
  '/pdf/text-to-pdf': lazyWithReload(() => import('./features/pdf/TextToPdfTool')),
  '/pdf/to-text': lazyWithReload(() => import('./features/pdf/PdfToTextTool')),
  '/pdf/compress': lazyWithReload(() => import('./features/pdf/CompressPdfTool')),
  '/pdf/ocr': lazyWithReload(() => import('./features/pdf/ScannedPdfToTextTool')),
  '/pdf/hindi-ocr': lazyWithReload(() => import('./features/pdf/HindiPdfOcrTool')),
  '/pdf/marathi-ocr': lazyWithReload(() => import('./features/pdf/MarathiPdfOcrTool')),
  '/pdf/compare': lazyWithReload(() => import('./features/pdf/ComparePdfsTool')),
  '/pdf/bookmarks': lazyWithReload(() => import('./features/pdf/PdfBookmarksTool')),
  '/convert/word-to-pdf': lazyWithReload(() => import('./features/convert/WordToPdfTool')),
  '/convert/pdf-to-word': lazyWithReload(() => import('./features/convert/PdfToWordTool')),
  '/convert/markdown-to-pdf': lazyWithReload(() => import('./features/convert/MarkdownToPdfTool')),
  '/image/compress': lazyWithReload(() => import('./features/image/ImageCompressTool')),
  '/image/resize': lazyWithReload(() => import('./features/image/ImageResizeTool')),
  '/image/convert': lazyWithReload(() => import('./features/image/ImageConvertTool')),
  '/image/heic-converter': lazyWithReload(() => import('./features/image/HeicConverterTool')),
  '/image/editor': lazyWithReload(() => import('./features/image/ImageEditorTool')),
  '/image/watermark': lazyWithReload(() => import('./features/image/ImageWatermarkTool')),
  '/image/favicon': lazyWithReload(() => import('./features/image/ImageFaviconTool')),
  '/image/id-card-merger': lazyWithReload(() => import('./features/image/IdCardMergerTool')),
  '/image/passport-photo-sheet': lazyWithReload(() => import('./features/image/PassportPhotoSheetTool')),
  '/image/screenshot-splitter': lazyWithReload(() => import('./features/image/ScreenshotSplitterTool')),
  '/image/remove-background': lazyWithReload(() => import('./features/image/ImageRemoveBgTool')),
  '/image/metadata': lazyWithReload(() => import('./features/image/ImageMetadataTool')),
  '/image/blur': lazyWithReload(() => import('./features/image/ImageBlurTool')),
  '/image/ocr': lazyWithReload(() => import('./features/image/ImageOcrTool')),
  '/image/hindi-ocr': lazyWithReload(() => import('./features/image/ImageHindiOcrTool')),
  '/image/marathi-ocr': lazyWithReload(() => import('./features/image/ImageMarathiOcrTool')),
  '/qr/qr-generator': lazyWithReload(() => import('./features/utilities/QrGeneratorTool')),
  '/qr/upi-qr': lazyWithReload(() => import('./features/utilities/UpiQrTool')),
  '/qr/wifi-qr': lazyWithReload(() => import('./features/utilities/WifiQrTool')),
  '/qr/contact-qr': lazyWithReload(() => import('./features/utilities/ContactQrTool')),
  '/qr/qr-reader': lazyWithReload(() => import('./features/utilities/QrReaderTool')),
  '/qr/barcode-generator': lazyWithReload(() => import('./features/utilities/BarcodeGeneratorTool')),
  '/utilities/zip': lazyWithReload(() => import('./features/utilities/ZipTool')),
  '/utilities/zip-editor': lazyWithReload(() => import('./features/utilities/ZipEditorTool')),
  '/utilities/word-counter': lazyWithReload(() => import('./features/utilities/WordCounterTool')),
  '/utilities/age-calculator': lazyWithReload(() => import('./features/utilities/AgeCalculatorTool')),
  '/utilities/diff-checker': lazyWithReload(() => import('./features/utilities/DiffCheckerTool')),
  '/developer/base64': lazyWithReload(() => import('./features/utilities/Base64Tool')),
  '/developer/json-formatter': lazyWithReload(() => import('./features/utilities/JsonFormatterTool')),
  '/developer/csv-json': lazyWithReload(() => import('./features/utilities/CsvJsonTool')),
  '/developer/jwt-decoder': lazyWithReload(() => import('./features/utilities/JwtDecoderTool')),
  '/developer/uuid-ulid': lazyWithReload(() => import('./features/utilities/UuidUlidTool')),
  '/developer/timestamp-converter': lazyWithReload(() => import('./features/utilities/TimestampConverterTool')),
  '/private/password-generator': lazyWithReload(() => import('./features/private/PasswordGeneratorTool')),
  '/private/sha256': lazyWithReload(() => import('./features/private/Sha256Tool')),
  '/private/clean-url': lazyWithReload(() => import('./features/private/CleanUrlTool')),
  '/private/lock-file': lazyWithReload(() => import('./features/private/LockFileTool')),
  '/private/email-header': lazyWithReload(() => import('./features/private/EmailHeaderTool')),
};

// Register lazy-loaded tool pages in src/routeMeta.ts and TOOL_COMPONENTS above.
export const TOOL_ROUTES: ToolRoute[] = TOOL_ROUTE_META.map((meta) => ({
  ...meta,
  component: TOOL_COMPONENTS[meta.path],
}));

export const PdfToolsPageLazy = lazyWithReload(() => import('./features/pdf/PdfToolsPage'));
export const ConvertToolsPageLazy = lazyWithReload(() => import('./components/ConvertToolsPage'));
export const ImageToolsPageLazy = lazyWithReload(() => import('./features/image/ImageToolsPage'));
export const UtilitiesPageLazy = lazyWithReload(() => import('./components/UtilitiesPage'));
export const MoreToolsPageLazy = lazyWithReload(() => import('./components/MoreToolsPage'));
export const DeveloperToolsPageLazy = lazyWithReload(() => import('./components/DeveloperToolsPage'));
export const PrivacyToolsPageLazy = lazyWithReload(() => import('./components/PrivacyToolsPage'));
export const SmartDropPageLazy = lazyWithReload(() => import('./features/smartdrop/SmartDropPage'));

const LEGACY_ROUTE_ALIASES: Record<string, string> = {
  '/utilities/qr-generator': '/qr/qr-generator',
  '/utilities/qr-code': '/qr/qr-generator',
  '/utilities/qr-reader': '/qr/qr-reader',
  '/utilities/base64': '/developer/base64',
  '/utilities/json-formatter': '/developer/json-formatter',
  '/utilities/csv-json': '/developer/csv-json',
  '/utilities/jwt-decoder': '/developer/jwt-decoder',
  '/utilities/uuid-ulid': '/developer/uuid-ulid',
  '/utilities/timestamp-converter': '/developer/timestamp-converter',
};

function resolveLegacyAlias(normalized: string): string {
  const bare = stripLocalePrefix(normalized);
  const replacement = LEGACY_ROUTE_ALIASES[bare];
  if (!replacement) return normalized;
  if (normalized === bare) return replacement;
  const prefix = normalized.slice(0, normalized.length - bare.length);
  return `${prefix}${replacement}`;
}

export function normalizePath(rawPath: string): string {
  const trimmed = rawPath.replace(/^#/, '').split('?')[0].trim();
  if (!trimmed || trimmed === '/') return '/';
  const withLeadingSlash = trimmed.startsWith('/') ? trimmed : `/${trimmed}`;
  const cleaned = withLeadingSlash.replace(/\/+$/, '') || '/';
  return resolveLegacyAlias(cleaned);
}

function getTargetPathFromHash(hash: string): string | null {
  const trimmed = hash.trim();
  if (!trimmed || trimmed === '#') return null;
  if (trimmed.startsWith('#/')) {
    return normalizePath(trimmed);
  }
  if (trimmed === '#home') return '/';
  if (
    trimmed === '#pdf' ||
    trimmed === '#convert' ||
    trimmed === '#image' ||
    trimmed === '#qr' ||
    trimmed === '#utilities' ||
    trimmed === '#developer' ||
    trimmed === '#privacy' ||
    trimmed === '#about'
  ) {
    return `/${trimmed.slice(1)}`;
  }
  return null;
}

function getCurrentPath(): string {
  if (typeof window === 'undefined') return '/';
  return getTargetPathFromHash(window.location.hash) ?? normalizePath(window.location.pathname);
}

export function getNavItemForPath(path: string): NavItemId | null {
  if (path === '/') return 'home';
  if (path === '/pdf') return 'pdf';
  if (path === '/convert') return 'convert';
  if (path === '/image') return 'image';
  if (path === '/qr') return 'qr';
  if (path === '/private') return 'private';
  if (path === '/utilities') return 'utilities';
  if (path === '/developer') return 'developer';
  if (path === '/privacy') return 'privacy';
  if (path === '/about') return 'about';
  const matched = findToolRoute(path);
  if (!matched) return null;
  if (matched.path.startsWith('/convert/')) return 'convert';
  return matched.category;
}

export function getPathForNavItem(item: NavItemId): string {
  switch (item) {
    case 'pdf':
      return '/pdf';
    case 'convert':
      return '/convert';
    case 'image':
      return '/image';
    case 'qr':
      return '/qr';
    case 'private':
      return '/private';
    case 'utilities':
      return '/utilities';
    case 'developer':
      return '/developer';
    case 'privacy':
      return '/privacy';
    case 'about':
      return '/about';
    case 'home':
    default:
      return '/';
  }
}

export function findToolRoute(path: string): ToolRoute | undefined {
  return TOOL_ROUTES.find((route) => route.path === path);
}

export interface GuideJsonLdBuilders {
  buildGuideArticleJsonLd: typeof import('./guides/meta/jsonLd').buildGuideArticleJsonLd;
  buildGuideBreadcrumbJsonLd: typeof import('./guides/meta/jsonLd').buildGuideBreadcrumbJsonLd;
}

export function getSeoForGuide(
  guide: GuideMeta,
  locale: Locale = 'en',
  jsonLdBuilders?: GuideJsonLdBuilders
): UseSeoOptions {
  const basePath = stripLocalePrefix(guide.path);
  const localizedPath = localizePath(basePath, locale);
  const indexable = isRouteIndexable(basePath, locale);
  const alternates = indexable ? buildHreflangAlternates(SITE_URL, basePath) : [];
  const ogLocale = OG_LOCALES[locale];
  const localizedGuideObj = {
    ...guide,
    path: localizedPath as `/guides/${string}`,
  };
  const { title, description } = resolveLocalizedSeo(
    basePath,
    locale,
    guide.seoTitle,
    guide.seoDescription
  );
  return {
    title,
    description,
    path: localizedPath,
    ogLocale,
    noindex: !indexable,
    alternates,
    jsonLd: jsonLdBuilders
      ? [
          jsonLdBuilders.buildGuideArticleJsonLd(SITE_URL, localizedGuideObj),
          jsonLdBuilders.buildGuideBreadcrumbJsonLd(SITE_URL, localizedGuideObj, locale),
        ]
      : undefined,
  };
}

export function getSeoForPath(path: string, locale: Locale = 'en'): UseSeoOptions {
  const basePath = stripLocalePrefix(path);
  const localizedPath = localizePath(basePath, locale);
  const indexable = isRouteIndexable(basePath, locale);
  const alternates = indexable ? buildHreflangAlternates(SITE_URL, basePath) : [];
  const ogLocale = OG_LOCALES[locale];

  const matchedTool = findToolRoute(basePath);
  if (matchedTool) {
    const { title, description } = resolveLocalizedSeo(
      basePath,
      locale,
      matchedTool.seoTitle,
      matchedTool.seoDescription
    );
    return {
      title,
      description,
      path: localizedPath,
      ogLocale,
      noindex: !indexable,
      alternates,
      jsonLd: [buildToolWebAppJsonLd(matchedTool), buildToolBreadcrumbJsonLd(matchedTool, locale)],
    };
  }

  const staticPage = STATIC_PAGE_SEO.find((page) => page.path === basePath);
  if (staticPage) {
    const { title, description } = resolveLocalizedSeo(
      basePath,
      locale,
      staticPage.seoTitle,
      staticPage.seoDescription
    );
    return {
      title,
      description,
      path: localizedPath,
      ogLocale,
      noindex: !indexable,
      alternates,
      jsonLd:
        staticPage.path === '/' && locale === 'en'
          ? buildHomeJsonLd(SITE_URL)
          : staticPage.path === '/privacy' || staticPage.path === '/about'
            ? buildStaticPageJsonLd(SITE_URL, staticPage.path, locale, title, description)
            : isHubPath(staticPage.path)
              ? buildHubJsonLd(SITE_URL, staticPage.path, locale)
              : undefined,
    };
  }

  const { title, description } = resolveLocalizedSeo(
    basePath,
    locale,
    'Page Not Found | Private Toolkit',
    'The requested page was not found in Private Toolkit. Return home to browse local PDF and image tools.'
  );

  return {
    title,
    description,
    path: localizedPath,
    ogLocale,
    noindex: true,
  };
}

export function useHashRoute() {
  const [path, setPath] = useState<string>(() => getCurrentPath());

  useEffect(() => {
    const redirectIfHash = () => {
      const hashTarget = getTargetPathFromHash(window.location.hash);
      if (hashTarget !== null) {
        const nextUrl = `${hashTarget}${window.location.search}`;
        window.history.replaceState(null, '', nextUrl);
        setPath(hashTarget);
        return true;
      }
      return false;
    };

    if (!redirectIfHash()) {
      const normalized = normalizePath(window.location.pathname);
      if (window.location.pathname !== normalized) {
        window.history.replaceState(null, '', `${normalized}${window.location.search}`);
        setPath(normalized);
      }
    }

    const handlePopState = () => {
      if (!redirectIfHash()) {
        setPath(normalizePath(window.location.pathname));
      }
    };

    const handleHashChange = () => {
      redirectIfHash();
    };

    window.addEventListener('popstate', handlePopState);
    window.addEventListener('hashchange', handleHashChange);
    return () => {
      window.removeEventListener('popstate', handlePopState);
      window.removeEventListener('hashchange', handleHashChange);
    };
  }, []);

  const navigate = useCallback((nextPath: string) => {
    const normalized = normalizePath(nextPath);
    if (window.location.pathname !== normalized || window.location.hash) {
      window.history.pushState(null, '', normalized);
    }
    setPath(normalized);
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, []);

  return { path, navigate };
}
