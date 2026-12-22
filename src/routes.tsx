import { lazy, useCallback, useEffect, useState, type ComponentType, type LazyExoticComponent, type MouseEvent } from 'react';
import type { NavItemId } from './components/Navbar';
import { type UseSeoOptions } from './lib/seo';
import {
  SITE_URL,
  STATIC_PAGE_SEO,
  TOOL_ROUTE_META,
  buildToolBreadcrumbJsonLd,
  buildToolWebAppJsonLd,
  type ToolRouteMeta,
} from './routeMeta';
import {
  GUIDES_INDEX_PATH,
  buildGuideBreadcrumbJsonLd,
  buildGuidesIndexBreadcrumbJsonLd,
  findGuideMetaByPath,
} from './guides/meta';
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
}

export interface ToolRoute extends ToolRouteMeta {
  component: LazyExoticComponent<ComponentType<ToolRouteProps>>;
}

const TOOL_COMPONENTS: Record<string, LazyExoticComponent<ComponentType<ToolRouteProps>>> = {
  '/pdf/merge': lazy(() => import('./features/pdf/MergePdfTool')),
  '/pdf/split': lazy(() => import('./features/pdf/SplitPdfTool')),
  '/pdf/extract': lazy(() => import('./features/pdf/ExtractPagesTool')),
  '/pdf/rotate': lazy(() => import('./features/pdf/RotatePdfTool')),
  '/pdf/delete-pages': lazy(() => import('./features/pdf/DeletePdfPagesTool')),
  '/pdf/reorder': lazy(() => import('./features/pdf/ReorderPdfPagesTool')),
  '/pdf/duplicate-pages': lazy(() => import('./features/pdf/DuplicatePdfPagesTool')),
  '/pdf/reverse': lazy(() => import('./features/pdf/ReversePdfPagesTool')),
  '/pdf/editor': lazy(() => import('./features/pdf/PageEditorTool')),
  '/pdf/page-tools': lazy(() => import('./features/pdf/PageToolsTool')),
  '/pdf/crop': lazy(() => import('./features/pdf/CropPdfTool')),
  '/pdf/images-to-pdf': lazy(() => import('./features/pdf/ImagesToPdfTool')),
  '/pdf/to-images': lazy(() => import('./features/pdf/PdfToImagesTool')),
  '/pdf/metadata': lazy(() => import('./features/pdf/PdfMetadataTool')),
  '/pdf/watermark': lazy(() => import('./features/pdf/WatermarkPageNumbersTool')),
  '/pdf/sign': lazy(() => import('./features/pdf/SignPdfTool')),
  '/pdf/redact': lazy(() => import('./features/pdf/RedactPdfTool')),
  '/pdf/unlock': lazy(() => import('./features/pdf/UnlockPdfTool')),
  '/pdf/text-to-pdf': lazy(() => import('./features/pdf/TextToPdfTool')),
  '/pdf/to-text': lazy(() => import('./features/pdf/PdfToTextTool')),
  '/pdf/compress': lazy(() => import('./features/pdf/CompressPdfTool')),
  '/pdf/ocr': lazy(() => import('./features/pdf/ScannedPdfToTextTool')),
  '/pdf/hindi-ocr': lazy(() => import('./features/pdf/HindiPdfOcrTool')),
  '/pdf/marathi-ocr': lazy(() => import('./features/pdf/MarathiPdfOcrTool')),
  '/convert/word-to-pdf': lazy(() => import('./features/convert/WordToPdfTool')),
  '/convert/pdf-to-word': lazy(() => import('./features/convert/PdfToWordTool')),
  '/convert/markdown-to-pdf': lazy(() => import('./features/convert/MarkdownToPdfTool')),
  '/image/compress': lazy(() => import('./features/image/ImageCompressTool')),
  '/image/resize': lazy(() => import('./features/image/ImageResizeTool')),
  '/image/convert': lazy(() => import('./features/image/ImageConvertTool')),
  '/image/editor': lazy(() => import('./features/image/ImageEditorTool')),
  '/image/watermark': lazy(() => import('./features/image/ImageWatermarkTool')),
  '/image/favicon': lazy(() => import('./features/image/ImageFaviconTool')),
  '/image/remove-background': lazy(() => import('./features/image/ImageRemoveBgTool')),
  '/image/metadata': lazy(() => import('./features/image/ImageMetadataTool')),
  '/image/blur': lazy(() => import('./features/image/ImageBlurTool')),
  '/image/ocr': lazy(() => import('./features/image/ImageOcrTool')),
  '/image/hindi-ocr': lazy(() => import('./features/image/ImageHindiOcrTool')),
  '/image/marathi-ocr': lazy(() => import('./features/image/ImageMarathiOcrTool')),
  '/qr/qr-generator': lazy(() => import('./features/utilities/QrGeneratorTool')),
  '/qr/upi-qr': lazy(() => import('./features/utilities/UpiQrTool')),
  '/qr/wifi-qr': lazy(() => import('./features/utilities/WifiQrTool')),
  '/qr/contact-qr': lazy(() => import('./features/utilities/ContactQrTool')),
  '/qr/qr-reader': lazy(() => import('./features/utilities/QrReaderTool')),
  '/qr/barcode-generator': lazy(() => import('./features/utilities/BarcodeGeneratorTool')),
  '/utilities/zip': lazy(() => import('./features/utilities/ZipTool')),
  '/utilities/word-counter': lazy(() => import('./features/utilities/WordCounterTool')),
  '/utilities/base64': lazy(() => import('./features/utilities/Base64Tool')),
  '/utilities/age-calculator': lazy(() => import('./features/utilities/AgeCalculatorTool')),
  '/utilities/json-formatter': lazy(() => import('./features/utilities/JsonFormatterTool')),
  '/utilities/diff-checker': lazy(() => import('./features/utilities/DiffCheckerTool')),
  '/private/password-generator': lazy(() => import('./features/private/PasswordGeneratorTool')),
  '/private/sha256': lazy(() => import('./features/private/Sha256Tool')),
  '/private/clean-url': lazy(() => import('./features/private/CleanUrlTool')),
};

// Register lazy-loaded tool pages in src/routeMeta.ts and TOOL_COMPONENTS above.
export const TOOL_ROUTES: ToolRoute[] = TOOL_ROUTE_META.map((meta) => ({
  ...meta,
  component: TOOL_COMPONENTS[meta.path],
}));

export const PdfToolsPageLazy = lazy(() => import('./features/pdf/PdfToolsPage'));
export const ConvertToolsPageLazy = lazy(() => import('./components/ConvertToolsPage'));
export const ImageToolsPageLazy = lazy(() => import('./features/image/ImageToolsPage'));
export const UtilitiesPageLazy = lazy(() => import('./components/UtilitiesPage'));
export const MoreToolsPageLazy = lazy(() => import('./components/MoreToolsPage'));
export const PrivacyToolsPageLazy = lazy(() => import('./components/PrivacyToolsPage'));

const LEGACY_ROUTE_ALIASES: Record<string, string> = {
  '/utilities/qr-generator': '/qr/qr-generator',
  '/utilities/qr-code': '/qr/qr-generator',
  '/utilities/qr-reader': '/qr/qr-reader',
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
      jsonLd: [buildToolWebAppJsonLd(matchedTool), buildToolBreadcrumbJsonLd(matchedTool)],
    };
  }

  const matchedGuide = findGuideMetaByPath(basePath);
  if (matchedGuide) {
    const { title, description } = resolveLocalizedSeo(
      basePath,
      locale,
      matchedGuide.seoTitle,
      matchedGuide.seoDescription
    );
    return {
      title,
      description,
      path: localizedPath,
      ogLocale,
      noindex: !indexable,
      alternates,
      jsonLd: buildGuideBreadcrumbJsonLd(SITE_URL, matchedGuide),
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
        staticPage.path === GUIDES_INDEX_PATH
          ? buildGuidesIndexBreadcrumbJsonLd(SITE_URL)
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
