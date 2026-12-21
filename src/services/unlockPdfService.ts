import { ToolkitError, normalizeError } from '../lib/errors';
import { loadPdfLib, type PdfOutputFile } from './pdfService';

interface QpdfFsExtended {
  writeFile: (path: string, data: Uint8Array) => void;
  readFile: (path: string) => Uint8Array;
  unlink: (path: string) => void;
}

interface QpdfModuleFactory {
  (opts: { locateFile: (path?: string) => string }): Promise<{
    callMain: (args: string[]) => number;
    FS: QpdfFsExtended;
  }>;
}

export interface UnlockPdfResult extends PdfOutputFile {
  hadWarnings: boolean;
}

let qpdfAssetsPromise: Promise<{
  createModule: QpdfModuleFactory;
  wasmUrl: string;
}> | null = null;

async function loadQpdfAssets(): Promise<{
  createModule: QpdfModuleFactory;
  wasmUrl: string;
}> {
  if (!qpdfAssetsPromise) {
    qpdfAssetsPromise = (async () => {
      const [mod, wasmMod] = await Promise.all([
        import('@neslinesli93/qpdf-wasm'),
        import('@neslinesli93/qpdf-wasm/dist/qpdf.wasm?url'),
      ]);
      const rawDefault = (mod as unknown as { default?: unknown }).default ?? mod;
      const createModule = rawDefault as QpdfModuleFactory;
      const wasmUrl = (wasmMod as { default: string }).default;
      return { createModule, wasmUrl };
    })();
  }
  return qpdfAssetsPromise;
}

function getBaseFilename(filename: string): string {
  const withoutExt = filename.replace(/\.pdf$/i, '').trim();
  const safe = withoutExt.replace(/[<>:"/\\|?*\x00-\x1f]/g, '').trim();
  return safe || 'document';
}

export async function checkPdfIsEncrypted(file: File): Promise<{ encrypted: boolean; pageCount?: number }> {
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
  options: { outputFilename?: string } = {},
  onProgress?: (progress: number, message: string) => void
): Promise<UnlockPdfResult> {
  if (!file || file.size === 0) {
    throw new ToolkitError('INVALID_FILE', 'This PDF file appears to be empty.');
  }

  const inputBytes = new Uint8Array(await file.arrayBuffer());
  const runId = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
  const inPath = `/in-${runId}.pdf`;
  const outPath = `/out-${runId}.pdf`;

  let qpdf: { callMain: (args: string[]) => number; FS: QpdfFsExtended } | null = null;
  let capturedStderr = '';
  let exitCode = 2;

  try {
    onProgress?.(15, 'Loading local decryption engine…');
    const { createModule, wasmUrl } = await loadQpdfAssets();

    onProgress?.(40, 'Initializing qpdf…');
    qpdf = await createModule({
      locateFile: () => wasmUrl,
    });

    qpdf.FS.writeFile(inPath, inputBytes);

    onProgress?.(65, 'Decrypting PDF locally…');
    // Intercept console.log/error strictly around synchronous callMain so qpdf
    // messages (and password inputs) are never written to browser console logs.
    const origLog = console.log;
    const origError = console.error;
    const captureErr = (...args: unknown[]) => {
      capturedStderr += `${args.map(String).join(' ')}\n`;
    };
    console.log = () => undefined;
    console.error = captureErr;
    try {
      const args = [
        password.length > 0 ? `--password=${password}` : '--password=',
        '--decrypt',
        inPath,
        outPath,
      ];
      exitCode = qpdf.callMain(args);
    } finally {
      console.log = origLog;
      console.error = origError;
    }

    const lowerErr = capturedStderr.toLowerCase();
    capturedStderr = '';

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
      throw new ToolkitError(
        'WRONG_PASSWORD',
        'Incorrect password. Please check and try again.'
      );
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
      : `${getBaseFilename(file.name)}-unlocked.pdf`;

    onProgress?.(100, `Unlocked ${outputName}`);
    return {
      name: outputName,
      blob: new Blob([copyBytes.buffer], { type: 'application/pdf' }),
      pageCount,
      hadWarnings: exitCode === 3,
    };
  } catch (err) {
    capturedStderr = '';
    throw normalizeError(err);
  } finally {
    if (qpdf) {
      try {
        qpdf.FS.unlink(inPath);
      } catch {
        // Ignore cleanup errors
      }
      try {
        qpdf.FS.unlink(outPath);
      } catch {
        // Ignore cleanup errors
      }
    }
  }
}
