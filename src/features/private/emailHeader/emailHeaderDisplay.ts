import type { EmailHeaderAnalysis } from './emailHeaderParser';

export interface AuthBadgeColors {
  bg: string;
  color: string;
}

export interface SenderSummaryRow {
  label: string;
  value: string | null;
}

export function getAuthBadgeColors(result: string): AuthBadgeColors {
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

export function buildSenderRows(analysis: EmailHeaderAnalysis): SenderSummaryRow[] {
  return [
    { label: 'From', value: analysis.from },
    { label: 'Reply-To', value: analysis.replyTo },
    { label: 'Return-Path', value: analysis.returnPath },
    { label: 'To', value: analysis.to },
    { label: 'Subject', value: analysis.subject },
    { label: 'Date', value: analysis.date },
    { label: 'Message-ID', value: analysis.messageId },
  ];
}
