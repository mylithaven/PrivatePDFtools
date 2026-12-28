import { useI18n } from '../i18n';

export function AboutPage() {
  const { t } = useI18n();

  return (
    <article
      className="mx-auto w-full max-w-3xl px-[var(--space-4)] py-[var(--space-8)] md:px-[var(--space-6)] md:py-[var(--space-12)]"
    >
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
          {t('about.title')}
        </h1>
        <p
          className="mt-[var(--space-3)] max-w-2xl leading-relaxed"
          style={{
            color: 'var(--color-text-muted)',
            fontSize: 'var(--text-base)',
          }}
        >
          {t('about.intro')}
        </p>
      </header>

      <div
        className="divide-y border-t"
        style={{ borderColor: 'var(--color-border)' }}
      >
        <section className="py-[var(--space-6)]" style={{ borderColor: 'var(--color-border)' }}>
          <h2
            className="font-semibold tracking-tight"
            style={{ color: 'var(--color-text)', fontSize: 'var(--text-lg)' }}
          >
            {t('about.why.heading')}
          </h2>
          <p
            className="mt-[var(--space-2)] leading-relaxed"
            style={{ color: 'var(--color-text-muted)', fontSize: 'var(--text-sm)' }}
          >
            {t('about.why.body')}
          </p>

          <h3
            className="mt-[var(--space-4)] font-semibold"
            style={{ color: 'var(--color-text)', fontSize: 'var(--text-sm)' }}
          >
            {t('about.why.wrongHeading')}
          </h3>
          <ul
            className="mt-[var(--space-2)] list-disc space-y-2 pl-5 leading-relaxed"
            style={{ color: 'var(--color-text-muted)', fontSize: 'var(--text-sm)' }}
          >
            <li>{t('about.why.wrong1')}</li>
            <li>{t('about.why.wrong2')}</li>
            <li>{t('about.why.wrong3')}</li>
            <li>{t('about.why.wrong4')}</li>
          </ul>
          <p
            className="mt-[var(--space-3)] leading-relaxed"
            style={{ color: 'var(--color-text-muted)', fontSize: 'var(--text-sm)' }}
          >
            {t('about.why.summary')}
          </p>

          <h3
            className="mt-[var(--space-4)] font-semibold"
            style={{ color: 'var(--color-text)', fontSize: 'var(--text-sm)' }}
          >
            {t('about.why.differentHeading')}
          </h3>
          <p
            className="mt-[var(--space-2)] leading-relaxed"
            style={{ color: 'var(--color-text-muted)', fontSize: 'var(--text-sm)' }}
          >
            {t('about.why.differentBody')}
          </p>
        </section>

        <section className="py-[var(--space-6)]" style={{ borderColor: 'var(--color-border)' }}>
          <h2
            className="font-semibold tracking-tight"
            style={{ color: 'var(--color-text)', fontSize: 'var(--text-lg)' }}
          >
            {t('about.how.heading')}
          </h2>
          <ol
            className="mt-[var(--space-3)] list-decimal space-y-2 pl-5 leading-relaxed"
            style={{ color: 'var(--color-text-muted)', fontSize: 'var(--text-sm)' }}
          >
            <li>
              <strong style={{ color: 'var(--color-text)' }}>{t('about.how.step1Title')}</strong>{' '}
              {t('about.how.step1Body')}
            </li>
            <li>
              <strong style={{ color: 'var(--color-text)' }}>{t('about.how.step2Title')}</strong>{' '}
              {t('about.how.step2Body')}
            </li>
            <li>
              <strong style={{ color: 'var(--color-text)' }}>{t('about.how.step3Title')}</strong>{' '}
              {t('about.how.step3Body')}
            </li>
          </ol>
          <p
            className="mt-[var(--space-3)] leading-relaxed"
            style={{ color: 'var(--color-text-muted)', fontSize: 'var(--text-sm)' }}
          >
            <strong style={{ color: 'var(--color-text)' }}>{t('about.how.offlineTitle')}</strong>{' '}
            {t('about.how.offlineBodyBeforeCode')}
            <code>{t('about.how.offlineBodyCode')}</code>
            {t('about.how.offlineBodyAfterCode')}
          </p>
        </section>

        <section className="py-[var(--space-6)]" style={{ borderColor: 'var(--color-border)' }}>
          <h2
            className="font-semibold tracking-tight"
            style={{ color: 'var(--color-text)', fontSize: 'var(--text-lg)' }}
          >
            {t('about.limits.heading')}
          </h2>
          <p
            className="mt-[var(--space-2)] leading-relaxed"
            style={{ color: 'var(--color-text-muted)', fontSize: 'var(--text-sm)' }}
          >
            {t('about.limits.intro')}
          </p>
          <ul
            className="mt-[var(--space-3)] list-disc space-y-2 pl-5 leading-relaxed"
            style={{ color: 'var(--color-text-muted)', fontSize: 'var(--text-sm)' }}
          >
            <li>
              <strong style={{ color: 'var(--color-text)' }}>{t('about.limits.item1Title')}</strong>{' '}
              {t('about.limits.item1Body')}
            </li>
            <li>
              <strong style={{ color: 'var(--color-text)' }}>{t('about.limits.item2Title')}</strong>{' '}
              {t('about.limits.item2BodyBeforeCode')}
              <code>{t('about.limits.item2BodyCode')}</code>
              {t('about.limits.item2BodyAfterCode')}
            </li>
            <li>
              <strong style={{ color: 'var(--color-text)' }}>{t('about.limits.item3Title')}</strong>{' '}
              {t('about.limits.item3Body')}
            </li>
            <li>
              <strong style={{ color: 'var(--color-text)' }}>{t('about.limits.item4Title')}</strong>{' '}
              {t('about.limits.item4Body')}
            </li>
            <li>
              <strong style={{ color: 'var(--color-text)' }}>{t('about.limits.item5Title')}</strong>{' '}
              {t('about.limits.item5Body')}
            </li>
            <li>
              <strong style={{ color: 'var(--color-text)' }}>{t('about.limits.item6Title')}</strong>{' '}
              {t('about.limits.item6Body')}
            </li>
            <li>
              <strong style={{ color: 'var(--color-text)' }}>{t('about.limits.item7Title')}</strong>{' '}
              {t('about.limits.item7Body')}
            </li>
          </ul>
        </section>

        <section className="py-[var(--space-6)]" style={{ borderColor: 'var(--color-border)' }}>
          <h2
            className="font-semibold tracking-tight"
            style={{ color: 'var(--color-text)', fontSize: 'var(--text-lg)' }}
          >
            {t('about.contact.heading')}
          </h2>
          <p
            className="mt-[var(--space-2)] leading-relaxed"
            style={{ color: 'var(--color-text-muted)', fontSize: 'var(--text-sm)' }}
          >
            {t('about.contact.githubLabel')}{' '}
            <a
              href="https://github.com/mylithaven/PrivatePDFtools"
              target="_blank"
              rel="noopener noreferrer"
              className="underline underline-offset-2 transition-colors duration-150 hover:opacity-80 focus-visible:outline-2 focus-visible:outline-offset-2"
              style={{ color: 'var(--color-accent)', outlineColor: 'var(--color-accent)' }}
            >
              {t('about.contact.githubLinkText')}
            </a>
          </p>
          <p
            className="mt-[var(--space-2)] leading-relaxed"
            style={{ color: 'var(--color-text-muted)', fontSize: 'var(--text-sm)' }}
          >
            {t('about.contact.emailLabel')}{' '}
            <a
              href="mailto:pvtpdftools@gmail.com"
              className="underline underline-offset-2 transition-colors duration-150 hover:opacity-80 focus-visible:outline-2 focus-visible:outline-offset-2"
              style={{ color: 'var(--color-accent)', outlineColor: 'var(--color-accent)' }}
            >
              {t('about.contact.emailLinkText')}
            </a>
          </p>
          <p
            className="mt-[var(--space-2)] leading-relaxed"
            style={{ color: 'var(--color-text-muted)', fontSize: 'var(--text-sm)' }}
          >
            Third-party licenses:{' '}
            <a
              href="/THIRD_PARTY_LICENSES.md"
              className="underline underline-offset-2 transition-colors duration-150 hover:opacity-80 focus-visible:outline-2 focus-visible:outline-offset-2"
              style={{ color: 'var(--color-accent)', outlineColor: 'var(--color-accent)' }}
            >
              THIRD_PARTY_LICENSES.md
            </a>{' '}
            (includes LGPL-3.0 notices for libheif-js, libheif, and libde265)
          </p>
        </section>
      </div>
    </article>
  );
}

export default AboutPage;
