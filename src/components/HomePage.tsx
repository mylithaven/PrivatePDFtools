import { useState, type MouseEvent } from 'react';
import { ChevronRight, Lock } from 'lucide-react';
import { POPULAR_SEARCH_EXAMPLES, searchTools } from '../lib';
import { CONVERT_GROUPS, IMAGE_GROUPS, PDF_GROUPS, UTILITIES_GROUPS } from '../routeMeta';
import { TOOL_ROUTES, isModifiedLinkClick } from '../routes';
import { ToolGroupList } from './ToolGroupList';
import { ToolSearchBar } from './ToolSearchBar';

export interface HomePageProps {
  onNavigate: (path: string) => void;
}

const HOME_FAQS = [
  {
    question: 'Are my PDFs or photos ever uploaded to a server?',
    answer:
      'No. Files are read into your browser memory and processed right on your device. Closing the tab or clicking Reset clears the working copy.',
  },
  {
    question: 'Do I need an account or subscription to use these tools?',
    answer:
      'No. Every tool is free to use in your browser with no sign-up, login, or tracking.',
  },
  {
    question: 'Can I work with password-protected PDFs?',
    answer:
      'Yes, you can type the password to unlock a PDF in memory so you can split, merge, rotate, or export it. Adding a new password to lock a PDF is not supported here.',
  },
  {
    question: 'Which languages are supported for reading text from scans or images?',
    answer:
      'Image to Text and Scanned PDF to Text currently support English only, using locally bundled Tesseract.js data without calling any external servers.',
  },
  {
    question: 'Why can very large files feel slow on a phone?',
    answer:
      'Because everything runs inside your device memory rather than on a remote server, huge PDFs, long documents, or high-resolution images depend on your device memory and speed.',
  },
] as const;

const POPULAR_HERO_TOOLS = [
  { path: '/pdf/merge', label: 'Merge PDF', hint: 'Combine multiple PDFs' },
  { path: '/pdf/compress', label: 'Compress PDF', hint: 'Make a PDF smaller' },
  { path: '/convert/word-to-pdf', label: 'Word to PDF', hint: 'Convert .docx to PDF' },
  { path: '/pdf/sign', label: 'Sign PDF', hint: 'Draw & place signature' },
  { path: '/image/compress', label: 'Compress Image', hint: 'Shrink photos for email' },
  { path: '/utilities/qr-generator', label: 'QR Code Generator', hint: 'Make a PNG QR code' },
] as const;

export function HomePage({ onNavigate }: HomePageProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const trimmedQuery = searchQuery.trim();
  const isSearching = trimmedQuery.length > 0;

  const pdfTools = TOOL_ROUTES.filter((route) => route.category === 'pdf');
  const imageTools = TOOL_ROUTES.filter((route) => route.category === 'image');
  const utilityTools = TOOL_ROUTES.filter((route) => route.category === 'utilities');
  const matchingTools = isSearching ? searchTools(trimmedQuery) : [];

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
      {/* Hero + Search */}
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
              Your files. Your device. Your privacy.
            </h1>
            <p
              className="mt-[var(--space-4)] max-w-xl leading-relaxed"
              style={{
                color: 'var(--color-text-muted)',
                fontSize: 'var(--text-base)',
              }}
            >
              Simple PDF and image tools that work right in your browser—with no uploads, no sign-ups, and no waiting.
            </p>

            <div className="mt-[var(--space-6)] max-w-xl space-y-[var(--space-3)]">
              <ToolSearchBar
                id="home-tool-search"
                value={searchQuery}
                onChange={setSearchQuery}
                placeholder='What do you want to do? (e.g. "rotate pdf", "delete pages", "make smaller")'
                ariaLabel="Search PDF and image tools"
              />

              <div className="flex flex-wrap items-center gap-1.5">
                <span
                  className="mr-1 text-[var(--text-xs)]"
                  style={{ color: 'var(--color-text-muted)' }}
                >
                  Common searches:
                </span>
                {POPULAR_SEARCH_EXAMPLES.map((example) => (
                  <button
                    key={example}
                    type="button"
                    onClick={() => setSearchQuery(example)}
                    className="min-h-[30px] rounded-[var(--radius-sm)] border px-2.5 text-[var(--text-xs)] transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2"
                    style={{
                      backgroundColor: 'var(--color-surface)',
                      borderColor: 'var(--color-border)',
                      color: 'var(--color-text-muted)',
                      outlineColor: 'var(--color-accent)',
                    }}
                  >
                    {example}
                  </button>
                ))}
              </div>
            </div>

            {!isSearching && (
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
            )}
          </div>

          <aside
            aria-label="Quick start tools and privacy summary"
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
                Quick start
              </h2>
              <ul
                className="mt-[var(--space-3)] divide-y"
                style={{ borderColor: 'var(--color-border)' }}
              >
                {POPULAR_HERO_TOOLS.map((item) => (
                  <li key={item.path} style={{ borderColor: 'var(--color-border)' }}>
                    <a
                      href={item.path}
                      onClick={(e) => handleLinkClick(e, item.path)}
                      className="flex min-h-[44px] items-center justify-between gap-[var(--space-3)] py-2 transition-opacity duration-150 hover:opacity-80 focus-visible:outline-2 focus-visible:outline-offset-2"
                      style={{ outlineColor: 'var(--color-accent)' }}
                    >
                      <span
                        className="font-medium"
                        style={{ color: 'var(--color-text)', fontSize: 'var(--text-sm)' }}
                      >
                        {item.label}
                      </span>
                      <span className="flex shrink-0 items-center gap-1.5">
                        <span
                          className="hidden sm:inline text-[var(--text-xs)]"
                          style={{ color: 'var(--color-text-muted)' }}
                        >
                          {item.hint}
                        </span>
                        <ChevronRight
                          size={15}
                          strokeWidth={1.75}
                          style={{ color: 'var(--color-text-muted)' }}
                          aria-hidden="true"
                        />
                      </span>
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
              <span>No uploads · Runs in browser memory · Free</span>
            </div>
          </aside>
        </div>
      </section>

      {isSearching ? (
        <section
          aria-labelledby="home-search-heading"
          className="border-t py-[var(--space-8)]"
          style={{ borderColor: 'var(--color-border)' }}
        >
          <div className="mb-[var(--space-4)] flex items-baseline justify-between gap-[var(--space-4)]">
            <h2
              id="home-search-heading"
              className="font-semibold tracking-tight tabular-nums"
              style={{ color: 'var(--color-text)', fontSize: 'var(--text-xl)' }}
            >
              Matching tools ({matchingTools.length})
            </h2>
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              className="shrink-0 whitespace-nowrap text-[var(--text-sm)] font-medium focus-visible:outline-2 focus-visible:outline-offset-2"
              style={{ color: 'var(--color-accent)', outlineColor: 'var(--color-accent)' }}
            >
              Clear search
            </button>
          </div>

          {matchingTools.length === 0 ? (
            <div
              className="rounded-[var(--radius-lg)] border p-[var(--space-6)]"
              style={{
                backgroundColor: 'var(--color-surface)',
                borderColor: 'var(--color-border)',
              }}
            >
              <p
                className="font-medium"
                style={{ color: 'var(--color-text)', fontSize: 'var(--text-base)' }}
              >
                No tools matched “{trimmedQuery}”.
              </p>
              <p
                className="mt-1.5 leading-relaxed"
                style={{ color: 'var(--color-text-muted)', fontSize: 'var(--text-sm)' }}
              >
                Try everyday words like “rotate”, “delete pages”, “make smaller”, “jpg to pdf”, or “remove location”.
              </p>
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="mt-[var(--space-4)] inline-flex min-h-[42px] items-center justify-center rounded-[var(--radius-md)] border px-[var(--space-4)] text-[var(--text-sm)] font-medium focus-visible:outline-2 focus-visible:outline-offset-2"
                style={{
                  backgroundColor: 'var(--color-bg)',
                  borderColor: 'var(--color-border)',
                  color: 'var(--color-text)',
                  outlineColor: 'var(--color-accent)',
                }}
              >
                Show all tools
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-[var(--space-3)] sm:grid-cols-2 lg:grid-cols-3">
              {matchingTools.map((tool) => (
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
                    <div className="flex items-baseline gap-2">
                      <p
                        className="font-semibold"
                        style={{ color: 'var(--color-text)', fontSize: 'var(--text-base)' }}
                      >
                        {tool.title}
                      </p>
                      <span
                        className="shrink-0 text-[var(--text-xs)]"
                        style={{ color: 'var(--color-text-muted)' }}
                      >
                        {tool.category === 'pdf'
                          ? 'PDF'
                          : tool.category === 'utilities'
                            ? 'Utilities'
                            : 'Image'}
                      </span>
                    </div>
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
          )}
        </section>
      ) : (
        <>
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
                Convert
              </h2>
              <a
                href="/convert"
                onClick={(e) => handleLinkClick(e, '/convert')}
                className="shrink-0 whitespace-nowrap text-[var(--text-sm)] font-medium focus-visible:outline-2 focus-visible:outline-offset-2"
                style={{ color: 'var(--color-accent)', outlineColor: 'var(--color-accent)' }}
              >
                View all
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

            <ToolGroupList
              groups={IMAGE_GROUPS}
              tools={imageTools}
              onNavigate={onNavigate}
            />
          </section>

          {/* Utilities */}
          <section
            aria-labelledby="home-utilities-heading"
            className="border-t py-[var(--space-8)]"
            style={{ borderColor: 'var(--color-border)' }}
          >
            <div className="mb-[var(--space-5)] flex items-baseline justify-between gap-[var(--space-4)]">
              <h2
                id="home-utilities-heading"
                className="font-semibold tracking-tight"
                style={{ color: 'var(--color-text)', fontSize: 'var(--text-xl)' }}
              >
                Utilities
              </h2>
              <a
                href="/utilities"
                onClick={(e) => handleLinkClick(e, '/utilities')}
                className="shrink-0 whitespace-nowrap text-[var(--text-sm)] font-medium focus-visible:outline-2 focus-visible:outline-offset-2"
                style={{ color: 'var(--color-accent)', outlineColor: 'var(--color-accent)' }}
              >
                View all
              </a>
            </div>

            <ToolGroupList
              groups={UTILITIES_GROUPS}
              tools={utilityTools}
              onNavigate={onNavigate}
            />
          </section>
        </>
      )}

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
                Every PDF and image tool runs directly in your browser memory. Nothing is uploaded to a server, stored in a database, or tracked.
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
        <span className="inline-flex items-center gap-2 font-medium" style={{ color: 'var(--color-text)' }}>
          <img
            src="/favicon.ico"
            alt=""
            width={20}
            height={20}
            className="h-5 w-5 shrink-0"
          />
          <span>Private Toolkit</span>
        </span>
        <nav aria-label="Footer" className="flex flex-wrap items-center gap-x-[var(--space-5)] gap-y-[var(--space-2)]">
          <a
            href="/pdf"
            onClick={(e) => handleLinkClick(e, '/pdf')}
            className="whitespace-nowrap transition-colors duration-150 hover:opacity-80 focus-visible:outline-2 focus-visible:outline-offset-2"
            style={{ outlineColor: 'var(--color-accent)' }}
          >
            PDF Tools
          </a>
          <a
            href="/convert"
            onClick={(e) => handleLinkClick(e, '/convert')}
            className="whitespace-nowrap transition-colors duration-150 hover:opacity-80 focus-visible:outline-2 focus-visible:outline-offset-2"
            style={{ outlineColor: 'var(--color-accent)' }}
          >
            Convert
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
            href="/utilities"
            onClick={(e) => handleLinkClick(e, '/utilities')}
            className="whitespace-nowrap transition-colors duration-150 hover:opacity-80 focus-visible:outline-2 focus-visible:outline-offset-2"
            style={{ outlineColor: 'var(--color-accent)' }}
          >
            Utilities
          </a>
          <a
            href="/privacy"
            onClick={(e) => handleLinkClick(e, '/privacy')}
            className="whitespace-nowrap transition-colors duration-150 hover:opacity-80 focus-visible:outline-2 focus-visible:outline-offset-2"
            style={{ outlineColor: 'var(--color-accent)' }}
          >
            Privacy
          </a>
          <a
            href="/about"
            onClick={(e) => handleLinkClick(e, '/about')}
            className="whitespace-nowrap transition-colors duration-150 hover:opacity-80 focus-visible:outline-2 focus-visible:outline-offset-2"
            style={{ outlineColor: 'var(--color-accent)' }}
          >
            About
          </a>
        </nav>
      </footer>
    </div>
  );
}

export default HomePage;
