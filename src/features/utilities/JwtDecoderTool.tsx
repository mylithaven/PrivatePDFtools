import { useMemo, useState } from 'react';
import { AlertCircle, AlertTriangle, Check, Copy, ShieldAlert, Trash2 } from 'lucide-react';
import { ToolEmptyPreview, ToolLayout } from '../../components/ToolLayout';
import { useI18n } from '../../i18n';
import { localizeJwtError, localizeRelativeTime } from './devI18nHelpers';
import { DEMO_JWT_TOKEN, decodeJwt } from './jwt/jwtDecoder';

export interface JwtDecoderToolProps {
  onBack: () => void;
}

export function JwtDecoderTool({ onBack }: JwtDecoderToolProps) {
  const { t } = useI18n();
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
      title={t('jwtDecoder.title')}
      description={t('jwtDecoder.description')}
      onBack={onBack}
      backLabel={t('nav.more')}
      onReset={token ? handleReset : undefined}
      privacyNote={t('jwtDecoder.privacyNote')}
      banner={
        /* Mandatory security & signature warning */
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
              <strong>{t('jwtDecoder.warningSigBold')}</strong> {t('jwtDecoder.warningSigBody')}
            </p>
            <p>
              <strong>{t('jwtDecoder.warningSecretBold')}</strong>{' '}
              {t('jwtDecoder.warningSecretBody')}
            </p>
          </div>
        </div>
      }
      left={
        <div className="space-y-[var(--space-4)]">
          <div className="space-y-[var(--space-2)]">
            <div className="flex flex-wrap items-center justify-between gap-[var(--space-2)]">
              <label
                htmlFor="jwt-input"
                className="text-[var(--text-sm)] font-medium"
                style={{ color: 'var(--color-text)' }}
              >
                {t('jwtDecoder.inputLabel')}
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
                  {t('jwtDecoder.loadDemo')}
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
                    <span>{t('jwtDecoder.clear')}</span>
                  </button>
                )}
              </div>
            </div>

            <textarea
              id="jwt-input"
              rows={10}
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
              <span>{localizeJwtError(decoded.error, t)}</span>
            </div>
          )}
        </div>
      }
      right={
        decoded && decoded.ok ? (
          <div
            className="space-y-[var(--space-5)] rounded-[var(--radius-lg)] border p-[var(--space-4)] md:p-[var(--space-5)]"
            style={{
              backgroundColor: 'var(--color-surface)',
              borderColor: 'var(--color-border)',
            }}
          >
            {/* Readable timestamps */}
            <div className="space-y-[var(--space-3)]">
              <h2 className="text-[var(--text-sm)] font-semibold" style={{ color: 'var(--color-text)' }}>
                {t('jwtDecoder.timestampsHeading')}
              </h2>

              {decoded.dates.length === 0 ? (
                <p className="text-[var(--text-sm)]" style={{ color: 'var(--color-text-muted)' }}>
                  {t('jwtDecoder.noTimestamps')}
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
                    const rel = localizeRelativeTime(item.relative, t);
                    const badgeText = isExpired
                      ? t('jwtDecoder.badge.expired').replace('{rel}', rel)
                      : isFutureNbf
                        ? t('jwtDecoder.badge.notValidYet').replace('{rel}', rel)
                        : item.claim === 'exp'
                          ? t('jwtDecoder.badge.notExpired').replace('{rel}', rel)
                          : rel;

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
                              {t(`jwtDecoder.claim.${item.claim}`)}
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
                  {t('jwtDecoder.headerHeading')}
                  {decoded.algorithm ? ` (${decoded.algorithm})` : ''}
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
                  <span>
                    {copiedTarget === 'header' ? t('jwtDecoder.copied') : t('jwtDecoder.copyJson')}
                  </span>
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
                  {t('jwtDecoder.payloadHeading')}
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
                  <span>
                    {copiedTarget === 'payload' ? t('jwtDecoder.copied') : t('jwtDecoder.copyJson')}
                  </span>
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
                  <strong style={{ color: 'var(--color-text)' }}>
                    {t('jwtDecoder.sigLabel')}
                  </strong>{' '}
                  {decoded.hasSignature
                    ? t('jwtDecoder.sigPresent').replace('{count}', String(decoded.signature.length))
                    : t('jwtDecoder.sigAbsent')}
                </p>
                {decoded.hasSignature && (
                  <p className="break-all font-mono">{decoded.signature}</p>
                )}
              </div>
            </div>
          </div>
        ) : (
          <ToolEmptyPreview />
        )
      }
    />
  );
}

export default JwtDecoderTool;
