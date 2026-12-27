import { useMemo, useState } from 'react';
import type JSZipInstance from 'jszip';
import { AlertTriangle, Archive, Download, File as FileIcon, FolderOpen, Trash2 } from 'lucide-react';
import { DownloadButton } from '../../components/DownloadButton';
import { FileDropzone } from '../../components/FileDropzone';
import { ToolLayout } from '../../components/ToolLayout';
import { useI18n } from '../../i18n';
import { downloadBlob } from '../../lib/download';
import { formatFileSize } from '../../lib/format';
import { loadJSZip } from '../../services/zipService';

export interface ZipToolProps {
  onBack: () => void;
}

type ZipMode = 'create' | 'open';
type ZipCompression = 'DEFLATE' | 'STORE';

interface ZipEntryItem {
  path: string;
  name: string;
  uncompressedSize: number | null;
}

function sanitizeZipFilename(raw: string): string {
  const cleaned = raw.trim().replace(/[<>:"/\\|?*\x00-\x1f]/g, '');
  if (!cleaned) return 'archive.zip';
  return cleaned.toLowerCase().endsWith('.zip') ? cleaned : `${cleaned}.zip`;
}

function getSafeEntryDownloadName(entryPath: string): string {
  const parts = entryPath.split('/').filter(Boolean);
  const base = parts[parts.length - 1] ?? 'file';
  const cleaned = base.replace(/[<>:"/\\|?*\x00-\x1f]/g, '_').trim();
  return cleaned || 'file';
}

function getUniqueEntryName(name: string, used: Set<string>): string {
  const safe = name.trim() || 'file';
  if (!used.has(safe.toLowerCase())) {
    used.add(safe.toLowerCase());
    return safe;
  }

  const dotIndex = safe.lastIndexOf('.');
  const stem = dotIndex > 0 ? safe.slice(0, dotIndex) : safe;
  const ext = dotIndex > 0 ? safe.slice(dotIndex) : '';
  let counter = 2;
  let candidate = `${stem} (${counter})${ext}`;
  while (used.has(candidate.toLowerCase())) {
    counter += 1;
    candidate = `${stem} (${counter})${ext}`;
  }
  used.add(candidate.toLowerCase());
  return candidate;
}

function isEncryptedZipError(error: unknown): boolean {
  if (!(error instanceof Error)) return false;
  return /encrypt|password|corrupted zip|unsupported compression/i.test(error.message);
}

function getUncompressedSizeFromEntry(entry: unknown): number | null {
  if (!entry || typeof entry !== 'object') return null;
  const internal = entry as { _data?: { uncompressedSize?: unknown } };
  const size = internal._data?.uncompressedSize;
  return typeof size === 'number' && Number.isFinite(size) && size >= 0 ? size : null;
}


export function ZipTool({ onBack }: ZipToolProps) {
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
  };

  const hasState = createFiles.length > 0 || openFiles.length > 0 || Boolean(zipBlob) || entries.length > 0;

  return (
    <ToolLayout
      title={t('zipTool.title')}
      description={t('zipTool.description')}
      onBack={onBack}
      backLabel={t('nav.more')}
      onReset={hasState ? handleReset : undefined}
      dropzone={
        <div className="space-y-[var(--space-5)]">
          {/* Clear password-protected ZIP notice */}
          <div
            role="note"
            className="flex items-start gap-2.5 rounded-[var(--radius-md)] border px-[var(--space-4)] py-[var(--space-3)] text-[var(--text-sm)]"
            style={{
              backgroundColor: 'rgba(217, 119, 6, 0.08)',
              borderColor: 'rgba(217, 119, 6, 0.35)',
              color: 'var(--color-text)',
            }}
          >
            <AlertTriangle
              size={18}
              className="mt-0.5 shrink-0"
              style={{ color: '#b45309' }}
              aria-hidden="true"
            />
            <p className="leading-snug">
              <strong>{t('zipTool.encryptedNoticeTitle')}</strong>{' '}
              {t('zipTool.encryptedNoticeBody')}
            </p>
          </div>

          {/* Mode switcher */}
          <div
            role="tablist"
            aria-label={t('zipTool.modeAriaLabel')}
            className="grid max-w-sm grid-cols-2 gap-1 rounded-[var(--radius-md)] border p-1"
            style={{
              backgroundColor: 'var(--color-bg)',
              borderColor: 'var(--color-border)',
            }}
          >
            {(
              [
                { id: 'create', label: t('zipTool.mode.create'), icon: Archive },
                { id: 'open', label: t('zipTool.mode.open'), icon: FolderOpen },
              ] as const
            ).map(({ id, label, icon: Icon }) => {
              const active = mode === id;
              return (
                <button
                  key={id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setMode(id)}
                  className="inline-flex min-h-[40px] items-center justify-center gap-2 rounded-[var(--radius-sm)] px-3 text-[var(--text-sm)] font-medium transition-colors"
                  style={{
                    backgroundColor: active ? 'var(--color-surface)' : 'transparent',
                    color: active ? 'var(--color-text)' : 'var(--color-text-muted)',
                    boxShadow: active ? '0 1px 2px rgba(0, 0, 0, 0.06)' : 'none',
                  }}
                >
                  <Icon size={16} strokeWidth={1.75} aria-hidden="true" />
                  <span>{label}</span>
                </button>
              );
            })}
          </div>

          {mode === 'create' ? (
            <div className="space-y-[var(--space-5)]">
              <FileDropzone
                files={createFiles}
                onFilesChange={handleAddFiles}
                multiple
                showFileList={false}
                label={t('zipTool.create.dropzoneLabel')}
                hint={t('zipTool.create.dropzoneHint')}
              />

              {createFiles.length > 0 && (
                <div className="space-y-[var(--space-4)]">
                  <div
                    className="rounded-[var(--radius-lg)] border"
                    style={{
                      backgroundColor: 'var(--color-surface)',
                      borderColor: 'var(--color-border)',
                    }}
                  >
                    <div
                      className="flex items-center justify-between border-b px-[var(--space-4)] py-[var(--space-3)] text-[var(--text-xs)] font-medium"
                      style={{
                        borderColor: 'var(--color-border)',
                        color: 'var(--color-text-muted)',
                      }}
                    >
                      <span>
                        {(createFiles.length === 1
                          ? t('zipTool.create.selectedOne')
                          : t('zipTool.create.selectedMany')
                        ).replace('{count}', String(createFiles.length))}
                      </span>
                      <span className="tabular-nums">{formatFileSize(totalCreateBytes)}</span>
                    </div>
                    <ul className="divide-y" style={{ borderColor: 'var(--color-border)' }}>
                      {createFiles.map((file, idx) => (
                        <li
                          key={`${file.name}-${file.size}-${idx}`}
                          className="flex items-center justify-between gap-3 px-[var(--space-4)] py-2.5"
                          style={{ borderColor: 'var(--color-border)' }}
                        >
                          <div className="flex min-w-0 items-center gap-2.5">
                            <FileIcon
                              size={16}
                              className="shrink-0"
                              style={{ color: 'var(--color-text-muted)' }}
                              aria-hidden="true"
                            />
                            <span
                              className="truncate text-[var(--text-sm)]"
                              style={{ color: 'var(--color-text)' }}
                            >
                              {file.name}
                            </span>
                          </div>
                          <div className="flex shrink-0 items-center gap-3">
                            <span
                              className="text-[var(--text-xs)] tabular-nums"
                              style={{ color: 'var(--color-text-muted)' }}
                            >
                              {formatFileSize(file.size)}
                            </span>
                            <button
                              type="button"
                              onClick={() => handleRemoveCreateFile(idx)}
                              aria-label={t('zipTool.removeFileAria').replace('{name}', file.name)}
                              className="rounded p-1 transition-opacity hover:opacity-75"
                              style={{ color: 'var(--color-text-muted)' }}
                            >
                              <Trash2 size={15} aria-hidden="true" />
                            </button>
                          </div>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="grid grid-cols-1 gap-[var(--space-4)] sm:grid-cols-2">
                    <div className="space-y-1.5">
                      <label
                        htmlFor="zip-filename"
                        className="block text-[var(--text-sm)] font-medium"
                        style={{ color: 'var(--color-text)' }}
                      >
                        {t('zipTool.create.archiveNameLabel')}
                      </label>
                      <input
                        id="zip-filename"
                        type="text"
                        value={archiveName}
                        onChange={(e) => setArchiveName(e.target.value)}
                        placeholder="archive"
                        className="min-h-[42px] w-full rounded-[var(--radius-md)] border px-[var(--space-3)] text-[var(--text-sm)] focus-visible:outline-2 focus-visible:outline-offset-2"
                        style={{
                          backgroundColor: 'var(--color-surface)',
                          borderColor: 'var(--color-border)',
                          color: 'var(--color-text)',
                          outlineColor: 'var(--color-accent)',
                        }}
                      />
                    </div>

                    <div className="space-y-1.5">
                      <span
                        className="block text-[var(--text-sm)] font-medium"
                        style={{ color: 'var(--color-text)' }}
                      >
                        {t('zipTool.create.compressionLabel')}
                      </span>
                      <div
                        role="group"
                        aria-label={t('zipTool.create.compressionAriaLabel')}
                        className="grid grid-cols-2 gap-1 rounded-[var(--radius-md)] border p-1"
                        style={{
                          backgroundColor: 'var(--color-bg)',
                          borderColor: 'var(--color-border)',
                        }}
                      >
                        {(
                          [
                            { id: 'DEFLATE', label: t('zipTool.create.compressionDeflate') },
                            { id: 'STORE', label: t('zipTool.create.compressionStore') },
                          ] as const
                        ).map((opt) => {
                          const active = compression === opt.id;
                          return (
                            <button
                              key={opt.id}
                              type="button"
                              aria-pressed={active}
                              onClick={() => setCompression(opt.id)}
                              className="min-h-[34px] rounded-[var(--radius-sm)] px-2 text-[var(--text-xs)] font-medium"
                              style={{
                                backgroundColor: active ? 'var(--color-surface)' : 'transparent',
                                color: active ? 'var(--color-text)' : 'var(--color-text-muted)',
                                boxShadow: active ? '0 1px 2px rgba(0, 0, 0, 0.06)' : 'none',
                              }}
                            >
                              {opt.label}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </div>

                  {createError && (
                    <p className="text-[var(--text-sm)]" style={{ color: '#b45309' }}>
                      {createError}
                    </p>
                  )}

                  <div className="flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      disabled={creating}
                      onClick={() => void handleCreateZip()}
                      className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-[var(--radius-md)] px-[var(--space-5)] text-[var(--text-sm)] font-semibold text-white transition-opacity disabled:opacity-60"
                      style={{ backgroundColor: 'var(--color-accent)' }}
                    >
                      <Archive size={16} aria-hidden="true" />
                      <span>
                        {creating
                          ? t('zipTool.create.actionCreating').replace(
                              '{progress}',
                              String(createProgress)
                            )
                          : t('zipTool.create.actionCreate')}
                      </span>
                    </button>

                    {zipBlob && (
                      <DownloadButton
                        blob={zipBlob}
                        filename={zipOutputName}
                        label={t('zipTool.create.download').replace('{name}', zipOutputName)}
                        showSize
                      />
                    )}
                  </div>
                </div>
              )}
            </div>
          ) : (
            <div className="space-y-[var(--space-5)]">
              <FileDropzone
                files={openFiles}
                onFilesChange={(next) => void handleOpenZipChange(next)}
                accept=".zip,application/zip,application/x-zip-compressed"
                multiple={false}
                label={t('zipTool.open.dropzoneLabel')}
                hint={t('zipTool.open.dropzoneHint')}
              />

              {opening && (
                <p className="text-[var(--text-sm)]" style={{ color: 'var(--color-text-muted)' }}>
                  {t('zipTool.open.reading')}
                </p>
              )}

              {openError && (
                <div
                  role="alert"
                  className="flex items-start gap-2.5 rounded-[var(--radius-md)] border px-[var(--space-4)] py-[var(--space-3)] text-[var(--text-sm)]"
                  style={{
                    backgroundColor: 'rgba(180, 83, 9, 0.08)',
                    borderColor: 'rgba(180, 83, 9, 0.3)',
                    color: 'var(--color-text)',
                  }}
                >
                  <AlertTriangle
                    size={18}
                    className="mt-0.5 shrink-0"
                    style={{ color: '#b45309' }}
                    aria-hidden="true"
                  />
                  <span>{openError}</span>
                </div>
              )}

              {loadedZip && entries.length === 0 && !opening && !openError && (
                <p className="text-[var(--text-sm)]" style={{ color: 'var(--color-text-muted)' }}>
                  {t('zipTool.open.empty')}
                </p>
              )}

              {entries.length > 0 && (
                <div
                  className="rounded-[var(--radius-lg)] border"
                  style={{
                    backgroundColor: 'var(--color-surface)',
                    borderColor: 'var(--color-border)',
                  }}
                >
                  <div
                    className="flex items-center justify-between border-b px-[var(--space-4)] py-[var(--space-3)] text-[var(--text-xs)] font-medium"
                    style={{
                      borderColor: 'var(--color-border)',
                      color: 'var(--color-text-muted)',
                    }}
                  >
                    <span>
                      {(entries.length === 1
                        ? t('zipTool.open.countOne')
                        : t('zipTool.open.countMany')
                      ).replace('{count}', String(entries.length))}
                    </span>
                    <span>{t('zipTool.open.clickToDownload')}</span>
                  </div>
                  <ul className="divide-y" style={{ borderColor: 'var(--color-border)' }}>
                    {entries.map((entry) => {
                      const isBusy = extractingPath === entry.path;
                      return (
                        <li
                          key={entry.path}
                          className="flex items-center justify-between gap-3 px-[var(--space-4)] py-2.5"
                          style={{ borderColor: 'var(--color-border)' }}
                        >
                          <div className="flex min-w-0 items-center gap-2.5">
                            <FileIcon
                              size={16}
                              className="shrink-0"
                              style={{ color: 'var(--color-text-muted)' }}
                              aria-hidden="true"
                            />
                            <span
                              className="truncate text-[var(--text-sm)]"
                              style={{ color: 'var(--color-text)' }}
                              title={entry.path}
                            >
                              {entry.path}
                            </span>
                          </div>
                          <div className="flex shrink-0 items-center gap-3">
                            {entry.uncompressedSize !== null && (
                              <span
                                className="hidden text-[var(--text-xs)] tabular-nums sm:inline"
                                style={{ color: 'var(--color-text-muted)' }}
                              >
                                {formatFileSize(entry.uncompressedSize)}
                              </span>
                            )}
                            <button
                              type="button"
                              disabled={Boolean(extractingPath)}
                              onClick={() => void handleDownloadEntry(entry)}
                              className="inline-flex min-h-[34px] items-center gap-1.5 rounded-[var(--radius-sm)] border px-3 text-[var(--text-xs)] font-medium transition-colors disabled:opacity-60"
                              style={{
                                backgroundColor: 'var(--color-bg)',
                                borderColor: 'var(--color-border)',
                                color: 'var(--color-text)',
                              }}
                            >
                              <Download size={14} aria-hidden="true" />
                              <span>{isBusy ? t('zipTool.open.saving') : t('zipTool.open.download')}</span>
                            </button>
                          </div>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              )}
            </div>
          )}
        </div>
      }
    />
  );
}

export default ZipTool;
