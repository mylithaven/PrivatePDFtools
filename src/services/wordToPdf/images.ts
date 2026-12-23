import type { PDFDocument, PDFImage } from 'pdf-lib';
import type { ExtractedImage, WordToPdfStats } from './types';

export async function convertImageToPngBytes(
  bytes: Uint8Array,
  contentType: string
): Promise<Uint8Array> {
  const safeBytes = new Uint8Array(bytes.byteLength);
  safeBytes.set(bytes);
  const blob = new Blob([safeBytes], { type: contentType || 'application/octet-stream' });

  const renderFromSource = async (
    source: ImageBitmap | HTMLImageElement,
    width: number,
    height: number
  ): Promise<Uint8Array> => {
    const safeW = Math.max(1, Math.round(width));
    const safeH = Math.max(1, Math.round(height));
    const canvas = document.createElement('canvas');
    canvas.width = safeW;
    canvas.height = safeH;
    const ctx = canvas.getContext('2d');
    if (!ctx) {
      throw new Error('Could not create canvas context.');
    }
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, safeW, safeH);
    ctx.drawImage(source, 0, 0, safeW, safeH);

    const pngBlob = await new Promise<Blob>((resolve, reject) => {
      canvas.toBlob(
        (result) => (result ? resolve(result) : reject(new Error('PNG conversion failed.'))),
        'image/png'
      );
    });
    return new Uint8Array(await pngBlob.arrayBuffer());
  };

  if (typeof createImageBitmap === 'function' && contentType !== 'image/svg+xml') {
    const bitmap = await createImageBitmap(blob);
    try {
      return await renderFromSource(bitmap, bitmap.width, bitmap.height);
    } finally {
      bitmap.close();
    }
  }

  const url = URL.createObjectURL(blob);
  try {
    const img = await new Promise<HTMLImageElement>((resolve, reject) => {
      const el = new Image();
      el.onload = () => resolve(el);
      el.onerror = () => reject(new Error('Image decoding failed.'));
      el.src = url;
    });
    return await renderFromSource(img, img.naturalWidth || img.width, img.naturalHeight || img.height);
  } finally {
    URL.revokeObjectURL(url);
  }
}

export async function embedExtractedImages(
  pdfDoc: PDFDocument,
  extractedImages: Map<string, ExtractedImage>,
  stats: Pick<WordToPdfStats, 'skippedImages'>
): Promise<Map<string, PDFImage>> {
  const embeddedImages = new Map<string, PDFImage>();
  for (const [token, img] of extractedImages.entries()) {
    try {
      let embedded: PDFImage;
      if (img.contentType === 'image/png') {
        embedded = await pdfDoc.embedPng(img.bytes);
      } else if (img.contentType === 'image/jpeg' || img.contentType === 'image/jpg') {
        embedded = await pdfDoc.embedJpg(img.bytes);
      } else {
        const pngBytes = await convertImageToPngBytes(img.bytes, img.contentType);
        embedded = await pdfDoc.embedPng(pngBytes);
      }
      embeddedImages.set(token, embedded);
    } catch {
      stats.skippedImages += 1;
    }
  }
  return embeddedImages;
}

export function computeScaledImageSize(
  img: PDFImage,
  maxWidth: number,
  maxHeight: number
): { width: number; height: number } {
  const naturalW = img.width || 1;
  const naturalH = img.height || 1;
  // Word images are commonly 96 DPI (~0.75 pt per px)
  let drawW = naturalW * 0.75;
  let drawH = naturalH * 0.75;
  if (drawW > maxWidth) {
    const scale = maxWidth / drawW;
    drawW *= scale;
    drawH *= scale;
  }
  if (drawH > maxHeight) {
    const scale = maxHeight / drawH;
    drawW *= scale;
    drawH *= scale;
  }
  return { width: Math.max(1, drawW), height: Math.max(1, drawH) };
}
