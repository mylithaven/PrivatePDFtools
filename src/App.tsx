import { Suspense } from 'react';
import { HomePage } from './components/HomePage';
import { Navbar, type NavItemId } from './components/Navbar';
import { NotFoundPage } from './components/NotFoundPage';
import { OfflineIndicator } from './components/OfflineIndicator';
import { PrivacyPage } from './components/PrivacyPage';
import { RouteFallback } from './components/RouteFallback';
import { ToolInfoSection } from './components/ToolInfoSection';
import { IMAGE_TOOL_CONTENT } from './features/image/imageToolContent';
import { PDF_TOOL_CONTENT } from './features/pdf/pdfToolContent';
import { useSeo } from './lib';
import {
  ImageToolsPageLazy,
  PdfToolsPageLazy,
  findToolRoute,
  getNavItemForPath,
  getPathForNavItem,
  getSeoForPath,
  useHashRoute,
} from './routes';

export default function App() {
  const { path, navigate } = useHashRoute();
  const activeNav = getNavItemForPath(path);
  useSeo(getSeoForPath(path));

  const handleNavSelect = (id: NavItemId) => {
    navigate(getPathForNavItem(id));
  };

  const renderContent = () => {
    const matchedTool = findToolRoute(path);
    if (matchedTool) {
      const ToolComponent = matchedTool.component;
      const backPath = matchedTool.category === 'pdf' ? '/pdf' : '/image';
      const guide = PDF_TOOL_CONTENT[matchedTool.path] ?? IMAGE_TOOL_CONTENT[matchedTool.path];
      return (
        <>
          <ToolComponent onBack={() => navigate(backPath)} />
          {guide && <ToolInfoSection content={guide} />}
        </>
      );
    }

    if (path === '/') {
      return <HomePage onNavigate={navigate} />;
    }

    if (path === '/pdf') {
      return <PdfToolsPageLazy onOpenTool={navigate} />;
    }

    if (path === '/image') {
      return <ImageToolsPageLazy onOpenTool={navigate} />;
    }

    if (path === '/privacy') {
      return <PrivacyPage />;
    }

    return <NotFoundPage path={path} onNavigate={navigate} />;
  };

  return (
    <div className="min-h-dvh">
      <Navbar activeItem={activeNav} onSelect={handleNavSelect} />
      <main>
        <Suspense fallback={<RouteFallback />}>{renderContent()}</Suspense>
      </main>
      <OfflineIndicator />
    </div>
  );
}
