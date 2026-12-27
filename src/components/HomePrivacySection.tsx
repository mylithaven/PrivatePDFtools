import type { MouseEvent } from 'react';
import { Lock } from 'lucide-react';
import { localizePath, useI18n } from '../i18n';
import { isModifiedLinkClick } from '../routes';

export interface HomePrivacySectionProps {
  onNavigate: (path: string) => void;
}

export function HomePrivacySection({ onNavigate }: HomePrivacySectionProps) {
  const { locale, t } = useI18n();
  const localHref = (path: string) => localizePath(path, locale);

  const handleLinkClick = (e: MouseEvent<HTMLAnchorElement>, path: string) => {
    if (isModifiedLinkClick(e)) return;
    e.preventDefault();
    onNavigate(path);
  };

  return (
    <div
      className="border-t py-[var(--space-6)]"
      style={{ borderColor: 'var(--color-border)' }}
    >
      <div
        className="grid grid-cols-1 gap-[var(--space-6)] rounded-[var(--radius-lg)] border p-[var(--space-5)] md:grid-cols-2 md:gap-[var(--space-8)]"
        style={{
          backgroundColor: 'var(--color-surface)',
          borderColor: 'var(--color-border)',
        }}
      >
        <section
          aria-labelledby="home-why-private-heading"
          className="flex min-w-0 flex-col justify-start gap-[var(--space-4)]"
        >
          <div className="space-y-[var(--space-3)]">
            <h2
              id="home-why-private-heading"
              className="font-semibold tracking-tight"
              style={{ color: 'var(--color-text)', fontSize: 'var(--text-xl)' }}
            >
              {t('home.whyPrivate.title')}
            </h2>
            <p
              className="leading-relaxed"
              style={{ color: 'var(--color-text-muted)', fontSize: 'var(--text-sm)' }}
            >
              {t('home.whyPrivate.intro')}
            </p>
            <ul
              className="grid list-disc grid-cols-1 gap-x-6 gap-y-1.5 pl-5 leading-relaxed sm:grid-cols-2"
              style={{ color: 'var(--color-text-muted)', fontSize: 'var(--text-sm)' }}
            >
              <li>{t('home.whyPrivate.risk1')}</li>
              <li>{t('home.whyPrivate.risk2')}</li>
              <li>{t('home.whyPrivate.risk3')}</li>
              <li>{t('home.whyPrivate.risk4')}</li>
            </ul>
            <p
              className="leading-relaxed"
              style={{ color: 'var(--color-text)', fontSize: 'var(--text-sm)' }}
            >
              {t('home.whyPrivate.summary')}
            </p>
          </div>

          <a
            href={localHref('/about')}
            onClick={(e) => handleLinkClick(e, '/about')}
            className="inline-flex min-h-[44px] w-fit items-center rounded-[var(--radius-md)] text-[var(--text-sm)] font-medium focus-visible:outline-2 focus-visible:outline-offset-2"
            style={{ color: 'var(--color-accent)', outlineColor: 'var(--color-accent)' }}
          >
            {t('home.whyPrivate.readMore')}
          </a>
        </section>

        <section
          aria-labelledby="home-privacy-heading"
          className="flex min-w-0 flex-col justify-start gap-[var(--space-4)] border-t pt-[var(--space-6)] md:border-t-0 md:border-l md:pl-[var(--space-8)] md:pt-0"
          style={{ borderColor: 'var(--color-border)' }}
        >
          <div className="flex items-start gap-[var(--space-3)]">
            <Lock
              size={18}
              strokeWidth={1.75}
              className="mt-0.5 shrink-0"
              style={{ color: 'var(--color-accent)' }}
              aria-hidden="true"
            />
            <div className="space-y-2">
              <h2
                id="home-privacy-heading"
                className="font-semibold tracking-tight"
                style={{ color: 'var(--color-text)', fontSize: 'var(--text-xl)' }}
              >
                {t('home.privacy.title')}
              </h2>
              <p
                className="leading-relaxed"
                style={{ color: 'var(--color-text-muted)', fontSize: 'var(--text-sm)' }}
              >
                {t('home.privacy.body')}
              </p>
            </div>
          </div>

          <a
            href={localHref('/privacy')}
            onClick={(e) => handleLinkClick(e, '/privacy')}
            className="inline-flex min-h-[44px] w-fit items-center rounded-[var(--radius-md)] text-[var(--text-sm)] font-medium focus-visible:outline-2 focus-visible:outline-offset-2"
            style={{ color: 'var(--color-accent)', outlineColor: 'var(--color-accent)' }}
          >
            {t('home.privacy.readMore')}
          </a>
        </section>
      </div>
    </div>
  );
}
