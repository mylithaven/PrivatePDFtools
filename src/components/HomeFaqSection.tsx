import { useI18n } from '../i18n';
import { HOME_FAQS } from './homeConfig';

export function HomeFaqSection() {
  const { t } = useI18n();

  return (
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
  );
}
