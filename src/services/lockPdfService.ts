import { dedupeOutputFilenames } from '../lib/batchNames';
import { ToolkitError, normalizeError } from '../lib/errors';
import { getBaseName } from '../lib/fileNames';
import { randomIdSuffix } from '../lib/random';
import { loadPdfLib, type PdfOutputFile } from './pdfService';
import {
  createQuietQpdfInstance,
  loadQpdfAssets,
  runQpdfMainQuietly,
  safeUnlinkQpdfFiles,
  type QpdfInstance,
} from './qpdfShared';

export type PdfPrintPermission = 'full' | 'low' | 'none';
export type PdfModifyPermission = 'all' | 'annotate' | 'form' | 'assembly' | 'none';

export interface LockPdfOptions {
  openPassword: string;
  ownerPassword?: string;
  currentPassword?: string;
  print?: PdfPrintPermission;
  allowExtract?: boolean;
  modify?: PdfModifyPermission;
  outputFilename?: string;
  signal?: AbortSignal;
}

export interface LockPdfResult extends PdfOutputFile {
  hadWarnings: boolean;
}

export interface LockPdfBatchItem {
  file: File;
  currentPassword?: string;
}

export type LockPdfBatchOutcome =
  | { status: 'locked'; result: LockPdfResult }
  | { status: 'wrong-password'; error: string }
  | { status: 'error'; error: string };

function createAbortError(): Error {
  const err = new Error('Operation cancelled.');
  err.name = 'AbortError';
  return err;
}

function isAbortError(err: unknown): boolean {
  return err instanceof Error && err.name === 'AbortError';
}

function throwIfAborted(signal?: AbortSignal): void {
  if (signal?.aborted) {
    throw createAbortError();
  }
}

export function dedupeLockedPdfNames(inputNames: readonly string[]): string[] {
  return dedupeOutputFilenames(inputNames, (rawName, idx) => {
    const base = getBaseName(rawName, {
      extension: '.pdf',
      sanitize: true,
      fallback: `document-${idx + 1}`,
    });
    return `${base}-locked.pdf`;
  });
}

export function buildQpdfEncryptArgs(
  options: LockPdfOptions,
  inPath: string,
  outPath: string
): string[] {
  const openPassword = options.openPassword ?? '';
  const ownerPassword = options.ownerPassword ?? '';

  if (openPassword.length === 0 && ownerPassword.length === 0) {
    throw new ToolkitError(
      'UNKNOWN',
      'Enter an open password or an owner permissions password to lock this PDF.'
    );
  }

  const args: string[] = [];

  if (options.currentPassword && options.currentPassword.length > 0) {
    args.push(`--password=${options.currentPassword}`);
  }

  args.push('--encrypt');

  if (openPassword.length > 0) {
    args.push(`--user-password=${openPassword}`);
  }
  if (ownerPassword.length > 0) {
    args.push(`--owner-password=${ownerPassword}`);
  }

  args.push('--bits=256');
  args.push(`--print=${options.print ?? 'full'}`);
  args.push(`--extract=${options.allowExtract === false ? 'n' : 'y'}`);
  args.push(`--modify=${options.modify ?? 'all'}`);

  if (ownerPassword.length === 0) {
    args.push('--allow-insecure');
  }

  args.push('--', inPath, outPath);
  return args;
}

/**
 * Verifies a current PDF password strictly in memory without retaining decrypted bytes.
 */
export async function verifyPdfCurrentPasswordWithQpdf(
  file: File,
  password: string,
  signal?: AbortSignal
): Promise<{ pageCount: number }> {
  if (!file || file.size === 0) {
    throw new ToolkitError('INVALID_FILE', 'This PDF file appears to be empty.');
  }

  const inputBytes = new Uint8Array(await file.arrayBuffer());
  const runId = `${Date.now()}-${randomIdSuffix(6)}`;
  const inPath = `/in-verify-${runId}.pdf`;
  const outPath = `/out-verify-${runId}.pdf`;
  let qpdf: QpdfInstance | null = null;

  try {
    throwIfAborted(signal);
    const { createModule, wasmUrl } = await loadQpdfAssets();
    throwIfAborted(signal);
    qpdf = await createQuietQpdfInstance(createModule, wasmUrl);
    qpdf.FS.writeFile(inPath, inputBytes);

    const args = [
      password.length > 0 ? `--password=${password}` : '--password=',
      '--decrypt',
      inPath,
      outPath,
    ];
    const { exitCode, stderr } = runQpdfMainQuietly(qpdf, args);
    const lowerErr = stderr.toLowerCase();

    if (exitCode !== 0 && exitCode !== 3) {
      if (lowerErr.includes('invalid password') || lowerErr.includes('password')) {
        throw new ToolkitError('WRONG_PASSWORD', 'Incorrect password. Please try again.');
      }
      throw new ToolkitError('CORRUPTED_PDF', 'Could not verify this PDF password.');
    }

    const decryptedBytes = qpdf.FS.readFile(outPath);
    let pageCount = 0;
    try {
      const { PDFDocument } = await loadPdfLib();
      const doc = await PDFDocument.load(decryptedBytes.slice());
      pageCount = doc.getPageCount();
    } catch {
      // Page count metadata is optional if qpdf successfully decrypted the document
    }

    return { pageCount };
  } catch (err) {
    if (isAbortError(err) || signal?.aborted) {
      throw createAbortError();
    }
    throw normalizeError(err);
  } finally {
    safeUnlinkQpdfFiles(qpdf, [inPath, outPath]);
  }
}

export async function lockPdfWithQpdf(
  file: File,
  options: LockPdfOptions,
  onProgress?: (progress: number, message: string) => void
): Promise<LockPdfResult> {
  if (!file || file.size === 0) {
    throw new ToolkitError('INVALID_FILE', 'This PDF file appears to be empty.');
  }

  const argsTemplate = buildQpdfEncryptArgs(options, '/in.pdf', '/out.pdf');
  void argsTemplate;

  const inputBytes = new Uint8Array(await file.arrayBuffer());
  const runId = `${Date.now()}-${randomIdSuffix(6)}`;
  const inPath = `/in-lock-${runId}.pdf`;
  const outPath = `/out-lock-${runId}.pdf`;

  let qpdf: QpdfInstance | null = null;

  try {
    throwIfAborted(options.signal);
    onProgress?.(15, 'Loading local encryption engine…');
    const { createModule, wasmUrl } = await loadQpdfAssets();
    throwIfAborted(options.signal);

    onProgress?.(40, 'Initializing qpdf…');
    qpdf = await createQuietQpdfInstance(createModule, wasmUrl);
    throwIfAborted(options.signal);

    qpdf.FS.writeFile(inPath, inputBytes);

    onProgress?.(68, 'Encrypting PDF with 256-bit AES…');
    const args = buildQpdfEncryptArgs(options, inPath, outPath);
    const { exitCode, stderr } = runQpdfMainQuietly(qpdf, args);
    const lowerErr = stderr.toLowerCase();
    throwIfAborted(options.signal);

    if (exitCode !== 0 && exitCode !== 3) {
      if (lowerErr.includes('invalid password') || lowerErr.includes('password')) {
        throw new ToolkitError(
          'WRONG_PASSWORD',
          'This PDF is already password-protected. Enter the correct current password to re-lock it.'
        );
      }
      throw new ToolkitError(
        'CORRUPTED_PDF',
        'Could not lock this PDF. Please check that the file is a valid PDF.'
      );
    }

    let encryptedBytes: Uint8Array;
    try {
      encryptedBytes = qpdf.FS.readFile(outPath);
    } catch {
      throw new ToolkitError('UNKNOWN', 'Could not read the encrypted PDF output.');
    }

    if (!encryptedBytes || encryptedBytes.byteLength === 0) {
      throw new ToolkitError('UNKNOWN', 'Encrypted PDF output was empty.');
    }

    onProgress?.(92, 'Preparing locked PDF…');
    const copyBytes = new Uint8Array(encryptedBytes.byteLength);
    copyBytes.set(encryptedBytes);

    const cleanedName = (options.outputFilename ?? '').trim().replace(/[<>:"/\\|?*\x00-\x1f]/g, '');
    const outputName = cleanedName
      ? cleanedName.toLowerCase().endsWith('.pdf')
        ? cleanedName
        : `${cleanedName}.pdf`
      : `${getBaseName(file.name, { extension: '.pdf', sanitize: true, fallback: 'document' })}-locked.pdf`;

    onProgress?.(100, `Locked ${outputName}`);
    return {
      name: outputName,
      blob: new Blob([copyBytes.buffer], { type: 'application/pdf' }),
      pageCount: 0,
      hadWarnings: exitCode === 3,
    };
  } catch (err) {
    if (isAbortError(err) || options.signal?.aborted) {
      throw createAbortError();
    }
    throw normalizeError(err);
  } finally {
    safeUnlinkQpdfFiles(qpdf, [inPath, outPath]);
  }
}

export async function lockPdfBatch(
  items: readonly LockPdfBatchItem[],
  options: Omit<LockPdfOptions, 'currentPassword'>,
  onProgress?: (progress: number, message: string) => void
): Promise<LockPdfBatchOutcome[]> {
  if (items.length === 0) {
    throw new ToolkitError('INVALID_FILE', 'Please select at least one PDF file.');
  }

  const dedupedNames = dedupeLockedPdfNames(items.map((item) => item.file.name));
  const outcomes: LockPdfBatchOutcome[] = [];

  for (let i = 0; i < items.length; i += 1) {
    throwIfAborted(options.signal);
    const { file, currentPassword } = items[i];
    const startPct = Math.round((i / items.length) * 100);
    const span = 100 / items.length;
    const targetName =
      items.length === 1 && options.outputFilename?.trim()
        ? options.outputFilename
        : dedupedNames[i];

    try {
      const result = await lockPdfWithQpdf(
        file,
        {
          ...options,
          currentPassword,
          outputFilename: targetName,
        },
        (subPct, subMsg) => {
          const overall = Math.min(99, Math.round(startPct + (subPct / 100) * span));
          const prefix = items.length > 1 ? `[${i + 1}/${items.length}] ` : '';
          onProgress?.(overall, `${prefix}${subMsg}`);
        }
      );
      outcomes.push({ status: 'locked', result });
    } catch (err) {
      if (isAbortError(err) || options.signal?.aborted) {
        throw createAbortError();
      }
      const normalized = normalizeError(err);
      if (normalized.code === 'WRONG_PASSWORD' || normalized.code === 'ENCRYPTED_PDF') {
        outcomes.push({ status: 'wrong-password', error: normalized.message });
      } else {
        outcomes.push({ status: 'error', error: normalized.message });
      }
    }
  }

  onProgress?.(100, `Processed ${items.length} PDF${items.length === 1 ? '' : 's'}`);
  return outcomes;
}
