import type { MouseEvent } from 'react';
import { LanguageSwitcher } from './LanguageSwitcher';
import { localizePath, useI18n, type Locale } from '../i18n';
import { isModifiedLinkClick } from '../routes';

export interface SiteFooterProps {
  onNavigate: (path: string) => void;
  onSelectLocale: (locale: Locale) => void;
}

export function SiteFooter({ onNavigate, onSelectLocale }: SiteFooterProps) {
  const { locale, t } = useI18n();
  const localHref = (path: string) => localizePath(path, locale);

  const handleLinkClick = (e: MouseEvent<HTMLAnchorElement>, path: string) => {
    if (isModifiedLinkClick(e)) return;
    e.preventDefault();
    onNavigate(path);
  };

  return (
    <div
      className="mx-auto w-full px-[var(--space-4)] md:px-[var(--space-6)]"
      style={{ maxWidth: 'var(--container-max)' }}
    >
      <footer
        className="flex flex-col gap-[var(--space-3)] border-t py-[var(--space-6)] lg:flex-row lg:items-center lg:justify-between"
        style={{
          borderColor: 'var(--color-border)',
          color: 'var(--color-text-muted)',
          fontSize: 'var(--text-xs)',
        }}
      >
        <span className="inline-flex items-center gap-2 font-medium" style={{ color: 'var(--color-text)' }}>
          <img
            src="/favicon.ico"
            alt=""
            width={20}
            height={20}
            className="h-5 w-5 shrink-0"
          />
          <span>{t('brand.name')}</span>
        </span>
        <nav
          aria-label={t('footer.ariaLabel')}
          className="flex flex-wrap items-center gap-x-[var(--space-5)] gap-y-0 sm:gap-y-[var(--space-2)]"
        >
          <a
            href={localHref('/pdf')}
            onClick={(e) => handleLinkClick(e, '/pdf')}
            className="inline-flex min-h-[44px] items-center whitespace-nowrap transition-colors duration-150 hover:opacity-80 focus-visible:outline-2 focus-visible:outline-offset-2 sm:min-h-0"
            style={{ outlineColor: 'var(--color-accent)' }}
          >
            {t('footer.pdf')}
          </a>
          <a
            href={localHref('/convert')}
            onClick={(e) => handleLinkClick(e, '/convert')}
            className="inline-flex min-h-[44px] items-center whitespace-nowrap transition-colors duration-150 hover:opacity-80 focus-visible:outline-2 focus-visible:outline-offset-2 sm:min-h-0"
            style={{ outlineColor: 'var(--color-accent)' }}
          >
            {t('footer.convert')}
          </a>
          <a
            href={localHref('/image')}
            onClick={(e) => handleLinkClick(e, '/image')}
            className="inline-flex min-h-[44px] items-center whitespace-nowrap transition-colors duration-150 hover:opacity-80 focus-visible:outline-2 focus-visible:outline-offset-2 sm:min-h-0"
            style={{ outlineColor: 'var(--color-accent)' }}
          >
            {t('footer.image')}
          </a>
          <a
            href={localHref('/qr')}
            onClick={(e) => handleLinkClick(e, '/qr')}
            className="inline-flex min-h-[44px] items-center whitespace-nowrap transition-colors duration-150 hover:opacity-80 focus-visible:outline-2 focus-visible:outline-offset-2 sm:min-h-0"
            style={{ outlineColor: 'var(--color-accent)' }}
          >
            {t('footer.qr')}
          </a>
          <a
            href={localHref('/utilities')}
            onClick={(e) => handleLinkClick(e, '/utilities')}
            className="inline-flex min-h-[44px] items-center whitespace-nowrap transition-colors duration-150 hover:opacity-80 focus-visible:outline-2 focus-visible:outline-offset-2 sm:min-h-0"
            style={{ outlineColor: 'var(--color-accent)' }}
          >
            {t('footer.more')}
          </a>
          <a
            href={localHref('/developer')}
            onClick={(e) => handleLinkClick(e, '/developer')}
            className="inline-flex min-h-[44px] items-center whitespace-nowrap transition-colors duration-150 hover:opacity-80 focus-visible:outline-2 focus-visible:outline-offset-2 sm:min-h-0"
            style={{ outlineColor: 'var(--color-accent)' }}
          >
            {t('footer.developer')}
          </a>
          <a
            href={localHref('/private')}
            onClick={(e) => handleLinkClick(e, '/private')}
            className="inline-flex min-h-[44px] items-center whitespace-nowrap transition-colors duration-150 hover:opacity-80 focus-visible:outline-2 focus-visible:outline-offset-2 sm:min-h-0"
            style={{ outlineColor: 'var(--color-accent)' }}
          >
            {t('nav.private')}
          </a>
          <a
            href={localHref('/smartdrop')}
            onClick={(e) => handleLinkClick(e, '/smartdrop')}
            className="inline-flex min-h-[44px] items-center whitespace-nowrap transition-colors duration-150 hover:opacity-80 focus-visible:outline-2 focus-visible:outline-offset-2 sm:min-h-0"
            style={{ outlineColor: 'var(--color-accent)' }}
          >
            {t('smartDrop.page.heading')}
          </a>
          <a
            href={localHref('/guides')}
            onClick={(e) => handleLinkClick(e, '/guides')}
            className="inline-flex min-h-[44px] items-center whitespace-nowrap transition-colors duration-150 hover:opacity-80 focus-visible:outline-2 focus-visible:outline-offset-2 sm:min-h-0"
            style={{ outlineColor: 'var(--color-accent)' }}
          >
            {t('footer.guides')}
          </a>
          <a
            href={localHref('/privacy')}
            onClick={(e) => handleLinkClick(e, '/privacy')}
            className="inline-flex min-h-[44px] items-center whitespace-nowrap transition-colors duration-150 hover:opacity-80 focus-visible:outline-2 focus-visible:outline-offset-2 sm:min-h-0"
            style={{ outlineColor: 'var(--color-accent)' }}
          >
            {t('footer.privacy')}
          </a>
          <a
            href={localHref('/about')}
            onClick={(e) => handleLinkClick(e, '/about')}
            className="inline-flex min-h-[44px] items-center whitespace-nowrap transition-colors duration-150 hover:opacity-80 focus-visible:outline-2 focus-visible:outline-offset-2 sm:min-h-0"
            style={{ outlineColor: 'var(--color-accent)' }}
          >
            {t('footer.about')}
          </a>
          <LanguageSwitcher variant="footer" onSelectLocale={onSelectLocale} />
        </nav>
      </footer>
    </div>
  );
}
