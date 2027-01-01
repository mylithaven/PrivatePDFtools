import { setSmartDropSession } from '../../../services/smartDropSession';

export const SMARTDROP_ROUTE = '/smartdrop';

/**
 * Hands extracted ZIP files to the in-memory SmartDrop workspace session
 * and navigates to /smartdrop (caller's onNavigate keeps the locale prefix).
 */
export function sendExtractedFilesToSmartDrop(
  files: readonly File[],
  onNavigate?: (path: string) => void
): boolean {
  const validFiles = files.filter((file): file is File => Boolean(file));
  if (validFiles.length === 0) {
    return false;
  }
  setSmartDropSession(validFiles);
  onNavigate?.(SMARTDROP_ROUTE);
  return true;
}
