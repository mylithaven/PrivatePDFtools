import { Suspense, useEffect, useState } from 'react';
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
  const activeNav = getNavItemForPath(path);
  useSeo(getSeoForPath(path));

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
    navigate(getPathForNavItem(id));
  };

  const renderContent = () => {
    const matchedTool = findToolRoute(path);
    if (matchedTool) {
      const ToolComponent = matchedTool.component;
      const backPath = getToolSection(matchedTool).path;
      const guide = PDF_TOOL_CONTENT[matchedTool.path] ?? IMAGE_TOOL_CONTENT[matchedTool.path];
      const relatedTools = getRelatedTools(matchedTool, 4);
      return (
        <>
          <ToolComponent onBack={() => navigate(backPath)} />
          {guide && <ToolInfoSection content={guide} />}
          <RelatedTools tools={relatedTools} onNavigate={navigate} />
        </>
      );
    }

    if (path === '/') {
      return <HomePage onNavigate={navigate} />;
    }

    if (path === '/pdf') {
      return <PdfToolsPageLazy onOpenTool={navigate} />;
    }

    if (path === '/convert') {
      return <ConvertToolsPageLazy onOpenTool={navigate} />;
    }

    if (path === '/image') {
      return <ImageToolsPageLazy onOpenTool={navigate} />;
    }

    if (path === '/utilities') {
      return <UtilitiesPageLazy onOpenTool={navigate} />;
    }

    if (path === '/utilities/qr-code') {
      const QrRedirect = findToolRoute('/utilities/qr-generator')?.component;
      if (QrRedirect) {
        return <QrRedirect onBack={() => navigate('/utilities')} />;
      }
    }

    if (path === GUIDES_INDEX_PATH) {
      return <GuidesPage onNavigate={navigate} />;
    }

    const matchedGuide = findGuideByPath(path);
    if (matchedGuide) {
      return <GuideArticlePage guide={matchedGuide} onNavigate={navigate} />;
    }

    if (path === '/privacy') {
      return <PrivacyPage />;
    }

    if (path === '/about') {
      return <AboutPage />;
    }

    return <NotFoundPage path={path} onNavigate={navigate} />;
  };

  return (
    <div className="min-h-dvh">
      <Navbar
        activeItem={activeNav}
        onSelect={handleNavSelect}
        onOpenSearch={() => setSearchOpen(true)}
      />
      <main>
        <Suspense fallback={<RouteFallback />}>{renderContent()}</Suspense>
      </main>
      <ToolSearchDialog
        open={searchOpen}
        onClose={() => setSearchOpen(false)}
        onNavigate={navigate}
      />
      <OfflineIndicator />
      <BrandSplash />
    </div>
  );
}
