import type { ToolGuideContent } from '../features/pdf/pdfToolContent';
import { useI18n } from '../i18n';

export interface ToolInfoSectionProps {
  content: ToolGuideContent;
  embedded?: boolean;
}

export function ToolInfoSection({ content, embedded = false }: ToolInfoSectionProps) {
  const { locale } = useI18n();
  const isHindi = locale === 'hi' && Boolean(content.hi);
  const isMarathi = locale === 'mr' && Boolean(content.mr);
  const localized =
    isHindi && content.hi ? content.hi : isMarathi && content.mr ? content.mr : content;

  const ariaLabel = isHindi
    ? 'टूल गाइड और प्राइवेसी जानकारी'
    : isMarathi
      ? 'टूल गाइड आणि प्रायव्हसी माहिती'
      : 'Tool guide and privacy details';
  const howItWorksHeading = isHindi
    ? 'कैसे काम करता है'
    : isMarathi
      ? 'कसं चालतं'
      : 'How it works';
  const whyPrivateHeading = isHindi
    ? 'यह प्राइवेट क्यों है'
    : isMarathi
      ? 'हे प्रायव्हेट का आहे'
      : "Why it's private";
  const faqHeading = isHindi
    ? 'अक्सर पूछे जाने वाले सवाल'
    : isMarathi
      ? 'नेहमी विचारले जाणारे प्रश्न'
      : 'Frequently asked questions';

  return (
    <aside
      aria-label={ariaLabel}
      className={
        embedded
          ? 'w-full min-w-0 max-w-3xl'
          : 'mx-auto w-full max-w-2xl px-[var(--space-4)] pb-[var(--space-12)] md:px-[var(--space-6)]'
      }
    >
      <div
        className="divide-y rounded-[var(--radius-lg)] border px-[var(--space-5)]"
        style={{
          backgroundColor: 'var(--color-surface)',
          borderColor: 'var(--color-border)',
        }}
      >
        <section className="py-[var(--space-5)]" style={{ borderColor: 'var(--color-border)' }}>
          <h2
            className="font-semibold tracking-tight"
            style={{ color: 'var(--color-text)', fontSize: 'var(--text-base)' }}
          >
            {howItWorksHeading}
          </h2>
          <ol
            className="mt-[var(--space-3)] list-decimal space-y-1.5 pl-5 leading-relaxed"
            style={{ color: 'var(--color-text-muted)', fontSize: 'var(--text-sm)' }}
          >
            {localized.steps.map((step, index) => (
              <li key={index}>{step}</li>
            ))}
          </ol>
        </section>

        <section className="py-[var(--space-5)]" style={{ borderColor: 'var(--color-border)' }}>
          <h2
            className="font-semibold tracking-tight"
            style={{ color: 'var(--color-text)', fontSize: 'var(--text-base)' }}
          >
            {whyPrivateHeading}
          </h2>
          <div
            className="mt-[var(--space-2)] space-y-1 leading-relaxed"
            style={{ color: 'var(--color-text-muted)', fontSize: 'var(--text-sm)' }}
          >
            {localized.privacyLines.map((line, index) => (
              <p key={index}>{line}</p>
            ))}
          </div>
        </section>

        <section className="py-[var(--space-5)]" style={{ borderColor: 'var(--color-border)' }}>
          <h2
            className="font-semibold tracking-tight"
            style={{ color: 'var(--color-text)', fontSize: 'var(--text-base)' }}
          >
            {faqHeading}
          </h2>
          <dl className="mt-[var(--space-3)] space-y-[var(--space-4)]">
            {localized.faqs.map((faq) => (
              <div key={faq.question}>
                <dt
                  className="font-medium"
                  style={{ color: 'var(--color-text)', fontSize: 'var(--text-sm)' }}
                >
                  {faq.question}
                </dt>
                <dd
                  className="mt-1 leading-relaxed"
                  style={{ color: 'var(--color-text-muted)', fontSize: 'var(--text-sm)' }}
                >
                  {faq.answer}
                </dd>
              </div>
            ))}
          </dl>
        </section>
      </div>
    </aside>
  );
}
