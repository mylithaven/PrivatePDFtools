import type { ToolRouteMeta } from './types';

export const PRIVATE_TOOL_META: ToolRouteMeta[] = [
  {
    path: '/private/password-generator',
    category: 'private',
    group: 'Privacy Tools',
    title: 'Password Generator',
    description: 'Generate strong random passwords or passphrases using crypto.getRandomValues in memory.',
    keywords: ['password generator', 'passphrase generator', 'strong password', 'random password', 'crypto getrandomvalues', 'secure password', 'private password'],
    seoTitle: 'Password & Passphrase Generator - Local & Private | Private Toolkit',
    seoDescription:
      'Generate strong random passwords or multi-word passphrases locally in browser memory using crypto.getRandomValues. Passwords are never saved, logged, or sent.',
    staticDescription:
      'Create unbiased random passwords (with custom length, symbols, and ambiguous-character filtering) or readable passphrases using crypto.getRandomValues. Generated in memory and never saved or sent.',
  },
  {
    path: '/private/sha256',
    category: 'private',
    group: 'Privacy Tools',
    title: 'SHA-256 Hash Generator & Verifier',
    description: 'Compute SHA-256 hashes for files or text using Web Crypto (crypto.subtle.digest) and verify against an expected hash.',
    keywords: ['sha256', 'sha-256', 'hash', 'checksum', 'verify hash', 'file hash', 'crypto subtle digest', 'integrity check'],
    seoTitle: 'SHA-256 Hash Generator & Verifier (File & Text) - No Upload | Private Toolkit',
    seoDescription:
      'Pick a file or paste text to calculate its SHA-256 hash locally using Web Crypto (crypto.subtle.digest) and check if it matches an expected checksum. Zero uploads.',
    staticDescription:
      'Compute SHA-256 checksums for files or UTF-8 text directly in browser memory using Web Crypto and compare against an expected hash. A match is meaningful only if the expected hash came from a trusted source.',
  },
  {
    path: '/private/clean-url',
    category: 'private',
    group: 'Privacy Tools',
    title: 'Clean URL (Remove Tracking)',
    description: 'Paste a link and strip tracking parameters (utm_*, fbclid, gclid, msclkid, igshid, mc_cid, mc_eid) as plain text—never opens or fetches the link.',
    keywords: ['clean url', 'remove tracking', 'utm remover', 'fbclid', 'gclid', 'msclkid', 'igshid', 'mc_cid', 'mc_eid', 'strip tracking params', 'link cleaner'],
    seoTitle: 'Clean URL – Remove Tracking Parameters (utm, fbclid, gclid) | Private Toolkit',
    seoDescription:
      'Remove utm_*, fbclid, gclid, msclkid, igshid, mc_cid, mc_eid, and other tracking parameters from links purely as text in your browser. Shortened links are not supported.',
    staticDescription:
      'Strip common tracking parameters from URLs locally as plain text with a toggle to keep chosen parameters. Never opens or fetches the link; shortened links (like bit.ly) cannot be unwrapped without a network request.',
  },
];
