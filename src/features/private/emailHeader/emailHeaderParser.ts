import { IST_TIME_ZONE, formatReadableDateTime } from '../../utilities/timestamp/timestampUtils';

export interface ParsedHeader {
  name: string;
  normalizedName: string;
  value: string;
}

export interface ReceivedHop {
  hopNumber: number;
  raw: string;
  from: string | null;
  by: string | null;
  withProtocol: string | null;
  ips: string[];
  dateRaw: string | null;
  timestampMs: number | null;
  ist: string | null;
  utc: string | null;
  delaySeconds: number | null;
  delayLabel: string | null;
}

export interface AuthMechanismResult {
  mechanism: 'spf' | 'dkim' | 'dmarc';
  result: string;
  details: string | null;
  authServId: string;
}

export interface ParsedAuthHeader {
  authServId: string;
  raw: string;
  spf: AuthMechanismResult[];
  dkim: AuthMechanismResult[];
  dmarc: AuthMechanismResult[];
}

export interface EmailHeaderAnalysis {
  headers: ParsedHeader[];
  from: string | null;
  replyTo: string | null;
  returnPath: string | null;
  to: string | null;
  subject: string | null;
  date: string | null;
  messageId: string | null;
  replyToDomainMismatch: boolean;
  receivedHops: ReceivedHop[];
  authResults: ParsedAuthHeader[];
  spfSummary: AuthMechanismResult[];
  dkimSummary: AuthMechanismResult[];
  dmarcSummary: AuthMechanismResult[];
}

/**
 * Extracts only the header block from raw pasted headers or a full .eml message
 * (everything before the first blank line), stripping any UTF-8 BOM.
 */
export function extractHeaderBlock(rawText: string): string {
  const withoutBom = rawText.replace(/^\uFEFF/, '');
  const normalized = withoutBom.replace(/\r\n/g, '\n').replace(/\r/g, '\n');
  const blankLineIdx = normalized.indexOf('\n\n');
  if (blankLineIdx === -1) {
    return normalized.trimEnd();
  }
  return normalized.slice(0, blankLineIdx).trimEnd();
}

/**
 * Unfolds RFC 5322 folded header lines and splits them into ordered { name, value } entries.
 */
export function unfoldAndParseHeaders(rawText: string): ParsedHeader[] {
  const headerBlock = extractHeaderBlock(rawText);
  if (!headerBlock.trim()) return [];

  const rawLines = headerBlock.split('\n');
  const unfolded: string[] = [];

  for (const line of rawLines) {
    if (/^[ \t]+/.test(line) && unfolded.length > 0) {
      unfolded[unfolded.length - 1] += ` ${line.trim()}`;
    } else if (line.trim().length > 0) {
      unfolded.push(line);
    }
  }

  const parsed: ParsedHeader[] = [];
  for (const line of unfolded) {
    // Ignore mbox "From " separator lines
    if (/^From\s+\S/.test(line) && !line.includes(':')) continue;
    const colonIdx = line.indexOf(':');
    if (colonIdx <= 0) continue;
    const name = line.slice(0, colonIdx).trim();
    const value = line.slice(colonIdx + 1).trim();
    if (!name || !/^[A-Za-z0-9-]+$/.test(name)) continue;
    parsed.push({
      name,
      normalizedName: name.toLowerCase(),
      value,
    });
  }

  return parsed;
}

function extractEmailDomain(value: string | null): string | null {
  if (!value) return null;
  const emailMatch = /<([^<>]+@[^<>]+)>/.exec(value) ?? /([A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,})/.exec(value);
  if (!emailMatch) return null;
  const addr = emailMatch[1].trim().toLowerCase();
  const atIdx = addr.lastIndexOf('@');
  if (atIdx === -1) return null;
  return addr.slice(atIdx + 1);
}

function extractIps(text: string): string[] {
  const found = new Set<string>();
  const ipv4Regex = /\b(?:\d{1,3}\.){3}\d{1,3}\b/g;
  for (const match of text.matchAll(ipv4Regex)) {
    const octets = match[0].split('.').map(Number);
    if (octets.every((n) => n >= 0 && n <= 255)) {
      found.add(match[0]);
    }
  }
  const ipv6Regex = /\[(?:IPv6:)?([0-9a-fA-F:]{3,39})\]/g;
  for (const match of text.matchAll(ipv6Regex)) {
    if (match[1].includes(':')) {
      found.add(match[1]);
    }
  }
  return Array.from(found);
}

function formatDelay(seconds: number): string {
  if (seconds < 0) {
    return `${seconds}s (clock skew)`;
  }
  if (seconds === 0) return '0s';
  if (seconds < 60) return `+${seconds}s`;
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  if (mins < 60) return secs > 0 ? `+${mins}m ${secs}s` : `+${mins}m`;
  const hours = Math.floor(mins / 60);
  const remMins = mins % 60;
  return remMins > 0 ? `+${hours}h ${remMins}m` : `+${hours}h`;
}

function parseReceivedHeader(raw: string, hopNumber: number, prevMs: number | null): ReceivedHop {
  const semiIdx = raw.lastIndexOf(';');
  const routingPart = semiIdx >= 0 ? raw.slice(0, semiIdx).trim() : raw;
  const dateRaw = semiIdx >= 0 ? raw.slice(semiIdx + 1).trim() || null : null;

  const fromMatch = /\bfrom\s+(.+?)(?=\s+(?:by|with|id|for)\b|$)/i.exec(routingPart);
  const byMatch = /\bby\s+(.+?)(?=\s+(?:with|id|for|via|from)\b|$)/i.exec(routingPart);
  const withMatch = /\bwith\s+([A-Za-z0-9._+-]+)/i.exec(routingPart);

  let timestampMs: number | null = null;
  let ist: string | null = null;
  let utc: string | null = null;
  if (dateRaw) {
    // Strip trailing parenthetical timezone labels like "(PDT)" only if direct parse fails
    let parsed = Date.parse(dateRaw);
    if (Number.isNaN(parsed)) {
      parsed = Date.parse(dateRaw.replace(/\([^)]*\)/g, '').trim());
    }
    if (!Number.isNaN(parsed)) {
      timestampMs = parsed;
      const dateObj = new Date(parsed);
      ist = `${formatReadableDateTime(dateObj, IST_TIME_ZONE)} IST`;
      utc = `${formatReadableDateTime(dateObj, 'UTC')} UTC`;
    }
  }

  let delaySeconds: number | null = null;
  let delayLabel: string | null = null;
  if (timestampMs !== null && prevMs !== null) {
    delaySeconds = Math.round((timestampMs - prevMs) / 1000);
    delayLabel = formatDelay(delaySeconds);
  }

  return {
    hopNumber,
    raw,
    from: fromMatch ? fromMatch[1].trim() : null,
    by: byMatch ? byMatch[1].trim() : null,
    withProtocol: withMatch ? withMatch[1].trim() : null,
    ips: extractIps(routingPart),
    dateRaw,
    timestampMs,
    ist,
    utc,
    delaySeconds,
    delayLabel,
  };
}

function parseAuthResultsHeader(raw: string): ParsedAuthHeader {
  // Split RFC 8601 Authentication-Results on semicolons; first segment is authserv-id
  const segments = raw
    .split(';')
    .map((s) => s.trim())
    .filter(Boolean);

  const authServId = segments[0] ?? 'unknown';
  const spf: AuthMechanismResult[] = [];
  const dkim: AuthMechanismResult[] = [];
  const dmarc: AuthMechanismResult[] = [];

  for (let i = 1; i < segments.length; i += 1) {
    const seg = segments[i];
    const match = /^(spf|dkim|dmarc)\s*=\s*([A-Za-z0-9_-]+)(.*)$/i.exec(seg);
    if (!match) continue;
    const mechanism = match[1].toLowerCase() as 'spf' | 'dkim' | 'dmarc';
    const result = match[2].toLowerCase();
    const rest = match[3].trim();
    const entry: AuthMechanismResult = {
      mechanism,
      result,
      details: rest || null,
      authServId,
    };
    if (mechanism === 'spf') spf.push(entry);
    else if (mechanism === 'dkim') dkim.push(entry);
    else dmarc.push(entry);
  }

  return { authServId, raw, spf, dkim, dmarc };
}

export function analyzeEmailHeaders(rawText: string): EmailHeaderAnalysis {
  const headers = unfoldAndParseHeaders(rawText);
  const first = (name: string): string | null =>
    headers.find((h) => h.normalizedName === name.toLowerCase())?.value ?? null;

  const from = first('from');
  const replyTo = first('reply-to');
  const returnPath = first('return-path');
  const to = first('to');
  const subject = first('subject');
  const date = first('date');
  const messageId = first('message-id');

  const fromDomain = extractEmailDomain(from);
  const replyToDomain = extractEmailDomain(replyTo);
  const replyToDomainMismatch = Boolean(fromDomain && replyToDomain && fromDomain !== replyToDomain);

  // Reverse Received headers so Hop 1 is the earliest server (bottom-most header)
  const receivedRawList = headers
    .filter((h) => h.normalizedName === 'received')
    .map((h) => h.value)
    .reverse();

  const receivedHops: ReceivedHop[] = [];
  let prevMs: number | null = null;
  for (let i = 0; i < receivedRawList.length; i += 1) {
    const hop = parseReceivedHeader(receivedRawList[i], i + 1, prevMs);
    receivedHops.push(hop);
    if (hop.timestampMs !== null) {
      prevMs = hop.timestampMs;
    }
  }

  const authResults = headers
    .filter((h) => h.normalizedName === 'authentication-results')
    .map((h) => parseAuthResultsHeader(h.value));

  const spfSummary = authResults.flatMap((a) => a.spf);
  const dkimSummary = authResults.flatMap((a) => a.dkim);
  const dmarcSummary = authResults.flatMap((a) => a.dmarc);

  return {
    headers,
    from,
    replyTo,
    returnPath,
    to,
    subject,
    date,
    messageId,
    replyToDomainMismatch,
    receivedHops,
    authResults,
    spfSummary,
    dkimSummary,
    dmarcSummary,
  };
}

export const SAMPLE_EMAIL_HEADERS = `Delivered-To: recipient@example.com
Received: by 2002:a05:6000:1234:: with SMTP id ab12cd;
        Thu, 24 Dec 2026 01:05:12 -0800 (PST)
Authentication-Results: mx.example.com;
       dkim=pass header.i=@sender.example.org header.s=s2026 header.b=DemoSig;
       spf=pass (mx.example.com: domain of bounce@sender.example.org designates 203.0.113.10 as permitted sender) smtp.mailfrom=bounce@sender.example.org;
       dmarc=pass (p=REJECT sp=REJECT dis=NONE) header.from=sender.example.org
Received: from mail.sender.example.org (mail.sender.example.org [203.0.113.10])
        by mx.example.com with ESMTPS id xy98zw
        for <recipient@example.com>;
        Thu, 24 Dec 2026 01:05:10 -0800 (PST)
Received: from laptop.internal ([198.51.100.42])
        by mail.sender.example.org with ESMTPSA id inner01;
        Thu, 24 Dec 2026 01:05:06 -0800
Return-Path: <bounce@sender.example.org>
From: Example Sender <hello@sender.example.org>
Reply-To: Example Support <support@sender.example.org>
To: recipient@example.com
Subject: Sample email header for local testing
Date: Thu, 24 Dec 2026 01:05:06 -0800
Message-ID: <demo-001@sender.example.org>

Body content below the blank line is ignored automatically.`;
