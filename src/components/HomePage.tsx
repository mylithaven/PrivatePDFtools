import type { MouseEvent } from 'react';
import { ChevronRight, Lock } from 'lucide-react';
import { CONVERT_GROUPS, IMAGE_GROUPS, PDF_GROUPS, QR_GROUPS } from '../routeMeta';
import { TOOL_ROUTES, isModifiedLinkClick } from '../routes';
import { ToolGroupList } from './ToolGroupList';
import { LanguageSwitcher } from './LanguageSwitcher';
import { localizePath, useI18n, type Locale, type TranslationKey } from '../i18n';
import { getHomeIntro } from '../lib/homeSeo';

export interface HomePageProps {
  onNavigate: (path: string) => void;
  onSelectLocale: (locale: Locale) => void;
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

export function HomePage({ onNavigate, onSelectLocale }: HomePageProps) {
  const { locale, t } = useI18n();
  const pdfTools = TOOL_ROUTES.filter((route) => route.category === 'pdf');
  const imageTools = TOOL_ROUTES.filter((route) => route.category === 'image');
  const qrTools = TOOL_ROUTES.filter((route) => route.category === 'qr');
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
      <section className="py-[var(--space-8)] md:py-[var(--space-12)]">
        <div className="grid grid-cols-1 gap-[var(--space-8)] lg:grid-cols-12 lg:items-stretch">
          <div className="flex min-w-0 flex-col justify-center lg:col-span-7">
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

            <div className="mt-[var(--space-6)] flex flex-col gap-[var(--space-3)] sm:flex-row sm:items-center">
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
            className="flex flex-col justify-between rounded-[var(--radius-lg)] border p-[var(--space-5)] lg:col-span-5"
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
              <ul
                className="mt-[var(--space-3)] divide-y"
                style={{ borderColor: 'var(--color-border)' }}
              >
                {POPULAR_HERO_TOOLS.map((item) => (
                  <li key={item.path} style={{ borderColor: 'var(--color-border)' }}>
                    <a
                      href={localHref(item.path)}
                      onClick={(e) => handleLinkClick(e, item.path)}
                      className="flex min-h-[44px] items-center justify-between gap-[var(--space-3)] py-2 transition-opacity duration-150 hover:opacity-80 focus-visible:outline-2 focus-visible:outline-offset-2"
                      style={{ outlineColor: 'var(--color-accent)' }}
                    >
                      <span
                        className="font-medium"
                        style={{ color: 'var(--color-text)', fontSize: 'var(--text-sm)' }}
                      >
                        {t(item.hintKey)}
                      </span>
                      <ChevronRight
                        size={15}
                        strokeWidth={1.75}
                        className="shrink-0"
                        style={{ color: 'var(--color-text-muted)' }}
                        aria-hidden="true"
                      />
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div
              className="mt-[var(--space-4)] flex items-center gap-2 border-t pt-[var(--space-3)] text-[var(--text-xs)]"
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

      {/* Category sections */}
      {/* PDF Tools */}
          <section
            aria-labelledby="home-pdf-heading"
            className="border-t py-[var(--space-8)]"
            style={{ borderColor: 'var(--color-border)' }}
          >
            <div className="mb-[var(--space-5)] flex items-baseline justify-between gap-[var(--space-4)]">
              <h2
                id="home-pdf-heading"
                className="font-semibold tracking-tight"
                style={{ color: 'var(--color-text)', fontSize: 'var(--text-xl)' }}
              >
                {t('home.sections.pdf')}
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
              tools={pdfTools}
              onNavigate={onNavigate}
            />
          </section>

          {/* Convert */}
          <section
            aria-labelledby="home-convert-heading"
            className="border-t py-[var(--space-8)]"
            style={{ borderColor: 'var(--color-border)' }}
          >
            <div className="mb-[var(--space-5)] flex items-baseline justify-between gap-[var(--space-4)]">
              <h2
                id="home-convert-heading"
                className="font-semibold tracking-tight"
                style={{ color: 'var(--color-text)', fontSize: 'var(--text-xl)' }}
              >
                {t('home.sections.convert')}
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
              tools={pdfTools}
              onNavigate={onNavigate}
            />
          </section>

          {/* Image Tools */}
          <section
            aria-labelledby="home-image-heading"
            className="border-t py-[var(--space-8)]"
            style={{ borderColor: 'var(--color-border)' }}
          >
            <div className="mb-[var(--space-5)] flex items-baseline justify-between gap-[var(--space-4)]">
              <h2
                id="home-image-heading"
                className="font-semibold tracking-tight"
                style={{ color: 'var(--color-text)', fontSize: 'var(--text-xl)' }}
              >
                {t('home.sections.image')}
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
              tools={imageTools}
              onNavigate={onNavigate}
            />
          </section>

          {/* QR Tools */}
          <section
            aria-labelledby="home-qr-heading"
            className="border-t py-[var(--space-8)]"
            style={{ borderColor: 'var(--color-border)' }}
          >
            <div className="mb-[var(--space-5)] flex items-baseline justify-between gap-[var(--space-4)]">
              <h2
                id="home-qr-heading"
                className="font-semibold tracking-tight"
                style={{ color: 'var(--color-text)', fontSize: 'var(--text-xl)' }}
              >
                {t('home.sections.qr')}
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
              tools={qrTools}
              onNavigate={onNavigate}
            />
          </section>

      {/* Home introduction */}
      {(() => {
        const homeIntro = getHomeIntro(locale);
        return (
          <section
            aria-labelledby="home-intro-heading"
            className="border-t py-[var(--space-8)]"
            style={{ borderColor: 'var(--color-border)' }}
          >
            <div
              className="rounded-[var(--radius-lg)] border p-[var(--space-5)]"
              style={{
                backgroundColor: 'var(--color-surface)',
                borderColor: 'var(--color-border)',
              }}
            >
              <div className="max-w-3xl space-y-[var(--space-3)]">
                <h2
                  id="home-intro-heading"
                  className="font-semibold tracking-tight"
                  style={{ color: 'var(--color-text)', fontSize: 'var(--text-xl)' }}
                >
                  {homeIntro.heading}
                </h2>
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

      {/* Why use private tools? */}
      <section
        aria-labelledby="home-why-private-heading"
        className="border-t py-[var(--space-8)]"
        style={{ borderColor: 'var(--color-border)' }}
      >
        <div
          className="rounded-[var(--radius-lg)] border p-[var(--space-5)]"
          style={{
            backgroundColor: 'var(--color-surface)',
            borderColor: 'var(--color-border)',
          }}
        >
          <div className="flex flex-col gap-[var(--space-4)] md:flex-row md:items-end md:justify-between">
            <div className="max-w-3xl space-y-[var(--space-3)]">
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
                className="list-disc space-y-1.5 pl-5 leading-relaxed"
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
              className="inline-flex min-h-[44px] shrink-0 items-center justify-center rounded-[var(--radius-md)] px-[var(--space-3)] text-[var(--text-sm)] font-medium focus-visible:outline-2 focus-visible:outline-offset-2"
              style={{ color: 'var(--color-accent)', outlineColor: 'var(--color-accent)' }}
            >
              {t('home.whyPrivate.readMore')}
            </a>
          </div>
        </div>
      </section>

      {/* Privacy Explainer */}
      <section
        aria-labelledby="home-privacy-heading"
        className="border-t py-[var(--space-8)]"
        style={{ borderColor: 'var(--color-border)' }}
      >
        <div
          className="flex flex-col gap-[var(--space-4)] rounded-[var(--radius-lg)] border p-[var(--space-5)] md:flex-row md:items-center md:justify-between"
          style={{
            backgroundColor: 'var(--color-surface)',
            borderColor: 'var(--color-border)',
          }}
        >
          <div className="flex items-start gap-[var(--space-3)]">
            <Lock
              size={18}
              strokeWidth={1.75}
              className="mt-0.5 shrink-0"
              style={{ color: 'var(--color-accent)' }}
              aria-hidden="true"
            />
            <div className="space-y-1">
              <h2
                id="home-privacy-heading"
                className="font-semibold"
                style={{ color: 'var(--color-text)', fontSize: 'var(--text-base)' }}
              >
                {t('home.privacy.title')}
              </h2>
              <p
                className="max-w-2xl leading-relaxed"
                style={{ color: 'var(--color-text-muted)', fontSize: 'var(--text-sm)' }}
              >
                {t('home.privacy.body')}
              </p>
            </div>
          </div>

          <a
            href={localHref('/privacy')}
            onClick={(e) => handleLinkClick(e, '/privacy')}
            className="inline-flex min-h-[44px] shrink-0 items-center justify-center rounded-[var(--radius-md)] px-[var(--space-3)] text-[var(--text-sm)] font-medium focus-visible:outline-2 focus-visible:outline-offset-2 md:self-center"
            style={{ color: 'var(--color-accent)', outlineColor: 'var(--color-accent)' }}
          >
            {t('home.privacy.readMore')}
          </a>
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

      {/* Minimal Footer */}
      <footer
        className="flex flex-col gap-[var(--space-3)] border-t py-[var(--space-6)] sm:flex-row sm:items-center sm:justify-between"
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
        <nav aria-label={t('footer.ariaLabel')} className="flex flex-wrap items-center gap-x-[var(--space-5)] gap-y-[var(--space-2)]">
          <a
            href={localHref('/pdf')}
            onClick={(e) => handleLinkClick(e, '/pdf')}
            className="whitespace-nowrap transition-colors duration-150 hover:opacity-80 focus-visible:outline-2 focus-visible:outline-offset-2"
            style={{ outlineColor: 'var(--color-accent)' }}
          >
            {t('footer.pdf')}
          </a>
          <a
            href={localHref('/convert')}
            onClick={(e) => handleLinkClick(e, '/convert')}
            className="whitespace-nowrap transition-colors duration-150 hover:opacity-80 focus-visible:outline-2 focus-visible:outline-offset-2"
            style={{ outlineColor: 'var(--color-accent)' }}
          >
            {t('footer.convert')}
          </a>
          <a
            href={localHref('/image')}
            onClick={(e) => handleLinkClick(e, '/image')}
            className="whitespace-nowrap transition-colors duration-150 hover:opacity-80 focus-visible:outline-2 focus-visible:outline-offset-2"
            style={{ outlineColor: 'var(--color-accent)' }}
          >
            {t('footer.image')}
          </a>
          <a
            href={localHref('/qr')}
            onClick={(e) => handleLinkClick(e, '/qr')}
            className="whitespace-nowrap transition-colors duration-150 hover:opacity-80 focus-visible:outline-2 focus-visible:outline-offset-2"
            style={{ outlineColor: 'var(--color-accent)' }}
          >
            {t('footer.qr')}
          </a>
          <a
            href={localHref('/utilities')}
            onClick={(e) => handleLinkClick(e, '/utilities')}
            className="whitespace-nowrap transition-colors duration-150 hover:opacity-80 focus-visible:outline-2 focus-visible:outline-offset-2"
            style={{ outlineColor: 'var(--color-accent)' }}
          >
            {t('footer.more')}
          </a>
          <a
            href={localHref('/developer')}
            onClick={(e) => handleLinkClick(e, '/developer')}
            className="whitespace-nowrap transition-colors duration-150 hover:opacity-80 focus-visible:outline-2 focus-visible:outline-offset-2"
            style={{ outlineColor: 'var(--color-accent)' }}
          >
            {t('footer.developer')}
          </a>
          <a
            href={localHref('/private')}
            onClick={(e) => handleLinkClick(e, '/private')}
            className="whitespace-nowrap transition-colors duration-150 hover:opacity-80 focus-visible:outline-2 focus-visible:outline-offset-2"
            style={{ outlineColor: 'var(--color-accent)' }}
          >
            Privacy Tools
          </a>
          <a
            href={localHref('/guides')}
            onClick={(e) => handleLinkClick(e, '/guides')}
            className="whitespace-nowrap transition-colors duration-150 hover:opacity-80 focus-visible:outline-2 focus-visible:outline-offset-2"
            style={{ outlineColor: 'var(--color-accent)' }}
          >
            {t('footer.guides')}
          </a>
          <a
            href={localHref('/privacy')}
            onClick={(e) => handleLinkClick(e, '/privacy')}
            className="whitespace-nowrap transition-colors duration-150 hover:opacity-80 focus-visible:outline-2 focus-visible:outline-offset-2"
            style={{ outlineColor: 'var(--color-accent)' }}
          >
            {t('footer.privacy')}
          </a>
          <a
            href={localHref('/about')}
            onClick={(e) => handleLinkClick(e, '/about')}
            className="whitespace-nowrap transition-colors duration-150 hover:opacity-80 focus-visible:outline-2 focus-visible:outline-offset-2"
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

export default HomePage;
