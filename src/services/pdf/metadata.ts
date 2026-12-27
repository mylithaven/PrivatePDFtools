import { t } from '../../i18n/runtime';
import { ToolkitError, normalizeError } from '../../lib/errors';
import { getBaseName } from '../../lib/fileNames';
import {
  loadPdfJs,
  loadPdfLib,
  loadPdfLibDocument,
  mapPdfJsError,
  openPdfJsDocument,
  uint8ToPdfBlob,
  type PdfOutputFile,
} from './loaders';

export type ClearableMetadataField =
  | 'title'
  | 'author'
  | 'subject'
  | 'creator'
  | 'producer'
  | 'creationDate'
  | 'modificationDate';

export interface PdfMetadataInfo {
  title: string | null;
  author: string | null;
  subject: string | null;
  creator: string | null;
  producer: string | null;
  creationDate: string | null;
  modificationDate: string | null;
  pageCount: number;
}

function formatPdfDate(date: Date | undefined): string | null {
  if (!date || Number.isNaN(date.getTime())) return null;
  return date.toLocaleString(undefined, {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}

function parsePdfJsDateString(raw: unknown): string | null {
  if (typeof raw !== 'string' || !raw.trim()) return null;
  // Format: D:YYYYMMDDHHmmSS...
  const match = raw.match(/^D:(\d{4})(\d{2})(\d{2})(\d{2})?(\d{2})?(\d{2})?/);
  if (match) {
    const [, y, m, d, hh = '00', mm = '00', ss = '00'] = match;
    const parsed = new Date(`${y}-${m}-${d}T${hh}:${mm}:${ss}Z`);
    if (!Number.isNaN(parsed.getTime())) {
      return formatPdfDate(parsed);
    }
  }
  return raw.trim();
}

function cleanStringField(value: string | undefined): string | null {
  const trimmed = value?.trim();
  return trimmed ? trimmed : null;
}

export async function readPdfMetadata(
  file: File,
  password?: string
): Promise<PdfMetadataInfo> {
  if (!file || file.size === 0) {
    throw new ToolkitError('INVALID_FILE', 'This PDF file appears to be empty.');
  }

  const { PDFDocument } = await loadPdfLib();
  const bytes = await file.arrayBuffer();

  try {
    const doc = await PDFDocument.load(bytes, { updateMetadata: false });
    return {
      title: cleanStringField(doc.getTitle()),
      author: cleanStringField(doc.getAuthor()),
      subject: cleanStringField(doc.getSubject()),
      creator: cleanStringField(doc.getCreator()),
      producer: cleanStringField(doc.getProducer()),
      creationDate: formatPdfDate(doc.getCreationDate()),
      modificationDate: formatPdfDate(doc.getModificationDate()),
      pageCount: doc.getPageCount(),
    };
  } catch (loadErr) {
    const normalized = normalizeError(loadErr);
    if (normalized.code !== 'ENCRYPTED_PDF') {
      throw normalized;
    }
  }

  if (!password) {
    throw new ToolkitError(
      'ENCRYPTED_PDF',
      'This PDF is password-protected. Enter the password to unlock it.'
    );
  }

  // For encrypted PDFs, read real metadata via pdf.js using the provided password.
  const pdfjs = await loadPdfJs();
  let loadingTask: ReturnType<typeof pdfjs.getDocument> | null = null;
  try {
    loadingTask = openPdfJsDocument(pdfjs, new Uint8Array(bytes.slice(0)), password);
    const pdfDoc = await loadingTask.promise;
    const pageCount = pdfDoc.numPages;
    const meta = await pdfDoc.getMetadata();
    const info = (meta?.info ?? {}) as Record<string, unknown>;
    await pdfDoc.cleanup();

    const toStr = (val: unknown): string | null =>
      typeof val === 'string' && val.trim() ? val.trim() : null;

    return {
      title: toStr(info.Title),
      author: toStr(info.Author),
      subject: toStr(info.Subject),
      creator: toStr(info.Creator),
      producer: toStr(info.Producer),
      creationDate: parsePdfJsDateString(info.CreationDate),
      modificationDate: parsePdfJsDateString(info.ModDate),
      pageCount,
    };
  } catch (err) {
    throw mapPdfJsError(err, pdfjs, true);
  } finally {
    if (loadingTask) {
      try {
        await loadingTask.destroy();
      } catch {
        // Ignore cleanup errors
      }
    }
  }
}

export async function clearPdfMetadata(
  file: File,
  fields: ClearableMetadataField[],
  password?: string,
  onProgress?: (progress: number, message: string) => void
): Promise<PdfOutputFile> {
  if (!file || file.size === 0) {
    throw new ToolkitError('INVALID_FILE', 'This PDF file appears to be empty.');
  }

  try {
    onProgress?.(10, 'Loading PDF engine…');
    const { PDFDocument, PDFDict, PDFName } = await loadPdfLib();
    const bytes = await file.arrayBuffer();

    let doc: import('pdf-lib').PDFDocument;
    try {
      doc = await PDFDocument.load(bytes, { updateMetadata: false });
    } catch (loadErr) {
      const normalized = normalizeError(loadErr);
      if (normalized.code !== 'ENCRYPTED_PDF') {
        throw normalized;
      }
      // Encrypted PDF: unlock via pdf.js into a fresh unencrypted document without setting metadata
      doc = await loadPdfLibDocument(file, password, onProgress);
    }

    onProgress?.(60, t('pdfMetadata.statusClearing'));

    const keyMap: Record<ClearableMetadataField, string> = {
      title: 'Title',
      author: 'Author',
      subject: 'Subject',
      creator: 'Creator',
      producer: 'Producer',
      creationDate: 'CreationDate',
      modificationDate: 'ModDate',
    };

    const infoRef = doc.context.trailerInfo.Info;
    const infoDict = infoRef ? doc.context.lookup(infoRef) : undefined;
    if (infoDict instanceof PDFDict) {
      for (const field of fields) {
        infoDict.delete(PDFName.of(keyMap[field]));
      }
    } else {
      for (const field of fields) {
        if (field === 'title') doc.setTitle('');
        if (field === 'author') doc.setAuthor('');
        if (field === 'subject') doc.setSubject('');
        if (field === 'creator') doc.setCreator('');
        if (field === 'producer') doc.setProducer('');
      }
    }

    onProgress?.(88, t('pdfMetadata.statusSaving'));
    const saved = await doc.save();
    const baseName = getBaseName(file.name, { extension: '.pdf', fallback: 'document' });

    onProgress?.(
      100,
      t(fields.length === 1 ? 'pdfMetadata.statusClearedOne' : 'pdfMetadata.statusClearedMany').replace(
        '{count}',
        String(fields.length)
      )
    );
    return {
      name: `${baseName}-cleaned.pdf`,
      blob: uint8ToPdfBlob(saved),
      pageCount: doc.getPageCount(),
    };
  } catch (err) {
    throw normalizeError(err);
  }
}
