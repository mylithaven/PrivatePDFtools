import { ToolkitError, normalizeError } from '../../lib/errors';
import { getBaseName } from '../../lib/fileNames';
import { loadPdfLib } from '../pdfService';
import { renderBlock } from './blockLayout';
import { extractDocxHtml, loadMammoth, parseBlocksFromElement } from './docxParser';
import { embedExtractedImages } from './images';
import { embedStandardFonts } from './textLayout';
import {
  PAGE_DIMENSIONS,
  type PdfFlowState,
  type WordToPdfOptions,
  type WordToPdfPageSize,
  type WordToPdfResult,
  type WordToPdfStats,
} from './types';

export async function convertWordToPdf(
  file: File,
  options: WordToPdfOptions = {},
  onProgress?: (progress: number, message: string) => void
): Promise<WordToPdfResult> {
  if (!file || file.size === 0) {
    throw new ToolkitError('INVALID_FILE', 'Please select a non-empty .docx file.');
  }

  const lowerName = file.name.toLowerCase();
  if (lowerName.endsWith('.doc') && !lowerName.endsWith('.docx')) {
    throw new ToolkitError(
      'UNSUPPORTED_FORMAT',
      'Legacy .doc files are not supported in the browser. Please re-save it as .docx in Word or LibreOffice and try again.'
    );
  }
  if (!lowerName.endsWith('.docx')) {
    throw new ToolkitError('UNSUPPORTED_FORMAT', 'Please choose a valid .docx Word document.');
  }

  try {
    onProgress?.(6, 'Loading Word & PDF engines…');
    const [mammoth, pdfLib] = await Promise.all([loadMammoth(), loadPdfLib()]);
    const { PDFDocument, StandardFonts, rgb } = pdfLib;

    onProgress?.(18, 'Reading .docx file…');
    const arrayBuffer = await file.arrayBuffer();
    const { htmlResult, extractedImages } = await extractDocxHtml(mammoth, arrayBuffer);

    onProgress?.(38, 'Parsing document structure…');
    const parser = new DOMParser();
    const parsedDoc = parser.parseFromString(htmlResult.value || '', 'text/html');

    const baseFontSize = Math.max(8, Math.min(18, options.baseFontSize ?? 11));
    const pageSizeKey: WordToPdfPageSize = options.pageSize ?? 'a4';
    const [pageWidth, pageHeight] = PAGE_DIMENSIONS[pageSizeKey];
    const maxSafeMargin = Math.floor(Math.min(pageWidth, pageHeight) / 3);
    const margin = Math.max(18, Math.min(maxSafeMargin, options.marginPt ?? 48));
    const contentWidth = Math.max(80, pageWidth - margin * 2);
    const contentHeight = Math.max(80, pageHeight - margin * 2);

    const blocks = parseBlocksFromElement(parsedDoc.body, baseFontSize, 0);
    if (blocks.length === 0) {
      throw new ToolkitError(
        'INVALID_FILE',
        'This .docx file does not contain any readable text, tables, or images.'
      );
    }

    const pdfDoc = await PDFDocument.create();
    const fonts = await embedStandardFonts(pdfDoc, StandardFonts);

    const stats: WordToPdfStats = {
      headings: 0,
      paragraphs: 0,
      lists: 0,
      tables: 0,
      images: 0,
      skippedImages: 0,
      replacedCharacters: 0,
    };

    const warnings: string[] = [];
    for (const msg of htmlResult.messages) {
      if (msg.type === 'warning' && msg.message && warnings.length < 6) {
        if (!warnings.includes(msg.message)) {
          warnings.push(msg.message);
        }
      }
    }

    // Pre-embed images so table sizing and drawing are synchronous
    onProgress?.(50, 'Embedding images…');
    const embeddedImages = await embedExtractedImages(pdfDoc, extractedImages, stats);

    if (stats.skippedImages > 0) {
      warnings.push(
        `${stats.skippedImages} embedded image${stats.skippedImages === 1 ? ' could' : 's could'} not be converted (for example, WMF/EMF vector art).`
      );
    }

    onProgress?.(62, 'Laying out pages…');
    const initialPage = pdfDoc.addPage([pageWidth, pageHeight]);
    const state: PdfFlowState = {
      pdfDoc,
      page: initialPage,
      cursorY: pageHeight - margin,
      pageWidth,
      pageHeight,
      margin,
      contentWidth,
      contentHeight,
      baseFontSize,
      fonts,
      stats,
      embeddedImages,
      rgb,
    };

    for (let i = 0; i < blocks.length; i++) {
      renderBlock(state, blocks[i], margin, contentWidth);
      if (i % 8 === 0 || i === blocks.length - 1) {
        const pct = 62 + Math.round(((i + 1) / blocks.length) * 28);
        onProgress?.(pct, `Rendering page ${pdfDoc.getPageCount()}…`);
      }
    }

    onProgress?.(94, 'Saving PDF…');
    const saved = await pdfDoc.save();
    const pageCount = pdfDoc.getPageCount();
    const cleanedName = (options.outputFilename ?? '')
      .trim()
      .replace(/[<>:"/\\|?*\x00-\x1f]/g, '');
    const outputName = cleanedName
      ? cleanedName.toLowerCase().endsWith('.pdf')
        ? cleanedName
        : `${cleanedName}.pdf`
      : `${getBaseName(file.name, { extension: '.docx', sanitize: true, fallback: 'document' })}.pdf`;

    onProgress?.(100, `Created PDF with ${pageCount} page${pageCount === 1 ? '' : 's'}`);
    return {
      name: outputName,
      blob: new Blob([saved.slice().buffer], { type: 'application/pdf' }),
      pageCount,
      stats,
      warnings,
    };
  } catch (err) {
    throw normalizeError(err);
  }
}
