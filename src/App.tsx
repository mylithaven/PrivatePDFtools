import { Suspense } from 'react';
import { Navbar, type NavItemId } from './components/Navbar';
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
      return (
        <section
          className="mx-auto w-full px-[var(--space-4)] py-[var(--space-8)] md:px-[var(--space-6)]"
          style={{ maxWidth: 'var(--container-max)' }}
        >
          <h1
            className="font-semibold tracking-tight"
            style={{ color: 'var(--color-text)', fontSize: 'var(--text-2xl)' }}
          >
            Privacy
          </h1>
          <p
            className="mt-[var(--space-2)] max-w-prose leading-relaxed"
            style={{ color: 'var(--color-text-muted)', fontSize: 'var(--text-sm)' }}
          >
            All file processing happens directly inside your browser. No files are uploaded, stored, or tracked.
          </p>
        </section>
      );
    }

    return null;
  };

  return (
    <div className="min-h-dvh">
      <Navbar activeItem={activeNav} onSelect={handleNavSelect} />
      <main>
        <Suspense fallback={<RouteFallback />}>{renderContent()}</Suspense>
      </main>
    </div>
  );
}
