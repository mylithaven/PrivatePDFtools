export function AboutPage() {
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
          About Private Toolkit
        </h1>
        <p
          className="mt-[var(--space-3)] max-w-2xl leading-relaxed"
          style={{
            color: 'var(--color-text-muted)',
            fontSize: 'var(--text-base)',
          }}
        >
          Private Toolkit is a free collection of everyday PDF, convert, image, and QR tools built to run entirely inside your browser—with no file uploads, no accounts, and no tracking.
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
            Why use private tools?
          </h2>
          <p
            className="mt-[var(--space-2)] leading-relaxed"
            style={{ color: 'var(--color-text-muted)', fontSize: 'var(--text-sm)' }}
          >
            Most online PDF and photo tools ask you to upload your file to their server. Your file then leaves your phone or computer and goes to a machine owned by someone else. You cannot see what happens next.
          </p>

          <h3
            className="mt-[var(--space-4)] font-semibold"
            style={{ color: 'var(--color-text)', fontSize: 'var(--text-sm)' }}
          >
            What can go wrong
          </h3>
          <ul
            className="mt-[var(--space-2)] list-disc space-y-2 pl-5 leading-relaxed"
            style={{ color: 'var(--color-text-muted)', fontSize: 'var(--text-sm)' }}
          >
            <li>A copy of your file may stay on their server longer than they say.</li>
            <li>Their server can be hacked, and your files can leak.</li>
            <li>Your files may be seen by staff, or used for ads, tracking or other purposes.</li>
            <li>Documents like Aadhaar, PAN, bank statements, marksheets and resumes hold very personal details.</li>
          </ul>
          <p
            className="mt-[var(--space-3)] leading-relaxed"
            style={{ color: 'var(--color-text-muted)', fontSize: 'var(--text-sm)' }}
          >
            Not every site is unsafe. But when you upload, you have to trust a promise, and you cannot check it yourself.
          </p>

          <h3
            className="mt-[var(--space-4)] font-semibold"
            style={{ color: 'var(--color-text)', fontSize: 'var(--text-sm)' }}
          >
            How Private Toolkit is different
          </h3>
          <p
            className="mt-[var(--space-2)] leading-relaxed"
            style={{ color: 'var(--color-text-muted)', fontSize: 'var(--text-sm)' }}
          >
            Your file is opened and changed inside your own browser. It is not sent to us. There is no login, and we do not store your files. You can check this yourself with your browser&apos;s Network tab. Some tools have limits, such as basic Word conversion, and very large files may fail on older phones.
          </p>
        </section>

        <section className="py-[var(--space-6)]" style={{ borderColor: 'var(--color-border)' }}>
          <h2
            className="font-semibold tracking-tight"
            style={{ color: 'var(--color-text)', fontSize: 'var(--text-lg)' }}
          >
            How local processing works
          </h2>
          <ol
            className="mt-[var(--space-3)] list-decimal space-y-2 pl-5 leading-relaxed"
            style={{ color: 'var(--color-text-muted)', fontSize: 'var(--text-sm)' }}
          >
            <li>
              <strong style={{ color: 'var(--color-text)' }}>Choose a file on your device.</strong>{' '}
              Your browser opens it directly into local memory instead of uploading it to a server.
            </li>
            <li>
              <strong style={{ color: 'var(--color-text)' }}>Process it inside your browser.</strong>{' '}
              Open-source browser libraries (pdf-lib, pdf.js, qpdf-wasm, JSZip, Tesseract.js, ONNX Runtime / Transformers.js, mammoth, docx, qrcode, and Canvas) perform the edit on your own device.
            </li>
            <li>
              <strong style={{ color: 'var(--color-text)' }}>Download and close.</strong>{' '}
              Save the finished file straight to your device. Closing the tab or clicking Reset clears the working copy from memory.
            </li>
          </ol>
          <p
            className="mt-[var(--space-3)] leading-relaxed"
            style={{ color: 'var(--color-text-muted)', fontSize: 'var(--text-sm)' }}
          >
            <strong style={{ color: 'var(--color-text)' }}>Offline use:</strong> Your first visit saves only the main app shell. Every PDF, Convert, Image, and QR tool—including heavy tools like OCR (Tesseract data), Remove Background (local AI model &amp; ONNX Runtime), and Unlock PDF (<code>qpdf-wasm</code>)—needs one online visit or run so your browser can save its files for offline use.
          </p>
        </section>

        <section className="py-[var(--space-6)]" style={{ borderColor: 'var(--color-border)' }}>
          <h2
            className="font-semibold tracking-tight"
            style={{ color: 'var(--color-text)', fontSize: 'var(--text-lg)' }}
          >
            What is not supported (and why)
          </h2>
          <p
            className="mt-[var(--space-2)] leading-relaxed"
            style={{ color: 'var(--color-text-muted)', fontSize: 'var(--text-sm)' }}
          >
            Some common file tasks are left out on purpose because doing them reliably requires server-side software and uploading your files:
          </p>
          <ul
            className="mt-[var(--space-3)] list-disc space-y-2 pl-5 leading-relaxed"
            style={{ color: 'var(--color-text-muted)', fontSize: 'var(--text-sm)' }}
          >
            <li>
              <strong style={{ color: 'var(--color-text)' }}>PowerPoint or Excel to PDF (and complex Word layouts):</strong>{' '}
              Converting presentations, spreadsheets, or intricate Word layouts faithfully normally needs server software (such as LibreOffice), which would mean uploading your file. Basic .docx conversion is available locally in Convert Files.
            </li>
            <li>
              <strong style={{ color: 'var(--color-text)' }}>Adding password protection to PDFs:</strong>{' '}
              The client-side PDF tooling used here supports unlocking password-protected PDFs locally in memory with <code>qpdf-wasm</code> (keeping text selectable), not encrypting new ones.
            </li>
            <li>
              <strong style={{ color: 'var(--color-text)' }}>Other OCR languages:</strong>{' '}
              Bundling models for dozens of languages would make hosting and downloads very large, so local OCR supports English, Hindi, and Marathi via dedicated PDF and Image OCR tools.
            </li>
            <li>
              <strong style={{ color: 'var(--color-text)' }}>Accounts, cloud storage, or file history:</strong>{' '}
              There is no backend database, so nothing is synced, stored, or kept after you leave the page.
            </li>
            <li>
              <strong style={{ color: 'var(--color-text)' }}>Background removal for non-portrait photos:</strong>{' '}
              Background removal runs locally from files hosted on this site and downloads the model once on first use. It works best on people and portraits, and may be slow on phones.
            </li>
            <li>
              <strong style={{ color: 'var(--color-text)' }}>Guaranteed full metadata removal:</strong>{' '}
              Clearing standard PDF Info fields does not remove custom XMP streams or embedded objects, and very large files remain bounded by your device memory.
            </li>
          </ul>
        </section>

        <section className="py-[var(--space-6)]" style={{ borderColor: 'var(--color-border)' }}>
          <h2
            className="font-semibold tracking-tight"
            style={{ color: 'var(--color-text)', fontSize: 'var(--text-lg)' }}
          >
            Source code &amp; Contact
          </h2>
          <p
            className="mt-[var(--space-2)] leading-relaxed"
            style={{ color: 'var(--color-text-muted)', fontSize: 'var(--text-sm)' }}
          >
            GitHub repository:{' '}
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
          <p
            className="mt-[var(--space-2)] leading-relaxed"
            style={{ color: 'var(--color-text-muted)', fontSize: 'var(--text-sm)' }}
          >
            Contact email:{' '}
            <a
              href="mailto:pvtpdftools@gmail.com"
              className="underline underline-offset-2 transition-colors duration-150 hover:opacity-80 focus-visible:outline-2 focus-visible:outline-offset-2"
              style={{ color: 'var(--color-accent)', outlineColor: 'var(--color-accent)' }}
            >
              pvtpdftools@gmail.com
            </a>
          </p>
        </section>
      </div>
    </article>
  );
}

export default AboutPage;
