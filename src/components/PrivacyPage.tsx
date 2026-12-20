export function PrivacyPage() {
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
          Privacy
        </h1>
        <p
          className="mt-[var(--space-3)] max-w-2xl leading-relaxed"
          style={{
            color: 'var(--color-text-muted)',
            fontSize: 'var(--text-base)',
          }}
        >
          Private Toolkit is built so your documents and images stay on your device from start to finish.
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
            What happens to your files
          </h2>
          <p
            className="mt-[var(--space-2)] leading-relaxed"
            style={{ color: 'var(--color-text-muted)', fontSize: 'var(--text-sm)' }}
          >
            When you select or drop a file, your browser reads it directly into local memory and processes it on your device using client-side libraries (pdf-lib, pdf.js, JSZip, and the Canvas API). No file data is sent over the network, uploaded to a server, or shared with third-party services.
          </p>
          <p
            className="mt-[var(--space-2)] leading-relaxed"
            style={{ color: 'var(--color-text-muted)', fontSize: 'var(--text-sm)' }}
          >
            Preview and download URLs are created locally and revoked after use. Removing a file, resetting a tool, or closing the tab clears the working copy from memory.
          </p>
        </section>

        <section className="py-[var(--space-6)]" style={{ borderColor: 'var(--color-border)' }}>
          <h2
            className="font-semibold tracking-tight"
            style={{ color: 'var(--color-text)', fontSize: 'var(--text-lg)' }}
          >
            What the host serves
          </h2>
          <p
            className="mt-[var(--space-2)] leading-relaxed"
            style={{ color: 'var(--color-text-muted)', fontSize: 'var(--text-sm)' }}
          >
            The host only delivers the application code required to run the toolkit in your browser: HTML, stylesheets, JavaScript modules, and the local PDF.js worker script. Heavy processing libraries are loaded on demand when you open a tool that needs them.
          </p>
        </section>

        <section className="py-[var(--space-6)]" style={{ borderColor: 'var(--color-border)' }}>
          <h2
            className="font-semibold tracking-tight"
            style={{ color: 'var(--color-text)', fontSize: 'var(--text-lg)' }}
          >
            What is not stored
          </h2>
          <ul
            className="mt-[var(--space-3)] list-disc space-y-2 pl-5 leading-relaxed"
            style={{ color: 'var(--color-text-muted)', fontSize: 'var(--text-sm)' }}
          >
            <li>No file contents, thumbnails, or converted outputs are saved on any server.</li>
            <li>No user accounts, logins, or databases are used by this app.</li>
            <li>No analytics, telemetry, or tracking scripts inspect your files or tool usage.</li>
            <li>No file contents are written to cookies or persistent browser storage.</li>
          </ul>
        </section>

        <section className="py-[var(--space-6)]" style={{ borderColor: 'var(--color-border)' }}>
          <h2
            className="font-semibold tracking-tight"
            style={{ color: 'var(--color-text)', fontSize: 'var(--text-lg)' }}
          >
            Honest limits
          </h2>
          <ul
            className="mt-[var(--space-3)] list-disc space-y-2 pl-5 leading-relaxed"
            style={{ color: 'var(--color-text-muted)', fontSize: 'var(--text-sm)' }}
          >
            <li>
              Standard hosting infrastructure may log basic HTTP request details (such as IP address, timestamp, browser user agent, and requested code assets) for delivery and security, though it never receives your file contents.
            </li>
            <li>
              Processing happens inside your device memory, so very large PDFs, long documents, or high-DPI exports can be slow or run out of memory on mobile devices.
            </li>
            <li>
              When you open a tool for the first time, your browser must download that tool&apos;s code chunk from the host before it can run locally.
            </li>
            <li>
              Output files you download are saved by your browser onto your device; manage or delete them from your Downloads folder as needed.
            </li>
            <li>
              Because you are running code delivered by the web host, you can inspect the browser network tab at any time to see what is loaded while using the tools.
            </li>
          </ul>
        </section>

        <section className="py-[var(--space-6)]" style={{ borderColor: 'var(--color-border)' }}>
          <h2
            className="font-semibold tracking-tight"
            style={{ color: 'var(--color-text)', fontSize: 'var(--text-lg)' }}
          >
            Limits
          </h2>
          <ul
            className="mt-[var(--space-3)] list-disc space-y-2 pl-5 leading-relaxed"
            style={{ color: 'var(--color-text-muted)', fontSize: 'var(--text-sm)' }}
          >
            <li>Adding a password to a PDF is not supported in the browser version.</li>
            <li>Removing metadata may not remove everything stored in the file.</li>
            <li>Very large files may fail depending on device memory.</li>
            <li>OCR accuracy varies and is English only.</li>
          </ul>
        </section>
      </div>
    </article>
  );
}

export default PrivacyPage;
