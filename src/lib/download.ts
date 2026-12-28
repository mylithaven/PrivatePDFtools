export interface DownloadableFileItem {
  blob: Blob;
  name: string;
}

export function downloadBlob(blob: Blob, filename: string): void {
  const url = URL.createObjectURL(blob);
  try {
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    link.rel = 'noopener';
    document.body.appendChild(link);
    link.click();
    link.remove();
  } finally {
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  }
}

/**
 * Triggers staggered downloads one item at a time so browsers do not drop multiple downloads.
 * Returns a cleanup callback that cancels any pending downloads.
 */
export function downloadFilesSequentially(
  items: readonly DownloadableFileItem[],
  delayMs = 180,
  trigger: (blob: Blob, filename: string) => void = downloadBlob
): () => void {
  if (items.length === 0) {
    return () => {};
  }

  const stepMs = Number.isFinite(delayMs) && delayMs > 0 ? delayMs : 0;
  let cancelled = false;
  const timers: Array<ReturnType<typeof setTimeout>> = [];

  items.forEach((item, index) => {
    const timer = globalThis.setTimeout(() => {
      if (cancelled) return;
      trigger(item.blob, item.name);
    }, index * stepMs);
    timers.push(timer);
  });

  return () => {
    cancelled = true;
    for (const timer of timers) {
      globalThis.clearTimeout(timer);
    }
  };
}

