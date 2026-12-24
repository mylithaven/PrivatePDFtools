import { useMemo, useState } from 'react';
import {
  AlertCircle,
  AlertTriangle,
  ArrowRight,
  ShieldAlert,
  Trash2,
} from 'lucide-react';
import { FileDropzone } from '../../components/FileDropzone';
import { ToolLayout } from '../../components/ToolLayout';
import {
  SAMPLE_EMAIL_HEADERS,
  analyzeEmailHeaders,
  type AuthMechanismResult,
} from './emailHeader/emailHeaderParser';

export interface EmailHeaderToolProps {
  onBack: () => void;
}

function getAuthBadgeColors(result: string): { bg: string; color: string } {
  const normalized = result.toLowerCase();
  if (normalized === 'pass' || normalized === 'bestguesspass') {
    return { bg: 'rgba(21, 128, 61, 0.12)', color: '#15803d' };
  }
  if (normalized === 'fail' || normalized === 'permerror') {
    return { bg: 'var(--color-error-soft)', color: 'var(--color-error)' };
  }
  if (normalized === 'softfail' || normalized === 'temperror') {
    return { bg: 'var(--color-warning-soft)', color: 'var(--color-warning)' };
  }
  return { bg: 'var(--color-surface)', color: 'var(--color-text-muted)' };
}

function renderMechanismCard(label: string, items: AuthMechanismResult[]) {
  const primary = items[0] ?? null;
  const colors = primary ? getAuthBadgeColors(primary.result) : getAuthBadgeColors('none');

  return (
    <div
      className="space-y-2 rounded-[var(--radius-md)] border p-[var(--space-3)]"
      style={{
        backgroundColor: 'var(--color-bg)',
        borderColor: 'var(--color-border)',
      }}
    >
      <div className="flex items-center justify-between gap-2">
        <span className="text-[var(--text-sm)] font-semibold" style={{ color: 'var(--color-text)' }}>
          {label}
        </span>
        <span
          className="rounded-[var(--radius-sm)] px-2 py-0.5 font-mono text-[var(--text-xs)] font-semibold uppercase"
          style={{ backgroundColor: colors.bg, color: colors.color }}
        >
          {primary ? primary.result : 'not found'}
        </span>
      </div>

      {items.length === 0 ? (
        <p className="text-[var(--text-xs)]" style={{ color: 'var(--color-text-muted)' }}>
          No recorded {label} entry in Authentication-Results.
        </p>
      ) : (
        <div className="space-y-1.5">
          {items.map((item, idx) => {
            const c = getAuthBadgeColors(item.result);
            return (
              <div key={`${item.mechanism}-${idx}`} className="space-y-0.5 text-[var(--text-xs)]">
                <p style={{ color: 'var(--color-text-muted)' }}>
                  Recorded by <strong style={{ color: 'var(--color-text)' }}>{item.authServId}</strong>
                  {items.length > 1 && (
                    <span
                      className="ml-1.5 rounded px-1.5 py-0.5 font-mono font-medium uppercase"
                      style={{ backgroundColor: c.bg, color: c.color }}
                    >
                      {item.result}
                    </span>
                  )}
                </p>
                {item.details && (
                  <p className="break-all font-mono" style={{ color: 'var(--color-text-muted)' }}>
                    {item.details}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

export function EmailHeaderTool({ onBack }: EmailHeaderToolProps) {
  const [rawInput, setRawInput] = useState('');
  const [files, setFiles] = useState<File[]>([]);
  const [fileError, setFileError] = useState<string | null>(null);

  const analysis = useMemo(() => {
    if (!rawInput.trim()) return null;
    return analyzeEmailHeaders(rawInput);
  }, [rawInput]);

  const handleFilesChange = async (incoming: File[]) => {
    setFiles(incoming);
    setFileError(null);
    const file = incoming[0];
    if (!file) {
      setRawInput('');
      return;
    }

    try {
      // Read only up to the first 512 KB because email headers live at the top of a .eml file
      const slice = file.slice(0, 512 * 1024);
      const text = await slice.text();
      setRawInput(text);
    } catch {
      setFileError('Could not read that .eml file.');
    }
  };

  const handleReset = () => {
    setRawInput('');
    setFiles([]);
    setFileError(null);
  };

  return (
    <ToolLayout
      title="Email Header Analyzer"
      description="Paste email headers or open a .eml file locally to inspect Received hops in order, sender fields, and recorded SPF/DKIM/DMARC results."
      onBack={onBack}
      backLabel="Privacy Tools"
      onReset={rawInput || files.length > 0 ? handleReset : undefined}
      privacyNote="Parsed strictly inside your browser memory with zero network or DNS calls. Emails are never uploaded or stored."
      dropzone={
        <div className="space-y-[var(--space-4)]">
          {/* Mandatory verification disclaimer */}
          <div
            role="alert"
            className="flex items-start gap-[var(--space-3)] rounded-[var(--radius-md)] border px-[var(--space-4)] py-[var(--space-3)] text-[var(--text-sm)] leading-relaxed"
            style={{
              backgroundColor: 'var(--color-warning-soft)',
              borderColor: 'var(--color-warning)',
              color: 'var(--color-text)',
            }}
          >
            <ShieldAlert
              size={18}
              className="mt-0.5 shrink-0"
              style={{ color: 'var(--color-warning)' }}
              aria-hidden="true"
            />
            <p>
              <strong>Cannot verify signatures itself.</strong> This tool only displays SPF, DKIM,
              and DMARC results <em>as recorded</em> inside the{' '}
              <code className="font-mono text-[var(--text-xs)]">Authentication-Results</code>{' '}
              headers written by mail servers. It performs no DNS or cryptographic verification, and
              headers added before your trusted mail server can be forged.
            </p>
          </div>

          <FileDropzone
            files={files}
            onFilesChange={(f) => void handleFilesChange(f)}
            accept=".eml,.txt,message/rfc822,text/plain"
            multiple={false}
            label="Open a .eml file (optional)"
            hint="Only the header block at the top of the file is read locally."
            showFileList={true}
          />

          {fileError && (
            <div
              role="alert"
              className="flex items-start gap-2 rounded-[var(--radius-md)] border px-3 py-2 text-[var(--text-sm)]"
              style={{
                backgroundColor: 'var(--color-error-soft)',
                borderColor: 'var(--color-error)',
                color: 'var(--color-error)',
              }}
            >
              <AlertCircle size={16} className="mt-0.5 shrink-0" aria-hidden="true" />
              <span>{fileError}</span>
            </div>
          )}

          <div className="space-y-[var(--space-2)]">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <label
                htmlFor="email-header-input"
                className="text-[var(--text-sm)] font-medium"
                style={{ color: 'var(--color-text)' }}
              >
                Or paste raw email headers
              </label>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setFiles([]);
                    setFileError(null);
                    setRawInput(SAMPLE_EMAIL_HEADERS);
                  }}
                  className="min-h-[32px] rounded-[var(--radius-sm)] border px-2.5 text-[var(--text-xs)] font-medium transition-colors hover:border-[var(--color-accent)]"
                  style={{
                    backgroundColor: 'var(--color-surface)',
                    borderColor: 'var(--color-border)',
                    color: 'var(--color-text)',
                  }}
                >
                  Load sample headers
                </button>
                {rawInput && (
                  <button
                    type="button"
                    onClick={handleReset}
                    className="inline-flex min-h-[32px] items-center gap-1 rounded-[var(--radius-sm)] border px-2.5 text-[var(--text-xs)] font-medium hover:border-[var(--color-error)]"
                    style={{
                      backgroundColor: 'var(--color-surface)',
                      borderColor: 'var(--color-border)',
                      color: 'var(--color-text-muted)',
                    }}
                  >
                    <Trash2 size={13} aria-hidden="true" />
                    <span>Clear</span>
                  </button>
                )}
              </div>
            </div>

            <textarea
              id="email-header-input"
              rows={7}
              value={rawInput}
              onChange={(e) => {
                setFiles([]);
                setRawInput(e.target.value);
              }}
              spellCheck={false}
              placeholder="Paste full email headers here (Received:, From:, Authentication-Results: …)"
              className="w-full resize-y rounded-[var(--radius-md)] border p-[var(--space-3)] font-mono text-[var(--text-xs)] leading-relaxed focus-visible:outline-2 focus-visible:outline-offset-2"
              style={{
                backgroundColor: 'var(--color-surface)',
                borderColor: 'var(--color-border)',
                color: 'var(--color-text)',
                outlineColor: 'var(--color-accent)',
              }}
            />
          </div>
        </div>
      }
      settings={
        analysis ? (
          analysis.headers.length === 0 ? (
            <p className="text-[var(--text-sm)]" style={{ color: 'var(--color-text-muted)' }}>
              No valid RFC 5322 headers found. Paste lines like{' '}
              <code className="font-mono">From: sender@example.com</code> or open a <code className="font-mono">.eml</code> file.
            </p>
          ) : (
            <div className="space-y-[var(--space-6)]">
              {/* Sender & routing identity */}
              <section className="space-y-[var(--space-3)]" aria-labelledby="identity-heading">
                <h2 id="identity-heading" className="text-[var(--text-sm)] font-semibold" style={{ color: 'var(--color-text)' }}>
                  Sender &amp; routing fields
                </h2>

                <dl
                  className="divide-y rounded-[var(--radius-md)] border"
                  style={{
                    backgroundColor: 'var(--color-bg)',
                    borderColor: 'var(--color-border)',
                  }}
                >
                  {[
                    { label: 'From', value: analysis.from },
                    { label: 'Reply-To', value: analysis.replyTo },
                    { label: 'Return-Path', value: analysis.returnPath },
                    { label: 'To', value: analysis.to },
                    { label: 'Subject', value: analysis.subject },
                    { label: 'Date', value: analysis.date },
                    { label: 'Message-ID', value: analysis.messageId },
                  ].map((row) => (
                    <div
                      key={row.label}
                      className="grid gap-1 px-3 py-2 text-[var(--text-xs)] sm:grid-cols-[120px_1fr]"
                      style={{ borderColor: 'var(--color-border)' }}
                    >
                      <dt className="font-semibold" style={{ color: 'var(--color-text-muted)' }}>
                        {row.label}
                      </dt>
                      <dd
                        className="break-all font-mono"
                        style={{ color: row.value ? 'var(--color-text)' : 'var(--color-text-muted)' }}
                      >
                        {row.value ?? '—'}
                      </dd>
                    </div>
                  ))}
                </dl>

                {analysis.replyToDomainMismatch && (
                  <div
                    role="note"
                    className="flex items-start gap-2 rounded-[var(--radius-md)] border px-3 py-2 text-[var(--text-xs)]"
                    style={{
                      backgroundColor: 'var(--color-warning-soft)',
                      borderColor: 'var(--color-warning)',
                      color: 'var(--color-text)',
                    }}
                  >
                    <AlertTriangle size={14} className="mt-0.5 shrink-0" style={{ color: 'var(--color-warning)' }} aria-hidden="true" />
                    <span>
                      <strong>Heads up:</strong> The <code className="font-mono">Reply-To</code> domain differs from the{' '}
                      <code className="font-mono">From</code> domain. Verify before replying.
                    </span>
                  </div>
                )}
              </section>

              {/* Recorded Authentication-Results */}
              <section className="space-y-[var(--space-3)]" aria-labelledby="auth-heading">
                <div>
                  <h2 id="auth-heading" className="text-[var(--text-sm)] font-semibold" style={{ color: 'var(--color-text)' }}>
                    SPF / DKIM / DMARC (as recorded in Authentication-Results)
                  </h2>
                  <p className="mt-0.5 text-[var(--text-xs)]" style={{ color: 'var(--color-text-muted)' }}>
                    Reported by receiving mail server headers only — not independently verified by this tool.
                  </p>
                </div>

                <div className="grid gap-[var(--space-3)] sm:grid-cols-3">
                  {renderMechanismCard('SPF', analysis.spfSummary)}
                  {renderMechanismCard('DKIM', analysis.dkimSummary)}
                  {renderMechanismCard('DMARC', analysis.dmarcSummary)}
                </div>
              </section>

              {/* Received hops in chronological order */}
              <section className="space-y-[var(--space-3)]" aria-labelledby="hops-heading">
                <div>
                  <h2 id="hops-heading" className="text-[var(--text-sm)] font-semibold" style={{ color: 'var(--color-text)' }}>
                    Received hops ({analysis.receivedHops.length}, oldest → newest)
                  </h2>
                  <p className="mt-0.5 text-[var(--text-xs)]" style={{ color: 'var(--color-text-muted)' }}>
                    Hop 1 is the earliest recorded server; the last hop is closest to the inbox.
                  </p>
                </div>

                {analysis.receivedHops.length === 0 ? (
                  <p className="text-[var(--text-xs)]" style={{ color: 'var(--color-text-muted)' }}>
                    No <code className="font-mono">Received</code> headers found.
                  </p>
                ) : (
                  <ol className="space-y-[var(--space-2)]">
                    {analysis.receivedHops.map((hop) => (
                      <li
                        key={hop.hopNumber}
                        className="space-y-1.5 rounded-[var(--radius-md)] border p-[var(--space-3)] text-[var(--text-xs)]"
                        style={{
                          backgroundColor: 'var(--color-bg)',
                          borderColor: 'var(--color-border)',
                        }}
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="font-semibold" style={{ color: 'var(--color-text)' }}>
                            Hop {hop.hopNumber}
                          </span>
                          <div className="flex flex-wrap items-center gap-2">
                            {hop.withProtocol && (
                              <span
                                className="rounded px-1.5 py-0.5 font-mono"
                                style={{
                                  backgroundColor: 'var(--color-surface)',
                                  color: 'var(--color-text-muted)',
                                }}
                              >
                                {hop.withProtocol}
                              </span>
                            )}
                            {hop.delayLabel && (
                              <span
                                className="rounded px-1.5 py-0.5 font-mono font-medium tabular-nums"
                                style={{
                                  backgroundColor:
                                    hop.delaySeconds !== null && hop.delaySeconds < 0
                                      ? 'var(--color-warning-soft)'
                                      : 'var(--color-accent-soft)',
                                  color:
                                    hop.delaySeconds !== null && hop.delaySeconds < 0
                                      ? 'var(--color-warning)'
                                      : 'var(--color-accent)',
                                }}
                              >
                                {hop.delayLabel}
                              </span>
                            )}
                          </div>
                        </div>

                        <div className="flex flex-wrap items-center gap-1.5 font-mono" style={{ color: 'var(--color-text)' }}>
                          <span className="break-all">{hop.from ?? '(no from)'}</span>
                          <ArrowRight size={12} className="shrink-0" style={{ color: 'var(--color-text-muted)' }} aria-hidden="true" />
                          <span className="break-all">{hop.by ?? '(no by)'}</span>
                        </div>

                        {hop.ips.length > 0 && (
                          <p className="font-mono" style={{ color: 'var(--color-text-muted)' }}>
                            IPs: {hop.ips.join(', ')}
                          </p>
                        )}

                        {hop.utc ? (
                          <p className="font-mono tabular-nums" style={{ color: 'var(--color-text-muted)' }}>
                            {hop.ist} · {hop.utc}
                          </p>
                        ) : (
                          hop.dateRaw && (
                            <p className="font-mono" style={{ color: 'var(--color-text-muted)' }}>
                              {hop.dateRaw}
                            </p>
                          )
                        )}

                        <details className="pt-1">
                          <summary className="cursor-pointer select-none" style={{ color: 'var(--color-accent)' }}>
                            Raw Received line
                          </summary>
                          <p className="mt-1 break-all font-mono" style={{ color: 'var(--color-text-muted)' }}>
                            {hop.raw}
                          </p>
                        </details>
                      </li>
                    ))}
                  </ol>
                )}
              </section>

              {/* All headers */}
              <details
                className="rounded-[var(--radius-md)] border p-[var(--space-3)] text-[var(--text-xs)]"
                style={{
                  backgroundColor: 'var(--color-bg)',
                  borderColor: 'var(--color-border)',
                }}
              >
                <summary className="cursor-pointer font-semibold" style={{ color: 'var(--color-text)' }}>
                  All parsed headers ({analysis.headers.length})
                </summary>
                <dl className="mt-3 space-y-2">
                  {analysis.headers.map((h, i) => (
                    <div key={`${h.name}-${i}`} className="border-t pt-2 first:border-t-0 first:pt-0" style={{ borderColor: 'var(--color-border)' }}>
                      <dt className="font-mono font-semibold" style={{ color: 'var(--color-text)' }}>
                        {h.name}
                      </dt>
                      <dd className="break-all font-mono" style={{ color: 'var(--color-text-muted)' }}>
                        {h.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </details>
            </div>
          )
        ) : null
      }
    />
  );
}

export default EmailHeaderTool;
