import { Suspense, useCallback, useEffect, useState } from 'react';
import { ErrorBoundary } from './components/ErrorBoundary';
import type { GuideArticlePageProps } from './components/GuideArticlePage';
import type { GuidesPageProps } from './components/GuidesPage';
import { HomePage } from './components/HomePage';
import { Navbar, type NavItemId } from './components/Navbar';
import { NotFoundPage } from './components/NotFoundPage';
import { OfflineIndicator } from './components/OfflineIndicator';
import { RelatedTools } from './components/RelatedTools';
import { RouteFallback } from './components/RouteFallback';
import { SiteFooter } from './components/SiteFooter';
import {
  TOOL_FOOTER_CONTAINER_CLASS,
  TOOL_FOOTER_GRID_CLASS,
  isWideToolLayoutMode,
  resolveToolLayoutMode,
} from './components/toolLayout/layoutClasses';
import { MobileActionBarPageSpacer } from './components/toolLayout/MobileActionBar';
import { ToolLayoutModeProvider } from './components/toolLayout/useToolLayoutMode';
import { ToolInfoSection } from './components/ToolInfoSection';
import type { ToolSearchDialogProps } from './components/ToolSearchDialog';
import { hasLazyImageToolContent, loadImageToolContent } from './features/image/imageToolContent/loader';
import { loadPdfToolContent, hasLazyPdfToolContent } from './features/pdf/pdfToolContent/loader';
import type { ToolGuideContent } from './features/pdf/pdfToolContent/types';
import { GUIDES_INDEX_PATH } from './guides/meta/paths';
import type { GuideEntry } from './guides/types';
import {
  I18nProvider,
  getLocaleFromPath,
  hasLoadedLocaleSeo,
  loadLocaleDictionary,
  localizePath,
  stripLocalePrefix,
  type Locale,
} from './i18n';
import { useSeo } from './lib/seo';
import { lazyWithReload } from './lib/chunkReload';
import { SITE_URL } from './routeMeta';
import { getRelatedTools, getToolSection } from './routeMeta';
import {
  ConvertToolsPageLazy,
  DeveloperToolsPageLazy,
  ImageToolsPageLazy,
  MoreToolsPageLazy,
  PdfToolsPageLazy,
  PrivacyToolsPageLazy,
  SmartDropPageLazy,
  UtilitiesPageLazy,
  findToolRoute,
  getNavItemForPath,
  getPathForNavItem,
  getSeoForGuide,
  getSeoForPath,
  useHashRoute,
  type GuideJsonLdBuilders,
} from './routes';

const AboutPageLazy = lazyWithReload<Record<string, never>>(() =>
  import('./components/AboutPage').then((m) => ({ default: m.AboutPage }))
);
const PrivacyPageLazy = lazyWithReload<Record<string, never>>(() =>
  import('./components/PrivacyPage').then((m) => ({ default: m.PrivacyPage }))
);
const GuidesPageLazy = lazyWithReload<GuidesPageProps>(() =>
  import('./components/GuidesPage').then((m) => ({ default: m.GuidesPage }))
);
const GuideArticlePageLazy = lazyWithReload<GuideArticlePageProps>(() =>
  import('./components/GuideArticlePage').then((m) => ({ default: m.GuideArticlePage }))
);
const ToolSearchDialogLazy = lazyWithReload<ToolSearchDialogProps>(() =>
  import('./components/ToolSearchDialog').then((m) => ({ default: m.ToolSearchDialog }))
);

export default function App() {
  const { path, navigate } = useHashRoute();
  const [searchOpen, setSearchOpen] = useState(false);

  useEffect(() => {
    if (!searchOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        setSearchOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [searchOpen]);
  const [loadedToolGuide, setLoadedToolGuide] = useState<{
    path: string;
    content: ToolGuideContent | undefined;
  } | null>(null);
  const [loadedGuide, setLoadedGuide] = useState<{
    key: string;
    entry: GuideEntry | undefined;
    jsonLd: GuideJsonLdBuilders;
  } | null>(null);
  const [guidesIndexJsonLd, setGuidesIndexJsonLd] = useState<
    typeof import('./guides/meta/jsonLd').buildGuidesIndexBreadcrumbJsonLd | null
  >(null);
  const [, setSeoVersion] = useState(0);
  const locale = getLocaleFromPath(path);
  const routePath = stripLocalePrefix(path);
  const activeNav = getNavItemForPath(routePath);
  const matchedTool = findToolRoute(routePath);
  const isGuidesIndexPath = routePath === GUIDES_INDEX_PATH;
  const isGuideArticlePath = !matchedTool && routePath.startsWith(`${GUIDES_INDEX_PATH}/`);
  const guideCacheKey = isGuideArticlePath ? `${locale}:${routePath}` : null;
  const guideResolved = guideCacheKey !== null && loadedGuide?.key === guideCacheKey;
  const resolvedGuideEntry = guideResolved ? loadedGuide.entry : undefined;
  const localeSeoReady = hasLoadedLocaleSeo(locale);
  useSeo(
    !localeSeoReady
      ? null
      : isGuideArticlePath
        ? guideResolved
          ? resolvedGuideEntry
            ? getSeoForGuide(resolvedGuideEntry, locale, loadedGuide.jsonLd)
            : getSeoForPath(routePath, locale)
          : null
        : isGuidesIndexPath
          ? guidesIndexJsonLd
            ? {
                ...getSeoForPath(routePath, locale),
                jsonLd: [guidesIndexJsonLd(SITE_URL, locale)],
              }
            : null
          : getSeoForPath(routePath, locale)
  );

  useEffect(() => {
    const toolPath = matchedTool?.path;
    if (!toolPath) {
      return;
    }
    const loader = hasLazyPdfToolContent(toolPath)
      ? loadPdfToolContent
      : hasLazyImageToolContent(toolPath)
        ? loadImageToolContent
        : undefined;
    if (!loader) {
      return;
    }
    let active = true;
    loader(toolPath).then((content) => {
      if (active) {
        setLoadedToolGuide({ path: toolPath, content });
      }
    });
    return () => {
      active = false;
    };
  }, [matchedTool?.path]);

  useEffect(() => {
    if (!isGuideArticlePath || !guideCacheKey) {
      return;
    }
    let active = true;
    Promise.all([
      import('./guides/loadGuide').then(({ loadGuideByPath }) =>
        loadGuideByPath(routePath, locale)
      ),
      import('./guides/meta/jsonLd'),
    ]).then(([entry, jsonLd]) => {
      if (active) {
        setLoadedGuide({
          key: guideCacheKey,
          entry,
          jsonLd: {
            buildGuideArticleJsonLd: jsonLd.buildGuideArticleJsonLd,
            buildGuideBreadcrumbJsonLd: jsonLd.buildGuideBreadcrumbJsonLd,
          },
        });
      }
    });
    return () => {
      active = false;
    };
  }, [isGuideArticlePath, guideCacheKey, routePath, locale]);

  useEffect(() => {
    if (!isGuidesIndexPath || guidesIndexJsonLd) {
      return;
    }
    let active = true;
    import('./guides/meta/jsonLd').then(({ buildGuidesIndexBreadcrumbJsonLd }) => {
      if (active) {
        setGuidesIndexJsonLd(() => buildGuidesIndexBreadcrumbJsonLd);
      }
    });
    return () => {
      active = false;
    };
  }, [isGuidesIndexPath, guidesIndexJsonLd]);

  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  useEffect(() => {
    if (locale === 'en' || hasLoadedLocaleSeo(locale)) {
      return;
    }
    let active = true;
    loadLocaleDictionary(locale).then(() => {
      if (active) {
        setSeoVersion((v) => v + 1);
      }
    });
    return () => {
      active = false;
    };
  }, [locale]);

  const navigateInLocale = useCallback(
    (nextPath: string) => {
      navigate(localizePath(nextPath, locale));
    },
    [locale, navigate]
  );

  const handleSelectLocale = useCallback(
    (nextLocale: Locale) => {
      navigate(localizePath(routePath, nextLocale));
    },
    [routePath, navigate]
  );

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
        return;
      }

      if (e.key === '/' && !e.metaKey && !e.ctrlKey && !e.altKey) {
        const target = e.target as HTMLElement | null;
        const tag = target?.tagName;
        if (
          tag === 'INPUT' ||
          tag === 'TEXTAREA' ||
          tag === 'SELECT' ||
          target?.isContentEditable
        ) {
          return;
        }
        e.preventDefault();
        setSearchOpen(true);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleNavSelect = (id: NavItemId) => {
    navigateInLocale(getPathForNavItem(id));
  };

  const renderContent = () => {
    if (matchedTool) {
      const ToolComponent = matchedTool.component;
      const backPath = getToolSection(matchedTool).path;
      const guide =
        loadedToolGuide?.path === matchedTool.path ? loadedToolGuide.content : undefined;
      const relatedTools = getRelatedTools(matchedTool, 4);
      const layoutMode = resolveToolLayoutMode(matchedTool.layout);
      const hasToolGuide =
        hasLazyPdfToolContent(matchedTool.path) || hasLazyImageToolContent(matchedTool.path);
      return (
        <>
          <ToolLayoutModeProvider mode={matchedTool.layout}>
            <ToolComponent onBack={() => navigateInLocale(backPath)} onNavigate={navigateInLocale} />
          </ToolLayoutModeProvider>
          {isWideToolLayoutMode(layoutMode) ? (
            (hasToolGuide || relatedTools.length > 0) && (
              <div className={TOOL_FOOTER_CONTAINER_CLASS}>
                <div className={hasToolGuide ? TOOL_FOOTER_GRID_CLASS : 'min-w-0'}>
                  {hasToolGuide && (
                    <div className="min-w-0 max-w-3xl">
                      {guide && <ToolInfoSection content={guide} embedded />}
                    </div>
                  )}
                  <RelatedTools
                    tools={relatedTools}
                    onNavigate={navigateInLocale}
                    embedded
                    compactRail={hasToolGuide}
                  />
                </div>
              </div>
            )
          ) : (
            <>
              {guide && <ToolInfoSection content={guide} />}
              <RelatedTools tools={relatedTools} onNavigate={navigateInLocale} />
            </>
          )}
        </>
      );
    }

    if (routePath === '/') {
      return <HomePage onNavigate={navigateInLocale} />;
    }

    if (routePath === '/smartdrop') {
      return <SmartDropPageLazy onNavigate={navigateInLocale} />;
    }

    if (routePath === '/pdf') {
      return <PdfToolsPageLazy onOpenTool={navigateInLocale} />;
    }

    if (routePath === '/convert') {
      return <ConvertToolsPageLazy onOpenTool={navigateInLocale} />;
    }

    if (routePath === '/image') {
      return <ImageToolsPageLazy onOpenTool={navigateInLocale} />;
    }

    if (routePath === '/qr') {
      return <UtilitiesPageLazy onOpenTool={navigateInLocale} />;
    }

    if (routePath === '/utilities') {
      return <MoreToolsPageLazy onOpenTool={navigateInLocale} />;
    }

    if (routePath === '/developer') {
      return <DeveloperToolsPageLazy onOpenTool={navigateInLocale} />;
    }

    if (routePath === '/private') {
      return <PrivacyToolsPageLazy onOpenTool={navigateInLocale} />;
    }

    if (routePath === GUIDES_INDEX_PATH) {
      return <GuidesPageLazy onNavigate={navigateInLocale} />;
    }

    if (isGuideArticlePath) {
      if (!guideResolved) {
        return <RouteFallback />;
      }
      if (!resolvedGuideEntry) {
        return <NotFoundPage path={path} onNavigate={navigateInLocale} />;
      }
      return <GuideArticlePageLazy guide={resolvedGuideEntry} onNavigate={navigateInLocale} />;
    }

    if (routePath === '/privacy') {
      return <PrivacyPageLazy />;
    }

    if (routePath === '/about') {
      return <AboutPageLazy />;
    }

    return <NotFoundPage path={path} onNavigate={navigateInLocale} />;
  };

  return (
    <I18nProvider locale={locale}>
      <div className="flex min-h-dvh flex-col">
        <Navbar
          activeItem={activeNav}
          onSelect={handleNavSelect}
          onOpenSearch={() => setSearchOpen(true)}
          onSelectLocale={handleSelectLocale}
        />
        <main id="main" tabIndex={-1} className="flex-1 focus:outline-none">
          <ErrorBoundary resetKey={routePath}>
            <Suspense fallback={<RouteFallback />}>{renderContent()}</Suspense>
          </ErrorBoundary>
        </main>
        <SiteFooter onNavigate={navigateInLocale} onSelectLocale={handleSelectLocale} />
        <MobileActionBarPageSpacer />
        {searchOpen && (
          <ErrorBoundary resetKey="tool-search">
            <Suspense fallback={null}>
              <ToolSearchDialogLazy
                open={searchOpen}
                onClose={() => setSearchOpen(false)}
                onNavigate={navigateInLocale}
              />
            </Suspense>
          </ErrorBoundary>
        )}
        <OfflineIndicator />
      </div>
    </I18nProvider>
  );
}
