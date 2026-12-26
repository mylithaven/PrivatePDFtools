import { Suspense, useCallback, useEffect, useState } from 'react';
import { AboutPage } from './components/AboutPage';
import { ErrorBoundary } from './components/ErrorBoundary';
import { GuideArticlePage } from './components/GuideArticlePage';
import { GuidesPage } from './components/GuidesPage';
import { HomePage } from './components/HomePage';
import { Navbar, type NavItemId } from './components/Navbar';
import { NotFoundPage } from './components/NotFoundPage';
import { OfflineIndicator } from './components/OfflineIndicator';
import { PrivacyPage } from './components/PrivacyPage';
import { RelatedTools } from './components/RelatedTools';
import { RouteFallback } from './components/RouteFallback';
import { ToolInfoSection } from './components/ToolInfoSection';
import { ToolSearchDialog } from './components/ToolSearchDialog';
import { IMAGE_TOOL_CONTENT } from './features/image/imageToolContent';
import { loadPdfToolContent, hasLazyPdfToolContent } from './features/pdf/pdfToolContent/loader';
import type { ToolGuideContent } from './features/pdf/pdfToolContent/types';
import { loadGuideByPath } from './guides/loadGuide';
import { GUIDES_INDEX_PATH, findGuideMetaByPath } from './guides/meta';
import type { GuideEntry } from './guides/types';
import {
  I18nProvider,
  getLocaleFromPath,
  localizePath,
  stripLocalePrefix,
  type Locale,
} from './i18n';
import { useSeo } from './lib';
import { getRelatedTools, getToolSection } from './routeMeta';
import {
  ConvertToolsPageLazy,
  DeveloperToolsPageLazy,
  ImageToolsPageLazy,
  MoreToolsPageLazy,
  PdfToolsPageLazy,
  PrivacyToolsPageLazy,
  UtilitiesPageLazy,
  findToolRoute,
  getNavItemForPath,
  getPathForNavItem,
  getSeoForPath,
  useHashRoute,
} from './routes';

export default function App() {
  const { path, navigate } = useHashRoute();
  const [searchOpen, setSearchOpen] = useState(false);
  const [loadedToolGuide, setLoadedToolGuide] = useState<{
    path: string;
    content: ToolGuideContent | undefined;
  } | null>(null);
  const [loadedGuide, setLoadedGuide] = useState<{
    path: string;
    entry: GuideEntry | undefined;
  } | null>(null);
  const locale = getLocaleFromPath(path);
  const routePath = stripLocalePrefix(path);
  const activeNav = getNavItemForPath(routePath);
  const matchedTool = findToolRoute(routePath);
  const matchedGuideMeta = matchedTool ? undefined : findGuideMetaByPath(routePath);
  useSeo(getSeoForPath(routePath, locale));

  useEffect(() => {
    const toolPath = matchedTool?.path;
    if (!toolPath || !hasLazyPdfToolContent(toolPath)) {
      return;
    }
    let active = true;
    loadPdfToolContent(toolPath).then((content) => {
      if (active) {
        setLoadedToolGuide({ path: toolPath, content });
      }
    });
    return () => {
      active = false;
    };
  }, [matchedTool?.path]);

  useEffect(() => {
    const guidePath = matchedGuideMeta?.path;
    if (!guidePath) {
      return;
    }
    let active = true;
    loadGuideByPath(guidePath).then((entry) => {
      if (active) {
        setLoadedGuide({ path: guidePath, entry });
      }
    });
    return () => {
      active = false;
    };
  }, [matchedGuideMeta?.path]);

  useEffect(() => {
    document.documentElement.lang = locale;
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
        loadedToolGuide?.path === matchedTool.path
          ? loadedToolGuide.content
          : IMAGE_TOOL_CONTENT[matchedTool.path];
      const relatedTools = getRelatedTools(matchedTool, 4);
      return (
        <>
          <ToolComponent onBack={() => navigateInLocale(backPath)} />
          {guide && <ToolInfoSection content={guide} />}
          <RelatedTools tools={relatedTools} onNavigate={navigateInLocale} />
        </>
      );
    }

    if (routePath === '/') {
      return <HomePage onNavigate={navigateInLocale} onSelectLocale={handleSelectLocale} />;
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
      return <GuidesPage onNavigate={navigateInLocale} />;
    }

    if (matchedGuideMeta) {
      const entry = loadedGuide?.path === matchedGuideMeta.path ? loadedGuide.entry : undefined;
      if (!entry) {
        return <RouteFallback />;
      }
      return <GuideArticlePage guide={entry} onNavigate={navigateInLocale} />;
    }

    if (routePath === '/privacy') {
      return <PrivacyPage />;
    }

    if (routePath === '/about') {
      return <AboutPage />;
    }

    return <NotFoundPage path={path} onNavigate={navigateInLocale} />;
  };

  return (
    <I18nProvider locale={locale}>
      <div className="min-h-dvh">
        <Navbar
          activeItem={activeNav}
          onSelect={handleNavSelect}
          onOpenSearch={() => setSearchOpen(true)}
          onSelectLocale={handleSelectLocale}
        />
        <main>
          <ErrorBoundary resetKey={routePath}>
            <Suspense fallback={<RouteFallback />}>{renderContent()}</Suspense>
          </ErrorBoundary>
        </main>
        <ToolSearchDialog
          open={searchOpen}
          onClose={() => setSearchOpen(false)}
          onNavigate={navigateInLocale}
        />
        <OfflineIndicator />
      </div>
    </I18nProvider>
  );
}
