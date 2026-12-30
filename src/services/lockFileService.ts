export {
  buildLockedFileName,
  DEFAULT_PBKDF2_ITERATIONS,
  generateStrongFilePassword,
  isLockedFileHeader,
  looksLikeLockedText,
  MIN_PBKDF2_ITERATIONS,
  MIN_TEXT_PBKDF2_ITERATIONS,
  sanitizeRestoredFileName,
  TEXT_ENVELOPE_PREFIX,
  type LockedFileMetadata,
  type LockFileResult,
  type UnlockFileResult,
} from './lockFile/lockFileHelpers';
export {
  decryptFileBytes,
  encryptFileBytes,
  lockAnyFile,
  peekIsLockedFile,
  unlockAnyFile,
} from './lockFile/lockFileCrypto';
export {
  decryptTextWithPassphrase,
  encryptTextWithPassphrase,
} from './lockFile/lockTextCrypto';
