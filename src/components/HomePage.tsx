import type { MouseEvent } from 'react';
import {
  ArrowLeftRight,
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
import { TOOL_ROUTES, isModifiedLinkClick, type ToolRoute } from '../routes';
import { ToolGroupList } from './ToolGroupList';
import { getToolCardIcon } from './toolIcons';
import { localizePath, useI18n, type TranslationKey } from '../i18n';
import { getHomeIntro } from '../lib/homeSeo';
import { isConvertHubTool } from '../lib/hubSeo';

export interface HomePageProps {
  onNavigate: (path: string) => void;
}

const HOME_FAQS: ReadonlyArray<{
  questionKey: TranslationKey;
  answerKey: TranslationKey;
}> = [
  { questionKey: 'home.faq.q1.question', answerKey: 'home.faq.q1.answer' },
  { questionKey: 'home.faq.q2.question', answerKey: 'home.faq.q2.answer' },
  { questionKey: 'home.faq.q3.question', answerKey: 'home.faq.q3.answer' },
  { questionKey: 'home.faq.q4.question', answerKey: 'home.faq.q4.answer' },
  { questionKey: 'home.faq.q5.question', answerKey: 'home.faq.q5.answer' },
  { questionKey: 'home.faq.q6.question', answerKey: 'home.faq.q6.answer' },
];

const POPULAR_HERO_TOOLS: ReadonlyArray<{
  path: string;
  labelKey: TranslationKey;
  hintKey: TranslationKey;
}> = [
  { path: '/pdf/merge', labelKey: 'home.quickStart.mergePdf.label', hintKey: 'home.quickStart.mergePdf.hint' },
  { path: '/pdf/compress', labelKey: 'home.quickStart.compressPdf.label', hintKey: 'home.quickStart.compressPdf.hint' },
  { path: '/convert/word-to-pdf', labelKey: 'home.quickStart.wordToPdf.label', hintKey: 'home.quickStart.wordToPdf.hint' },
  { path: '/pdf/sign', labelKey: 'home.quickStart.signPdf.label', hintKey: 'home.quickStart.signPdf.hint' },
  { path: '/image/compress', labelKey: 'home.quickStart.compressImage.label', hintKey: 'home.quickStart.compressImage.hint' },
  { path: '/qr/qr-generator', labelKey: 'home.quickStart.qrGenerator.label', hintKey: 'home.quickStart.qrGenerator.hint' },
];

const HOME_PDF_PATHS: readonly string[] = [
  '/pdf/merge',
  '/pdf/split',
  '/pdf/compress',
  '/pdf/editor',
  '/pdf/sign',
  '/pdf/redact',
  '/pdf/lock',
  '/pdf/unlock',
];

const HOME_CONVERT_PATHS: readonly string[] = [
  '/convert/pdf-to-word',
  '/convert/word-to-pdf',
  '/pdf/images-to-pdf',
  '/pdf/ocr',
];

const HOME_IMAGE_PATHS: readonly string[] = [
  '/image/compress',
  '/image/resize',
  '/image/editor',
  '/image/remove-background',
  '/image/heic-converter',
  '/image/id-card-merger',
  '/image/passport-photo-sheet',
  '/image/blur',
];

const HOME_QR_PATHS: readonly string[] = [
  '/qr/qr-generator',
  '/qr/qr-reader',
  '/qr/upi-qr',
  '/qr/wifi-qr',
];

const HOME_PRIVATE_PATHS: readonly string[] = [
  '/private/lock-file',
  '/private/password-generator',
  '/private/clean-url',
  '/private/sha256',
];

const HOME_UTILITY_PATHS: readonly string[] = [
  '/utilities/zip',
  '/utilities/word-counter',
  '/utilities/age-calculator',
  '/utilities/diff-checker',
];

function pickHomeTools(paths: readonly string[]): ToolRoute[] {
  const byPath = new Map(TOOL_ROUTES.map((route) => [route.path, route]));
  return paths
    .map((path) => byPath.get(path))
    .filter((route): route is ToolRoute => route !== undefined);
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
  const homePdfTools = pickHomeTools(HOME_PDF_PATHS);
  const homeConvertTools = pickHomeTools(HOME_CONVERT_PATHS);
  const homeImageTools = pickHomeTools(HOME_IMAGE_PATHS);
  const homeQrTools = pickHomeTools(HOME_QR_PATHS);
  const homePrivateTools = pickHomeTools(HOME_PRIVATE_PATHS);
  const homeUtilityTools = pickHomeTools(HOME_UTILITY_PATHS);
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
                className="inline-flex min-h-[44px] items-center justify-center rounded-[var(--radius-md)] border px-[var(--space-5)] text-[var(--text-sm)] font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2"
                style={{
                  backgroundColor: 'var(--color-surface)',
                  borderColor: 'var(--color-border)',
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
                className={`flex min-h-[44px] flex-col items-center justify-center gap-2 rounded-[var(--radius-lg)] border px-[var(--space-3)] py-[var(--space-3)] text-center transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 ${spanClass}`}
                style={{
                  backgroundColor: 'var(--color-surface)',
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

      {/* Category sections: stacked on mobile/tablet (3-col on tablet), paired 2 + 2 = 4 cards wide on xl (1280px+) desktop */}
      {/* Pair 1: PDF Tools (8) + Image Tools (8) */}
      <div
        className="grid grid-cols-1 gap-y-[var(--space-6)] border-t py-[var(--space-6)] xl:grid-cols-2 xl:gap-x-[var(--space-8)]"
        style={{ borderColor: 'var(--color-border)' }}
      >
        <section aria-labelledby="home-pdf-heading" className="min-w-0">
          <div className="mb-[var(--space-4)] flex items-baseline justify-between gap-[var(--space-4)]">
            <h2
              id="home-pdf-heading"
              className="font-semibold tracking-tight"
              style={{ color: 'var(--color-text)', fontSize: 'var(--text-xl)' }}
            >
              {t('home.sections.pdf')}
              <span
                className="ml-2 font-normal tabular-nums"
                style={{ color: 'var(--color-text-muted)', fontSize: 'var(--text-sm)' }}
              >
                · {pdfGroupCount}
              </span>
            </h2>
            <a
              href={localHref('/pdf')}
              onClick={(e) => handleLinkClick(e, '/pdf')}
              className="shrink-0 whitespace-nowrap text-[var(--text-sm)] font-medium focus-visible:outline-2 focus-visible:outline-offset-2"
              style={{ color: 'var(--color-accent)', outlineColor: 'var(--color-accent)' }}
            >
              {t('home.sections.viewAll')}
            </a>
          </div>

          <ToolGroupList
            groups={PDF_GROUPS}
            tools={homePdfTools}
            onNavigate={onNavigate}
            showGroupHeadings={false}
            preserveOrder
            pairedOnDesktop
          />
        </section>

        <section
          aria-labelledby="home-image-heading"
          className="min-w-0 border-t pt-[var(--space-6)] xl:border-t-0 xl:pt-0"
          style={{ borderColor: 'var(--color-border)' }}
        >
          <div className="mb-[var(--space-4)] flex items-baseline justify-between gap-[var(--space-4)]">
            <h2
              id="home-image-heading"
              className="font-semibold tracking-tight"
              style={{ color: 'var(--color-text)', fontSize: 'var(--text-xl)' }}
            >
              {t('home.sections.image')}
              <span
                className="ml-2 font-normal tabular-nums"
                style={{ color: 'var(--color-text-muted)', fontSize: 'var(--text-sm)' }}
              >
                · {imageTools.length}
              </span>
            </h2>
            <a
              href={localHref('/image')}
              onClick={(e) => handleLinkClick(e, '/image')}
              className="shrink-0 whitespace-nowrap text-[var(--text-sm)] font-medium focus-visible:outline-2 focus-visible:outline-offset-2"
              style={{ color: 'var(--color-accent)', outlineColor: 'var(--color-accent)' }}
            >
              {t('home.sections.viewAll')}
            </a>
          </div>

          <ToolGroupList
            groups={IMAGE_GROUPS}
            tools={homeImageTools}
            onNavigate={onNavigate}
            showGroupHeadings={false}
            preserveOrder
            pairedOnDesktop
          />
        </section>
      </div>

      {/* Pair 2: Convert (4) + QR Tools (4) */}
      <div
        className="grid grid-cols-1 gap-y-[var(--space-6)] border-t py-[var(--space-6)] xl:grid-cols-2 xl:gap-x-[var(--space-8)]"
        style={{ borderColor: 'var(--color-border)' }}
      >
        <section aria-labelledby="home-convert-heading" className="min-w-0">
          <div className="mb-[var(--space-4)] flex items-baseline justify-between gap-[var(--space-4)]">
            <h2
              id="home-convert-heading"
              className="font-semibold tracking-tight"
              style={{ color: 'var(--color-text)', fontSize: 'var(--text-xl)' }}
            >
              {t('home.sections.convert')}
              <span
                className="ml-2 font-normal tabular-nums"
                style={{ color: 'var(--color-text-muted)', fontSize: 'var(--text-sm)' }}
              >
                · {convertToolCount}
              </span>
            </h2>
            <a
              href={localHref('/convert')}
              onClick={(e) => handleLinkClick(e, '/convert')}
              className="shrink-0 whitespace-nowrap text-[var(--text-sm)] font-medium focus-visible:outline-2 focus-visible:outline-offset-2"
              style={{ color: 'var(--color-accent)', outlineColor: 'var(--color-accent)' }}
            >
              {t('home.sections.viewAll')}
            </a>
          </div>

          <ToolGroupList
            groups={CONVERT_GROUPS}
            tools={homeConvertTools}
            onNavigate={onNavigate}
            showGroupHeadings={false}
            preserveOrder
            pairedOnDesktop
          />
        </section>

        <section
          aria-labelledby="home-qr-heading"
          className="min-w-0 border-t pt-[var(--space-6)] xl:border-t-0 xl:pt-0"
          style={{ borderColor: 'var(--color-border)' }}
        >
          <div className="mb-[var(--space-4)] flex items-baseline justify-between gap-[var(--space-4)]">
            <h2
              id="home-qr-heading"
              className="font-semibold tracking-tight"
              style={{ color: 'var(--color-text)', fontSize: 'var(--text-xl)' }}
            >
              {t('home.sections.qr')}
              <span
                className="ml-2 font-normal tabular-nums"
                style={{ color: 'var(--color-text-muted)', fontSize: 'var(--text-sm)' }}
              >
                · {qrTools.length}
              </span>
            </h2>
            <a
              href={localHref('/qr')}
              onClick={(e) => handleLinkClick(e, '/qr')}
              className="shrink-0 whitespace-nowrap text-[var(--text-sm)] font-medium focus-visible:outline-2 focus-visible:outline-offset-2"
              style={{ color: 'var(--color-accent)', outlineColor: 'var(--color-accent)' }}
            >
              {t('home.sections.viewAll')}
            </a>
          </div>

          <ToolGroupList
            groups={QR_GROUPS}
            tools={homeQrTools}
            onNavigate={onNavigate}
            showGroupHeadings={false}
            preserveOrder
            pairedOnDesktop
          />
        </section>
      </div>

      {/* Pair 3: Privacy Tools (4) + More Tools (4) */}
      <div
        className="grid grid-cols-1 gap-y-[var(--space-6)] border-t py-[var(--space-6)] xl:grid-cols-2 xl:gap-x-[var(--space-8)]"
        style={{ borderColor: 'var(--color-border)' }}
      >
        <section aria-labelledby="home-private-heading" className="min-w-0">
          <div className="mb-[var(--space-4)] flex items-baseline justify-between gap-[var(--space-4)]">
            <h2
              id="home-private-heading"
              className="font-semibold tracking-tight"
              style={{ color: 'var(--color-text)', fontSize: 'var(--text-xl)' }}
            >
              {t('nav.private')}
              <span
                className="ml-2 font-normal tabular-nums"
                style={{ color: 'var(--color-text-muted)', fontSize: 'var(--text-sm)' }}
              >
                · {privateTools.length}
              </span>
            </h2>
            <a
              href={localHref('/private')}
              onClick={(e) => handleLinkClick(e, '/private')}
              className="shrink-0 whitespace-nowrap text-[var(--text-sm)] font-medium focus-visible:outline-2 focus-visible:outline-offset-2"
              style={{ color: 'var(--color-accent)', outlineColor: 'var(--color-accent)' }}
            >
              {t('home.sections.viewAll')}
            </a>
          </div>

          <ToolGroupList
            groups={PRIVACY_TOOL_GROUPS}
            tools={homePrivateTools}
            onNavigate={onNavigate}
            showGroupHeadings={false}
            preserveOrder
            pairedOnDesktop
          />
        </section>

        <section
          aria-labelledby="home-utilities-heading"
          className="min-w-0 border-t pt-[var(--space-6)] xl:border-t-0 xl:pt-0"
          style={{ borderColor: 'var(--color-border)' }}
        >
          <div className="mb-[var(--space-4)] flex items-baseline justify-between gap-[var(--space-4)]">
            <h2
              id="home-utilities-heading"
              className="font-semibold tracking-tight"
              style={{ color: 'var(--color-text)', fontSize: 'var(--text-xl)' }}
            >
              {t('nav.more')}
              <span
                className="ml-2 font-normal tabular-nums"
                style={{ color: 'var(--color-text-muted)', fontSize: 'var(--text-sm)' }}
              >
                · {utilityTools.length}
              </span>
            </h2>
            <a
              href={localHref('/utilities')}
              onClick={(e) => handleLinkClick(e, '/utilities')}
              className="shrink-0 whitespace-nowrap text-[var(--text-sm)] font-medium focus-visible:outline-2 focus-visible:outline-offset-2"
              style={{ color: 'var(--color-accent)', outlineColor: 'var(--color-accent)' }}
            >
              {t('home.sections.viewAll')}
            </a>
          </div>

          <ToolGroupList
            groups={UTILITY_GROUPS}
            tools={homeUtilityTools}
            onNavigate={onNavigate}
            showGroupHeadings={false}
            preserveOrder
            pairedOnDesktop
          />
        </section>
      </div>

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
              <h2
                id="home-intro-heading"
                className="font-semibold tracking-tight lg:col-span-4"
                style={{ color: 'var(--color-text)', fontSize: 'var(--text-xl)' }}
              >
                {homeIntro.heading}
              </h2>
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
      <section
        aria-labelledby="home-why-private-heading"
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
          <div className="flex min-w-0 flex-col justify-start gap-[var(--space-4)]">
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
          </div>

          <div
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
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section
        aria-labelledby="home-faq-heading"
        className="border-t py-[var(--space-8)]"
        style={{ borderColor: 'var(--color-border)' }}
      >
        <h2
          id="home-faq-heading"
          className="mb-[var(--space-5)] font-semibold tracking-tight"
          style={{ color: 'var(--color-text)', fontSize: 'var(--text-xl)' }}
        >
          {t('home.faq.title')}
        </h2>
        <dl className="grid grid-cols-1 gap-[var(--space-5)] md:grid-cols-2">
          {HOME_FAQS.map((faq) => (
            <div
              key={faq.questionKey}
              className="rounded-[var(--radius-lg)] border p-[var(--space-4)]"
              style={{
                backgroundColor: 'var(--color-surface)',
                borderColor: 'var(--color-border)',
              }}
            >
              <dt
                className="font-semibold"
                style={{ color: 'var(--color-text)', fontSize: 'var(--text-sm)' }}
              >
                {t(faq.questionKey)}
              </dt>
              <dd
                className="mt-1.5 leading-relaxed"
                style={{ color: 'var(--color-text-muted)', fontSize: 'var(--text-sm)' }}
              >
                {t(faq.answerKey)}
              </dd>
            </div>
          ))}
        </dl>
      </section>
    </div>
  );
}

export default HomePage;
