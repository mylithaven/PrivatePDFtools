export interface ImageMetadataEntry {
  label: string;
  value: string;
  category: 'Camera' | 'Capture' | 'Location' | 'File' | 'Other';
}

export interface ImageMetadataReport {
  format: string;
  width: number;
  height: number;
  fileSize: number;
  lastModified: string | null;
  hasExif: boolean;
  hasGps: boolean;
  hasOtherMetadata: boolean;
  metadataChunks: string[];
  entries: ImageMetadataEntry[];
}

export type StripMetadataFormat = 'image/jpeg' | 'image/png' | 'image/webp';

export interface StripMetadataResult {
  name: string;
  blob: Blob;
  originalSize: number;
  newSize: number;
  width: number;
  height: number;
  remainingReport: ImageMetadataReport;
}

export interface ParsedImageMetadata {
  entries: ImageMetadataEntry[];
  hasExif: boolean;
  hasGps: boolean;
  chunks: string[];
}
