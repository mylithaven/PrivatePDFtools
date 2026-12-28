export {
  buildLockedFileName,
  generateStrongFilePassword,
  isLockedFileHeader,
  looksLikeLockedText,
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
