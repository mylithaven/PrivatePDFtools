import { formatIstAndUtc, formatRelativeTime } from '../timestamp/timestampUtils';

export interface JwtClaimDateInfo {
  claim: 'exp' | 'iat' | 'nbf';
  label: string;
  rawValue: number;
  ist: string;
  utc: string;
  isoUtc: string;
  relative: string;
  status: 'expired' | 'future' | 'past' | 'active';
}

export interface DecodedJwtSuccess {
  ok: true;
  header: Record<string, unknown>;
  payload: Record<string, unknown>;
  headerJson: string;
  payloadJson: string;
  signature: string;
  hasSignature: boolean;
  algorithm: string | null;
  dates: JwtClaimDateInfo[];
}

export interface DecodedJwtError {
  ok: false;
  error: string;
}

export type DecodedJwtResult = DecodedJwtSuccess | DecodedJwtError;

export function decodeBase64UrlToUtf8(segment: string): string {
  const clean = segment.replace(/\s+/g, '');
  if (!/^[A-Za-z0-9\-_]*$/.test(clean)) {
    throw new Error('Contains invalid Base64URL characters.');
  }
  const normalized = clean.replace(/-/g, '+').replace(/_/g, '/');
  const padLen = (4 - (normalized.length % 4)) % 4;
  const padded = normalized + '='.repeat(padLen);

  let binary: string;
  if (typeof globalThis.atob === 'function') {
    binary = globalThis.atob(padded);
  } else {
    binary = Buffer.from(padded, 'base64').toString('binary');
  }

  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i += 1) {
    bytes[i] = binary.charCodeAt(i);
  }
  return new TextDecoder('utf-8', { fatal: false }).decode(bytes);
}

function buildClaimDateInfo(
  claim: 'exp' | 'iat' | 'nbf',
  label: string,
  value: unknown,
  nowMs: number
): JwtClaimDateInfo | null {
  if (typeof value !== 'number' || !Number.isFinite(value)) return null;
  const ms = Math.round(value * 1000);
  const date = new Date(ms);
  if (Number.isNaN(date.getTime())) return null;

  const formatted = formatIstAndUtc(date);
  const relative = formatRelativeTime(ms, nowMs);

  let status: JwtClaimDateInfo['status'] = 'past';
  if (claim === 'exp') {
    status = ms <= nowMs ? 'expired' : 'active';
  } else if (claim === 'nbf') {
    status = ms > nowMs ? 'future' : 'active';
  } else {
    status = ms > nowMs ? 'future' : 'past';
  }

  return {
    claim,
    label,
    rawValue: value,
    ist: formatted.ist,
    utc: formatted.utc,
    isoUtc: formatted.isoUtc,
    relative,
    status,
  };
}

/**
 * Decodes a JWT header and payload strictly on the client using JSON.parse.
 * Does NOT verify the cryptographic signature.
 */
export function decodeJwt(rawInput: string, nowMs: number = Date.now()): DecodedJwtResult {
  const trimmed = rawInput.trim().replace(/^Bearer\s+/i, '').trim();
  if (!trimmed) {
    return { ok: false, error: 'Paste a JWT token to decode.' };
  }

  const parts = trimmed.split('.');
  if (parts.length !== 3 && parts.length !== 2) {
    return {
      ok: false,
      error: `Expected 3 dot-separated parts (header.payload.signature), found ${parts.length}.`,
    };
  }

  const [headerPart, payloadPart, signaturePart = ''] = parts;
  if (!headerPart || !payloadPart) {
    return { ok: false, error: 'JWT header or payload segment is empty.' };
  }

  let header: unknown;
  try {
    const headerText = decodeBase64UrlToUtf8(headerPart);
    header = JSON.parse(headerText);
    if (!header || typeof header !== 'object' || Array.isArray(header)) {
      return { ok: false, error: 'JWT header did not decode to a JSON object.' };
    }
  } catch (err) {
    return {
      ok: false,
      error: `Invalid JWT header: ${err instanceof Error ? err.message : 'could not decode JSON.'}`,
    };
  }

  let payload: unknown;
  try {
    const payloadText = decodeBase64UrlToUtf8(payloadPart);
    payload = JSON.parse(payloadText);
    if (!payload || typeof payload !== 'object' || Array.isArray(payload)) {
      return { ok: false, error: 'JWT payload did not decode to a JSON object.' };
    }
  } catch (err) {
    return {
      ok: false,
      error: `Invalid JWT payload: ${err instanceof Error ? err.message : 'could not decode JSON.'}`,
    };
  }

  const headerObj = header as Record<string, unknown>;
  const payloadObj = payload as Record<string, unknown>;

  const dates: JwtClaimDateInfo[] = [];
  const exp = buildClaimDateInfo('exp', 'Expires (exp)', payloadObj.exp, nowMs);
  const iat = buildClaimDateInfo('iat', 'Issued at (iat)', payloadObj.iat, nowMs);
  const nbf = buildClaimDateInfo('nbf', 'Not before (nbf)', payloadObj.nbf, nowMs);
  if (iat) dates.push(iat);
  if (nbf) dates.push(nbf);
  if (exp) dates.push(exp);

  return {
    ok: true,
    header: headerObj,
    payload: payloadObj,
    headerJson: JSON.stringify(headerObj, null, 2),
    payloadJson: JSON.stringify(payloadObj, null, 2),
    signature: signaturePart,
    hasSignature: signaturePart.length > 0,
    algorithm: typeof headerObj.alg === 'string' ? headerObj.alg : null,
    dates,
  };
}

// Clearly synthetic demo token for testing the UI without pasting a real secret.
export const DEMO_JWT_TOKEN =
  'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.' +
  'eyJzdWIiOiJkZW1vLXVzZXItMTIzIiwibmFtZSI6IkRlbW8gVXNlciIsInJvbGUiOiJ2aWV3ZXIiLCJpYXQiOjE3MzU2ODk2MDAsIm5iZiI6MTczNTY4OTYwMCwiZXhwIjoxODY3MjI1NjAwfQ.' +
  'DEMO_SIGNATURE_NOT_VERIFIED';
