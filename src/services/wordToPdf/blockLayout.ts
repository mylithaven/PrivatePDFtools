import type { RGB } from 'pdf-lib';
import { computeScaledImageSize } from './images';
import { renderTable } from './tables';
import { drawWrappedLines, wrapInlines } from './textLayout';
import type { BlockNode, PdfFlowState, WrappedLine } from './types';

export function addNewPage(state: PdfFlowState): void {
  state.page = state.pdfDoc.addPage([state.pageWidth, state.pageHeight]);
  state.cursorY = state.pageHeight - state.margin;
}

export function ensureSpace(state: PdfFlowState, neededHeight: number): void {
  if (
    state.cursorY - neededHeight < state.margin &&
    state.cursorY < state.pageHeight - state.margin - 2
  ) {
    addNewPage(state);
  }
}

function renderImageBlock(state: PdfFlowState, src: string, x: number, maxWidth: number): void {
  const img = state.embeddedImages.get(src);
  if (!img) return;
  const sz = computeScaledImageSize(img, maxWidth, state.contentHeight * 0.85);
  ensureSpace(state, sz.height);
  const drawX = x + Math.max(0, (maxWidth - sz.width) / 2);
  state.page.drawImage(img, {
    x: drawX,
    y: state.cursorY - sz.height,
    width: sz.width,
    height: sz.height,
  });
  state.stats.images += 1;
  state.cursorY -= sz.height + state.baseFontSize * 0.7;
}

function renderParagraphLines(
  state: PdfFlowState,
  lines: WrappedLine[],
  x: number,
  lineSpacing: number,
  options?: { isQuote?: boolean; isPre?: boolean; trailingGap?: number; color?: RGB }
): void {
  for (const line of lines) {
    const lineHeight = line.maxSize * lineSpacing;
    if (
      state.cursorY - lineHeight < state.margin &&
      state.cursorY < state.pageHeight - state.margin - 2
    ) {
      addNewPage(state);
    }
    if (options?.isPre) {
      state.page.drawRectangle({
        x: x - 4,
        y: state.cursorY - lineHeight,
        width: Math.max(40, state.contentWidth - (x - state.margin) + 8),
        height: lineHeight,
        color: state.rgb(0.955, 0.96, 0.97),
      });
    }
    if (options?.isQuote) {
      state.page.drawLine({
        start: { x: x - 10, y: state.cursorY },
        end: { x: x - 10, y: state.cursorY - lineHeight },
        thickness: 2,
        color: state.rgb(0.75, 0.78, 0.82),
      });
    }
    state.cursorY = drawWrappedLines(
      state.page,
      [line],
      x,
      state.cursorY,
      lineSpacing,
      state.rgb,
      options?.color
    );
  }
  if (options?.trailingGap) {
    state.cursorY -= options.trailingGap;
  }
}

export function renderBlock(
  state: PdfFlowState,
  block: BlockNode,
  x: number,
  width: number
): void {
  switch (block.kind) {
    case 'heading': {
      state.stats.headings += 1;
      const topGap = block.level === 1 ? state.baseFontSize * 0.6 : state.baseFontSize * 0.95;
      if (state.cursorY < state.pageHeight - state.margin - 4) {
        state.cursorY -= topGap;
      }
      const lines = wrapInlines(
        block.inlines,
        width,
        state.baseFontSize,
        state.fonts,
        state.stats
      );
      const estHeight =
        lines.reduce((sum, l) => sum + l.maxSize * 1.25, 0) + state.baseFontSize * 1.6;
      ensureSpace(state, Math.min(estHeight, state.contentHeight * 0.5));
      renderParagraphLines(state, lines, x, 1.25, {
        trailingGap: state.baseFontSize * (block.level <= 2 ? 0.5 : 0.35),
        color: state.rgb(0.08, 0.09, 0.11),
      });
      if (block.level === 1 || block.level === 2) {
        state.page.drawLine({
          start: { x, y: state.cursorY + state.baseFontSize * 0.25 },
          end: { x: x + width, y: state.cursorY + state.baseFontSize * 0.25 },
          thickness: block.level === 1 ? 0.9 : 0.5,
          color: state.rgb(0.84, 0.86, 0.89),
        });
        state.cursorY -= state.baseFontSize * 0.3;
      }
      break;
    }
    case 'paragraph': {
      state.stats.paragraphs += 1;
      const indent = block.isQuote ? 16 : 0;
      const availW = Math.max(40, width - indent);
      const textLines = wrapInlines(
        block.inlines,
        availW,
        state.baseFontSize,
        state.fonts,
        state.stats
      );
      const hasText = textLines.some((l) => l.segments.length > 0);
      if (hasText) {
        renderParagraphLines(state, textLines, x + indent, block.isPre ? 1.32 : 1.4, {
          isQuote: block.isQuote,
          isPre: block.isPre,
          trailingGap: state.baseFontSize * 0.55,
          color: block.isQuote
            ? state.rgb(0.28, 0.3, 0.34)
            : state.rgb(0.11, 0.11, 0.12),
        });
      }
      for (const node of block.inlines) {
        if (node.kind === 'image') {
          renderImageBlock(state, node.src, x + indent, availW);
        }
      }
      break;
    }
    case 'image': {
      renderImageBlock(state, block.src, x, width);
      break;
    }
    case 'list': {
      state.stats.lists += 1;
      const markerColWidth = block.ordered ? 22 : 14;
      const itemIndent = 16;
      block.items.forEach((item, idx) => {
        const marker = block.ordered ? `${block.start + idx}.` : '-';
        ensureSpace(state, state.baseFontSize * 1.4);
        const markerSize = Math.max(8, state.baseFontSize * 0.95);
        const markerX = x + itemIndent - 8;
        state.page.drawText(marker, {
          x: markerX,
          y: state.cursorY - markerSize * 0.85,
          size: markerSize,
          font: state.fonts.regular,
          color: state.rgb(0.25, 0.26, 0.3),
        });
        const innerX = x + itemIndent + markerColWidth - 8;
        const innerW = Math.max(40, width - (innerX - x));
        for (const sub of item.blocks) {
          renderBlock(state, sub, innerX, innerW);
        }
      });
      state.cursorY -= state.baseFontSize * 0.25;
      break;
    }
    case 'table': {
      state.stats.tables += 1;
      state.cursorY -= state.baseFontSize * 0.25;
      renderTable(block, x, width, state, () => addNewPage(state));
      break;
    }
    case 'hr': {
      ensureSpace(state, 14);
      state.cursorY -= 6;
      state.page.drawLine({
        start: { x, y: state.cursorY },
        end: { x: x + width, y: state.cursorY },
        thickness: 0.75,
        color: state.rgb(0.8, 0.82, 0.86),
      });
      state.cursorY -= 10;
      break;
    }
  }
}
