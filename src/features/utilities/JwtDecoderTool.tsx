import { useMemo, useState } from 'react';
import { AlertCircle, AlertTriangle, Check, Copy, ShieldAlert, Trash2 } from 'lucide-react';
import { ToolLayout } from '../../components/ToolLayout';
import { DEMO_JWT_TOKEN, decodeJwt } from './jwt/jwtDecoder';

export interface JwtDecoderToolProps {
  onBack: () => void;
}

export function JwtDecoderTool({ onBack }: JwtDecoderToolProps) {
  const [token, setToken] = useState('');
  const [copiedTarget, setCopiedTarget] = useState<'header' | 'payload' | 'signature' | null>(null);

  const decoded = useMemo(() => {
    if (!token.trim()) return null;
    return decodeJwt(token);
  }, [token]);

  const handleCopy = async (text: string, target: 'header' | 'payload' | 'signature') => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedTarget(target);
      window.setTimeout(() => {
        setCopiedTarget((prev) => (prev === target ? null : prev));
      }, 1600);
    } catch {
      // Clipboard API unavailable in restricted contexts
    }
  };

  const handleReset = () => {
    setToken('');
    setCopiedTarget(null);
  };

  return (
    <ToolLayout
      title="JWT Decoder"
      description="Decode JWT header and payload locally in your browser and read exp, iat, and nbf claims in IST and UTC."
      onBack={onBack}
      backLabel="More Tools"
      onReset={token ? handleReset : undefined}
      privacyNote="Decoded strictly in your browser with zero network calls. Tokens are never logged, stored, or sent anywhere."
      dropzone={
        <div className="space-y-[var(--space-4)]">
          {/* Mandatory security & signature warning */}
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
            <div className="space-y-1">
              <p>
                <strong>Signature is NOT verified.</strong> This tool only Base64URL-decodes the
                header and payload—it does not check whether the token is authentic or untampered.
              </p>
              <p>
                <strong>Tokens are secrets.</strong> A JWT can grant access to accounts or APIs. Do
                not share decoded tokens or paste live production tokens into untrusted sites.
              </p>
            </div>
          </div>

          <div className="space-y-[var(--space-2)]">
            <div className="flex flex-wrap items-center justify-between gap-[var(--space-2)]">
              <label
                htmlFor="jwt-input"
                className="text-[var(--text-sm)] font-medium"
                style={{ color: 'var(--color-text)' }}
              >
                Encoded JWT (optional &ldquo;Bearer &rdquo; prefix supported)
              </label>
              <div className="flex items-center gap-[var(--space-2)]">
                <button
                  type="button"
                  onClick={() => setToken(DEMO_JWT_TOKEN)}
                  className="min-h-[32px] rounded-[var(--radius-sm)] border px-2.5 text-[var(--text-xs)] font-medium transition-colors hover:border-[var(--color-accent)]"
                  style={{
                    backgroundColor: 'var(--color-surface)',
                    borderColor: 'var(--color-border)',
                    color: 'var(--color-text)',
                  }}
                >
                  Load demo token
                </button>
                {token && (
                  <button
                    type="button"
                    onClick={handleReset}
                    className="inline-flex min-h-[32px] items-center gap-1 rounded-[var(--radius-sm)] border px-2.5 text-[var(--text-xs)] font-medium transition-colors hover:border-[var(--color-error)]"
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
              id="jwt-input"
              rows={5}
              value={token}
              onChange={(e) => setToken(e.target.value)}
              spellCheck={false}
              autoComplete="off"
              autoCapitalize="off"
              placeholder="eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxMjM0NTY3ODkwIn0.signature"
              className="w-full rounded-[var(--radius-md)] border p-[var(--space-3)] font-mono text-[var(--text-xs)] leading-relaxed focus-visible:outline-2 focus-visible:outline-offset-2"
              style={{
                backgroundColor: 'var(--color-surface)',
                borderColor: 'var(--color-border)',
                color: 'var(--color-text)',
                outlineColor: 'var(--color-accent)',
                wordBreak: 'break-all',
              }}
            />
          </div>

          {decoded && !decoded.ok && (
            <div
              role="alert"
              className="flex items-start gap-[var(--space-2)] rounded-[var(--radius-md)] border px-[var(--space-4)] py-[var(--space-3)] text-[var(--text-sm)]"
              style={{
                backgroundColor: 'var(--color-error-soft)',
                borderColor: 'var(--color-error)',
                color: 'var(--color-error)',
              }}
            >
              <AlertCircle size={16} className="mt-0.5 shrink-0" aria-hidden="true" />
              <span>{decoded.error}</span>
            </div>
          )}
        </div>
      }
      settings={
        decoded && decoded.ok ? (
          <div className="space-y-[var(--space-5)]">
            {/* Readable timestamps */}
            <div className="space-y-[var(--space-3)]">
              <h2 className="text-[var(--text-sm)] font-semibold" style={{ color: 'var(--color-text)' }}>
                Token timestamps (exp, iat, nbf)
              </h2>

              {decoded.dates.length === 0 ? (
                <p className="text-[var(--text-sm)]" style={{ color: 'var(--color-text-muted)' }}>
                  No numeric <code className="font-mono">exp</code>, <code className="font-mono">iat</code>, or{' '}
                  <code className="font-mono">nbf</code> claims found in this payload.
                </p>
              ) : (
                <div className="grid gap-[var(--space-3)]">
                  {decoded.dates.map((item) => {
                    const isExpired = item.status === 'expired';
                    const isFutureNbf = item.claim === 'nbf' && item.status === 'future';
                    const badgeBg = isExpired
                      ? 'var(--color-error-soft)'
                      : isFutureNbf
                        ? 'var(--color-warning-soft)'
                        : 'var(--color-accent-soft)';
                    const badgeColor = isExpired
                      ? 'var(--color-error)'
                      : isFutureNbf
                        ? 'var(--color-warning)'
                        : 'var(--color-accent)';
                    const badgeText = isExpired
                      ? `Expired (${item.relative})`
                      : isFutureNbf
                        ? `Not valid yet (${item.relative})`
                        : item.claim === 'exp'
                          ? `Not expired (${item.relative})`
                          : item.relative;

                    return (
                      <div
                        key={item.claim}
                        className="rounded-[var(--radius-md)] border p-[var(--space-3)]"
                        style={{
                          backgroundColor: 'var(--color-bg)',
                          borderColor: 'var(--color-border)',
                        }}
                      >
                        <div className="flex flex-wrap items-center justify-between gap-[var(--space-2)]">
                          <div className="flex items-center gap-[var(--space-2)]">
                            <span className="text-[var(--text-sm)] font-medium" style={{ color: 'var(--color-text)' }}>
                              {item.label}
                            </span>
                            <code
                              className="rounded px-1.5 py-0.5 font-mono text-[var(--text-xs)] tabular-nums"
                              style={{
                                backgroundColor: 'var(--color-surface)',
                                color: 'var(--color-text-muted)',
                              }}
                            >
                              {item.rawValue}
                            </code>
                          </div>
                          <span
                            className="rounded-[var(--radius-sm)] px-2 py-0.5 text-[var(--text-xs)] font-medium"
                            style={{ backgroundColor: badgeBg, color: badgeColor }}
                          >
                            {badgeText}
                          </span>
                        </div>
                        <dl className="mt-2 grid gap-1 text-[var(--text-xs)] sm:grid-cols-2">
                          <div>
                            <dt className="inline font-medium" style={{ color: 'var(--color-text-muted)' }}>
                              IST:{' '}
                            </dt>
                            <dd className="inline font-mono tabular-nums" style={{ color: 'var(--color-text)' }}>
                              {item.ist}
                            </dd>
                          </div>
                          <div>
                            <dt className="inline font-medium" style={{ color: 'var(--color-text-muted)' }}>
                              UTC:{' '}
                            </dt>
                            <dd className="inline font-mono tabular-nums" style={{ color: 'var(--color-text)' }}>
                              {item.utc}
                            </dd>
                          </div>
                        </dl>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Header */}
            <div className="space-y-[var(--space-2)]">
              <div className="flex items-center justify-between gap-[var(--space-2)]">
                <h2 className="text-[var(--text-sm)] font-semibold" style={{ color: 'var(--color-text)' }}>
                  Header{decoded.algorithm ? ` (${decoded.algorithm})` : ''}
                </h2>
                <button
                  type="button"
                  onClick={() => void handleCopy(decoded.headerJson, 'header')}
                  className="inline-flex min-h-[32px] items-center gap-1.5 rounded-[var(--radius-sm)] border px-2.5 text-[var(--text-xs)] font-medium transition-colors hover:border-[var(--color-accent)]"
                  style={{
                    backgroundColor: 'var(--color-surface)',
                    borderColor: 'var(--color-border)',
                    color: 'var(--color-text)',
                  }}
                >
                  {copiedTarget === 'header' ? <Check size={13} aria-hidden="true" /> : <Copy size={13} aria-hidden="true" />}
                  <span>{copiedTarget === 'header' ? 'Copied' : 'Copy JSON'}</span>
                </button>
              </div>
              <pre
                className="overflow-x-auto rounded-[var(--radius-md)] border p-[var(--space-3)] font-mono text-[var(--text-xs)] leading-relaxed"
                style={{
                  backgroundColor: 'var(--color-bg)',
                  borderColor: 'var(--color-border)',
                  color: 'var(--color-text)',
                }}
              >
                {decoded.headerJson}
              </pre>
            </div>

            {/* Payload */}
            <div className="space-y-[var(--space-2)]">
              <div className="flex items-center justify-between gap-[var(--space-2)]">
                <h2 className="text-[var(--text-sm)] font-semibold" style={{ color: 'var(--color-text)' }}>
                  Payload (Claims)
                </h2>
                <button
                  type="button"
                  onClick={() => void handleCopy(decoded.payloadJson, 'payload')}
                  className="inline-flex min-h-[32px] items-center gap-1.5 rounded-[var(--radius-sm)] border px-2.5 text-[var(--text-xs)] font-medium transition-colors hover:border-[var(--color-accent)]"
                  style={{
                    backgroundColor: 'var(--color-surface)',
                    borderColor: 'var(--color-border)',
                    color: 'var(--color-text)',
                  }}
                >
                  {copiedTarget === 'payload' ? <Check size={13} aria-hidden="true" /> : <Copy size={13} aria-hidden="true" />}
                  <span>{copiedTarget === 'payload' ? 'Copied' : 'Copy JSON'}</span>
                </button>
              </div>
              <pre
                className="overflow-x-auto rounded-[var(--radius-md)] border p-[var(--space-3)] font-mono text-[var(--text-xs)] leading-relaxed"
                style={{
                  backgroundColor: 'var(--color-bg)',
                  borderColor: 'var(--color-border)',
                  color: 'var(--color-text)',
                }}
              >
                {decoded.payloadJson}
              </pre>
            </div>

            {/* Signature note */}
            <div
              className="flex items-start gap-[var(--space-2)] rounded-[var(--radius-md)] border px-[var(--space-3)] py-[var(--space-2)] text-[var(--text-xs)]"
              style={{
                backgroundColor: 'var(--color-bg)',
                borderColor: 'var(--color-border)',
                color: 'var(--color-text-muted)',
              }}
            >
              <AlertTriangle size={14} className="mt-0.5 shrink-0" style={{ color: 'var(--color-warning)' }} aria-hidden="true" />
              <div className="min-w-0 flex-1 space-y-1">
                <p>
                  <strong style={{ color: 'var(--color-text)' }}>Signature (not verified):</strong>{' '}
                  {decoded.hasSignature
                    ? `${decoded.signature.length} Base64URL characters present. Verify server-side before trusting any claim.`
                    : 'No signature segment present (unsigned or 2-part token).'}
                </p>
                {decoded.hasSignature && (
                  <p className="break-all font-mono">{decoded.signature}</p>
                )}
              </div>
            </div>
          </div>
        ) : null
      }
    />
  );
}

export default JwtDecoderTool;
