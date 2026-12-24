import type { ToolRouteMeta } from './types';

export const PRIVATE_TOOL_META: ToolRouteMeta[] = [
  {
    path: '/private/password-generator',
    category: 'private',
    group: 'Privacy Tools',
    title: 'Password Generator',
    description: 'Generate strong random passwords or passphrases using crypto.getRandomValues in memory.',
    keywords: ['password generator', 'passphrase generator', 'strong password', 'random password', 'crypto getrandomvalues', 'secure password', 'private password'],
    seoTitle: 'Password & Passphrase Generator | Private Toolkit',
    seoDescription:
      'Generate strong random passwords or passphrases in browser memory using crypto.getRandomValues. Passwords are never saved, logged, or sent.',
    staticDescription:
      'Create unbiased random passwords (with custom length, symbols, and ambiguous-character filtering) or readable passphrases using crypto.getRandomValues. Generated in memory and never saved or sent.',
  },
  {
    path: '/private/sha256',
    category: 'private',
    group: 'Privacy Tools',
    title: 'SHA-256 Hash Generator & Verifier',
    description: 'Compute SHA-256 hashes for files or text, compare two files side by side, or verify against an expected hash locally.',
    keywords: ['sha256', 'sha-256', 'hash', 'checksum', 'verify hash', 'file hash', 'compare two files', 'identical files', 'crypto subtle digest', 'integrity check'],
    seoTitle: 'SHA-256 Hash Generator, Verifier & File Compare',
    seoDescription:
      'Calculate SHA-256 hashes locally, compare two files to see if they are identical or different, or verify against an expected checksum. Zero uploads.',
    staticDescription:
      'Compute SHA-256 checksums for files or UTF-8 text, compare two files side by side (Identical vs Different), and verify against an expected hash using Web Crypto. A match is meaningful only if the expected hash came from a trusted source.',
  },
  {
    path: '/private/clean-url',
    category: 'private',
    group: 'Privacy Tools',
    title: 'Clean URL (Remove Tracking)',
    description: 'Paste a link and strip tracking parameters (utm_*, fbclid, gclid, msclkid, igshid, mc_cid, mc_eid) as plain text—never opens or fetches the link.',
    keywords: ['clean url', 'remove tracking', 'utm remover', 'fbclid', 'gclid', 'msclkid', 'igshid', 'mc_cid', 'mc_eid', 'strip tracking params', 'link cleaner'],
    seoTitle: 'Clean URL – Remove Tracking Params (utm, fbclid, gclid)',
    seoDescription:
      'Strip utm_*, fbclid, gclid, msclkid, igshid, and other tracking params from links as plain text in your browser. Shortened links unsupported.',
    staticDescription:
      'Strip common tracking parameters from URLs locally as plain text with a toggle to keep chosen parameters. Never opens or fetches the link; shortened links (like bit.ly) cannot be unwrapped without a network request.',
  },
  {
    path: '/private/lock-file',
    category: 'private',
    group: 'Privacy Tools',
    title: 'Lock & Unlock Files or Text',
    description: 'Encrypt any file or pasted text locally with Web Crypto AES-256-GCM and PBKDF2-SHA256 (600,000 iterations).',
    keywords: [
      'lock file',
      'encrypt file',
      'unlock file',
      'decrypt file',
      'encrypt text',
      'decrypt text',
      'lock text',
      'password protect file',
      'lock word file',
      'lock docx',
      'lock excel',
      'aes 256',
      'aes-gcm',
      'pbkdf2',
      'file locker',
    ],
    seoTitle: 'Lock Files & Encrypt Text (AES-256) | Private Toolkit',
    seoDescription:
      'Encrypt any file or pasted text locally with Web Crypto AES-256-GCM and PBKDF2-SHA256 (600,000 iterations). Zero uploads or stored passphrases.',
    staticDescription:
      'Lock or unlock any file type (Word .docx, Excel .xlsx, PDF, photos, ZIP) or encrypt and decrypt pasted text as copyable output in browser memory using Web Crypto AES-256-GCM with 600,000 PBKDF2-SHA256 iterations and random salt/IV. If you forget the passphrase, nothing can recover it.',
  },
  {
    path: '/private/email-header',
    category: 'private',
    group: 'Privacy Tools',
    title: 'Email Header Analyzer',
    description: 'Paste headers or open a .eml file locally to view Received hops, sender fields, and recorded SPF/DKIM/DMARC results.',
    keywords: [
      'email header analyzer',
      'parse email headers',
      'eml viewer',
      'received hops',
      'spf dkim dmarc',
      'authentication results',
      'return-path',
      'reply-to mismatch',
    ],
    seoTitle: 'Email Header Analyzer (.eml, SPF/DKIM/DMARC) - Free',
    seoDescription:
      'Inspect pasted email headers or local .eml files for Received hops in order, From/Reply-To/Return-Path, and recorded SPF/DKIM/DMARC results. Zero uploads.',
    staticDescription:
      'Paste raw email headers or open a .eml file locally to trace Received hops in chronological order, inspect From, Reply-To, and Return-Path, and read SPF, DKIM, and DMARC entries recorded in Authentication-Results. This tool cannot verify signatures itself.',
  },
];
