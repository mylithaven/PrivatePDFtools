export const QR_RESULTS_TXT_NAME = 'qr-results.txt';
export const QR_RESULTS_CSV_NAME = 'qr-results.csv';

export type QrScanRowStatus = 'pending' | 'scanning' | 'found' | 'none' | 'error';

export interface QrImageResultRow {
  id: string;
  file: File;
  status: QrScanRowStatus;
  values: string[];
  error: string | null;
}

export interface QrExportRow {
  fileName: string;
  status: 'found' | 'none' | 'error';
  values: string[];
  statusLabel: string;
}

export function getSafeHttpUrl(raw: string): string | null {
  try {
    const parsed = new URL(raw.trim());
    if (parsed.protocol === 'http:' || parsed.protocol === 'https:') {
      return parsed.href;
    }
    return null;
  } catch {
    return null;
  }
}

/**
 * Neutralizes spreadsheet formula injection for untrusted QR text before CSV export.
 */
export function neutralizeCsvFormula(value: string): string {
  if (/^[=+\-@\t\r]/.test(value)) {
    return `'${value}`;
  }
  return value;
}

export function escapeQrCsvCell(raw: string): string {
  const safe = neutralizeCsvFormula(raw);
  if (/[",\r\n]/.test(safe)) {
    return `"${safe.replace(/"/g, '""')}"`;
  }
  return safe;
}

export function formatQrResultsText(rows: readonly QrExportRow[]): string {
  return rows
    .map((row) => {
      if (row.status === 'found' && row.values.length > 0) {
        return `${row.fileName}: ${row.values.join(' | ')}`;
      }
      return `${row.fileName}: ${row.statusLabel}`;
    })
    .join('\n');
}

export function formatQrResultsCsv(rows: readonly QrExportRow[]): string {
  const lines = ['image,status,decoded_text'];
  for (const row of rows) {
    const decoded =
      row.status === 'found' && row.values.length > 0
        ? row.values.join('\n')
        : '';
    lines.push(
      [
        escapeQrCsvCell(row.fileName),
        escapeQrCsvCell(row.statusLabel),
        escapeQrCsvCell(decoded),
      ].join(',')
    );
  }
  return lines.join('\n');
}

export async function copyTextToClipboard(text: string): Promise<void> {
  try {
    await navigator.clipboard.writeText(text);
  } catch {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    document.execCommand('copy');
    document.body.removeChild(ta);
  }
}
