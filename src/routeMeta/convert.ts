import type { ToolRouteMeta } from './types';

export const CONVERT_TOOL_META: ToolRouteMeta[] = [
  {
    path: '/convert/pdf-to-word',
    category: 'pdf',
    group: 'From PDF',
    title: 'PDF to Word',
    description: 'Save text from a PDF as a .docx file. Text only; layout and images are not preserved.',
    keywords: ['pdf to docx', 'pdf to word', 'export word', 'convert pdf to doc', 'editable text'],
    seoTitle: 'PDF to Word (.docx) Online - Free, No Upload | Private Toolkit',
    seoDescription:
      'Extract selectable text from a PDF and save it as a .docx Word document locally in your browser using pdf.js and docx. Text only; no uploads.',
    staticDescription:
      'Extract selectable text from a PDF directly in your browser and download it as a .docx Word file. Text only; layout and images are not preserved. Scanned PDFs have no text layer.',
  },
  {
    path: '/convert/word-to-pdf',
    category: 'pdf',
    group: 'To PDF',
    title: 'Word to PDF',
    description: 'Turn a .docx Word document into a PDF. Basic conversion; complex layouts may differ.',
    keywords: ['docx to pdf', 'word to pdf', 'doc to pdf', 'microsoft word', 'convert docx', 'document to pdf'],
    seoTitle: 'Word to PDF (.docx) Online - Free, No Upload | Private Toolkit',
    seoDescription:
      'Convert .docx Word files to PDF locally in your browser using mammoth.js and pdf-lib. Supports headings, paragraphs, lists, tables, and images with no uploads.',
    staticDescription:
      'Convert .docx Word documents into PDF files directly in your browser with support for headings, paragraphs, lists, tables, and embedded images. Basic conversion; complex layouts may differ.',
  },
  {
    path: '/convert/markdown-to-pdf',
    category: 'pdf',
    group: 'To PDF',
    title: 'Markdown to PDF',
    description: 'Paste Markdown or upload a .md file, preview it live, and export a PDF. Basic layout.',
    keywords: ['markdown to pdf', 'md to pdf', 'convert markdown', 'readme to pdf', 'notes to pdf', 'pdf-lib'],
    seoTitle: 'Markdown (.md) to PDF Online - Free, No Upload | Private Toolkit',
    seoDescription:
      'Paste Markdown or upload a .md file with live preview and export a clean PDF locally using pdf-lib. Basic layout supporting headings, bold/italic, lists, code blocks, and links.',
    staticDescription:
      'Paste Markdown or upload a .md file, check the live preview, and export a clean A4 or Letter PDF right in your browser with pdf-lib. Basic layout supporting headings, bold/italic, lists, code blocks, and clickable links.',
  },
];
