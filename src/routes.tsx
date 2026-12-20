import { lazy, useCallback, useEffect, useState, type ComponentType, type LazyExoticComponent } from 'react';
import type { NavItemId } from './components/Navbar';

export interface ToolRouteProps {
  onBack: () => void;
}

export interface ToolRoute {
  path: string;
  category: 'pdf' | 'image';
  title: string;
  description: string;
  component: LazyExoticComponent<ComponentType<ToolRouteProps>>;
}

// Register lazy-loaded tool pages here as each tool is added.
export const TOOL_ROUTES: ToolRoute[] = [
  {
    path: '/pdf/merge',
    category: 'pdf',
    title: 'Merge PDF',
    description: 'Combine multiple PDFs into one file and reorder pages.',
    component: lazy(() => import('./features/pdf/MergePdfTool')),
  },
  {
    path: '/pdf/split',
    category: 'pdf',
    title: 'Split PDF',
    description: 'Split by page ranges or save every page as its own file.',
    component: lazy(() => import('./features/pdf/SplitPdfTool')),
  },
  {
    path: '/pdf/extract',
    category: 'pdf',
    title: 'Extract Pages',
    description: 'Pick pages by thumbnail to save as a new PDF or ZIP.',
    component: lazy(() => import('./features/pdf/ExtractPagesTool')),
  },
  {
    path: '/pdf/editor',
    category: 'pdf',
    title: 'Page Editor',
    description: 'Delete, duplicate, rotate, reorder, and reverse pages.',
    component: lazy(() => import('./features/pdf/PageEditorTool')),
  },
  {
    path: '/pdf/page-tools',
    category: 'pdf',
    title: 'Page Tools',
    description: 'Insert blank pages and resize pages to A4 or Letter.',
    component: lazy(() => import('./features/pdf/PageToolsTool')),
  },
  {
    path: '/pdf/images-to-pdf',
    category: 'pdf',
    title: 'Images to PDF',
    description: 'Combine multiple images into a single PDF document.',
    component: lazy(() => import('./features/pdf/ImagesToPdfTool')),
  },
  {
    path: '/pdf/to-images',
    category: 'pdf',
    title: 'PDF to Images',
    description: 'Export PDF pages as JPG, PNG, or WebP with selectable DPI.',
    component: lazy(() => import('./features/pdf/PdfToImagesTool')),
  },
  {
    path: '/pdf/metadata',
    category: 'pdf',
    title: 'PDF Metadata',
    description: 'View and clear standard document info fields from a PDF.',
    component: lazy(() => import('./features/pdf/PdfMetadataTool')),
  },
  {
    path: '/pdf/watermark',
    category: 'pdf',
    title: 'Watermark & Page Numbers',
    description: 'Add text watermarks and page numbers to selected pages.',
    component: lazy(() => import('./features/pdf/WatermarkPageNumbersTool')),
  },
  {
    path: '/pdf/text-to-pdf',
    category: 'pdf',
    title: 'Text to PDF',
    description: 'Turn pasted text or a .txt file into a paginated PDF.',
    component: lazy(() => import('./features/pdf/TextToPdfTool')),
  },
  {
    path: '/pdf/to-text',
    category: 'pdf',
    title: 'PDF to Text',
    description: 'Extract selectable text from a PDF to copy or download as .txt.',
    component: lazy(() => import('./features/pdf/PdfToTextTool')),
  },
  {
    path: '/pdf/compress',
    category: 'pdf',
    title: 'Compress PDF',
    description: 'Re-render pages as JPEG at chosen DPI and quality to reduce size.',
    component: lazy(() => import('./features/pdf/CompressPdfTool')),
  },
  {
    path: '/pdf/ocr',
    category: 'pdf',
    title: 'Scanned PDF to Text',
    description: 'Run local OCR page by page on scanned PDFs (English).',
    component: lazy(() => import('./features/pdf/ScannedPdfToTextTool')),
  },
  {
    path: '/image/compress',
    category: 'image',
    title: 'Image Compress',
    description: 'Reduce image file size with quality slider or target size.',
    component: lazy(() => import('./features/image/ImageCompressTool')),
  },
  {
    path: '/image/resize',
    category: 'image',
    title: 'Image Resize',
    description: 'Resize by pixels, percentage, or common presets.',
    component: lazy(() => import('./features/image/ImageResizeTool')),
  },
  {
    path: '/image/convert',
    category: 'image',
    title: 'Image Convert',
    description: 'Convert between JPG, PNG, WebP, and BMP formats.',
    component: lazy(() => import('./features/image/ImageConvertTool')),
  },
  {
    path: '/image/editor',
    category: 'image',
    title: 'Image Editor',
    description: 'Crop, rotate, flip, and adjust brightness, contrast, or grayscale.',
    component: lazy(() => import('./features/image/ImageEditorTool')),
  },
  {
    path: '/image/metadata',
    category: 'image',
    title: 'Image Metadata',
    description: 'Inspect EXIF/GPS tags and strip metadata via canvas re-encode.',
    component: lazy(() => import('./features/image/ImageMetadataTool')),
  },
  {
    path: '/image/ocr',
    category: 'image',
    title: 'Image OCR',
    description: 'Extract English text from images locally with Tesseract.js.',
    component: lazy(() => import('./features/image/ImageOcrTool')),
  },
];

export const PdfToolsPageLazy = lazy(() => import('./features/pdf/PdfToolsPage'));
export const ImageToolsPageLazy = lazy(() => import('./features/image/ImageToolsPage'));

export function normalizeHashPath(hash: string): string {
  const raw = hash.replace(/^#/, '').trim();
  if (!raw || raw === '/') return '/';
  const withLeadingSlash = raw.startsWith('/') ? raw : `/${raw}`;
  return withLeadingSlash.replace(/\/+$/, '') || '/';
}

export function getNavItemForPath(path: string): NavItemId {
  if (path === '/pdf' || path.startsWith('/pdf/')) return 'pdf';
  if (path === '/image' || path.startsWith('/image/')) return 'image';
  if (path === '/privacy') return 'privacy';
  return 'home';
}

export function getPathForNavItem(item: NavItemId): string {
  switch (item) {
    case 'pdf':
      return '/pdf';
    case 'image':
      return '/image';
    case 'privacy':
      return '/privacy';
    case 'home':
    default:
      return '/';
  }
}

export function findToolRoute(path: string): ToolRoute | undefined {
  return TOOL_ROUTES.find((route) => route.path === path);
}

export function useHashRoute() {
  const [path, setPath] = useState<string>(() =>
    normalizeHashPath(typeof window !== 'undefined' ? window.location.hash : '')
  );

  useEffect(() => {
    const handleHashChange = () => {
      setPath(normalizeHashPath(window.location.hash));
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const navigate = useCallback((nextPath: string) => {
    const normalized = normalizeHashPath(nextPath);
    if (window.location.hash !== `#${normalized}`) {
      window.location.hash = `#${normalized}`;
    } else {
      setPath(normalized);
    }
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, []);

  return { path, navigate };
}
