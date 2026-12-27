import type { MouseEvent } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import {
  GUIDE_META_LIST,
  GUIDES_INDEX_PATH,
  getLocalizedGuideMeta,
  splitGuideTextWithToolLinks,
} from '../guides/meta';
import type { GuideEntry } from '../guides/types';
import { localizePath, useI18n } from '../i18n';
import { isModifiedLinkClick } from '../routes';

export interface GuideArticlePageProps {
  guide: GuideEntry;
  onNavigate: (path: string) => void;
}

export function GuideArticlePage({ guide, onNavigate }: GuideArticlePageProps) {
  const { locale } = useI18n();
  const handleLinkClick = (e: MouseEvent<HTMLAnchorElement>, path: string) => {
    if (isModifiedLinkClick(e)) {
      return;
    }
    e.preventDefault();
    onNavigate(path);
  };

  const renderLinkedText = (text: string) =>
    splitGuideTextWithToolLinks(text, locale).map((segment, sIdx) =>
      segment.href ? (
        <a
          key={`${segment.href}-${sIdx}`}
          href={localizePath(segment.href, locale)}
          onClick={(e) => handleLinkClick(e, segment.href!)}
          className="font-medium underline underline-offset-2 transition-opacity duration-150 hover:opacity-80 focus-visible:outline-2 focus-visible:outline-offset-2"
          style={{
            color: 'var(--color-accent)',
            outlineColor: 'var(--color-accent)',
          }}
        >
          {segment.text}
        </a>
      ) : (
        <span key={sIdx}>{segment.text}</span>
      )
    );

  const allOtherGuides = GUIDE_META_LIST.filter((item) => item.path !== guide.path);
  const otherGuides = (
    locale === 'en'
      ? allOtherGuides
      : [
          ...allOtherGuides.filter((item) => Boolean(locale === 'hi' ? item.hi : item.mr)),
          ...allOtherGuides.filter((item) => !Boolean(locale === 'hi' ? item.hi : item.mr)),
        ]
  )
    .slice(0, 3)
    .map((item) => getLocalizedGuideMeta(item, locale));

  const labels =
    locale === 'hi'
      ? {
          allGuides: 'सभी गाइड्स',
          tryIt: 'इसे सीधे अपने browser में आज़माएँ',
          related: 'संबंधित टूल्स:',
          moreGuides: 'और गाइड्स',
        }
      : locale === 'mr'
        ? {
            allGuides: 'सर्व गाइड्स',
            tryIt: 'हे थेट तुमच्या browser मध्ये वापरून पहा',
            related: 'संबंधित टूल्स:',
            moreGuides: 'इतर गाइड्स',
          }
        : {
            allGuides: 'All guides',
            tryIt: 'Try it directly in your browser',
            related: 'Also related:',
            moreGuides: 'More guides',
          };

  return (
    <article className="mx-auto w-full max-w-3xl px-[var(--space-4)] py-[var(--space-8)] md:px-[var(--space-6)] md:py-[var(--space-12)]">
      <a
        href={localizePath(GUIDES_INDEX_PATH, locale)}
        onClick={(e) => handleLinkClick(e, GUIDES_INDEX_PATH)}
        className="mb-[var(--space-6)] inline-flex min-h-[40px] items-center gap-1.5 font-medium transition-colors duration-150 hover:opacity-80 focus-visible:outline-2 focus-visible:outline-offset-2"
        style={{
          color: 'var(--color-text-muted)',
          fontSize: 'var(--text-sm)',
          outlineColor: 'var(--color-accent)',
        }}
      >
        <ArrowLeft size={16} strokeWidth={1.75} aria-hidden="true" />
        <span>{labels.allGuides}</span>
      </a>

      <header className="border-b pb-[var(--space-6)]" style={{ borderColor: 'var(--color-border)' }}>
        <h1
          className="font-semibold tracking-tight"
          style={{
            color: 'var(--color-text)',
            fontSize: 'clamp(1.75rem, 4vw, 2.35rem)',
            lineHeight: 1.15,
            textWrap: 'balance',
          }}
        >
          {guide.title}
        </h1>
        <p
          className="mt-[var(--space-3)] leading-relaxed"
          style={{
            color: 'var(--color-text-muted)',
            fontSize: 'var(--text-base)',
          }}
        >
          {guide.summary}
        </p>
      </header>

      <div className="space-y-[var(--space-6)] py-[var(--space-6)]">
        {guide.sections.map((section, idx) => (
          <section key={section.heading ?? idx} className="space-y-[var(--space-3)]">
            {section.heading && (
              <h2
                className="font-semibold tracking-tight"
                style={{ color: 'var(--color-text)', fontSize: 'var(--text-lg)' }}
              >
                {section.heading}
              </h2>
            )}
            {section.paragraphs.map((paragraph, pIdx) => (
              <p
                key={pIdx}
                className="leading-relaxed"
                style={{ color: 'var(--color-text-muted)', fontSize: 'var(--text-base)' }}
              >
                {renderLinkedText(paragraph)}
              </p>
            ))}
            {section.bullets && section.bullets.length > 0 && (
              <ul
                className="list-disc space-y-2 pl-5 leading-relaxed"
                style={{ color: 'var(--color-text-muted)', fontSize: 'var(--text-base)' }}
              >
                {section.bullets.map((bullet, bIdx) => (
                  <li key={bIdx}>{renderLinkedText(bullet)}</li>
                ))}
              </ul>
            )}
          </section>
        ))}
      </div>

      {/* Primary tool link */}
      <div
        className="flex flex-col gap-[var(--space-4)] rounded-[var(--radius-lg)] border p-[var(--space-5)] sm:flex-row sm:items-center sm:justify-between"
        style={{
          backgroundColor: 'var(--color-surface)',
          borderColor: 'var(--color-border)',
        }}
      >
        <div className="min-w-0">
          <p
            className="font-semibold"
            style={{ color: 'var(--color-text)', fontSize: 'var(--text-base)' }}
          >
            {labels.tryIt}
          </p>
          {guide.secondaryLinks && guide.secondaryLinks.length > 0 && (
            <p
              className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1"
              style={{ color: 'var(--color-text-muted)', fontSize: 'var(--text-xs)' }}
            >
              <span>{labels.related}</span>
              {guide.secondaryLinks.map((link) => (
                <a
                  key={link.path}
                  href={localizePath(link.path, locale)}
                  onClick={(e) => handleLinkClick(e, link.path)}
                  className="underline underline-offset-2 transition-colors duration-150 hover:opacity-80 focus-visible:outline-2 focus-visible:outline-offset-2"
                  style={{ color: 'var(--color-text)', outlineColor: 'var(--color-accent)' }}
                >
                  {link.label}
                </a>
              ))}
            </p>
          )}
        </div>
        <a
          href={localizePath(guide.toolPath, locale)}
          onClick={(e) => handleLinkClick(e, guide.toolPath)}
          className="inline-flex min-h-[44px] shrink-0 items-center justify-center gap-2 rounded-[var(--radius-md)] px-[var(--space-5)] font-medium transition-opacity duration-150 hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2"
          style={{
            backgroundColor: 'var(--color-accent)',
            color: '#ffffff',
            fontSize: 'var(--text-sm)',
            outlineColor: 'var(--color-accent)',
          }}
        >
          <span>{guide.toolLabel}</span>
          <ArrowRight size={15} strokeWidth={1.75} aria-hidden="true" />
        </a>
      </div>

      {/* More guides */}
      <nav
        aria-label={labels.moreGuides}
        className="mt-[var(--space-8)] border-t pt-[var(--space-6)]"
        style={{ borderColor: 'var(--color-border)' }}
      >
        <h2
          className="font-semibold tracking-tight"
          style={{ color: 'var(--color-text)', fontSize: 'var(--text-base)' }}
        >
          {labels.moreGuides}
        </h2>
        <ul className="mt-[var(--space-3)] grid grid-cols-1 gap-[var(--space-3)] sm:grid-cols-3">
          {otherGuides.map((item) => (
            <li key={item.path} className="min-w-0">
              <a
                href={localizePath(item.path, locale)}
                onClick={(e) => handleLinkClick(e, item.path)}
                className="flex h-full min-h-[56px] flex-col justify-center rounded-[var(--radius-md)] border p-[var(--space-3)] transition-colors duration-150 hover:border-[var(--color-accent)] focus-visible:outline-2 focus-visible:outline-offset-2"
                style={{
                  backgroundColor: 'var(--color-surface)',
                  borderColor: 'var(--color-border)',
                  outlineColor: 'var(--color-accent)',
                }}
              >
                <span
                  className="font-medium leading-snug"
                  style={{ color: 'var(--color-text)', fontSize: 'var(--text-sm)' }}
                >
                  {item.title}
                </span>
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </article>
  );
}

export default GuideArticlePage;
