import type { MouseEvent } from 'react';
import {
  ArrowLeftRight,
  ArrowRight,
  Code2,
  FileText,
  Image,
  Lock,
  QrCode,
  ShieldCheck,
  Wrench,
} from 'lucide-react';
import {
  CONVERT_GROUPS,
  IMAGE_GROUPS,
  PDF_GROUPS,
  PRIVACY_TOOL_GROUPS,
  QR_GROUPS,
  UTILITY_GROUPS,
} from '../routeMeta';
import { TOOL_ROUTES, isModifiedLinkClick } from '../routes';
import { HomeFaqSection } from './HomeFaqSection';
import { HomePrivacySection } from './HomePrivacySection';
import { HomeToolSection, type HomeToolSectionConfig } from './HomeToolSection';
import {
  HOME_CONVERT_PATHS,
  HOME_IMAGE_PATHS,
  HOME_PDF_PATHS,
  HOME_PRIVATE_PATHS,
  HOME_QR_PATHS,
  HOME_UTILITY_PATHS,
  POPULAR_HERO_TOOLS,
  pickHomeTools,
} from './homeConfig';
import { getToolCardIcon } from './toolIcons';
import { localizePath, useI18n, type TranslationKey } from '../i18n';
import { getHomeIntro } from '../lib/homeSeo';
import { isConvertHubTool } from '../lib/hubSeo';

export interface HomePageProps {
  onNavigate: (path: string) => void;
}

export function HomePage({ onNavigate }: HomePageProps) {
  const { locale, t } = useI18n();
  const pdfTools = TOOL_ROUTES.filter((route) => route.category === 'pdf');
  const imageTools = TOOL_ROUTES.filter((route) => route.category === 'image');
  const qrTools = TOOL_ROUTES.filter((route) => route.category === 'qr');
  const privateTools = TOOL_ROUTES.filter((route) => route.category === 'private');
  const utilityTools = TOOL_ROUTES.filter((route) => route.category === 'utilities');
  const developerTools = TOOL_ROUTES.filter((route) => route.category === 'developer');
  const convertToolCount = TOOL_ROUTES.filter(isConvertHubTool).length;
  const pdfGroupCount = pdfTools.filter((route) => PDF_GROUPS.includes(route.group)).length;
  const toolSectionPairs: ReadonlyArray<[HomeToolSectionConfig, HomeToolSectionConfig]> = [
    [
      {
        headingId: 'home-pdf-heading',
        title: t('home.sections.pdf'),
        count: pdfGroupCount,
        hubPath: '/pdf',
        groups: PDF_GROUPS,
        tools: pickHomeTools(HOME_PDF_PATHS),
      },
      {
        headingId: 'home-image-heading',
        title: t('home.sections.image'),
        count: imageTools.length,
        hubPath: '/image',
        groups: IMAGE_GROUPS,
        tools: pickHomeTools(HOME_IMAGE_PATHS),
      },
    ],
    [
      {
        headingId: 'home-convert-heading',
        title: t('home.sections.convert'),
        count: convertToolCount,
        hubPath: '/convert',
        groups: CONVERT_GROUPS,
        tools: pickHomeTools(HOME_CONVERT_PATHS),
      },
      {
        headingId: 'home-qr-heading',
        title: t('home.sections.qr'),
        count: qrTools.length,
        hubPath: '/qr',
        groups: QR_GROUPS,
        tools: pickHomeTools(HOME_QR_PATHS),
      },
    ],
    [
      {
        headingId: 'home-private-heading',
        title: t('nav.private'),
        count: privateTools.length,
        hubPath: '/private',
        groups: PRIVACY_TOOL_GROUPS,
        tools: pickHomeTools(HOME_PRIVATE_PATHS),
      },
      {
        headingId: 'home-utilities-heading',
        title: t('nav.more'),
        count: utilityTools.length,
        hubPath: '/utilities',
        groups: UTILITY_GROUPS,
        tools: pickHomeTools(HOME_UTILITY_PATHS),
      },
    ],
  ];
  const categoryTiles = [
    { path: '/pdf', labelKey: 'nav.pdf' as TranslationKey, count: pdfGroupCount, Icon: FileText },
    { path: '/convert', labelKey: 'nav.convert' as TranslationKey, count: convertToolCount, Icon: ArrowLeftRight },
    { path: '/image', labelKey: 'nav.image' as TranslationKey, count: imageTools.length, Icon: Image },
    { path: '/qr', labelKey: 'nav.qr' as TranslationKey, count: qrTools.length, Icon: QrCode },
    { path: '/private', labelKey: 'nav.private' as TranslationKey, count: privateTools.length, Icon: ShieldCheck },
    { path: '/utilities', labelKey: 'nav.more' as TranslationKey, count: utilityTools.length, Icon: Wrench },
    { path: '/developer', labelKey: 'footer.developer' as TranslationKey, count: developerTools.length, Icon: Code2 },
  ];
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
      {/* Hero */}
      <section className="py-[var(--space-6)] md:py-[var(--space-8)]">
        <div className="grid grid-cols-1 gap-[var(--space-6)] lg:grid-cols-12 lg:items-center lg:gap-[var(--space-8)]">
          <div className="flex min-w-0 flex-col justify-center lg:col-span-6">
            <h1
              className="max-w-2xl font-semibold tracking-tight"
              style={{
                color: 'var(--color-text)',
                fontSize: 'clamp(2rem, 5vw, 3.25rem)',
                lineHeight: 1.08,
                textWrap: 'balance',
              }}
            >
              {t('home.hero.title')}
            </h1>
            <p
              className="mt-[var(--space-4)] max-w-xl leading-relaxed"
              style={{
                color: 'var(--color-text-muted)',
                fontSize: 'var(--text-base)',
              }}
            >
              {t('home.hero.subtitle')}
            </p>

            <div className="mt-[var(--space-5)] flex flex-col gap-[var(--space-3)] sm:flex-row sm:items-center">
              <a
                href={localHref('/pdf')}
                onClick={(e) => handleLinkClick(e, '/pdf')}
                className="inline-flex min-h-[44px] items-center justify-center rounded-[var(--radius-md)] px-[var(--space-5)] text-[var(--text-sm)] font-medium transition-opacity duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 active:opacity-90"
                style={{
                  backgroundColor: 'var(--color-accent)',
                  color: '#ffffff',
                  outlineColor: 'var(--color-accent)',
                }}
              >
                {t('home.hero.browsePdf')}
              </a>
              <a
                href={localHref('/image')}
                onClick={(e) => handleLinkClick(e, '/image')}
                className="inline-flex min-h-[44px] items-center justify-center rounded-[var(--radius-md)] border border-[var(--color-border)] bg-[var(--color-surface)] px-[var(--space-5)] text-[var(--text-sm)] font-medium transition-colors duration-150 hover:border-[var(--color-accent)] hover:bg-[var(--color-accent-soft)] focus-visible:outline-2 focus-visible:outline-offset-2"
                style={{
                  color: 'var(--color-text)',
                  outlineColor: 'var(--color-accent)',
                }}
              >
                {t('home.hero.browseImage')}
              </a>
            </div>
          </div>

          <aside
            aria-label={t('home.quickStart.ariaLabel')}
            className="flex flex-col justify-between rounded-[var(--radius-lg)] border p-[var(--space-4)] lg:col-span-6"
            style={{
              backgroundColor: 'var(--color-surface)',
              borderColor: 'var(--color-border)',
            }}
          >
            <div>
              <h2
                className="font-semibold tracking-tight"
                style={{ color: 'var(--color-text)', fontSize: 'var(--text-base)' }}
              >
                {t('home.quickStart.title')}
              </h2>
              <ul className="mt-[var(--space-3)] grid grid-cols-1 gap-[var(--space-2)] sm:grid-cols-2">
                {POPULAR_HERO_TOOLS.map((item) => {
                  const Icon = getToolCardIcon(item.path, 'Organize');
                  return (
                    <li key={item.path}>
                      <a
                        href={localHref(item.path)}
                        onClick={(e) => handleLinkClick(e, item.path)}
                        className="flex min-h-[56px] h-full items-center gap-[var(--space-3)] rounded-[var(--radius-md)] border px-[var(--space-3)] py-[var(--space-2)] transition-opacity duration-150 hover:opacity-80 focus-visible:outline-2 focus-visible:outline-offset-2"
                        style={{
                          backgroundColor: 'var(--color-bg)',
                          borderColor: 'var(--color-border)',
                          outlineColor: 'var(--color-accent)',
                        }}
                      >
                        <span
                          className="flex h-8 w-8 shrink-0 items-center justify-center rounded-[var(--radius-sm)]"
                          style={{
                            backgroundColor: 'var(--color-accent-soft)',
                            color: 'var(--color-accent)',
                          }}
                          aria-hidden="true"
                        >
                          <Icon size={16} strokeWidth={1.75} />
                        </span>
                        <span className="min-w-0">
                          <span
                            className="block font-semibold leading-tight"
                            style={{ color: 'var(--color-text)', fontSize: 'var(--text-sm)' }}
                          >
                            {t(item.labelKey)}
                          </span>
                          <span
                            className="mt-0.5 block leading-snug"
                            style={{ color: 'var(--color-text-muted)', fontSize: 'var(--text-xs)' }}
                          >
                            {t(item.hintKey)}
                          </span>
                        </span>
                      </a>
                    </li>
                  );
                })}
              </ul>
            </div>

            <div
              className="mt-[var(--space-3)] flex items-center gap-2 border-t pt-[var(--space-3)] text-[var(--text-xs)]"
              style={{
                borderColor: 'var(--color-border)',
                color: 'var(--color-text-muted)',
              }}
            >
              <Lock
                size={13}
                strokeWidth={1.75}
                className="shrink-0"
                style={{ color: 'var(--color-accent)' }}
                aria-hidden="true"
              />
              <span>{t('home.quickStart.footer')}</span>
            </div>
          </aside>
        </div>
      </section>

      {/* 7-tile category strip */}
      <section aria-label={t('home.categories.ariaLabel')} className="pb-[var(--space-6)]">
        <div className="grid grid-cols-2 gap-[var(--space-3)] sm:grid-cols-12 lg:grid-cols-7">
          {categoryTiles.map(({ path, labelKey, count, Icon }, index) => {
            const spanClass =
              index < 4
                ? 'sm:col-span-3 lg:col-span-1'
                : index === categoryTiles.length - 1
                  ? 'col-span-2 sm:col-span-4 lg:col-span-1'
                  : 'sm:col-span-4 lg:col-span-1';
            return (
              <a
                key={path}
                href={localHref(path)}
                onClick={(e) => handleLinkClick(e, path)}
                className={`flex min-h-[44px] flex-col items-center justify-center gap-2 rounded-[var(--radius-lg)] border border-[var(--color-border)] px-[var(--space-3)] py-[var(--space-3)] text-center transition-[border-color,box-shadow] duration-150 hover:border-[var(--color-accent)] hover:shadow-sm focus-visible:outline-2 focus-visible:outline-offset-2 ${spanClass}`}
                style={{
                  backgroundColor: 'var(--color-surface)',
                  outlineColor: 'var(--color-accent)',
                }}
              >
                <span
                  className="flex h-8 w-8 shrink-0 items-center justify-center rounded-[var(--radius-sm)]"
                  style={{
                    backgroundColor: 'var(--color-accent-soft)',
                    color: 'var(--color-accent)',
                  }}
                  aria-hidden="true"
                >
                  <Icon size={16} strokeWidth={1.75} />
                </span>
                <span className="min-w-0 leading-tight">
                  <span
                    className="block font-semibold"
                    style={{ color: 'var(--color-text)', fontSize: 'var(--text-xs)' }}
                  >
                    {t(labelKey)}
                  </span>
                  <span
                    className="mt-0.5 block tabular-nums"
                    style={{ color: 'var(--color-text-muted)', fontSize: 'var(--text-xs)' }}
                  >
                    {count}
                  </span>
                </span>
              </a>
            );
          })}
        </div>
      </section>

      {/* Category sections: stacked on mobile/tablet (2-col sm/md, 4-col lg), paired 2 + 2 = 4 cards wide on xl (1280px+) desktop */}
      {toolSectionPairs.map(([left, right]) => (
        <div
          key={`${left.headingId}-${right.headingId}`}
          className="grid grid-cols-1 gap-y-[var(--space-6)] border-t py-[var(--space-6)] xl:grid-cols-2 xl:gap-x-[var(--space-8)]"
          style={{ borderColor: 'var(--color-border)' }}
        >
          <HomeToolSection section={left} onNavigate={onNavigate} />
          <HomeToolSection section={right} isSecondInPair onNavigate={onNavigate} />
        </div>
      ))}

      {/* Home introduction */}
      {(() => {
        const homeIntro = getHomeIntro(locale);
        return (
          <section
            aria-labelledby="home-intro-heading"
            className="border-t py-[var(--space-6)]"
            style={{ borderColor: 'var(--color-border)' }}
          >
            <div className="grid grid-cols-1 gap-[var(--space-4)] lg:grid-cols-12 lg:gap-[var(--space-8)]">
              <div className="flex flex-col items-start gap-[var(--space-2)] lg:col-span-4">
                <h2
                  id="home-intro-heading"
                  className="font-semibold tracking-tight"
                  style={{ color: 'var(--color-text)', fontSize: 'var(--text-xl)' }}
                >
                  {homeIntro.heading}
                </h2>
                <a
                  href={localHref('/guides')}
                  onClick={(e) => handleLinkClick(e, '/guides')}
                  className="inline-flex min-h-[44px] items-center gap-1.5 rounded-[var(--radius-md)] text-[var(--text-sm)] font-medium focus-visible:outline-2 focus-visible:outline-offset-2 sm:min-h-0"
                  style={{ color: 'var(--color-accent)', outlineColor: 'var(--color-accent)' }}
                >
                  <span>{t('footer.guides')}</span>
                  <ArrowRight size={14} strokeWidth={2} aria-hidden="true" />
                </a>
              </div>
              <div className="space-y-[var(--space-3)] lg:col-span-8">
                {homeIntro.paragraphs.map((paragraph, index) => (
                  <p
                    key={index}
                    className="leading-relaxed"
                    style={{ color: 'var(--color-text-muted)', fontSize: 'var(--text-sm)' }}
                  >
                    {paragraph}
                  </p>
                ))}
              </div>
            </div>
          </section>
        );
      })()}

      {/* Why use private tools + Privacy explainer */}
      <HomePrivacySection onNavigate={onNavigate} />

      {/* FAQ */}
      <HomeFaqSection />
    </div>
  );
}

export default HomePage;
