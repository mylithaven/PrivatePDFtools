export interface QrPayloadResult {
  payload: string | null;
  error: string | null;
}

export interface UpiPayloadInput {
  upiId: string;
  name: string;
  amount: string;
  note?: string;
}

export function buildUpiPayload(input: UpiPayloadInput): QrPayloadResult {
  const upiId = input.upiId.trim();
  const name = input.name.trim();
  const amount = input.amount.trim();
  const note = input.note?.trim() ?? '';

  if (!upiId && !name) {
    return { payload: null, error: null };
  }
  if (!upiId) {
    return { payload: null, error: 'Enter a UPI ID (for example, name@bank).' };
  }
  if (!/^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+$/.test(upiId)) {
    return {
      payload: null,
      error: 'Enter a valid UPI ID format like name@okaxis or shop@ybl.',
    };
  }
  if (!name) {
    return { payload: null, error: 'Enter the payee name.' };
  }

  let normalizedAmount = '';
  if (amount) {
    if (!/^\d+(\.\d{1,2})?$/.test(amount) || Number(amount) <= 0) {
      return {
        payload: null,
        error: 'Enter a positive amount with up to 2 decimal places (or leave it blank).',
      };
    }
    normalizedAmount = Number(amount).toFixed(amount.includes('.') ? 2 : 0);
  }

  const params: string[] = [
    `pa=${encodeURIComponent(upiId).replace(/%40/g, '@')}`,
    `pn=${encodeURIComponent(name)}`,
  ];
  if (normalizedAmount) {
    params.push(`am=${encodeURIComponent(normalizedAmount)}`);
  }
  params.push('cu=INR');
  if (note) {
    params.push(`tn=${encodeURIComponent(note)}`);
  }

  return {
    payload: `upi://pay?${params.join('&')}`,
    error: null,
  };
}

export type WifiSecurityType = 'WPA' | 'WEP' | 'nopass';

export interface WifiPayloadInput {
  ssid: string;
  password: string;
  security: WifiSecurityType;
  hidden: boolean;
}

export function escapeWifiField(value: string): string {
  return value.replace(/([\\;,:"])/g, '\\$1');
}

export function buildWifiPayload(input: WifiPayloadInput): QrPayloadResult {
  const ssid = input.ssid.trim();
  const password = input.password;

  if (!ssid) {
    return { payload: null, error: null };
  }
  if (input.security !== 'nopass' && !password) {
    return {
      payload: null,
      error: 'Enter the Wi-Fi password, or choose None for an open network.',
    };
  }

  const parts: string[] = [
    `T:${input.security}`,
    `S:${escapeWifiField(ssid)}`,
  ];
  if (input.security !== 'nopass') {
    parts.push(`P:${escapeWifiField(password)}`);
  }
  if (input.hidden) {
    parts.push('H:true');
  }

  return {
    payload: `WIFI:${parts.join(';')};;`,
    error: null,
  };
}

export interface ContactPayloadInput {
  name: string;
  phone: string;
  email: string;
  address: string;
}

export function escapeVCardField(value: string): string {
  return value
    .replace(/\\/g, '\\\\')
    .replace(/\r?\n/g, '\\n')
    .replace(/;/g, '\\;')
    .replace(/,/g, '\\,');
}

export function buildContactPayload(input: ContactPayloadInput): QrPayloadResult {
  const name = input.name.trim();
  const phone = input.phone.trim();
  const email = input.email.trim();
  const address = input.address.trim();

  if (!name && !phone && !email && !address) {
    return { payload: null, error: null };
  }
  if (!name) {
    return { payload: null, error: 'Enter a full name for the contact card.' };
  }

  const nameParts = name.split(/\s+/);
  const lastName = nameParts.length > 1 ? nameParts[nameParts.length - 1] : '';
  const firstName = nameParts.length > 1 ? nameParts.slice(0, -1).join(' ') : name;

  const lines: string[] = [
    'BEGIN:VCARD',
    'VERSION:3.0',
    `N:${escapeVCardField(lastName)};${escapeVCardField(firstName)};;;`,
    `FN:${escapeVCardField(name)}`,
  ];

  if (phone) {
    lines.push(`TEL:${escapeVCardField(phone)}`);
  }
  if (email) {
    lines.push(`EMAIL:${escapeVCardField(email)}`);
  }
  if (address) {
    lines.push(`ADR:;;${escapeVCardField(address)};;;;`);
  }
  lines.push('END:VCARD');

  return {
    payload: lines.join('\n'),
    error: null,
  };
}
