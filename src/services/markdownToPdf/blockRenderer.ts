import {
  addNewPage,
  drawWrappedLines,
  ensureSpace,
  flattenInlinesToTokens,
  wrapCodeLine,
  wrapStyledTokens,
} from './textLayout';
import type { MdBlock, PdfFlowContext } from './types';

export function renderMarkdownBlock(
  ctx: PdfFlowContext,
  block: MdBlock,
  blockIndex: number
): void {
  const { pageW, margin, contentW, baseFontSize, fonts, colors, stats } = ctx;

  if (block.type === 'heading') {
    const scales: Record<number, number> = {
      1: 2.0,
      2: 1.55,
      3: 1.3,
      4: 1.15,
      5: 1.05,
      6: 1.0,
    };
    const hSize = Math.round(baseFontSize * scales[block.level] * 10) / 10;
    const lineHeight = hSize * 1.28;
    const spaceBefore = blockIndex === 0 ? 0 : block.level <= 2 ? 14 : 10;
    const spaceAfter = block.level === 1 ? 8 : 5;

    const tokens = flattenInlinesToTokens(block.inlines, true, false);
    const lines = wrapStyledTokens(tokens, hSize, contentW, fonts, stats);

    ensureSpace(ctx, spaceBefore + lineHeight * Math.min(lines.length, 2));
    ctx.cursorY -= spaceBefore;
    drawWrappedLines(ctx, lines, margin, hSize, lineHeight);
    if (block.level === 1) {
      ctx.cursorY -= 2;
      ctx.page.drawLine({
        start: { x: margin, y: ctx.cursorY },
        end: { x: pageW - margin, y: ctx.cursorY },
        thickness: 0.75,
        color: colors.ruleColor,
      });
      ctx.cursorY -= 4;
    }
    ctx.cursorY -= spaceAfter;
    return;
  }

  if (block.type === 'paragraph') {
    const lineHeight = baseFontSize * 1.48;
    const tokens = flattenInlinesToTokens(block.inlines, false, false);
    const lines = wrapStyledTokens(tokens, baseFontSize, contentW, fonts, stats);
    drawWrappedLines(ctx, lines, margin, baseFontSize, lineHeight);
    ctx.cursorY -= 7;
    return;
  }

  if (block.type === 'blockquote') {
    const lineHeight = baseFontSize * 1.45;
    const indent = 14;
    const tokens = flattenInlinesToTokens(block.inlines, false, true);
    const lines = wrapStyledTokens(tokens, baseFontSize, contentW - indent, fonts, stats);
    const blockH = lines.length * lineHeight;
    ensureSpace(ctx, Math.min(blockH, lineHeight * 2));

    const topY = ctx.cursorY;
    for (const line of lines) {
      if (ctx.cursorY - lineHeight < ctx.bottomLimit) {
        addNewPage(ctx);
      }
      const barTop = ctx.cursorY;
      drawWrappedLines(ctx, [line], margin + indent, baseFontSize, lineHeight, colors.mutedColor);
      ctx.page.drawLine({
        start: { x: margin + 3, y: barTop - 1 },
        end: { x: margin + 3, y: ctx.cursorY + 2 },
        thickness: 2,
        color: colors.quoteBarColor,
      });
    }
    if (topY > ctx.cursorY) {
      ctx.cursorY -= 7;
    }
    return;
  }

  if (block.type === 'list') {
    const lineHeight = baseFontSize * 1.44;
    for (let idx = 0; idx < block.items.length; idx += 1) {
      const item = block.items[idx];
      const indentX = margin + item.depth * 16;
      const marker = block.ordered ? `${idx + 1}.` : '-';
      const markerW = Math.max(
        12,
        fonts.regular.widthOfTextAtSize(`${marker} `, baseFontSize) + 2
      );
      const tokens = flattenInlinesToTokens(item.inlines, false, false);
      const lines = wrapStyledTokens(
        tokens,
        baseFontSize,
        Math.max(40, contentW - item.depth * 16 - markerW),
        fonts,
        stats
      );

      ensureSpace(ctx, lineHeight);
      ctx.page.drawText(marker, {
        x: indentX + 2,
        y: ctx.cursorY - baseFontSize,
        size: baseFontSize,
        font: fonts.regular,
        color: colors.mutedColor,
      });
      drawWrappedLines(ctx, lines, indentX + markerW, baseFontSize, lineHeight);
      ctx.cursorY -= 2;
    }
    ctx.cursorY -= 6;
    return;
  }

  if (block.type === 'codeBlock') {
    const codeFontSize = Math.max(8, baseFontSize - 1.5);
    const codeLineH = codeFontSize * 1.42;
    const padX = 10;
    const padY = 8;
    const rawLines = block.code.split('\n');
    const wrapped: string[] = [];
    for (const rl of rawLines) {
      wrapped.push(...wrapCodeLine(rl, codeFontSize, contentW - padX * 2, fonts, stats));
    }

    let lineIdx = 0;
    while (lineIdx < wrapped.length) {
      const availableH = ctx.cursorY - ctx.bottomLimit - padY * 2;
      if (availableH < codeLineH) {
        addNewPage(ctx);
        continue;
      }
      const maxLinesHere = Math.max(1, Math.floor(availableH / codeLineH));
      const chunk = wrapped.slice(lineIdx, lineIdx + maxLinesHere);
      const boxH = chunk.length * codeLineH + padY * 2;

      ctx.page.drawRectangle({
        x: margin,
        y: ctx.cursorY - boxH,
        width: contentW,
        height: boxH,
        color: colors.codeBg,
        borderColor: colors.codeBorder,
        borderWidth: 0.75,
      });

      let ty = ctx.cursorY - padY - codeFontSize;
      for (const cl of chunk) {
        ctx.page.drawText(cl, {
          x: margin + padX,
          y: ty,
          size: codeFontSize,
          font: fonts.code,
          color: colors.textColor,
        });
        ty -= codeLineH;
      }

      ctx.cursorY -= boxH + 8;
      lineIdx += chunk.length;
    }
    return;
  }

  if (block.type === 'hr') {
    ensureSpace(ctx, 16);
    ctx.cursorY -= 6;
    ctx.page.drawLine({
      start: { x: margin, y: ctx.cursorY },
      end: { x: pageW - margin, y: ctx.cursorY },
      thickness: 0.75,
      color: colors.ruleColor,
    });
    ctx.cursorY -= 10;
  }
}

export function drawMarkdownPageNumbers(ctx: PdfFlowContext): void {
  const total = ctx.pages.length;
  for (let p = 0; p < total; p += 1) {
    const label = `Page ${p + 1} of ${total}`;
    const labelSize = 9;
    const w = ctx.fonts.regular.widthOfTextAtSize(label, labelSize);
    ctx.pages[p].drawText(label, {
      x: (ctx.pageW - w) / 2,
      y: Math.max(18, ctx.margin - 26),
      size: labelSize,
      font: ctx.fonts.regular,
      color: ctx.colors.mutedColor,
    });
  }
}
