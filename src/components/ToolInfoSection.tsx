import type { ToolGuideContent } from '../features/pdf/pdfToolContent';

export interface ToolInfoSectionProps {
  content: ToolGuideContent;
}

export function ToolInfoSection({ content }: ToolInfoSectionProps) {
  return (
    <aside
      aria-label="Tool guide and privacy details"
      className="mx-auto w-full max-w-2xl px-[var(--space-4)] pb-[var(--space-12)] md:px-[var(--space-6)]"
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
            How it works
          </h2>
          <ol
            className="mt-[var(--space-3)] list-decimal space-y-1.5 pl-5 leading-relaxed"
            style={{ color: 'var(--color-text-muted)', fontSize: 'var(--text-sm)' }}
          >
            {content.steps.map((step, index) => (
              <li key={index}>{step}</li>
            ))}
          </ol>
        </section>

        <section className="py-[var(--space-5)]" style={{ borderColor: 'var(--color-border)' }}>
          <h2
            className="font-semibold tracking-tight"
            style={{ color: 'var(--color-text)', fontSize: 'var(--text-base)' }}
          >
            Why it&apos;s private
          </h2>
          <div
            className="mt-[var(--space-2)] space-y-1 leading-relaxed"
            style={{ color: 'var(--color-text-muted)', fontSize: 'var(--text-sm)' }}
          >
            {content.privacyLines.map((line, index) => (
              <p key={index}>{line}</p>
            ))}
          </div>
        </section>

        <section className="py-[var(--space-5)]" style={{ borderColor: 'var(--color-border)' }}>
          <h2
            className="font-semibold tracking-tight"
            style={{ color: 'var(--color-text)', fontSize: 'var(--text-base)' }}
          >
            Frequently asked questions
          </h2>
          <dl className="mt-[var(--space-3)] space-y-[var(--space-4)]">
            {content.faqs.map((faq) => (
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
