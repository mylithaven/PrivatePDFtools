import { Suspense } from 'react';
import { HomePage } from './components/HomePage';
import { Navbar, type NavItemId } from './components/Navbar';
import { OfflineIndicator } from './components/OfflineIndicator';
import { PrivacyPage } from './components/PrivacyPage';
import { RouteFallback } from './components/RouteFallback';
import {
  ImageToolsPageLazy,
  PdfToolsPageLazy,
  findToolRoute,
  getNavItemForPath,
  getPathForNavItem,
  useHashRoute,
} from './routes';

export default function App() {
  const { path, navigate } = useHashRoute();
  const activeNav = getNavItemForPath(path);

  const handleNavSelect = (id: NavItemId) => {
    navigate(getPathForNavItem(id));
  };

  const renderContent = () => {
    const matchedTool = findToolRoute(path);
    if (matchedTool) {
      const ToolComponent = matchedTool.component;
      const backPath = matchedTool.category === 'pdf' ? '/pdf' : '/image';
      return <ToolComponent onBack={() => navigate(backPath)} />;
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

    return <HomePage onNavigate={navigate} />;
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
