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

export interface UnlockPdfResult extends PdfOutputFile {
  hadWarnings: boolean;
}

export interface UnlockPdfBatchItem {
  file: File;
  password?: string;
}

export type UnlockPdfBatchOutcome =
  | { status: 'unlocked'; result: UnlockPdfResult }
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

export function dedupeUnlockedPdfNames(inputNames: readonly string[]): string[] {
  return dedupeOutputFilenames(inputNames, (rawName, idx) => {
    const base = getBaseName(rawName, {
      extension: '.pdf',
      sanitize: true,
      fallback: `document-${idx + 1}`,
    });
    return `${base}-unlocked.pdf`;
  });
}

export async function checkPdfIsEncrypted(
  file: File
): Promise<{ encrypted: boolean; pageCount?: number }> {
  if (!file || file.size === 0) {
    throw new ToolkitError('INVALID_FILE', 'This PDF file appears to be empty.');
  }
  const { PDFDocument } = await loadPdfLib();
  const bytes = await file.arrayBuffer();
  try {
    const doc = await PDFDocument.load(bytes);
    return { encrypted: false, pageCount: doc.getPageCount() };
  } catch (err) {
    const normalized = normalizeError(err);
    if (normalized.code === 'ENCRYPTED_PDF') {
      return { encrypted: true };
    }
    throw normalized;
  }
}

export async function unlockPdfWithQpdf(
  file: File,
  password: string,
  options: { outputFilename?: string; signal?: AbortSignal } = {},
  onProgress?: (progress: number, message: string) => void
): Promise<UnlockPdfResult> {
  if (!file || file.size === 0) {
    throw new ToolkitError('INVALID_FILE', 'This PDF file appears to be empty.');
  }

  const inputBytes = new Uint8Array(await file.arrayBuffer());
  const runId = `${Date.now()}-${randomIdSuffix(6)}`;
  const inPath = `/in-${runId}.pdf`;
  const outPath = `/out-${runId}.pdf`;

  let qpdf: QpdfInstance | null = null;

  try {
    throwIfAborted(options.signal);
    onProgress?.(15, 'Loading local decryption engine…');
    const { createModule, wasmUrl } = await loadQpdfAssets();
    throwIfAborted(options.signal);

    onProgress?.(40, 'Initializing qpdf…');
    qpdf = await createQuietQpdfInstance(createModule, wasmUrl);
    throwIfAborted(options.signal);

    qpdf.FS.writeFile(inPath, inputBytes);

    onProgress?.(65, 'Decrypting PDF locally…');
    const args = [
      password.length > 0 ? `--password=${password}` : '--password=',
      '--decrypt',
      inPath,
      outPath,
    ];
    const { exitCode, stderr } = runQpdfMainQuietly(qpdf, args);
    const lowerErr = stderr.toLowerCase();
    throwIfAborted(options.signal);

    if (exitCode !== 0 && exitCode !== 3) {
      if (lowerErr.includes('invalid password') || lowerErr.includes('password')) {
        throw new ToolkitError('WRONG_PASSWORD', 'Incorrect password. Please check and try again.');
      }
      if (lowerErr.includes('not encrypted')) {
        throw new ToolkitError('INVALID_FILE', 'This PDF is not password-protected.');
      }
      throw new ToolkitError(
        'CORRUPTED_PDF',
        'Could not unlock this PDF. Please verify the password and that the file is a valid PDF.'
      );
    }

    let decryptedBytes: Uint8Array;
    try {
      decryptedBytes = qpdf.FS.readFile(outPath);
    } catch {
      throw new ToolkitError(
        'WRONG_PASSWORD',
        'Could not unlock this PDF. The password may be incorrect.'
      );
    }

    if (!decryptedBytes || decryptedBytes.byteLength === 0) {
      throw new ToolkitError('WRONG_PASSWORD', 'Incorrect password. Please check and try again.');
    }

    onProgress?.(88, 'Verifying unlocked PDF…');
    const copyBytes = new Uint8Array(decryptedBytes.byteLength);
    copyBytes.set(decryptedBytes);

    let pageCount = 0;
    try {
      const { PDFDocument } = await loadPdfLib();
      const verifiedDoc = await PDFDocument.load(copyBytes.slice());
      pageCount = verifiedDoc.getPageCount();
    } catch {
      // Output bytes were already produced by qpdf; leave pageCount 0 if pdf-lib cannot parse metadata
    }

    const cleanedName = (options.outputFilename ?? '').trim().replace(/[<>:"/\\|?*\x00-\x1f]/g, '');
    const outputName = cleanedName
      ? cleanedName.toLowerCase().endsWith('.pdf')
        ? cleanedName
        : `${cleanedName}.pdf`
      : `${getBaseName(file.name, { extension: '.pdf', sanitize: true, fallback: 'document' })}-unlocked.pdf`;

    onProgress?.(100, `Unlocked ${outputName}`);
    return {
      name: outputName,
      blob: new Blob([copyBytes.buffer], { type: 'application/pdf' }),
      pageCount,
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

export async function unlockPdfBatch(
  items: readonly UnlockPdfBatchItem[],
  sharedPassword: string,
  options: { outputFilename?: string; signal?: AbortSignal } = {},
  onProgress?: (progress: number, message: string) => void
): Promise<UnlockPdfBatchOutcome[]> {
  if (items.length === 0) {
    throw new ToolkitError('INVALID_FILE', 'Please select at least one PDF file.');
  }

  const dedupedNames = dedupeUnlockedPdfNames(items.map((item) => item.file.name));
  const outcomes: UnlockPdfBatchOutcome[] = [];

  for (let i = 0; i < items.length; i += 1) {
    throwIfAborted(options.signal);
    const { file, password } = items[i];
    const effectivePassword = password !== undefined ? password : sharedPassword;
    const startPct = Math.round((i / items.length) * 100);
    const span = 100 / items.length;
    const targetName =
      items.length === 1 && options.outputFilename?.trim()
        ? options.outputFilename
        : dedupedNames[i];

    try {
      const result = await unlockPdfWithQpdf(
        file,
        effectivePassword,
        {
          outputFilename: targetName,
          signal: options.signal,
        },
        (subPct, subMsg) => {
          const overall = Math.min(99, Math.round(startPct + (subPct / 100) * span));
          const prefix = items.length > 1 ? `[${i + 1}/${items.length}] ` : '';
          onProgress?.(overall, `${prefix}${subMsg}`);
        }
      );
      outcomes.push({ status: 'unlocked', result });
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
