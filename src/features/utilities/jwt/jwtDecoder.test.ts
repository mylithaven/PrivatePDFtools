import assert from 'node:assert/strict';
import test from 'node:test';
import { DEMO_JWT_TOKEN, decodeBase64UrlToUtf8, decodeJwt } from './jwtDecoder';

test('decodeBase64UrlToUtf8 handles URL-safe chars, missing padding, and UTF-8 Devanagari', () => {
  const sample = JSON.stringify({ name: 'नमस्ते', ok: true });
  const encoded = Buffer.from(sample, 'utf8')
    .toString('base64')
    .replace(/\+/g, '-')
    .replace(/\//g, '_')
    .replace(/=+$/, '');
  assert.equal(decodeBase64UrlToUtf8(encoded), sample);
});

test('decodeJwt decodes header, payload, Bearer prefix, and exp/iat/nbf in IST and UTC', () => {
  const nowMs = Date.UTC(2025, 0, 2, 0, 0, 0);
  const result = decodeJwt(`Bearer ${DEMO_JWT_TOKEN}`, nowMs);
  assert.equal(result.ok, true);
  if (!result.ok) return;

  assert.equal(result.algorithm, 'HS256');
  assert.equal(result.header.typ, 'JWT');
  assert.equal(result.payload.sub, 'demo-user-123');
  assert.equal(result.hasSignature, true);
  assert.equal(result.dates.length, 3);

  const iat = result.dates.find((d) => d.claim === 'iat');
  const exp = result.dates.find((d) => d.claim === 'exp');
  assert.ok(iat);
  assert.ok(exp);
  assert.equal(iat.rawValue, 1735689600);
  assert.ok(iat.utc.includes('01 Jan 2025, 00:00:00 UTC'));
  assert.ok(iat.ist.includes('01 Jan 2025, 05:30:00 IST'));
  assert.equal(exp.status, 'active');
});

test('decodeJwt rejects malformed tokens cleanly', () => {
  assert.equal(decodeJwt('').ok, false);
  assert.equal(decodeJwt('not-a-jwt').ok, false);
  assert.equal(decodeJwt('a.b.c.d').ok, false);
  assert.equal(decodeJwt('!!!.@@@.sig').ok, false);
});
