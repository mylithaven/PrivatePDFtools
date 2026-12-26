import type { MouseEvent } from 'react';
import { ArrowRight } from 'lucide-react';
import { GUIDE_META_LIST, getLocalizedGuideMeta } from '../guides/meta';
import { localizePath, useI18n } from '../i18n';
import { isModifiedLinkClick } from '../routes';

export interface GuidesPageProps {
  onNavigate: (path: string) => void;
}

export function GuidesPage({ onNavigate }: GuidesPageProps) {
  const { locale } = useI18n();
  const handleLinkClick = (e: MouseEvent<HTMLAnchorElement>, path: string) => {
    if (isModifiedLinkClick(e)) {
      return;
    }
    e.preventDefault();
    onNavigate(path);
  };

  const heading = locale === 'hi' || locale === 'mr' ? 'गाइड्स' : 'Guides';
  const intro =
    locale === 'hi'
      ? 'अपने browser में PDF और फ़ोटो पर सुरक्षित काम करने के आसान और ईमानदार गाइड — क्या अच्छे से काम करता है और कहाँ सीमाएँ हैं।'
      : locale === 'mr'
        ? 'तुमच्या browser मध्ये PDF आणि फोटोवर सुरक्षित काम करण्याचे सोपे आणि खरे गाइड — काय चांगले चालते आणि मर्यादा काय आहेत.'
        : 'Short, honest walkthroughs for working with PDFs and photos privately in your browser—including what works well and where local tools have limits.';
  const readLabel = locale === 'hi' ? 'गाइड पढ़ें' : locale === 'mr' ? 'गाइड वाचा' : 'Read guide';

  const orderedGuides =
    locale === 'en'
      ? GUIDE_META_LIST
      : [
          ...GUIDE_META_LIST.filter((g) => Boolean(locale === 'hi' ? g.hi : g.mr)),
          ...GUIDE_META_LIST.filter((g) => !Boolean(locale === 'hi' ? g.hi : g.mr)),
        ];

  return (
    <article className="mx-auto w-full max-w-4xl px-[var(--space-4)] py-[var(--space-8)] md:px-[var(--space-6)] md:py-[var(--space-12)]">
      <header className="pb-[var(--space-8)]">
        <h1
          className="font-semibold tracking-tight"
          style={{
            color: 'var(--color-text)',
            fontSize: 'clamp(1.75rem, 4vw, 2.5rem)',
            lineHeight: 1.12,
            textWrap: 'balance',
          }}
        >
          {heading}
        </h1>
        <p
          className="mt-[var(--space-3)] max-w-2xl leading-relaxed"
          style={{
            color: 'var(--color-text-muted)',
            fontSize: 'var(--text-base)',
          }}
        >
          {intro}
        </p>
      </header>

      <ul className="grid grid-cols-1 gap-[var(--space-4)] sm:grid-cols-2">
        {orderedGuides.map((rawGuide) => {
          const guide = getLocalizedGuideMeta(rawGuide, locale);
          const hasLocalized = locale === 'en' || Boolean(locale === 'hi' ? rawGuide.hi : rawGuide.mr);
          const targetHref = hasLocalized ? localizePath(guide.path, locale) : guide.path;
          return (
            <li key={guide.path} className="min-w-0">
              <a
                href={targetHref}
                onClick={(e) => {
                  if (!hasLocalized) {
                    return;
                  }
                  handleLinkClick(e, guide.path);
                }}
                className="group flex h-full min-h-[140px] flex-col justify-between gap-[var(--space-4)] rounded-[var(--radius-lg)] border p-[var(--space-5)] transition-colors duration-150 hover:border-[var(--color-accent)] focus-visible:outline-2 focus-visible:outline-offset-2"
                style={{
                  backgroundColor: 'var(--color-surface)',
                  borderColor: 'var(--color-border)',
                  outlineColor: 'var(--color-accent)',
                }}
              >
                <div>
                  <h2
                    className="font-semibold tracking-tight leading-snug"
                    style={{ color: 'var(--color-text)', fontSize: 'var(--text-base)' }}
                  >
                    {guide.title}
                  </h2>
                  <p
                    className="mt-[var(--space-2)] leading-relaxed"
                    style={{ color: 'var(--color-text-muted)', fontSize: 'var(--text-sm)' }}
                  >
                    {guide.summary}
                  </p>
                </div>
                <span
                  className="inline-flex items-center gap-1.5 font-medium"
                  style={{ color: 'var(--color-accent)', fontSize: 'var(--text-sm)' }}
                >
                  <span>{hasLocalized ? readLabel : 'Read guide (English)'}</span>
                  <ArrowRight
                    size={15}
                    strokeWidth={1.75}
                    aria-hidden="true"
                    className="transition-transform duration-150 group-hover:translate-x-0.5"
                  />
                </span>
              </a>
            </li>
          );
        })}
      </ul>
    </article>
  );
}

export default GuidesPage;
