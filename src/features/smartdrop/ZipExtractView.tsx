import { useEffect, useId, useMemo, useRef, useState } from 'react';
import { AlertCircle, AlertTriangle, ArrowLeft, FileArchive, Loader2, Search, X } from 'lucide-react';
import { useI18n } from '../../i18n';
import { downloadBlob, downloadFilesSequentially } from '../../lib/download';
import { ToolkitError } from '../../lib/errors';
import type { FileKind } from '../../lib/fileKinds';
import { getBaseName } from '../../lib/fileNames';
import { formatFileSize } from '../../lib/format';
import type { ZipEntryInfo } from '../../services/zipEditService';
import {
  extractEntries,
  listZip,
  saveSelectionAsZip,
  type ZipListResult,
} from '../../services/zipExtractService';
import {
  buildZipTree,
  collectFolderPaths,
  filterZipTree,
  type ZipTreeNode,
} from '../utilities/zipEditor/zipTree';
import { formatKindCounts } from './smartDropUtils';
import { ZipExtractActions, type WorkingAction } from './ZipExtractActions';
import { ZipExtractTree } from './ZipExtractTree';

export interface ZipExtractViewProps {
  zipFile: File;
  onBack?: () => void;
  onExtractedFiles: (files: File[]) => void;
  onChainFiles: (files: File[], kind: 'image' | 'pdf') => void;
  onEditZip: (zipFile: File) => void;
  allowSeparateDownload?: boolean;
  extractActionLabel?: string;
}

export function ZipExtractView({
  zipFile,
  onBack,
  onExtractedFiles,
  onChainFiles,
  onEditZip,
  allowSeparateDownload = false,
  extractActionLabel,
}: ZipExtractViewProps) {
  const { t } = useI18n();
  const searchId = useId();
  const mountedRef = useRef(true);
  const cancelSeparateRef = useRef<(() => void) | null>(null);

  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [listing, setListing] = useState<ZipListResult | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedPaths, setSelectedPaths] = useState<Set<string>>(() => new Set());
  const [expandedFolders, setExpandedFolders] = useState<Set<string>>(() => new Set());
  const [workingAction, setWorkingAction] = useState<WorkingAction>(null);
  const [progress, setProgress] = useState(0);
  const [actionError, setActionError] = useState<string | null>(null);
  const [savedCount, setSavedCount] = useState<number | null>(null);
  const [separateCount, setSeparateCount] = useState<number | null>(null);

  useEffect(() => {
    mountedRef.current = true;
    return () => {
      mountedRef.current = false;
      cancelSeparateRef.current?.();
    };
  }, []);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setLoadError(null);
    setListing(null);
    setSearchQuery('');
    setSelectedPaths(new Set());
    setExpandedFolders(new Set());
    setWorkingAction(null);
    setProgress(0);
    cancelSeparateRef.current?.();
    cancelSeparateRef.current = null;
    setActionError(null);
    setSavedCount(null);
    setSeparateCount(null);

    listZip(zipFile)
      .then((result) => {
        if (cancelled) return;
        setListing(result);
        const filePaths = result.entries.filter((e) => !e.isFolder).map((e) => e.path);
        setSelectedPaths(result.warning ? new Set() : new Set(filePaths));

        const topFolders = new Set<string>();
        for (const entry of result.entries) {
          const slashIdx = entry.path.indexOf('/');
          if (slashIdx > 0) topFolders.add(entry.path.slice(0, slashIdx + 1));
        }
        setExpandedFolders(topFolders);
      })
      .catch((err) => {
        if (cancelled) return;
        setLoadError(
          err instanceof ToolkitError && err.message ? err.message : t('zipExtract.errorFallback')
        );
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [zipFile, t]);

  const { treeNodes, kindByPath, sizeByPath, allFilePaths, imagePaths, pdfPaths } = useMemo(() => {
    if (!listing) {
      return {
        treeNodes: [] as ZipTreeNode[],
        kindByPath: new Map<string, FileKind>(),
        sizeByPath: new Map<string, number>(),
        allFilePaths: [] as string[],
        imagePaths: [] as string[],
        pdfPaths: [] as string[],
      };
    }

    const kindMap = new Map<string, FileKind>();
    const sizeMap = new Map<string, number>();
    const files: string[] = [];
    const images: string[] = [];
    const pdfs: string[] = [];
    const epoch = new Date(0);

    const treeEntries: ZipEntryInfo[] = listing.entries.map((entry) => {
      if (!entry.isFolder) {
        kindMap.set(entry.path, entry.kind);
        sizeMap.set(entry.path, entry.size);
        files.push(entry.path);
        if (entry.kind === 'image') images.push(entry.path);
        if (entry.kind === 'pdf') pdfs.push(entry.path);
      }
      return { path: entry.path, size: entry.size, compressedSize: 0, date: epoch, isFolder: entry.isFolder };
    });

    return {
      treeNodes: buildZipTree(treeEntries),
      kindByPath: kindMap,
      sizeByPath: sizeMap,
      allFilePaths: files,
      imagePaths: images,
      pdfPaths: pdfs,
    };
  }, [listing]);

  const isSearching = searchQuery.trim().length > 0;
  const visibleNodes = useMemo(
    () => (isSearching ? filterZipTree(treeNodes, searchQuery) : treeNodes),
    [isSearching, searchQuery, treeNodes]
  );

  const selectedBytes = useMemo(() => {
    let total = 0;
    for (const path of selectedPaths) total += sizeByPath.get(path) ?? 0;
    return total;
  }, [selectedPaths, sizeByPath]);

  const summaryText = useMemo(() => {
    if (!listing || listing.fileCount === 0) return t('zipExtract.countsNone');
    return formatKindCounts(listing.countsByKind, t);
  }, [listing, t]);

  const busy = workingAction !== null;
  const hasSelection = selectedPaths.size > 0;

  const toggleFolderExpanded = (path: string) => {
    setExpandedFolders((prev) => {
      const next = new Set(prev);
      if (next.has(path)) next.delete(path);
      else next.add(path);
      return next;
    });
  };

  const toggleFolderSelection = (node: ZipTreeNode) => {
    setSavedCount(null);
    setActionError(null);
    setSelectedPaths((prev) => {
      if (node.allFilePaths.length === 0) return prev;
      const next = new Set(prev);
      const allSelected = node.allFilePaths.every((p) => next.has(p));
      for (const p of node.allFilePaths) {
        if (allSelected) next.delete(p);
        else next.add(p);
      }
      return next;
    });
  };

  const toggleFileSelection = (path: string) => {
    setSavedCount(null);
    setActionError(null);
    setSelectedPaths((prev) => {
      const next = new Set(prev);
      if (next.has(path)) next.delete(path);
      else next.add(path);
      return next;
    });
  };

  const handleSelectAll = () => {
    setSavedCount(null);
    setActionError(null);
    setSelectedPaths(new Set(allFilePaths));
    setExpandedFolders((prev) => (prev.size > 0 ? prev : new Set(collectFolderPaths(treeNodes).slice(0, 12))));
  };

  const handleClearSelection = () => {
    setSavedCount(null);
    setActionError(null);
    setSelectedPaths(new Set());
  };

  const reportError = (err: unknown) => {
    setActionError(
      err instanceof ToolkitError && err.message ? err.message : t('zipExtract.errorFallback')
    );
  };

  const handleExtractSelected = async () => {
    if (!hasSelection) return setActionError(t('zipExtract.noFilesSelected'));
    setActionError(null);
    setSavedCount(null);
    setWorkingAction('extract');
    setProgress(0);
    try {
      const extracted = await extractEntries(zipFile, Array.from(selectedPaths), (pct) => {
        if (mountedRef.current) setProgress(pct);
      });
      if (mountedRef.current) onExtractedFiles(extracted);
    } catch (err) {
      if (mountedRef.current) reportError(err);
    } finally {
      if (mountedRef.current) setWorkingAction(null);
    }
  };

  const handleSendByKind = async (kind: 'image' | 'pdf') => {
    const paths = kind === 'image' ? imagePaths : pdfPaths;
    if (paths.length === 0) return;
    setActionError(null);
    setSavedCount(null);
    setWorkingAction(kind === 'image' ? 'images' : 'pdfs');
    setProgress(0);
    try {
      const extracted = await extractEntries(zipFile, paths, (pct) => {
        if (mountedRef.current) setProgress(pct);
      });
      if (mountedRef.current && extracted.length > 0) onChainFiles(extracted, kind);
    } catch (err) {
      if (mountedRef.current) reportError(err);
    } finally {
      if (mountedRef.current) setWorkingAction(null);
    }
  };

  const handleDownloadSeparate = async () => {
    if (!hasSelection) return setActionError(t('zipExtract.noFilesSelected'));
    cancelSeparateRef.current?.();
    setActionError(null);
    setSavedCount(null);
    setSeparateCount(null);
    setWorkingAction('separate');
    setProgress(0);
    try {
      const extracted = await extractEntries(zipFile, Array.from(selectedPaths), (pct) => {
        if (mountedRef.current) setProgress(pct);
      });
      if (!mountedRef.current) return;
      if (extracted.length === 0) {
        setActionError(t('zipExtract.noFilesSelected'));
        return;
      }
      cancelSeparateRef.current = downloadFilesSequentially(
        extracted.map((file) => ({ name: file.name, blob: file })),
        180
      );
      setSeparateCount(extracted.length);
    } catch (err) {
      if (mountedRef.current) reportError(err);
    } finally {
      if (mountedRef.current) setWorkingAction(null);
    }
  };

  const handleSaveAsZip = async () => {
    if (!hasSelection) return setActionError(t('zipExtract.noFilesSelected'));
    const paths = Array.from(selectedPaths);
    setActionError(null);
    setSavedCount(null);
    setSeparateCount(null);
    setWorkingAction('save-zip');
    setProgress(0);
    try {
      const blob = await saveSelectionAsZip(zipFile, paths, (pct) => {
        if (mountedRef.current) setProgress(pct);
      });
      if (!mountedRef.current) return;
      const base = getBaseName(zipFile.name.replace(/\.zip$/i, ''), { fallback: 'archive', sanitize: true });
      downloadBlob(blob, `${base}-selected.zip`);
      setSavedCount(paths.length);
    } catch (err) {
      if (mountedRef.current) reportError(err);
    } finally {
      if (mountedRef.current) setWorkingAction(null);
    }
  };

  return (
    <div className="space-y-[var(--space-4)]">
      <div className="flex flex-wrap items-center justify-between gap-2">
        {onBack && (
          <button
            type="button"
            onClick={onBack}
            disabled={busy}
            className="inline-flex min-h-[44px] items-center gap-1.5 rounded-[var(--radius-sm)] px-2 text-[var(--text-xs)] font-semibold text-[var(--color-accent)] transition-opacity duration-150 hover:opacity-80 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-accent)] disabled:opacity-50"
          >
            <ArrowLeft size={15} strokeWidth={1.75} aria-hidden="true" />
            <span>{t('zipExtract.backToTools')}</span>
          </button>
        )}
        <div className="flex min-w-0 items-center gap-2 text-[var(--text-xs)] text-[var(--color-text-muted)]">
          <FileArchive size={15} strokeWidth={1.75} className="shrink-0 text-[var(--color-accent)]" aria-hidden="true" />
          <span className="max-w-[210px] truncate font-medium text-[var(--color-text)] sm:max-w-xs" title={zipFile.name}>
            {zipFile.name}
          </span>
        </div>
      </div>

      {loading && (
        <div className="flex min-h-[160px] flex-col items-center justify-center gap-2 rounded-[var(--radius-md)] border border-[var(--color-border)] bg-[var(--color-bg)] px-4 py-8 text-center">
          <Loader2 size={22} strokeWidth={1.75} className="animate-spin text-[var(--color-accent)] motion-reduce:animate-none" aria-hidden="true" />
          <p className="text-[var(--text-sm)] text-[var(--color-text-muted)]">{t('zipExtract.loading')}</p>
        </div>
      )}

      {!loading && loadError && (
        <div role="alert" className="flex items-start gap-2.5 rounded-[var(--radius-md)] border border-[var(--color-border)] bg-[var(--color-error-soft)] px-[var(--space-3)] py-[var(--space-3)] text-[var(--text-sm)] text-[var(--color-error)]">
          <AlertCircle size={18} strokeWidth={1.75} className="mt-0.5 shrink-0" aria-hidden="true" />
          <p>{loadError}</p>
        </div>
      )}

      {!loading && !loadError && listing && (
        <>
          <div className="rounded-[var(--radius-md)] border border-[var(--color-border)] bg-[var(--color-bg)] px-[var(--space-3)] py-[var(--space-2)]">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <p className="text-[var(--text-sm)] font-semibold text-[var(--color-text)]">{summaryText}</p>
              <span className="tabular-nums text-[var(--text-xs)] text-[var(--color-text-muted)]">
                {formatFileSize(listing.totalUnpackedBytes)}
              </span>
            </div>
            {listing.countsByKind.zip > 0 && (
              <p className="mt-1 text-[var(--text-xs)] text-[var(--color-text-muted)]">{t('zipExtract.nestedZipNote')}</p>
            )}
          </div>

          {listing.warning && (
            <div role="status" className="flex items-start gap-2 rounded-[var(--radius-md)] border border-[var(--color-border)] bg-[var(--color-warning-soft)] px-[var(--space-3)] py-[var(--space-2)] text-[var(--text-xs)] leading-relaxed text-[var(--color-warning)]">
              <AlertTriangle size={16} strokeWidth={1.75} className="mt-0.5 shrink-0" aria-hidden="true" />
              <p>{listing.warning}</p>
            </div>
          )}

          {listing.fileCount > 0 && (
            <>
              <div className="flex items-center gap-2 rounded-[var(--radius-md)] border border-[var(--color-border)] bg-[var(--color-bg)] px-[var(--space-3)]">
                <Search size={17} strokeWidth={1.75} className="shrink-0 text-[var(--color-text-muted)]" aria-hidden="true" />
                <label htmlFor={searchId} className="sr-only">{t('zipExtract.searchLabel')}</label>
                <input
                  id={searchId}
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  disabled={busy}
                  placeholder={t('zipExtract.searchPlaceholder')}
                  className="min-h-[44px] w-full bg-transparent text-[var(--text-sm)] text-[var(--color-text)] focus:outline-none [&::-webkit-search-cancel-button]:hidden"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    aria-label={t('zipExtract.clearSearch')}
                    className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[var(--radius-sm)] text-[var(--color-text-muted)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-accent)]"
                  >
                    <X size={16} strokeWidth={1.75} aria-hidden="true" />
                  </button>
                )}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={handleSelectAll}
                    disabled={busy || selectedPaths.size === allFilePaths.length}
                    className="inline-flex min-h-[44px] items-center rounded-[var(--radius-md)] border border-[var(--color-border)] bg-[var(--color-surface)] px-3 text-[var(--text-xs)] font-medium text-[var(--color-text)] transition-colors duration-150 hover:border-[var(--color-accent)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-accent)] disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    {t('zipExtract.selectAll')}
                  </button>
                  <button
                    type="button"
                    onClick={handleClearSelection}
                    disabled={busy || !hasSelection}
                    className="inline-flex min-h-[44px] items-center rounded-[var(--radius-md)] border border-[var(--color-border)] bg-[var(--color-surface)] px-3 text-[var(--text-xs)] font-medium text-[var(--color-text)] transition-colors duration-150 hover:border-[var(--color-accent)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-accent)] disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    {t('zipExtract.clearSelection')}
                  </button>
                </div>
                <p className="tabular-nums text-[var(--text-xs)] text-[var(--color-text-muted)]">
                  {t('zipExtract.selectedSummary')
                    .replace('{count}', String(selectedPaths.size))
                    .replace('{size}', formatFileSize(selectedBytes))}
                </p>
              </div>
            </>
          )}

          <ZipExtractTree
            nodes={visibleNodes}
            kindByPath={kindByPath}
            selectedPaths={selectedPaths}
            expandedFolders={expandedFolders}
            isSearching={isSearching}
            onToggleFolderExpanded={toggleFolderExpanded}
            onToggleFolderSelection={toggleFolderSelection}
            onToggleFileSelection={toggleFileSelection}
            disabled={busy}
          />

          <ZipExtractActions
            workingAction={workingAction}
            progress={progress}
            actionError={actionError}
            savedCount={savedCount}
            separateCount={separateCount}
            hasSelection={hasSelection}
            imageCount={imagePaths.length}
            pdfCount={pdfPaths.length}
            extractActionLabel={extractActionLabel}
            onExtractSelected={handleExtractSelected}
            onDownloadSeparate={allowSeparateDownload ? handleDownloadSeparate : undefined}
            onSaveAsZip={handleSaveAsZip}
            onEditZip={() => onEditZip(zipFile)}
            onSendImages={() => handleSendByKind('image')}
            onSendPdfs={() => handleSendByKind('pdf')}
          />
        </>
      )}
    </div>
  );
}
