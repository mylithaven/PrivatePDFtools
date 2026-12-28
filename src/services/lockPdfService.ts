import { ToolkitError, normalizeError } from '../lib/errors';
import { getBaseName } from '../lib/fileNames';
import { randomIdSuffix } from '../lib/random';
import type { PdfOutputFile } from './pdfService';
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
}

export interface LockPdfResult extends PdfOutputFile {
  hadWarnings: boolean;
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
    onProgress?.(15, 'Loading local encryption engine…');
    const { createModule, wasmUrl } = await loadQpdfAssets();

    onProgress?.(40, 'Initializing qpdf…');
    qpdf = await createQuietQpdfInstance(createModule, wasmUrl);

    qpdf.FS.writeFile(inPath, inputBytes);

    onProgress?.(68, 'Encrypting PDF with 256-bit AES…');
    const args = buildQpdfEncryptArgs(options, inPath, outPath);
    const { exitCode, stderr } = runQpdfMainQuietly(qpdf, args);
    const lowerErr = stderr.toLowerCase();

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
      throw new ToolkitError(
        'UNKNOWN',
        'Could not read the encrypted PDF output.'
      );
    }

    if (!encryptedBytes || encryptedBytes.byteLength === 0) {
      throw new ToolkitError(
        'UNKNOWN',
        'Encrypted PDF output was empty.'
      );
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
    throw normalizeError(err);
  } finally {
    safeUnlinkQpdfFiles(qpdf, [inPath, outPath]);
  }
}
