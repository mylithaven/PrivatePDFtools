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

export function isTrackingParam(key: string): boolean {
  const lower = key.toLowerCase();
  if (lower.startsWith('utm_')) return true;
  return TRACKING_EXACT_KEYS.has(lower);
}

export function toggleKeyInSet(prev: Set<string>, key: string): Set<string> {
  const next = new Set(prev);
  if (next.has(key)) {
    next.delete(key);
  } else {
    next.add(key);
  }
  return next;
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
