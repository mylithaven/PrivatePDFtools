import type { FileKind, FileSubtype } from '../lib/fileKinds';

export const SITE_URL = 'https://privatepdfs.ai.studio';

export type ToolInputMode = 'single' | 'multiple' | 'two' | 'text';
export type ToolLayoutMode = 'single' | 'wide' | 'workspace' | 'split';

export interface StaticPageSeoMeta {
  path: '/' | '/smartdrop' | '/pdf' | '/convert' | '/image' | '/qr' | '/utilities' | '/developer' | '/private' | '/guides' | '/privacy' | '/about';
  heading: string;
  seoTitle: string;
  seoDescription: string;
  staticDescription: string;
}

export type ToolGroup =
  | 'Organize'
  | 'Edit'
  | 'Secure'
  | 'Optimize'
  | 'To PDF'
  | 'From PDF'
  | 'Compress & Resize'
  | 'Convert'
  | 'Privacy'
  | 'QR Tools'
  | 'Utilities'
  | 'Developer Tools'
  | 'Privacy Tools';

export const PDF_GROUPS: readonly ToolGroup[] = ['Organize', 'Edit', 'Secure', 'Optimize'];
export const CONVERT_GROUPS: readonly ToolGroup[] = ['To PDF', 'From PDF'];
export const IMAGE_GROUPS: readonly ToolGroup[] = ['Compress & Resize', 'Convert', 'Edit', 'Privacy'];
export const QR_GROUPS: readonly ToolGroup[] = ['QR Tools'];
export const UTILITY_GROUPS: readonly ToolGroup[] = ['Utilities'];
export const DEVELOPER_GROUPS: readonly ToolGroup[] = ['Developer Tools'];
export const PRIVACY_TOOL_GROUPS: readonly ToolGroup[] = ['Privacy Tools'];

export interface LocalizedToolPageMeta {
  heading: string;
  staticDescription: string;
}

export interface ToolRouteMeta {
  path: string;
  category: 'pdf' | 'image' | 'qr' | 'utilities' | 'developer' | 'private';
  group: ToolGroup;
  title: string;
  description: string;
  keywords: string[];
  accepts: FileKind[];
  acceptsSubtypes?: FileSubtype[];
  boostSubtypes?: FileSubtype[];
  inputMode: ToolInputMode;
  layout?: ToolLayoutMode;
  minFiles?: number;
  smartDropRank?: number;
  seoTitle: string;
  seoDescription: string;
  staticDescription: string;
  hi?: LocalizedToolPageMeta;
  mr?: LocalizedToolPageMeta;
}

export interface ToolSectionInfo {
  label: string;
  path: '/pdf' | '/convert' | '/image' | '/qr' | '/utilities' | '/developer' | '/private';
}
