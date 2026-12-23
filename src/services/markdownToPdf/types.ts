import type { PDFDocument, PDFFont, PDFPage, RGB } from 'pdf-lib';
import type { PdfOutputFile } from '../pdfService';

export type MdInline =
  | { type: 'text'; text: string }
  | { type: 'bold'; children: MdInline[] }
  | { type: 'italic'; children: MdInline[] }
  | { type: 'boldItalic'; children: MdInline[] }
  | { type: 'code'; text: string }
  | { type: 'link'; text: string; url: string };

export interface MdListItem {
  depth: number;
  inlines: MdInline[];
}

export type MdBlock =
  | { type: 'heading'; level: 1 | 2 | 3 | 4 | 5 | 6; inlines: MdInline[] }
  | { type: 'paragraph'; inlines: MdInline[] }
  | { type: 'list'; ordered: boolean; items: MdListItem[] }
  | { type: 'codeBlock'; language: string; code: string }
  | { type: 'blockquote'; inlines: MdInline[] }
  | { type: 'hr' };

export type MarkdownPageSize = 'a4' | 'letter';
export type MarkdownMarginPreset = 'narrow' | 'normal' | 'wide';

export interface MarkdownToPdfOptions {
  pageSize: MarkdownPageSize;
  marginPreset: MarkdownMarginPreset;
  fontSize: number;
  pageNumbers: boolean;
  outputFilename?: string;
}

export interface MarkdownToPdfResult extends PdfOutputFile {
  replacedUnsupportedChars: number;
}

export type FontVariant = 'regular' | 'bold' | 'italic' | 'boldItalic' | 'code';

export interface FontSet {
  regular: PDFFont;
  bold: PDFFont;
  italic: PDFFont;
  boldItalic: PDFFont;
  code: PDFFont;
}

export interface StyledToken {
  text: string;
  variant: FontVariant;
  url?: string;
}

export interface PlacedSegment {
  text: string;
  variant: FontVariant;
  width: number;
  url?: string;
}

export interface WrappedLine {
  segments: PlacedSegment[];
  width: number;
}

export interface MarkdownColors {
  textColor: RGB;
  mutedColor: RGB;
  linkColor: RGB;
  codeBg: RGB;
  codeBorder: RGB;
  ruleColor: RGB;
  quoteBarColor: RGB;
}

export interface PdfFlowContext {
  doc: PDFDocument;
  pages: PDFPage[];
  page: PDFPage;
  cursorY: number;
  pageW: number;
  pageH: number;
  margin: number;
  contentW: number;
  bottomLimit: number;
  baseFontSize: number;
  fonts: FontSet;
  colors: MarkdownColors;
  stats: { replaced: number };
  PDFName: typeof import('pdf-lib').PDFName;
  PDFString: typeof import('pdf-lib').PDFString;
}

export const PAGE_DIMENSIONS: Record<MarkdownPageSize, [number, number]> = {
  a4: [595.28, 841.89],
  letter: [612, 792],
};

export const MARGIN_POINTS: Record<MarkdownMarginPreset, number> = {
  narrow: 36,
  normal: 54,
  wide: 72,
};
