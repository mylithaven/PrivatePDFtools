import { ToolkitError, normalizeError } from '../lib/errors';
import { getBaseName } from '../lib/fileNames';
import { extractTextFromPdf, type PdfToTextResult } from './pdfService';

export interface PdfToWordOptions {
  password?: string;
  pageBreaks?: boolean;
  includePageLabels?: boolean;
  outputFilename?: string;
  signal?: AbortSignal;
}

export interface PdfToWordResult {
  name: string;
  blob: Blob | null;
  pageCount: number;
  wordCount: number;
  characterCount: number;
  hasText: boolean;
  extracted: PdfToTextResult;
}

let docxPromise: Promise<typeof import('docx')> | null = null;

function loadDocx(): Promise<typeof import('docx')> {
  if (!docxPromise) {
    docxPromise = import('docx');
  }
  return docxPromise;
}


function stripInvalidXmlChars(text: string): string {
  // Remove characters illegal in XML 1.0 so Word/Docs/LibreOffice open the .docx cleanly.
  return text.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\uFFFE\uFFFF]/g, '');
}

export async function buildDocxFromExtractedText(
  extracted: PdfToTextResult,
  sourceFilename: string,
  options: Omit<PdfToWordOptions, 'password'> = {},
  onProgress?: (progress: number, message: string) => void
): Promise<PdfToWordResult> {
  const cleanedName = (options.outputFilename ?? '').trim().replace(/[<>:"/\\|?*\x00-\x1f]/g, '');
  const outputName = cleanedName
    ? cleanedName.toLowerCase().endsWith('.docx')
      ? cleanedName
      : `${cleanedName}.docx`
    : `${getBaseName(sourceFilename, { extension: '.pdf', sanitize: true, fallback: 'document' })}.docx`;

  if (!extracted.hasText) {
    return {
      name: outputName,
      blob: null,
      pageCount: extracted.pageCount,
      wordCount: extracted.wordCount,
      characterCount: extracted.characterCount,
      hasText: false,
      extracted,
    };
  }

  try {
    onProgress?.(78, 'Loading Word generator…');
    const { Document, Packer, Paragraph, TextRun, PageBreak } = await loadDocx();

    onProgress?.(86, 'Building .docx document…');
    const includePageLabels = Boolean(options.includePageLabels);
    const pageBreaks = options.pageBreaks ?? true;
    const children: InstanceType<typeof Paragraph>[] = [];

    extracted.pages.forEach((page, pageIndex) => {
      const cleanedPage = stripInvalidXmlChars(page.text).replace(/\r\n?/g, '\n').trim();
      if (!cleanedPage && !includePageLabels) {
        return;
      }

      if (pageIndex > 0 && pageBreaks && children.length > 0) {
        children.push(
          new Paragraph({
            children: [new PageBreak()],
          })
        );
      }

      if (includePageLabels && extracted.pages.length > 1) {
        children.push(
          new Paragraph({
            spacing: { before: pageIndex === 0 ? 0 : 120, after: 120 },
            children: [
              new TextRun({
                text: `Page ${page.pageNumber}`,
                bold: true,
                size: 20,
                color: '6B7280',
              }),
            ],
          })
        );
      }

      if (!cleanedPage) {
        return;
      }

      const rawBlocks = cleanedPage.split(/\n{2,}/);
      for (const block of rawBlocks) {
        const lines = block.split('\n').map((line) => line.trimEnd());
        const runs: InstanceType<typeof TextRun>[] = [];
        lines.forEach((line, lineIdx) => {
          if (lineIdx > 0) {
            runs.push(new TextRun({ break: 1, text: line, size: 22 }));
          } else {
            runs.push(new TextRun({ text: line, size: 22 }));
          }
        });
        children.push(
          new Paragraph({
            spacing: { after: 140, line: 276 },
            children: runs,
          })
        );
      }
    });

    if (children.length === 0) {
      return {
        name: outputName,
        blob: null,
        pageCount: extracted.pageCount,
        wordCount: extracted.wordCount,
        characterCount: extracted.characterCount,
        hasText: false,
        extracted,
      };
    }

    const doc = new Document({
      sections: [
        {
          properties: {},
          children,
        },
      ],
    });

    onProgress?.(94, 'Packaging .docx file…');
    const rawBlob = await Packer.toBlob(doc);
    const docxBlob = new Blob([rawBlob], {
      type: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
    });

    onProgress?.(100, `Ready to download ${outputName}`);
    return {
      name: outputName,
      blob: docxBlob,
      pageCount: extracted.pageCount,
      wordCount: extracted.wordCount,
      characterCount: extracted.characterCount,
      hasText: true,
      extracted,
    };
  } catch (err) {
    throw normalizeError(err);
  }
}

export async function convertPdfToWord(
  file: File,
  options: PdfToWordOptions = {},
  onProgress?: (progress: number, message: string) => void
): Promise<PdfToWordResult> {
  if (!file || file.size === 0) {
    throw new ToolkitError('INVALID_FILE', 'This PDF file appears to be empty.');
  }

  if (options.signal?.aborted) {
    throw new DOMException('Aborted', 'AbortError');
  }

  const extracted = await extractTextFromPdf(
    file,
    { password: options.password, signal: options.signal },
    (pct, msg) => {
      const scaled = Math.round(pct * 0.72);
      onProgress?.(scaled, msg);
    }
  );

  if (options.signal?.aborted) {
    throw new DOMException('Aborted', 'AbortError');
  }

  if (!extracted.hasText) {
    onProgress?.(100, 'No selectable text found in this PDF.');
  }

  return buildDocxFromExtractedText(
    extracted,
    file.name,
    {
      pageBreaks: options.pageBreaks,
      includePageLabels: options.includePageLabels,
      outputFilename: options.outputFilename,
    },
    onProgress
  );
}
