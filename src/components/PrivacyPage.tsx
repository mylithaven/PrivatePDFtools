import { useI18n } from '../i18n';

export function PrivacyPage() {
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
          {t('privacy.title')}
        </h1>
        <p
          className="mt-[var(--space-3)] max-w-2xl leading-relaxed"
          style={{
            color: 'var(--color-text-muted)',
            fontSize: 'var(--text-base)',
          }}
        >
          {t('privacy.intro')}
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
            {t('privacy.files.heading')}
          </h2>
          <p
            className="mt-[var(--space-2)] leading-relaxed"
            style={{ color: 'var(--color-text-muted)', fontSize: 'var(--text-sm)' }}
          >
            {t('privacy.files.body1')}
          </p>
          <p
            className="mt-[var(--space-2)] leading-relaxed"
            style={{ color: 'var(--color-text-muted)', fontSize: 'var(--text-sm)' }}
          >
            {t('privacy.files.body2')}
          </p>
        </section>

        <section className="py-[var(--space-6)]" style={{ borderColor: 'var(--color-border)' }}>
          <h2
            className="font-semibold tracking-tight"
            style={{ color: 'var(--color-text)', fontSize: 'var(--text-lg)' }}
          >
            {t('privacy.host.heading')}
          </h2>
          <p
            className="mt-[var(--space-2)] leading-relaxed"
            style={{ color: 'var(--color-text-muted)', fontSize: 'var(--text-sm)' }}
          >
            {t('privacy.host.body')}
          </p>
        </section>

        <section className="py-[var(--space-6)]" style={{ borderColor: 'var(--color-border)' }}>
          <h2
            className="font-semibold tracking-tight"
            style={{ color: 'var(--color-text)', fontSize: 'var(--text-lg)' }}
          >
            {t('privacy.notStored.heading')}
          </h2>
          <ul
            className="mt-[var(--space-3)] list-disc space-y-2 pl-5 leading-relaxed"
            style={{ color: 'var(--color-text-muted)', fontSize: 'var(--text-sm)' }}
          >
            <li>{t('privacy.notStored.item1')}</li>
            <li>{t('privacy.notStored.item2')}</li>
            <li>{t('privacy.notStored.item3')}</li>
            <li>{t('privacy.notStored.item4')}</li>
          </ul>
        </section>

        <section className="py-[var(--space-6)]" style={{ borderColor: 'var(--color-border)' }}>
          <h2
            className="font-semibold tracking-tight"
            style={{ color: 'var(--color-text)', fontSize: 'var(--text-lg)' }}
          >
            {t('privacy.limits.heading')}
          </h2>
          <ul
            className="mt-[var(--space-3)] list-disc space-y-2 pl-5 leading-relaxed"
            style={{ color: 'var(--color-text-muted)', fontSize: 'var(--text-sm)' }}
          >
            <li>{t('privacy.limits.item1')}</li>
            <li>{t('privacy.limits.item2')}</li>
            <li>{t('privacy.limits.item3')}</li>
            <li>{t('privacy.limits.item4')}</li>
            <li>
              {t('privacy.limits.qrBeforeCode')}
              <code>{t('privacy.limits.qrCode')}</code>
              {t('privacy.limits.qrAfterCode')}
            </li>
            <li>{t('privacy.limits.bg')}</li>
            <li>
              <strong>{t('privacy.limits.offlineTitle')}</strong>
              {t('privacy.limits.offlinePart1')}
              <strong>{t('privacy.limits.offlineOcrBold')}</strong>
              {t('privacy.limits.offlinePart2')}
              <strong>{t('privacy.limits.offlineBgBold')}</strong>
              {t('privacy.limits.offlinePart3')}
              <strong>{t('privacy.limits.offlineUnlockBold')}</strong>
              {t('privacy.limits.offlinePart4')}
              <code>{t('privacy.limits.offlineCode')}</code>
              {t('privacy.limits.offlinePart5')}
            </li>
            <li>{t('privacy.limits.hosting')}</li>
            <li>{t('privacy.limits.downloads')}</li>
            <li>{t('privacy.limits.network')}</li>
            <li>{t('privacy.limits.smartDrop')}</li>
          </ul>
        </section>

        <section className="py-[var(--space-6)]" style={{ borderColor: 'var(--color-border)' }}>
          <h2
            className="font-semibold tracking-tight"
            style={{ color: 'var(--color-text)', fontSize: 'var(--text-lg)' }}
          >
            {t('privacy.source.heading')}
          </h2>
          <p
            className="mt-[var(--space-2)] leading-relaxed"
            style={{ color: 'var(--color-text-muted)', fontSize: 'var(--text-sm)' }}
          >
            {t('privacy.source.label')}{' '}
            <a
              href="https://github.com/mylithaven/PrivatePDFtools"
              target="_blank"
              rel="noopener noreferrer"
              className="underline underline-offset-2 transition-colors duration-150 hover:opacity-80 focus-visible:outline-2 focus-visible:outline-offset-2"
              style={{ color: 'var(--color-accent)', outlineColor: 'var(--color-accent)' }}
            >
              {t('privacy.source.linkText')}
            </a>
          </p>
        </section>
      </div>
    </article>
  );
}

export default PrivacyPage;
