import { useMemo, useState } from 'react';
import {
  AlertCircle,
  Check,
  Copy,
  Info,
  ShieldCheck,
  Trash2,
} from 'lucide-react';
import { ToolLayout } from '../../components/ToolLayout';
import { useI18n } from '../../i18n';

export interface CleanUrlToolProps {
  onBack: () => void;
}

const TRACKING_EXACT_KEYS = new Set([
  'fbclid',
  'gclid',
  'gclsrc',
  'dclid',
  'gbraid',
  'wbraid',
  'msclkid',
  'igshid',
  'igsh',
  'mc_cid',
  'mc_eid',
  'yclid',
  'ttclid',
  'twclid',
  'li_fat_id',
  'si',
  'srsltid',
  'ref',
  'ref_src',
  'ref_url',
  'spm',
  '_ga',
  '_gl',
  '_hsenc',
  '_hsmi',
  'mkt_tok',
  'vero_id',
  'vero_conv',
  'oly_enc_id',
  'oly_anon_id',
  'rb_clickid',
  's_kwcid',
  'wickedid',
  'epik',
  'scid',
  'trk',
  'trkcampaign',
]);

const SHORTENER_HOSTS = new Set([
  'bit.ly',
  'tinyurl.com',
  't.co',
  'goo.gl',
  'ow.ly',
  'is.gd',
  'buff.ly',
  'rebrand.ly',
  'rb.gy',
  'cutt.ly',
  'shorturl.at',
  'amzn.to',
  'lnkd.in',
  'youtu.be',
  't.ly',
  'tiny.cc',
]);

function isTrackingParam(key: string): boolean {
  const lower = key.toLowerCase();
  if (lower.startsWith('utm_')) return true;
  return TRACKING_EXACT_KEYS.has(lower);
}

export interface ParsedParam {
  id: string;
  key: string;
  matchKey: string;
  value: string;
  hasEquals: boolean;
  isTracking: boolean;
}

export interface ParseResult {
  error: string | null;
  errorCode?: 'invalidUrl' | 'missingDomain';
  cleanedUrl: string;
  isShortener: boolean;
  hostname: string;
  params: ParsedParam[];
  removedParams: ParsedParam[];
  keptParams: ParsedParam[];
}

export function parseAndCleanUrl(rawInput: string, keptTrackingKeys: Set<string> = new Set()): ParseResult {
  const trimmed = rawInput.trim();
  if (!trimmed) {
    return {
      error: null,
      cleanedUrl: '',
      isShortener: false,
      hostname: '',
      params: [],
      removedParams: [],
      keptParams: [],
    };
  }

  // Strictly parse as text—never fetch, navigate, or render an anchor tag.
  const hasScheme = /^[a-zA-Z][a-zA-Z0-9+.-]*:\/\//.test(trimmed);
  const candidate = hasScheme ? trimmed : `https://${trimmed}`;

  let parsed: URL;
  try {
    parsed = new URL(candidate);
  } catch {
    return {
      error: 'Please paste a valid web link (for example, https://example.com/page?utm_source=news).',
      errorCode: 'invalidUrl',
      cleanedUrl: '',
      isShortener: false,
      hostname: '',
      params: [],
      removedParams: [],
      keptParams: [],
    };
  }

  if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') {
    return {
      error: 'Please paste a valid web link (for example, https://example.com/page?utm_source=news).',
      errorCode: 'invalidUrl',
      cleanedUrl: '',
      isShortener: false,
      hostname: '',
      params: [],
      removedParams: [],
      keptParams: [],
    };
  }

  if (!parsed.hostname || !parsed.hostname.includes('.')) {
    return {
      error: 'Please paste a valid web link with a domain name.',
      errorCode: 'missingDomain',
      cleanedUrl: '',
      isShortener: false,
      hostname: '',
      params: [],
      removedParams: [],
      keptParams: [],
    };
  }

  const normalizedHost = parsed.hostname.toLowerCase().replace(/^www\./, '');
  const isShortener = SHORTENER_HOSTS.has(normalizedHost);

  const params: ParsedParam[] = [];
  const removedParams: ParsedParam[] = [];
  const keptParams: ParsedParam[] = [];
  const keptRawSegments: string[] = [];

  // Split raw URL text directly so base, encoding, parameter order, "=" presence,
  // and #fragment are preserved verbatim without URL/URLSearchParams normalization.
  const hashIndex = trimmed.indexOf('#');
  const fragment = hashIndex >= 0 ? trimmed.slice(hashIndex) : '';
  const beforeHash = hashIndex >= 0 ? trimmed.slice(0, hashIndex) : trimmed;

  const queryIndex = beforeHash.indexOf('?');
  const base = queryIndex >= 0 ? beforeHash.slice(0, queryIndex) : beforeHash;
  const rawQuery = queryIndex >= 0 ? beforeHash.slice(queryIndex + 1) : '';

  if (queryIndex >= 0 && rawQuery.length > 0) {
    const rawSegments = rawQuery.split('&');
    for (let i = 0; i < rawSegments.length; i += 1) {
      const rawSegment = rawSegments[i];
      if (!rawSegment) continue;

      const eqIndex = rawSegment.indexOf('=');
      const hasEquals = eqIndex >= 0;
      const rawKey = hasEquals ? rawSegment.slice(0, eqIndex) : rawSegment;
      const rawValue = hasEquals ? rawSegment.slice(eqIndex + 1) : '';

      let decodedKey = rawKey;
      try {
        decodedKey = decodeURIComponent(rawKey.replace(/\+/g, ' '));
      } catch {
        decodedKey = rawKey;
      }
      const matchKey = decodedKey.toLowerCase();

      const tracking = isTrackingParam(decodedKey);
      const param: ParsedParam = {
        id: `${i}-${rawKey}`,
        key: rawKey,
        matchKey,
        value: rawValue,
        hasEquals,
        isTracking: tracking,
      };
      params.push(param);

      const shouldKeep = !tracking || keptTrackingKeys.has(param.id) || keptTrackingKeys.has(matchKey);
      if (shouldKeep) {
        keptParams.push(param);
        keptRawSegments.push(rawSegment);
      } else {
        removedParams.push(param);
      }
    }
  }

  const nextQuery = keptRawSegments.join('&');
  const cleanedUrl = nextQuery ? `${base}?${nextQuery}${fragment}` : `${base}${fragment}`;

  return {
    error: null,
    cleanedUrl,
    isShortener,
    hostname: parsed.hostname,
    params,
    removedParams,
    keptParams,
  };
}

export function CleanUrlTool({ onBack }: CleanUrlToolProps) {
  const { t } = useI18n();
  const [input, setInput] = useState('');
  const [keptTrackingKeys, setKeptTrackingKeys] = useState<Set<string>>(() => new Set());
  const [copied, setCopied] = useState(false);
  const [copyError, setCopyError] = useState(false);

  const result = useMemo(
    () => parseAndCleanUrl(input, keptTrackingKeys),
    [input, keptTrackingKeys]
  );

  const hasTrackingParams = useMemo(
    () => result.params.some((p) => p.isTracking),
    [result.params]
  );

  const toggleKeepParam = (paramId: string) => {
    setKeptTrackingKeys((prev) => {
      const next = new Set(prev);
      if (next.has(paramId)) {
        next.delete(paramId);
      } else {
        next.add(paramId);
      }
      return next;
    });
    setCopied(false);
    setCopyError(false);
  };

  const handleCopy = async () => {
    if (!result.cleanedUrl) return;
    try {
      await navigator.clipboard.writeText(result.cleanedUrl);
      setCopyError(false);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
      setCopyError(true);
    }
  };

  const handleReset = () => {
    setInput('');
    setKeptTrackingKeys(new Set());
    setCopied(false);
    setCopyError(false);
  };

  const localizedError =
    result.errorCode === 'invalidUrl'
      ? t('cleanUrl.error.invalidUrl')
      : result.errorCode === 'missingDomain'
        ? t('cleanUrl.error.missingDomain')
        : result.error;

  const removedSummary =
    result.removedParams.length === 0
      ? t('cleanUrl.noneRemoved')
      : (result.removedParams.length === 1
          ? t('cleanUrl.removedOne')
          : t('cleanUrl.removedMany')
        ).replace('{count}', String(result.removedParams.length));

  return (
    <ToolLayout
      title={t('cleanUrl.title')}
      description={t('cleanUrl.description')}
      onBack={onBack}
      backLabel={t('private.backLabel')}
      onReset={input ? handleReset : undefined}
      dropzone={
        <div className="space-y-[var(--space-5)]">
          {/* Text-only & shortener note */}
          <div
            role="note"
            className="flex items-start gap-2.5 rounded-[var(--radius-md)] border px-[var(--space-4)] py-[var(--space-3)] text-[var(--text-xs)]"
            style={{
              backgroundColor: 'var(--color-accent-soft)',
              borderColor: 'var(--color-border)',
              color: 'var(--color-text)',
            }}
          >
            <ShieldCheck
              size={16}
              className="mt-0.5 shrink-0"
              style={{ color: 'var(--color-accent)' }}
              aria-hidden="true"
            />
            <div className="space-y-1 leading-snug">
              <p>
                <strong>{t('cleanUrl.textOnlyLead')}</strong> {t('cleanUrl.textOnlyTail')}
              </p>
              <p style={{ color: 'var(--color-text-muted)' }}>
                {t('cleanUrl.shortenerNote')}
              </p>
            </div>
          </div>

          {/* Input */}
          <div className="space-y-2">
            <label
              htmlFor="clean-url-input"
              className="block text-[var(--text-sm)] font-medium"
              style={{ color: 'var(--color-text)' }}
            >
              {t('cleanUrl.inputLabel')}
            </label>
            <textarea
              id="clean-url-input"
              rows={4}
              value={input}
              onChange={(e) => {
                setInput(e.target.value);
                setKeptTrackingKeys(new Set());
                setCopied(false);
                setCopyError(false);
              }}
              spellCheck={false}
              autoComplete="off"
              placeholder={t('cleanUrl.inputPlaceholder')}
              className="w-full resize-y rounded-[var(--radius-lg)] border p-[var(--space-4)] font-mono text-[var(--text-xs)] leading-relaxed break-all focus-visible:outline-2 focus-visible:outline-offset-2 sm:text-[var(--text-sm)]"
              style={{
                backgroundColor: 'var(--color-surface)',
                borderColor: 'var(--color-border)',
                color: 'var(--color-text)',
                outlineColor: 'var(--color-accent)',
              }}
            />
          </div>

          {/* Error state */}
          {localizedError && (
            <div
              role="alert"
              className="flex items-start gap-2 rounded-[var(--radius-md)] px-3 py-2.5 text-[var(--text-xs)] font-medium"
              style={{
                backgroundColor: 'var(--color-error-soft)',
                color: 'var(--color-error)',
              }}
            >
              <AlertCircle size={15} className="mt-0.5 shrink-0" aria-hidden="true" />
              <span>{localizedError}</span>
            </div>
          )}

          {/* Shortened link notice */}
          {result.isShortener && !localizedError && (
            <div
              role="note"
              className="flex items-start gap-2 rounded-[var(--radius-md)] border px-3 py-2.5 text-[var(--text-xs)]"
              style={{
                backgroundColor: 'var(--color-warning-soft)',
                borderColor: 'var(--color-border)',
                color: 'var(--color-warning)',
              }}
            >
              <Info size={15} className="mt-0.5 shrink-0" aria-hidden="true" />
              <p className="leading-snug">
                <strong>{result.hostname}</strong> {t('cleanUrl.shortenerWarnAfterHost')}
              </p>
            </div>
          )}

          {/* Cleaned output */}
          {result.cleanedUrl && !localizedError && (
            <div
              className="space-y-3 rounded-[var(--radius-lg)] border p-[var(--space-5)]"
              style={{
                backgroundColor: 'var(--color-surface)',
                borderColor: 'var(--color-border)',
              }}
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span
                  className="text-[var(--text-sm)] font-semibold"
                  style={{ color: 'var(--color-text)' }}
                >
                  {t('cleanUrl.cleanedHeading')}
                </span>
                <span
                  className="text-[var(--text-xs)] tabular-nums"
                  style={{ color: 'var(--color-text-muted)' }}
                >
                  {removedSummary}
                </span>
              </div>

              <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                <output
                  aria-label={t('cleanUrl.outputAriaLabel')}
                  className="min-h-[48px] flex-1 break-all rounded-[var(--radius-md)] border px-[var(--space-3)] py-2.5 font-mono text-[var(--text-xs)] leading-relaxed sm:text-[var(--text-sm)]"
                  style={{
                    backgroundColor: 'var(--color-bg)',
                    borderColor: 'var(--color-border)',
                    color: 'var(--color-text)',
                  }}
                >
                  {result.cleanedUrl}
                </output>
                <button
                  type="button"
                  onClick={() => void handleCopy()}
                  className="inline-flex min-h-[44px] shrink-0 items-center justify-center gap-1.5 rounded-[var(--radius-md)] px-4 text-[var(--text-sm)] font-semibold text-white"
                  style={{ backgroundColor: 'var(--color-accent)' }}
                >
                  {copied ? (
                    <Check size={15} aria-hidden="true" />
                  ) : (
                    <Copy size={15} aria-hidden="true" />
                  )}
                  <span>{copied ? t('cleanUrl.copied') : t('cleanUrl.copy')}</span>
                </button>
              </div>
              {copyError && (
                <p
                  role="alert"
                  className="text-[var(--text-xs)] font-medium"
                  style={{ color: 'var(--color-error)' }}
                >
                  {t('cleanUrl.copyFailed')}
                </p>
              )}
            </div>
          )}

          {/* Removed & kept parameters with keep toggle */}
          {result.params.length > 0 && !localizedError && (
            <div className="grid grid-cols-1 gap-[var(--space-4)] md:grid-cols-2">
              <div
                className="space-y-2.5 rounded-[var(--radius-lg)] border p-[var(--space-4)]"
                style={{
                  backgroundColor: 'var(--color-surface)',
                  borderColor: 'var(--color-border)',
                }}
              >
                <div className="flex items-center gap-2">
                  <Trash2
                    size={15}
                    style={{ color: 'var(--color-error)' }}
                    aria-hidden="true"
                  />
                  <h2
                    className="text-[var(--text-sm)] font-semibold"
                    style={{ color: 'var(--color-text)' }}
                  >
                    {t('cleanUrl.removedHeading').replace('{count}', String(result.removedParams.length))}
                  </h2>
                </div>
                {result.removedParams.length === 0 ? (
                  <p className="text-[var(--text-xs)]" style={{ color: 'var(--color-text-muted)' }}>
                    {hasTrackingParams
                      ? t('cleanUrl.allKept')
                      : t('cleanUrl.noneFound')}
                  </p>
                ) : (
                  <ul className="space-y-2">
                    {result.removedParams.map((p) => (
                      <li
                        key={p.id}
                        className="flex items-start justify-between gap-2 rounded-[var(--radius-md)] border px-3 py-2 text-[var(--text-xs)]"
                        style={{
                          backgroundColor: 'var(--color-bg)',
                          borderColor: 'var(--color-border)',
                        }}
                      >
                        <div className="min-w-0 break-all font-mono">
                          <span className="font-semibold" style={{ color: 'var(--color-error)' }}>
                            {p.key}
                          </span>
                          {p.hasEquals && (
                            <span style={{ color: 'var(--color-text-muted)' }}>={p.value}</span>
                          )}
                        </div>
                        <label
                          className="flex shrink-0 cursor-pointer items-center gap-1.5 font-sans text-[var(--text-xs)] font-medium"
                          style={{ color: 'var(--color-text)' }}
                        >
                          <input
                            type="checkbox"
                            checked={false}
                            onChange={() => toggleKeepParam(p.id)}
                            className="h-3.5 w-3.5 accent-[var(--color-accent)]"
                          />
                          <span>{t('cleanUrl.keep')}</span>
                        </label>
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              <div
                className="space-y-2.5 rounded-[var(--radius-lg)] border p-[var(--space-4)]"
                style={{
                  backgroundColor: 'var(--color-surface)',
                  borderColor: 'var(--color-border)',
                }}
              >
                <h2
                  className="text-[var(--text-sm)] font-semibold"
                  style={{ color: 'var(--color-text)' }}
                >
                  {t('cleanUrl.keptHeading').replace('{count}', String(result.keptParams.length))}
                </h2>
                {result.keptParams.length === 0 ? (
                  <p className="text-[var(--text-xs)]" style={{ color: 'var(--color-text-muted)' }}>
                    {t('cleanUrl.noneRemain')}
                  </p>
                ) : (
                  <ul className="space-y-2">
                    {result.keptParams.map((p) => (
                      <li
                        key={p.id}
                        className="flex items-start justify-between gap-2 rounded-[var(--radius-md)] border px-3 py-2 text-[var(--text-xs)]"
                        style={{
                          backgroundColor: 'var(--color-bg)',
                          borderColor: 'var(--color-border)',
                        }}
                      >
                        <div className="min-w-0 break-all font-mono">
                          <span className="font-semibold" style={{ color: 'var(--color-text)' }}>
                            {p.key}
                          </span>
                          {p.hasEquals && (
                            <span style={{ color: 'var(--color-text-muted)' }}>={p.value}</span>
                          )}
                        </div>
                        {p.isTracking && (
                          <label
                            className="flex shrink-0 cursor-pointer items-center gap-1.5 font-sans text-[var(--text-xs)] font-medium"
                            style={{ color: 'var(--color-accent)' }}
                          >
                            <input
                              type="checkbox"
                              checked
                              onChange={() => toggleKeepParam(p.id)}
                              className="h-3.5 w-3.5 accent-[var(--color-accent)]"
                            />
                            <span>{t('cleanUrl.keep')}</span>
                          </label>
                        )}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>
          )}
        </div>
      }
    />
  );
}

export default CleanUrlTool;
