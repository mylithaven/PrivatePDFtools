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
            When you select or drop a file, your browser reads it directly into local memory and processes it on your device using client-side libraries (pdf-lib, pdf.js, qpdf-wasm, JSZip, Tesseract.js, ONNX Runtime / Transformers.js, mammoth, docx, qrcode, and the Canvas API). No file data is sent over the network, uploaded to a server, or shared with third-party services.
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
            The host only delivers the application code and self-hosted runtime files required to run the toolkit in your browser: HTML, stylesheets, JavaScript modules, the local PDF.js worker script, and optional local model files (such as OCR data and the background removal model). Heavy processing libraries and models are loaded only when you choose to use a tool that needs them.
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
            Limits
          </h2>
          <ul
            className="mt-[var(--space-3)] list-disc space-y-2 pl-5 leading-relaxed"
            style={{ color: 'var(--color-text-muted)', fontSize: 'var(--text-sm)' }}
          >
            <li>Adding a password to a PDF is not supported in the browser version.</li>
            <li>Removing metadata may not remove everything stored in the file.</li>
            <li>
              Processing happens inside your device memory, so very large files, long documents, or high-DPI exports can be slow or fail depending on available memory (especially on mobile devices).
            </li>
            <li>OCR accuracy varies and currently supports English, Hindi, and Marathi via dedicated OCR tools.</li>
            <li>
              QR Code Reader uses your browser&apos;s built-in <code>BarcodeDetector</code> API, which is not supported in every browser (for example, desktop Firefox). Uploaded images and camera frames stay on your device.
            </li>
            <li>
              Background removal runs locally from files hosted on this site with no uploads or external AI services. The first time you use it, your browser downloads the model once and caches it locally (you can remove the cached model anytime). It works best on portraits and may be slow on phones.
            </li>
            <li>
              <strong>Offline availability:</strong> Your first visit only caches the main app shell. All individual PDF, Convert, Image, and QR tools save their own code the first time you open them while online. In addition, the <strong>PDF and Image OCR tools</strong> (English, Hindi, and Marathi) need one online use (or clicking &ldquo;Make OCR available offline&rdquo;) to cache the Tesseract engine and that tool&rsquo;s language data, <strong>Remove Background</strong> needs one online use to download and cache the local AI model and ONNX Runtime, and <strong>Unlock PDF</strong> needs one online use to cache <code>qpdf-wasm</code>.
            </li>
            <li>
              Standard hosting infrastructure may log basic HTTP request details (such as IP address, timestamp, browser user agent, and requested code assets) for delivery and security, though it never receives your file contents.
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
            Source code
          </h2>
          <p
            className="mt-[var(--space-2)] leading-relaxed"
            style={{ color: 'var(--color-text-muted)', fontSize: 'var(--text-sm)' }}
          >
            You can inspect the full client-side source code on GitHub:{' '}
            <a
              href="https://github.com/mylithaven/PrivatePDFtools"
              target="_blank"
              rel="noopener noreferrer"
              className="underline underline-offset-2 transition-colors duration-150 hover:opacity-80 focus-visible:outline-2 focus-visible:outline-offset-2"
              style={{ color: 'var(--color-accent)', outlineColor: 'var(--color-accent)' }}
            >
              github.com/mylithaven/PrivatePDFtools
            </a>
          </p>
        </section>
      </div>
    </article>
  );
}

export default PrivacyPage;
