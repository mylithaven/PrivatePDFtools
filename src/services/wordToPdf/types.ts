import type { PDFDocument, PDFFont, PDFImage, PDFPage, RGB } from 'pdf-lib';
import type { PdfOutputFile } from '../pdfService';

export type WordToPdfPageSize = 'a4' | 'letter';

export interface WordToPdfOptions {
  pageSize?: WordToPdfPageSize;
  marginPt?: number;
  baseFontSize?: number;
  outputFilename?: string;
}

export interface WordToPdfStats {
  headings: number;
  paragraphs: number;
  lists: number;
  tables: number;
  images: number;
  skippedImages: number;
  replacedCharacters: number;
}

export interface WordToPdfResult extends PdfOutputFile {
  stats: WordToPdfStats;
  warnings: string[];
}

export interface ExtractedImage {
  bytes: Uint8Array;
  contentType: string;
}

export interface TextStyle {
  bold: boolean;
  italic: boolean;
  underline: boolean;
  strike: boolean;
  code: boolean;
  link: boolean;
  size: number;
}

export interface InlineRun {
  kind: 'text';
  text: string;
  style: TextStyle;
}

export interface InlineBreak {
  kind: 'break';
}

export interface InlineImage {
  kind: 'image';
  src: string;
}

export type InlineNode = InlineRun | InlineBreak | InlineImage;

export type BlockNode =
  | { kind: 'heading'; level: 1 | 2 | 3 | 4 | 5 | 6; inlines: InlineNode[] }
  | { kind: 'paragraph'; inlines: InlineNode[]; isQuote?: boolean; isPre?: boolean }
  | { kind: 'list'; ordered: boolean; start: number; items: ListItemNode[]; depth: number }
  | { kind: 'table'; rows: TableRowNode[]; hasHeader: boolean }
  | { kind: 'image'; src: string }
  | { kind: 'hr' };

export interface ListItemNode {
  blocks: BlockNode[];
}

export interface TableCellNode {
  blocks: BlockNode[];
  isHeader: boolean;
  colSpan: number;
}

export interface TableRowNode {
  cells: TableCellNode[];
  isHeaderRow: boolean;
}

export interface FontSet {
  regular: PDFFont;
  bold: PDFFont;
  italic: PDFFont;
  boldItalic: PDFFont;
  mono: PDFFont;
}

export interface WrappedSegment {
  text: string;
  font: PDFFont;
  style: TextStyle;
  width: number;
}

export interface WrappedLine {
  segments: WrappedSegment[];
  width: number;
  maxSize: number;
}

export type PdfRgbFn = (red: number, green: number, blue: number) => RGB;

export interface PdfFlowState {
  pdfDoc: PDFDocument;
  page: PDFPage;
  cursorY: number;
  pageWidth: number;
  pageHeight: number;
  margin: number;
  contentWidth: number;
  contentHeight: number;
  baseFontSize: number;
  fonts: FontSet;
  stats: WordToPdfStats;
  embeddedImages: Map<string, PDFImage>;
  rgb: PdfRgbFn;
}

export const PAGE_DIMENSIONS: Record<WordToPdfPageSize, [number, number]> = {
  a4: [595.28, 841.89],
  letter: [612, 792],
};

export const HEADING_SCALES: Record<1 | 2 | 3 | 4 | 5 | 6, number> = {
  1: 1.85,
  2: 1.5,
  3: 1.25,
  4: 1.12,
  5: 1.04,
  6: 0.96,
};

export const IMAGE_TOKEN_PREFIX = 'docx-img://';

export function defaultStyle(size: number, overrides: Partial<TextStyle> = {}): TextStyle {
  return {
    bold: false,
    italic: false,
    underline: false,
    strike: false,
    code: false,
    link: false,
    size,
    ...overrides,
  };
}
