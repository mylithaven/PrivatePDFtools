import { useState, type MouseEvent } from 'react';
import { Menu, Search, X } from 'lucide-react';
import { getPathForNavItem } from '../routes';
import { LanguageSwitcher } from './LanguageSwitcher';
import { localizePath, useI18n, type Locale, type TranslationKey } from '../i18n';

export type NavItemId = 'home' | 'pdf' | 'convert' | 'image' | 'qr' | 'private' | 'utilities' | 'developer' | 'privacy' | 'about';

export interface NavItem {
  id: NavItemId;
  labelKey: TranslationKey;
}

const NAV_ITEMS: NavItem[] = [
  { id: 'home', labelKey: 'nav.home' },
  { id: 'pdf', labelKey: 'nav.pdf' },
  { id: 'image', labelKey: 'nav.image' },
  { id: 'convert', labelKey: 'nav.convert' },
  { id: 'qr', labelKey: 'nav.qr' },
  { id: 'private', labelKey: 'nav.private' },
  { id: 'utilities', labelKey: 'nav.more' },
];

interface NavbarProps {
  activeItem: NavItemId | null;
  onSelect: (id: NavItemId) => void;
  onOpenSearch: () => void;
  onSelectLocale: (locale: Locale) => void;
}

export function Navbar({ activeItem, onSelect, onOpenSearch, onSelectLocale }: NavbarProps) {
  const { locale, t } = useI18n();
  const [menuOpen, setMenuOpen] = useState(false);

  const handleSelect = (id: NavItemId) => {
    onSelect(id);
    setMenuOpen(false);
  };

  const handleLinkClick = (e: MouseEvent<HTMLAnchorElement>, id: NavItemId) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) {
      return;
    }
    e.preventDefault();
    handleSelect(id);
  };

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:rounded-[var(--radius-md)] focus:bg-[var(--color-accent)] focus:px-[var(--space-4)] focus:py-[var(--space-2)] focus:text-[var(--text-sm)] focus:font-medium focus:text-white focus:shadow-md focus:outline-2 focus:outline-offset-2 focus:outline-[var(--color-accent)]"
      >
        {t('nav.skipToContent')}
      </a>
      <header
      className="sticky top-0 z-40 border-b backdrop-blur-md"
      style={{
        backgroundColor: 'var(--color-surface-elevated)',
        borderColor: 'var(--color-border)',
      }}
    >
      <div
        className="mx-auto flex min-w-0 items-center justify-between gap-2 px-[var(--space-4)] sm:gap-4 md:px-[var(--space-6)] lg:gap-6"
        style={{
          height: 'var(--nav-height)',
          maxWidth: 'var(--container-max)',
        }}
      >
        <a
          href={localizePath('/', locale)}
          onClick={(e) => handleLinkClick(e, 'home')}
          className="inline-flex min-w-0 shrink-0 items-center gap-2 whitespace-nowrap font-semibold tracking-tight focus-visible:outline-2 focus-visible:outline-offset-4"
          style={{
            color: 'var(--color-text)',
            fontSize: 'var(--text-base)',
            outlineColor: 'var(--color-accent)',
          }}
        >
          <img
            src="/favicon.ico"
            alt=""
            width={24}
            height={24}
            className="h-6 w-6 shrink-0"
          />
          <span>{t('brand.name')}</span>
        </a>

        {/* Desktop navigation */}
        <nav
          aria-label={t('nav.ariaLabel')}
          className="hidden lg:flex items-center gap-[var(--space-4)] xl:gap-[var(--space-5)]"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeItem === item.id;
            return (
              <a
                key={item.id}
                href={localizePath(getPathForNavItem(item.id), locale)}
                onClick={(e) => handleLinkClick(e, item.id)}
                aria-current={isActive ? 'page' : undefined}
                className={`relative shrink-0 whitespace-nowrap py-1 text-[var(--text-sm)] transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-4 ${
                  isActive
                    ? 'text-[var(--color-text)]'
                    : 'text-[var(--color-text-muted)] hover:text-[var(--color-text)]'
                }`}
                style={{
                  fontWeight: isActive ? 600 : 400,
                  outlineColor: 'var(--color-accent)',
                }}
              >
                {t(item.labelKey)}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 -bottom-[1px] h-[1.5px] rounded-full"
                    style={{ backgroundColor: 'var(--color-accent)' }}
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Actions + Mobile controls */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => {
              setMenuOpen(false);
              onOpenSearch();
            }}
            aria-label={t('nav.search')}
            className="inline-flex min-h-[40px] min-w-[40px] shrink-0 items-center justify-center gap-1.5 rounded-[var(--radius-sm)] border border-[var(--color-border)] bg-[var(--color-surface)] px-2.5 text-[var(--text-xs)] font-medium transition-colors duration-150 hover:bg-[var(--color-bg)] focus-visible:outline-2 focus-visible:outline-offset-2 sm:px-3"
            style={{
              color: 'var(--color-text)',
              outlineColor: 'var(--color-accent)',
            }}
          >
            <Search size={15} strokeWidth={1.75} aria-hidden="true" />
            <span className="hidden whitespace-nowrap sm:inline">{t('nav.search')}</span>
          </button>

          <div className="hidden lg:flex items-center gap-2">
            <LanguageSwitcher variant="navbar" onSelectLocale={onSelectLocale} />
          </div>

          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
            aria-label={menuOpen ? t('nav.closeMenu') : t('nav.openMenu')}
            className="lg:hidden flex h-11 w-11 shrink-0 items-center justify-center rounded-[var(--radius-sm)] transition-colors duration-150 hover:bg-[var(--color-bg)] focus-visible:outline-2 focus-visible:outline-offset-2"
            style={{
              color: 'var(--color-text)',
              outlineColor: 'var(--color-accent)',
            }}
          >
            {menuOpen ? <X size={20} strokeWidth={1.75} /> : <Menu size={20} strokeWidth={1.75} />}
          </button>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      {menuOpen && (
        <nav
          id="mobile-nav"
          aria-label={t('nav.mobileAriaLabel')}
          className="lg:hidden border-t px-[var(--space-4)] py-[var(--space-2)]"
          style={{
            backgroundColor: 'var(--color-surface)',
            borderColor: 'var(--color-border)',
          }}
        >
          <ul className="flex flex-col">
            {NAV_ITEMS.map((item) => {
              const isActive = activeItem === item.id;
              return (
                <li key={item.id}>
                  <a
                    href={localizePath(getPathForNavItem(item.id), locale)}
                    onClick={(e) => handleLinkClick(e, item.id)}
                    aria-current={isActive ? 'page' : undefined}
                    className="flex min-h-[44px] items-center rounded-[var(--radius-sm)] px-[var(--space-3)] text-[var(--text-base)] transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2"
                    style={{
                      color: isActive ? 'var(--color-accent)' : 'var(--color-text)',
                      backgroundColor: isActive ? 'var(--color-accent-soft)' : 'transparent',
                      fontWeight: isActive ? 600 : 400,
                      outlineColor: 'var(--color-accent)',
                    }}
                  >
                    {t(item.labelKey)}
                  </a>
                </li>
              );
            })}
          </ul>
          <div className="mt-[var(--space-2)] px-[var(--space-3)] pb-[var(--space-1)]">
            <LanguageSwitcher
              variant="drawer"
              onSelectLocale={(loc) => {
                setMenuOpen(false);
                onSelectLocale(loc);
              }}
            />
          </div>
        </nav>
      )}
      </header>
    </>
  );
}
