import { useMemo, useState } from 'react';
import type JSZipInstance from 'jszip';
import { useI18n } from '../../../i18n';
import { downloadBlob } from '../../../lib/download';
import { loadJSZip } from '../../../services/zipService';
import {
  getSafeEntryDownloadName,
  getUncompressedSizeFromEntry,
  getUniqueEntryName,
  isEncryptedZipError,
  sanitizeZipFilename,
  type ZipCompression,
  type ZipEntryItem,
  type ZipMode,
} from './zipHelpers';

export function useZipToolState() {
  const { t } = useI18n();
  const [mode, setMode] = useState<ZipMode>('create');

  // Create ZIP state
  const [createFiles, setCreateFiles] = useState<File[]>([]);
  const [archiveName, setArchiveName] = useState('archive');
  const [compression, setCompression] = useState<ZipCompression>('DEFLATE');
  const [creating, setCreating] = useState(false);
  const [createProgress, setCreateProgress] = useState(0);
  const [createError, setCreateError] = useState<string | null>(null);
  const [zipBlob, setZipBlob] = useState<Blob | null>(null);
  const [zipOutputName, setZipOutputName] = useState('archive.zip');

  // Open ZIP state
  const [openFiles, setOpenFiles] = useState<File[]>([]);
  const [opening, setOpening] = useState(false);
  const [openError, setOpenError] = useState<string | null>(null);
  const [loadedZip, setLoadedZip] = useState<JSZipInstance | null>(null);
  const [entries, setEntries] = useState<ZipEntryItem[]>([]);
  const [extractingPath, setExtractingPath] = useState<string | null>(null);

  // Extract ZIP state
  const [extractZipFiles, setExtractZipFiles] = useState<File[]>([]);

  const totalCreateBytes = useMemo(
    () => createFiles.reduce((sum, file) => sum + file.size, 0),
    [createFiles]
  );

  const handleAddFiles = (nextFiles: File[]) => {
    setCreateFiles(nextFiles);
    setZipBlob(null);
    setCreateError(null);
    setCreateProgress(0);
  };

  const handleRemoveCreateFile = (index: number) => {
    setCreateFiles((prev) => prev.filter((_, i) => i !== index));
    setZipBlob(null);
    setCreateError(null);
  };

  const handleCreateZip = async () => {
    if (createFiles.length === 0 || creating) return;
    setCreating(true);
    setCreateError(null);
    setZipBlob(null);
    setCreateProgress(0);

    try {
      const JSZip = await loadJSZip();
      const zip = new JSZip();
      const usedNames = new Set<string>();

      for (const file of createFiles) {
        const entryName = getUniqueEntryName(file.name, usedNames);
        zip.file(entryName, file);
      }

      const blob = await zip.generateAsync(
        {
          type: 'blob',
          compression,
          compressionOptions: compression === 'DEFLATE' ? { level: 6 } : undefined,
        },
        (metadata: { percent: number }) => {
          setCreateProgress(Math.round(metadata.percent));
        }
      );

      setZipBlob(blob);
      setZipOutputName(sanitizeZipFilename(archiveName));
    } catch (err) {
      setCreateError(
        err instanceof Error
          ? t('zipTool.create.errorWithReason').replace('{reason}', err.message)
          : t('zipTool.create.errorGeneric')
      );
    } finally {
      setCreating(false);
    }
  };

  const handleOpenZipChange = async (nextFiles: File[]) => {
    const selected = nextFiles.slice(0, 1);
    setOpenFiles(selected);
    setOpenError(null);
    setLoadedZip(null);
    setEntries([]);

    const file = selected[0];
    if (!file) return;

    setOpening(true);
    try {
      const JSZip = await loadJSZip();
      const zip = await new JSZip().loadAsync(file);

      const list: ZipEntryItem[] = [];
      zip.forEach((relativePath: string, zipEntry: JSZipInstance.JSZipObject) => {
        if (zipEntry.dir) return;
        list.push({
          path: relativePath,
          name: getSafeEntryDownloadName(relativePath),
          uncompressedSize: getUncompressedSizeFromEntry(zipEntry),
        });
      });

      list.sort((a, b) => a.path.localeCompare(b.path));
      setLoadedZip(zip);
      setEntries(list);
    } catch (err) {
      setOpenError(
        isEncryptedZipError(err)
          ? t('zipTool.open.errorEncrypted')
          : t('zipTool.open.errorRead')
      );
    } finally {
      setOpening(false);
    }
  };

  const handleDownloadEntry = async (entry: ZipEntryItem) => {
    if (!loadedZip || extractingPath) return;
    setExtractingPath(entry.path);
    setOpenError(null);

    try {
      const zipEntry = loadedZip.file(entry.path);
      if (!zipEntry) {
        setOpenError(t('zipTool.open.errorNotFound').replace('{name}', entry.name));
        return;
      }
      const blob = await zipEntry.async('blob');
      downloadBlob(blob, entry.name);
    } catch (err) {
      setOpenError(
        isEncryptedZipError(err)
          ? t('zipTool.open.errorExtractEncrypted').replace('{name}', entry.name)
          : t('zipTool.open.errorExtract').replace('{name}', entry.name)
      );
    } finally {
      setExtractingPath(null);
    }
  };

  const handleReset = () => {
    setCreateFiles([]);
    setArchiveName('archive');
    setCompression('DEFLATE');
    setCreating(false);
    setCreateProgress(0);
    setCreateError(null);
    setZipBlob(null);
    setZipOutputName('archive.zip');
    setOpenFiles([]);
    setOpening(false);
    setOpenError(null);
    setLoadedZip(null);
    setEntries([]);
    setExtractingPath(null);
    setExtractZipFiles([]);
  };

  const handleExtractZipChange = (nextFiles: File[]) => {
    setExtractZipFiles(nextFiles.slice(0, 1));
  };

  const hasState =
    createFiles.length > 0 ||
    openFiles.length > 0 ||
    extractZipFiles.length > 0 ||
    Boolean(zipBlob) ||
    entries.length > 0;

  return {
    mode,
    setMode,
    createFiles,
    archiveName,
    setArchiveName,
    compression,
    setCompression,
    creating,
    createProgress,
    createError,
    zipBlob,
    zipOutputName,
    totalCreateBytes,
    openFiles,
    opening,
    openError,
    loadedZip,
    entries,
    extractingPath,
    extractZipFiles,
    hasState,
    handleAddFiles,
    handleRemoveCreateFile,
    handleCreateZip,
    handleOpenZipChange,
    handleDownloadEntry,
    handleExtractZipChange,
    handleReset,
  };
}
