import type { AuthMechanismResult, EmailHeaderAnalysis } from './emailHeaderParser';

export interface EmailHeaderReportEntry {
  label: string;
  analysis: EmailHeaderAnalysis;
}

function formatMechanismResults(results: readonly AuthMechanismResult[]): string {
  if (results.length === 0) return 'not found';
  return results.map((entry) => entry.result).join(', ');
}

export function buildEmailHeaderTextReport(entry: EmailHeaderReportEntry): string {
  const { analysis, label } = entry;
  const lines: string[] = [
    `=== ${label} ===`,
    'Note: This tool cannot verify signatures itself. Results reflect Authentication-Results headers as recorded.',
    '',
    `From: ${analysis.from ?? '—'}`,
    `Reply-To: ${analysis.replyTo ?? '—'}`,
    `Return-Path: ${analysis.returnPath ?? '—'}`,
    `To: ${analysis.to ?? '—'}`,
    `Subject: ${analysis.subject ?? '—'}`,
    `Date: ${analysis.date ?? '—'}`,
    `Reply-To domain mismatch: ${analysis.replyToDomainMismatch ? 'Yes' : 'No'}`,
    '',
    'Recorded Authentication-Results:',
  ];

  if (analysis.authResults.length === 0) {
    lines.push('  (none found)');
  } else {
    for (const auth of analysis.authResults) {
      lines.push(
        `  - ${auth.authServId || '(unknown host)'} | SPF: ${formatMechanismResults(auth.spf)} | DKIM: ${formatMechanismResults(auth.dkim)} | DMARC: ${formatMechanismResults(auth.dmarc)}`
      );
    }
  }

  lines.push('', `Received hops (${analysis.receivedHops.length}, oldest -> newest):`);
  if (analysis.receivedHops.length === 0) {
    lines.push('  (none found)');
  } else {
    analysis.receivedHops.forEach((hop, idx) => {
      const delayPart =
        hop.delaySeconds !== null
          ? hop.delaySeconds < 0
            ? ` [clock skew ${hop.delaySeconds}s]`
            : ` [+${hop.delaySeconds}s]`
          : '';
      const ipPart = hop.ips.length > 0 ? ` | IPs: ${hop.ips.join(', ')}` : '';
      lines.push(
        `  ${idx + 1}. ${hop.from ?? '(no from)'} -> ${hop.by ?? '(no by)'}${delayPart}${ipPart}`
      );
    });
  }

  return lines.join('\n');
}

export function buildEmailHeaderBatchTextReport(entries: readonly EmailHeaderReportEntry[]): string {
  return entries.map(buildEmailHeaderTextReport).join('\n\n');
}

export function buildEmailHeaderJsonReport(entries: readonly EmailHeaderReportEntry[]): string {
  const payload = {
    note: 'Cannot verify cryptographic signatures itself; values are parsed directly from raw headers.',
    count: entries.length,
    messages: entries.map((entry) => ({
      source: entry.label,
      from: entry.analysis.from,
      replyTo: entry.analysis.replyTo,
      returnPath: entry.analysis.returnPath,
      to: entry.analysis.to,
      subject: entry.analysis.subject,
      date: entry.analysis.date,
      replyToDomainMismatch: entry.analysis.replyToDomainMismatch,
      authResults: entry.analysis.authResults,
      receivedHops: entry.analysis.receivedHops.map((hop) => ({
        from: hop.from,
        by: hop.by,
        timestamp: hop.dateRaw,
        delaySeconds: hop.delaySeconds,
        ips: hop.ips,
      })),
      headerCount: entry.analysis.headers.length,
    })),
  };
  return JSON.stringify(payload, null, 2);
}
