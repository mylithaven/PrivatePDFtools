import type { MouseEvent } from 'react';
import { ChevronRight, Lock } from 'lucide-react';
import { TOOL_ROUTES, isModifiedLinkClick } from '../routes';

export interface HomePageProps {
  onNavigate: (path: string) => void;
}

const HOME_FAQS = [
  {
    question: 'Are my PDFs or images ever uploaded to a server?',
    answer:
      'No. Files are read into your browser memory and processed locally with client-side libraries (pdf-lib, pdf.js, JSZip, Tesseract.js, and Canvas). Closing the tab or resetting a tool clears the working copy.',
  },
  {
    question: 'Do I need an account or subscription to use these tools?',
    answer:
      'No. Every tool is free to use in your browser with no sign-up, login, or tracking.',
  },
  {
    question: 'Can I work with password-protected PDFs?',
    answer:
      'Yes, you can unlock password-protected PDFs in memory to view, split, merge, or export them. However, adding a password to protect a PDF is not supported in the browser version.',
  },
  {
    question: 'Which languages are supported for OCR?',
    answer:
      'Image OCR and Scanned PDF to Text currently support English only, using locally bundled Tesseract.js data without calling any external CDN.',
  },
  {
    question: 'Why can very large files be slow or fail?',
    answer:
      'Because everything runs inside your device memory rather than on a remote server, very large PDFs, many pages, or high-DPI exports depend on your device memory and CPU.',
  },
] as const;

export function HomePage({ onNavigate }: HomePageProps) {
  const pdfTools = TOOL_ROUTES.filter((route) => route.category === 'pdf');
  const imageTools = TOOL_ROUTES.filter((route) => route.category === 'image');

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
      <section className="py-[var(--space-10)] md:py-[var(--space-12)]">
        <h1
          className="max-w-2xl font-semibold tracking-tight"
          style={{
            color: 'var(--color-text)',
            fontSize: 'clamp(2rem, 5vw, 3.25rem)',
            lineHeight: 1.08,
            textWrap: 'balance',
          }}
        >
          Your files. Your device. Your privacy.
        </h1>
        <p
          className="mt-[var(--space-4)] max-w-xl leading-relaxed"
          style={{
            color: 'var(--color-text-muted)',
            fontSize: 'var(--text-base)',
          }}
        >
          Simple PDF and image tools that run completely inside your browser with no uploads and no accounts.
        </p>

        <div className="mt-[var(--space-6)] flex flex-col gap-[var(--space-3)] sm:flex-row sm:items-center">
          <a
            href="/pdf"
            onClick={(e) => handleLinkClick(e, '/pdf')}
            className="inline-flex min-h-[44px] items-center justify-center rounded-[var(--radius-md)] px-[var(--space-5)] text-[var(--text-sm)] font-medium transition-opacity duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 active:opacity-90"
            style={{
              backgroundColor: 'var(--color-accent)',
              color: '#ffffff',
              outlineColor: 'var(--color-accent)',
            }}
          >
            Browse PDF Tools
          </a>
          <a
            href="/image"
            onClick={(e) => handleLinkClick(e, '/image')}
            className="inline-flex min-h-[44px] items-center justify-center rounded-[var(--radius-md)] border px-[var(--space-5)] text-[var(--text-sm)] font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2"
            style={{
              backgroundColor: 'var(--color-surface)',
              borderColor: 'var(--color-border)',
              color: 'var(--color-text)',
              outlineColor: 'var(--color-accent)',
            }}
          >
            Browse Image Tools
          </a>
        </div>
      </section>

      {/* PDF Tools */}
      <section
        aria-labelledby="home-pdf-heading"
        className="border-t py-[var(--space-8)]"
        style={{ borderColor: 'var(--color-border)' }}
      >
        <div className="mb-[var(--space-4)] flex items-baseline justify-between gap-[var(--space-4)]">
          <h2
            id="home-pdf-heading"
            className="font-semibold tracking-tight"
            style={{ color: 'var(--color-text)', fontSize: 'var(--text-xl)' }}
          >
            PDF Tools
          </h2>
          <a
            href="/pdf"
            onClick={(e) => handleLinkClick(e, '/pdf')}
            className="shrink-0 whitespace-nowrap text-[var(--text-sm)] font-medium focus-visible:outline-2 focus-visible:outline-offset-2"
            style={{ color: 'var(--color-accent)', outlineColor: 'var(--color-accent)' }}
          >
            View all
          </a>
        </div>

        <div className="grid grid-cols-1 gap-[var(--space-3)] sm:grid-cols-2 lg:grid-cols-3">
          {pdfTools.map((tool) => (
            <a
              key={tool.path}
              href={tool.path}
              onClick={(e) => handleLinkClick(e, tool.path)}
              className="flex min-h-[84px] w-full items-center justify-between gap-[var(--space-4)] rounded-[var(--radius-lg)] border p-[var(--space-4)] text-left transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2"
              style={{
                backgroundColor: 'var(--color-surface)',
                borderColor: 'var(--color-border)',
                outlineColor: 'var(--color-accent)',
              }}
            >
              <div className="min-w-0">
                <p
                  className="font-semibold"
                  style={{ color: 'var(--color-text)', fontSize: 'var(--text-base)' }}
                >
                  {tool.title}
                </p>
                <p
                  className="mt-1 leading-snug"
                  style={{ color: 'var(--color-text-muted)', fontSize: 'var(--text-xs)' }}
                >
                  {tool.description}
                </p>
              </div>
              <ChevronRight
                size={18}
                strokeWidth={1.75}
                className="shrink-0"
                style={{ color: 'var(--color-text-muted)' }}
                aria-hidden="true"
              />
            </a>
          ))}
        </div>
      </section>

      {/* Image Tools */}
      <section
        aria-labelledby="home-image-heading"
        className="border-t py-[var(--space-8)]"
        style={{ borderColor: 'var(--color-border)' }}
      >
        <div className="mb-[var(--space-4)] flex items-baseline justify-between gap-[var(--space-4)]">
          <h2
            id="home-image-heading"
            className="font-semibold tracking-tight"
            style={{ color: 'var(--color-text)', fontSize: 'var(--text-xl)' }}
          >
            Image Tools
          </h2>
          <a
            href="/image"
            onClick={(e) => handleLinkClick(e, '/image')}
            className="shrink-0 whitespace-nowrap text-[var(--text-sm)] font-medium focus-visible:outline-2 focus-visible:outline-offset-2"
            style={{ color: 'var(--color-accent)', outlineColor: 'var(--color-accent)' }}
          >
            View all
          </a>
        </div>

        <div className="grid grid-cols-1 gap-[var(--space-3)] sm:grid-cols-2 lg:grid-cols-3">
          {imageTools.map((tool) => (
            <a
              key={tool.path}
              href={tool.path}
              onClick={(e) => handleLinkClick(e, tool.path)}
              className="flex min-h-[84px] w-full items-center justify-between gap-[var(--space-4)] rounded-[var(--radius-lg)] border p-[var(--space-4)] text-left transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2"
              style={{
                backgroundColor: 'var(--color-surface)',
                borderColor: 'var(--color-border)',
                outlineColor: 'var(--color-accent)',
              }}
            >
              <div className="min-w-0">
                <p
                  className="font-semibold"
                  style={{ color: 'var(--color-text)', fontSize: 'var(--text-base)' }}
                >
                  {tool.title}
                </p>
                <p
                  className="mt-1 leading-snug"
                  style={{ color: 'var(--color-text-muted)', fontSize: 'var(--text-xs)' }}
                >
                  {tool.description}
                </p>
              </div>
              <ChevronRight
                size={18}
                strokeWidth={1.75}
                className="shrink-0"
                style={{ color: 'var(--color-text-muted)' }}
                aria-hidden="true"
              />
            </a>
          ))}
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
                Private by design
              </h2>
              <p
                className="max-w-2xl leading-relaxed"
                style={{ color: 'var(--color-text-muted)', fontSize: 'var(--text-sm)' }}
              >
                Every PDF and image operation runs directly in your browser memory. Nothing is uploaded to a server, stored in a database, or tracked.
              </p>
            </div>
          </div>

          <a
            href="/privacy"
            onClick={(e) => handleLinkClick(e, '/privacy')}
            className="inline-flex min-h-[44px] shrink-0 items-center justify-center rounded-[var(--radius-md)] px-[var(--space-3)] text-[var(--text-sm)] font-medium focus-visible:outline-2 focus-visible:outline-offset-2 md:self-center"
            style={{ color: 'var(--color-accent)', outlineColor: 'var(--color-accent)' }}
          >
            Read more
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
          Frequently asked questions
        </h2>
        <dl className="grid grid-cols-1 gap-[var(--space-5)] md:grid-cols-2">
          {HOME_FAQS.map((faq) => (
            <div
              key={faq.question}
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
                {faq.question}
              </dt>
              <dd
                className="mt-1.5 leading-relaxed"
                style={{ color: 'var(--color-text-muted)', fontSize: 'var(--text-sm)' }}
              >
                {faq.answer}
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
        <span>Private Toolkit</span>
        <nav aria-label="Footer" className="flex items-center gap-[var(--space-5)]">
          <a
            href="/pdf"
            onClick={(e) => handleLinkClick(e, '/pdf')}
            className="whitespace-nowrap transition-colors duration-150 hover:opacity-80 focus-visible:outline-2 focus-visible:outline-offset-2"
            style={{ outlineColor: 'var(--color-accent)' }}
          >
            PDF Tools
          </a>
          <a
            href="/image"
            onClick={(e) => handleLinkClick(e, '/image')}
            className="whitespace-nowrap transition-colors duration-150 hover:opacity-80 focus-visible:outline-2 focus-visible:outline-offset-2"
            style={{ outlineColor: 'var(--color-accent)' }}
          >
            Image Tools
          </a>
          <a
            href="/privacy"
            onClick={(e) => handleLinkClick(e, '/privacy')}
            className="whitespace-nowrap transition-colors duration-150 hover:opacity-80 focus-visible:outline-2 focus-visible:outline-offset-2"
            style={{ outlineColor: 'var(--color-accent)' }}
          >
            Privacy
          </a>
        </nav>
      </footer>
    </div>
  );
}

export default HomePage;
