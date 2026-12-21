import { Suspense, useCallback, useEffect, useState } from 'react';
import { AboutPage } from './components/AboutPage';
import { BrandSplash } from './components/BrandSplash';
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
import { PDF_TOOL_CONTENT } from './features/pdf/pdfToolContent';
import { GUIDES_INDEX_PATH, findGuideByPath } from './guides/guideContent';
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
  ImageToolsPageLazy,
  PdfToolsPageLazy,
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
  const locale = getLocaleFromPath(path);
  const routePath = stripLocalePrefix(path);
  const activeNav = getNavItemForPath(routePath);
  useSeo(getSeoForPath(routePath, locale));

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
    const matchedTool = findToolRoute(routePath);
    if (matchedTool) {
      const ToolComponent = matchedTool.component;
      const backPath = getToolSection(matchedTool).path;
      const guide = PDF_TOOL_CONTENT[matchedTool.path] ?? IMAGE_TOOL_CONTENT[matchedTool.path];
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

    if (routePath === '/utilities') {
      return <UtilitiesPageLazy onOpenTool={navigateInLocale} />;
    }

    if (routePath === '/utilities/qr-code') {
      const QrRedirect = findToolRoute('/utilities/qr-generator')?.component;
      if (QrRedirect) {
        return <QrRedirect onBack={() => navigateInLocale('/utilities')} />;
      }
    }

    if (routePath === GUIDES_INDEX_PATH) {
      return <GuidesPage onNavigate={navigateInLocale} />;
    }

    const matchedGuide = findGuideByPath(routePath);
    if (matchedGuide) {
      return <GuideArticlePage guide={matchedGuide} onNavigate={navigateInLocale} />;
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
          <Suspense fallback={<RouteFallback />}>{renderContent()}</Suspense>
        </main>
        <ToolSearchDialog
          open={searchOpen}
          onClose={() => setSearchOpen(false)}
          onNavigate={navigateInLocale}
        />
        <OfflineIndicator />
        <BrandSplash />
      </div>
    </I18nProvider>
  );
}
