import type { PDFPage } from 'pdf-lib';
import { computeScaledImageSize } from './images';
import { drawWrappedLines, wrapInlines } from './textLayout';
import type {
  BlockNode,
  InlineImage,
  PdfFlowState,
  TableCellNode,
  TableRowNode,
} from './types';

export function measureTableColumnWidths(rows: TableRowNode[], totalWidth: number): number[] {
  let maxCols = 1;
  for (const row of rows) {
    const spanSum = row.cells.reduce((sum, cell) => sum + cell.colSpan, 0);
    if (spanSum > maxCols) maxCols = spanSum;
  }

  const weights = new Array<number>(maxCols).fill(8);
  const extractLength = (blocks: BlockNode[]): number => {
    let total = 0;
    for (const block of blocks) {
      if (block.kind === 'paragraph' || block.kind === 'heading') {
        for (const n of block.inlines) {
          if (n.kind === 'text') total += n.text.length;
          else if (n.kind === 'image') total += 18;
        }
      } else if (block.kind === 'list') {
        for (const item of block.items) total += extractLength(item.blocks);
      } else if (block.kind === 'image') {
        total += 18;
      }
    }
    return total;
  };

  for (const row of rows) {
    let colIdx = 0;
    for (const cell of row.cells) {
      const len = Math.max(4, Math.min(80, extractLength(cell.blocks)));
      const perCol = len / cell.colSpan;
      for (let s = 0; s < cell.colSpan && colIdx + s < maxCols; s++) {
        weights[colIdx + s] = Math.max(weights[colIdx + s], Math.sqrt(perCol) * 6);
      }
      colIdx += cell.colSpan;
    }
  }

  const weightSum = weights.reduce((a, b) => a + b, 0) || 1;
  const minColWidth = Math.min(48, totalWidth / maxCols);
  const widths = weights.map((w) => Math.max(minColWidth, (w / weightSum) * totalWidth));
  const currentSum = widths.reduce((a, b) => a + b, 0) || 1;
  return widths.map((w) => (w / currentSum) * totalWidth);
}

function measureCellHeight(
  cell: TableCellNode,
  innerWidth: number,
  padY: number,
  state: PdfFlowState
): number {
  let height = padY * 2;
  const cellLineSpacing = 1.28;

  const measureBlocks = (list: BlockNode[], width: number): number => {
    let total = 0;
    for (let i = 0; i < list.length; i++) {
      const b = list[i];
      if (b.kind === 'paragraph' || b.kind === 'heading') {
        const effectiveInlines = cell.isHeader
          ? b.inlines.map((n) =>
              n.kind === 'text' ? { ...n, style: { ...n.style, bold: true } } : n
            )
          : b.inlines;
        const lines = wrapInlines(
          effectiveInlines,
          Math.max(20, width),
          state.baseFontSize,
          state.fonts,
          state.stats
        );
        total += lines.reduce((sum, l) => sum + l.maxSize * cellLineSpacing, 0);
        const inlineImgs = effectiveInlines.filter((n): n is InlineImage => n.kind === 'image');
        for (const im of inlineImgs) {
          const img = state.embeddedImages.get(im.src);
          if (img) {
            total +=
              computeScaledImageSize(img, Math.max(20, width), state.contentHeight * 0.4).height +
              4;
          }
        }
      } else if (b.kind === 'image') {
        const img = state.embeddedImages.get(b.src);
        if (img) {
          total += computeScaledImageSize(img, Math.max(20, width), state.contentHeight * 0.4)
            .height;
        }
      } else if (b.kind === 'list') {
        for (const item of b.items) {
          total += measureBlocks(item.blocks, Math.max(20, width - 12));
        }
      } else if (b.kind === 'table') {
        total += b.rows.length * (state.baseFontSize * 1.6);
      }
      if (i < list.length - 1) total += 3;
    }
    return total;
  };

  height += measureBlocks(cell.blocks, innerWidth);
  return Math.max(state.baseFontSize * 1.6 + padY * 2, height);
}

function drawCellContents(
  targetPage: PDFPage,
  cell: TableCellNode,
  x: number,
  topY: number,
  innerWidth: number,
  state: PdfFlowState
): void {
  let yCursor = topY;
  const cellLineSpacing = 1.28;

  const drawList = (list: BlockNode[], xPos: number, width: number) => {
    for (let i = 0; i < list.length; i++) {
      const b = list[i];
      if (b.kind === 'paragraph' || b.kind === 'heading') {
        const effectiveInlines = cell.isHeader
          ? b.inlines.map((n) =>
              n.kind === 'text' ? { ...n, style: { ...n.style, bold: true } } : n
            )
          : b.inlines;
        const lines = wrapInlines(
          effectiveInlines,
          Math.max(20, width),
          state.baseFontSize,
          state.fonts,
          state.stats
        );
        if (lines.length > 0 && lines.some((l) => l.segments.length > 0)) {
          yCursor = drawWrappedLines(targetPage, lines, xPos, yCursor, cellLineSpacing, state.rgb);
        }
        for (const im of effectiveInlines) {
          if (im.kind === 'image') {
            const img = state.embeddedImages.get(im.src);
            if (img) {
              const sz = computeScaledImageSize(
                img,
                Math.max(20, width),
                state.contentHeight * 0.4
              );
              targetPage.drawImage(img, {
                x: xPos,
                y: yCursor - sz.height,
                width: sz.width,
                height: sz.height,
              });
              state.stats.images += 1;
              yCursor -= sz.height + 4;
            }
          }
        }
      } else if (b.kind === 'image') {
        const img = state.embeddedImages.get(b.src);
        if (img) {
          const sz = computeScaledImageSize(img, Math.max(20, width), state.contentHeight * 0.4);
          targetPage.drawImage(img, {
            x: xPos,
            y: yCursor - sz.height,
            width: sz.width,
            height: sz.height,
          });
          state.stats.images += 1;
          yCursor -= sz.height;
        }
      } else if (b.kind === 'list') {
        b.items.forEach((item, idx) => {
          const marker = b.ordered ? `${b.start + idx}.` : '-';
          targetPage.drawText(marker, {
            x: xPos,
            y: yCursor - state.baseFontSize * 0.85,
            size: Math.max(8, state.baseFontSize * 0.9),
            font: state.fonts.regular,
            color: state.rgb(0.25, 0.25, 0.28),
          });
          drawList(item.blocks, xPos + 12, Math.max(20, width - 12));
        });
      }
      if (i < list.length - 1) yCursor -= 3;
    }
  };

  drawList(cell.blocks, x, innerWidth);
}

export function renderTable(
  table: Extract<BlockNode, { kind: 'table' }>,
  x: number,
  width: number,
  state: PdfFlowState,
  onAddNewPage: () => void
): void {
  const colWidths = measureTableColumnWidths(table.rows, width);
  const padX = 6;
  const padY = 5;
  const headerRows = table.rows.filter((r) => r.isHeaderRow);

  const drawRow = (row: TableRowNode) => {
    const cellRects: Array<{ cell: TableCellNode; cellX: number; cellW: number }> = [];
    let colIdx = 0;
    let offsetX = x;
    for (const cell of row.cells) {
      let cellW = 0;
      for (let s = 0; s < cell.colSpan && colIdx + s < colWidths.length; s++) {
        cellW += colWidths[colIdx + s];
      }
      if (cellW <= 0) cellW = width / Math.max(1, row.cells.length);
      cellRects.push({ cell, cellX: offsetX, cellW });
      offsetX += cellW;
      colIdx += cell.colSpan;
    }

    const rowHeight = cellRects.reduce(
      (maxH, item) =>
        Math.max(maxH, measureCellHeight(item.cell, item.cellW - padX * 2, padY, state)),
      state.baseFontSize * 1.6 + padY * 2
    );

    const wrappedAcrossPage =
      state.cursorY - rowHeight < state.margin &&
      state.cursorY < state.pageHeight - state.margin - 2;
    if (wrappedAcrossPage) {
      onAddNewPage();
      if (!row.isHeaderRow && headerRows.length > 0 && rowHeight < state.contentHeight * 0.8) {
        for (const hr of headerRows) {
          drawRow(hr);
        }
      }
    }

    for (const item of cellRects) {
      state.page.drawRectangle({
        x: item.cellX,
        y: state.cursorY - rowHeight,
        width: item.cellW,
        height: rowHeight,
        color: item.cell.isHeader ? state.rgb(0.94, 0.955, 0.975) : undefined,
        borderColor: state.rgb(0.78, 0.8, 0.84),
        borderWidth: 0.5,
      });
      drawCellContents(
        state.page,
        item.cell,
        item.cellX + padX,
        state.cursorY - padY,
        item.cellW - padX * 2,
        state
      );
    }

    state.cursorY -= rowHeight;
  };

  for (const row of table.rows) {
    drawRow(row);
  }
  state.cursorY -= state.baseFontSize * 0.8;
}
