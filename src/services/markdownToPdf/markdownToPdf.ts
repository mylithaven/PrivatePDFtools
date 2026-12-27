import { t } from '../../i18n/runtime';
import { ToolkitError } from '../../lib/errors';
import { loadPdfLib } from '../pdfService';
import { drawMarkdownPageNumbers, renderMarkdownBlock } from './blockRenderer';
import { parseMarkdown } from './parser';
import { embedMarkdownFonts } from './textLayout';
import {
  MARGIN_POINTS,
  PAGE_DIMENSIONS,
  type MarkdownToPdfOptions,
  type MarkdownToPdfResult,
  type PdfFlowContext,
} from './types';

export async function markdownToPdf(
  markdown: string,
  options: MarkdownToPdfOptions
): Promise<MarkdownToPdfResult> {
  const trimmed = markdown.trim();
  if (!trimmed) {
    throw new ToolkitError('INVALID_FILE', t('markdownToPdf.errorEmpty'));
  }

  const blocks = parseMarkdown(markdown);
  if (blocks.length === 0) {
    throw new ToolkitError('INVALID_FILE', t('markdownToPdf.errorNoContent'));
  }

  const { PDFDocument, StandardFonts, rgb, PDFName, PDFString } = await loadPdfLib();
  const doc = await PDFDocument.create();
  const fonts = await embedMarkdownFonts(doc, StandardFonts);

  const [pageW, pageH] = PAGE_DIMENSIONS[options.pageSize];
  const margin = MARGIN_POINTS[options.marginPreset];
  const contentW = pageW - margin * 2;
  const baseFontSize = Math.max(9, Math.min(14, options.fontSize));
  const firstPage = doc.addPage([pageW, pageH]);

  const ctx: PdfFlowContext = {
    doc,
    pages: [firstPage],
    page: firstPage,
    cursorY: pageH - margin,
    pageW,
    pageH,
    margin,
    contentW,
    bottomLimit: margin + (options.pageNumbers ? 18 : 0),
    baseFontSize,
    fonts,
    colors: {
      textColor: rgb(0.11, 0.13, 0.16),
      mutedColor: rgb(0.42, 0.45, 0.5),
      linkColor: rgb(0.11, 0.36, 0.78),
      codeBg: rgb(0.95, 0.96, 0.97),
      codeBorder: rgb(0.84, 0.86, 0.9),
      ruleColor: rgb(0.82, 0.84, 0.88),
      quoteBarColor: rgb(0.68, 0.72, 0.78),
    },
    stats: { replaced: 0 },
    PDFName,
    PDFString,
  };

  for (let bIdx = 0; bIdx < blocks.length; bIdx += 1) {
    renderMarkdownBlock(ctx, blocks[bIdx], bIdx);
  }

  if (options.pageNumbers) {
    drawMarkdownPageNumbers(ctx);
  }

  const pdfBytes = await doc.save();
  const safeCopy = new Uint8Array(pdfBytes.byteLength);
  safeCopy.set(pdfBytes);

  const cleaned = (options.outputFilename ?? '').trim().replace(/[<>:"/\\|?*\x00-\x1f]/g, '');
  const baseName = cleaned.replace(/\.pdf$/i, '').trim() || 'markdown-document';
  const outputName = `${baseName}.pdf`;

  return {
    name: outputName,
    blob: new Blob([safeCopy.buffer], { type: 'application/pdf' }),
    pageCount: ctx.pages.length,
    replacedUnsupportedChars: ctx.stats.replaced,
  };
}
