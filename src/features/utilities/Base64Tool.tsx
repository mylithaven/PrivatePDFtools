import { useEffect, useMemo, useState } from 'react';
import {
  AlertCircle,
  AlertTriangle,
  ArrowLeftRight,
  Check,
  Copy,
  Info,
} from 'lucide-react';
import { DownloadButton } from '../../components/DownloadButton';
import { FileDropzone } from '../../components/FileDropzone';
import { ToolLayout } from '../../components/ToolLayout';
import { formatFileSize } from '../../lib/format';

export interface Base64ToolProps {
  onBack: () => void;
}

type MainMode = 'text' | 'file';
type TextDirection = 'encode' | 'decode';
type FileDirection = 'to-base64' | 'to-file';

const MIME_TO_EXT: Record<string, string> = {
  'image/png': 'png',
  'image/jpeg': 'jpg',
  'image/webp': 'webp',
  'image/gif': 'gif',
  'image/svg+xml': 'svg',
  'image/bmp': 'bmp',
  'image/x-icon': 'ico',
  'application/pdf': 'pdf',
  'application/json': 'json',
  'application/zip': 'zip',
  'text/plain': 'txt',
  'text/html': 'html',
  'text/csv': 'csv',
  'text/markdown': 'md',
};

export function bytesToBase64(bytes: Uint8Array, urlSafe: boolean): string {
  const chunkSize = 0x2000;
  let binary = '';
  for (let i = 0; i < bytes.length; i += chunkSize) {
    const chunk = bytes.subarray(i, Math.min(i + chunkSize, bytes.length));
    binary += String.fromCharCode(...chunk);
  }
  let encoded = btoa(binary);
  if (urlSafe) {
    encoded = encoded.replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  }
  return encoded;
}

export function base64ToBytes(rawInput: string): Uint8Array {
  const compact = rawInput.replace(/\s+/g, '');
  if (!compact) return new Uint8Array(0);

  let normalized = compact.replace(/-/g, '+').replace(/_/g, '/');
  if (!/^[A-Za-z0-9+/]*={0,2}$/.test(normalized)) {
    throw new Error('Input contains characters that are not valid Base64.');
  }

  const remainder = normalized.length % 4;
  if (remainder === 1) {
    throw new Error('Invalid Base64 length.');
  }
  if (remainder > 0) {
    normalized += '='.repeat(4 - remainder);
  }

  const binary = atob(normalized);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i += 1) {
    bytes[i] = binary.charCodeAt(i);
  }
  return bytes;
}

export function parseDataUri(input: string): { mime: string | null; base64: string } {
  const trimmed = input.trim();
  const match = /^data:([^;,]+)?(?:;charset=[^;,]+)?;base64,([\s\S]*)$/i.exec(trimmed);
  if (match) {
    return {
      mime: match[1] ? match[1].trim().toLowerCase() : null,
      base64: match[2],
    };
  }
  return { mime: null, base64: trimmed };
}

export function Base64Tool({ onBack }: Base64ToolProps) {
  const [mode, setMode] = useState<MainMode>('text');

  // Text mode state
  const [textDirection, setTextDirection] = useState<TextDirection>('encode');
  const [textInput, setTextInput] = useState('');
  const [textUrlSafe, setTextUrlSafe] = useState(false);
  const [textCopied, setTextCopied] = useState(false);

  // File mode state
  const [fileDirection, setFileDirection] = useState<FileDirection>('to-base64');
  const [files, setFiles] = useState<File[]>([]);
  const [fileUrlSafe, setFileUrlSafe] = useState(false);
  const [includeDataUri, setIncludeDataUri] = useState(true);
  const [fileBase64, setFileBase64] = useState('');
  const [fileEncoding, setFileEncoding] = useState(false);
  const [fileEncodeError, setFileEncodeError] = useState<string | null>(null);
  const [fileCopied, setFileCopied] = useState(false);

  // Base64 -> File state
  const [decodeFileInput, setDecodeFileInput] = useState('');
  const [customFilename, setCustomFilename] = useState('');
  const [customMime, setCustomMime] = useState('');

  const selectedFile = files[0] ?? null;

  // Text encode/decode computation
  const textResult = useMemo(() => {
    if (!textInput) {
      return { output: '', error: null as string | null, inputBytes: 0, outputBytes: 0 };
    }
    try {
      if (textDirection === 'encode') {
        const bytes = new TextEncoder().encode(textInput);
        const output = bytesToBase64(bytes, textUrlSafe);
        return {
          output,
          error: null,
          inputBytes: bytes.length,
          outputBytes: output.length,
        };
      }
      const { base64 } = parseDataUri(textInput);
      const bytes = base64ToBytes(base64);
      const output = new TextDecoder('utf-8', { fatal: true }).decode(bytes);
      return {
        output,
        error: null,
        inputBytes: textInput.trim().length,
        outputBytes: bytes.length,
      };
    } catch (err) {
      return {
        output: '',
        error:
          err instanceof Error
            ? err.message
            : textDirection === 'decode'
              ? 'Could not decode Base64 as valid UTF-8 text.'
              : 'Could not encode text to Base64.',
        inputBytes: 0,
        outputBytes: 0,
      };
    }
  }, [textDirection, textInput, textUrlSafe]);

  // File -> Base64 encoding
  useEffect(() => {
    let cancelled = false;
    async function encodeFile() {
      if (!selectedFile) {
        setFileBase64('');
        setFileEncodeError(null);
        setFileEncoding(false);
        return;
      }

      setFileEncoding(true);
      setFileEncodeError(null);
      try {
        const buffer = await selectedFile.arrayBuffer();
        const bytes = new Uint8Array(buffer);
        const useUrlSafe = fileUrlSafe && !includeDataUri;
        const payload = bytesToBase64(bytes, useUrlSafe);
        const mime = selectedFile.type || 'application/octet-stream';
        const output = includeDataUri ? `data:${mime};base64,${payload}` : payload;
        if (!cancelled) {
          setFileBase64(output);
          setFileCopied(false);
        }
      } catch {
        if (!cancelled) {
          setFileBase64('');
          setFileEncodeError(
            'Could not encode this file. It may be too large for your device memory.'
          );
        }
      } finally {
        if (!cancelled) setFileEncoding(false);
      }
    }

    void encodeFile();
    return () => {
      cancelled = true;
    };
  }, [selectedFile, fileUrlSafe, includeDataUri]);

  // Image preview URL for selected file
  const [selectedImageUrl, setSelectedImageUrl] = useState<string | null>(null);
  useEffect(() => {
    if (!selectedFile || !selectedFile.type.startsWith('image/')) {
      setSelectedImageUrl(null);
      return;
    }
    const url = URL.createObjectURL(selectedFile);
    setSelectedImageUrl(url);
    return () => {
      URL.revokeObjectURL(url);
    };
  }, [selectedFile]);

  // Downloadable .txt blob for File -> Base64
  const encodedTextBlob = useMemo(() => {
    if (!fileBase64) return null;
    return new Blob([fileBase64], { type: 'text/plain;charset=utf-8' });
  }, [fileBase64]);

  // Base64 -> File decoding
  const decodedFile = useMemo(() => {
    if (!decodeFileInput.trim()) {
      return {
        blob: null as Blob | null,
        mime: '',
        detectedMime: null as string | null,
        filename: 'decoded-file.bin',
        size: 0,
        error: null as string | null,
      };
    }

    try {
      const { mime: detectedMime, base64 } = parseDataUri(decodeFileInput);
      const bytes = base64ToBytes(base64);
      const mime = customMime.trim() || detectedMime || 'application/octet-stream';
      const ext = MIME_TO_EXT[mime] ?? 'bin';
      const filename = customFilename.trim() || `decoded-file.${ext}`;
      const blob = new Blob([bytes.buffer as ArrayBuffer], { type: mime });
      return {
        blob,
        mime,
        detectedMime,
        filename,
        size: bytes.length,
        error: null,
      };
    } catch (err) {
      return {
        blob: null,
        mime: '',
        detectedMime: null,
        filename: 'decoded-file.bin',
        size: 0,
        error: err instanceof Error ? err.message : 'Invalid Base64 data.',
      };
    }
  }, [decodeFileInput, customFilename, customMime]);

  // Image preview URL for Base64 -> File when decoded MIME is image/*
  const [decodedImageUrl, setDecodedImageUrl] = useState<string | null>(null);
  useEffect(() => {
    if (!decodedFile.blob || !decodedFile.mime.startsWith('image/')) {
      setDecodedImageUrl(null);
      return;
    }
    const url = URL.createObjectURL(decodedFile.blob);
    setDecodedImageUrl(url);
    return () => {
      URL.revokeObjectURL(url);
    };
  }, [decodedFile.blob, decodedFile.mime]);

  const handleSwapText = () => {
    if (!textResult.output || textResult.error) {
      setTextDirection((d) => (d === 'encode' ? 'decode' : 'encode'));
      return;
    }
    setTextInput(textResult.output);
    setTextDirection((d) => (d === 'encode' ? 'decode' : 'encode'));
    setTextCopied(false);
  };

  const handleCopyTextOutput = async () => {
    if (!textResult.output) return;
    try {
      await navigator.clipboard.writeText(textResult.output);
      setTextCopied(true);
      window.setTimeout(() => setTextCopied(false), 1800);
    } catch {
      setTextCopied(false);
    }
  };

  const handleCopyFileOutput = async () => {
    if (!fileBase64) return;
    try {
      await navigator.clipboard.writeText(fileBase64);
      setFileCopied(true);
      window.setTimeout(() => setFileCopied(false), 1800);
    } catch {
      setFileCopied(false);
    }
  };

  const handleReset = () => {
    if (mode === 'text') {
      setTextInput('');
      setTextCopied(false);
      return;
    }
    if (fileDirection === 'to-base64') {
      setFiles([]);
      setFileBase64('');
      setFileEncodeError(null);
      setFileCopied(false);
    } else {
      setDecodeFileInput('');
      setCustomFilename('');
      setCustomMime('');
    }
  };

  const hasContent =
    mode === 'text'
      ? Boolean(textInput)
      : fileDirection === 'to-base64'
        ? Boolean(selectedFile)
        : Boolean(decodeFileInput || customFilename || customMime);

  return (
    <ToolLayout
      title="Base64 Encoder & Decoder"
      description="Encode or decode UTF-8 text (including Hindi and Marathi) and convert files or images to Base64 and back, with URL-safe support."
      onBack={onBack}
      backLabel="More Tools"
      onReset={hasContent ? handleReset : undefined}
      dropzone={
        <div className="space-y-[var(--space-5)]">
          {/* Explicit not-encryption note */}
          <div
            role="note"
            className="flex items-start gap-2.5 rounded-[var(--radius-md)] border px-[var(--space-4)] py-[var(--space-3)] text-[var(--text-sm)]"
            style={{
              backgroundColor: 'var(--color-accent-soft)',
              borderColor: 'var(--color-border)',
              color: 'var(--color-text)',
            }}
          >
            <Info
              size={17}
              className="mt-0.5 shrink-0"
              style={{ color: 'var(--color-accent)' }}
              aria-hidden="true"
            />
            <p className="leading-snug">
              <strong>Base64 is not encryption.</strong> Anyone can decode it instantly—do not use it to hide passwords or private secrets.
            </p>
          </div>

          {/* Main mode tabs */}
          <div
            role="tablist"
            aria-label="Base64 mode"
            className="grid max-w-sm grid-cols-2 gap-1 rounded-[var(--radius-md)] border p-1"
            style={{
              backgroundColor: 'var(--color-bg)',
              borderColor: 'var(--color-border)',
            }}
          >
            {(
              [
                { id: 'text', label: 'Text (UTF-8)' },
                { id: 'file', label: 'File / Image' },
              ] as const
            ).map((opt) => {
              const active = mode === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setMode(opt.id)}
                  className="min-h-[40px] rounded-[var(--radius-sm)] px-3 text-[var(--text-sm)] font-medium transition-colors"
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

          {mode === 'text' ? (
            <div className="space-y-[var(--space-4)]">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div
                  role="group"
                  aria-label="Text conversion direction"
                  className="inline-grid grid-cols-2 gap-1 rounded-[var(--radius-md)] border p-1"
                  style={{
                    backgroundColor: 'var(--color-bg)',
                    borderColor: 'var(--color-border)',
                  }}
                >
                  {(
                    [
                      { id: 'encode', label: 'Encode' },
                      { id: 'decode', label: 'Decode' },
                    ] as const
                  ).map((opt) => {
                    const active = textDirection === opt.id;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        aria-pressed={active}
                        onClick={() => {
                          setTextDirection(opt.id);
                          setTextCopied(false);
                        }}
                        className="min-h-[36px] rounded-[var(--radius-sm)] px-3.5 text-[var(--text-xs)] font-semibold transition-colors"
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

                <label
                  className="flex cursor-pointer items-center gap-2 text-[var(--text-xs)] font-medium"
                  style={{ color: 'var(--color-text)' }}
                >
                  <input
                    type="checkbox"
                    checked={textUrlSafe}
                    onChange={(e) => setTextUrlSafe(e.target.checked)}
                    className="h-4 w-4 accent-[var(--color-accent)]"
                  />
                  <span>URL-safe (- _ without =)</span>
                </label>
              </div>

              {/* Text Input */}
              <div className="space-y-1.5">
                <div className="flex items-center justify-between gap-2">
                  <label
                    htmlFor="b64-text-input"
                    className="text-[var(--text-sm)] font-medium"
                    style={{ color: 'var(--color-text)' }}
                  >
                    {textDirection === 'encode' ? 'Plain text (UTF-8)' : 'Base64 string'}
                  </label>
                  {textInput && !textResult.error && (
                    <span
                      className="text-[var(--text-xs)] tabular-nums"
                      style={{ color: 'var(--color-text-muted)' }}
                    >
                      {textDirection === 'encode'
                        ? `${textResult.inputBytes} bytes`
                        : `${textResult.inputBytes} chars`}
                    </span>
                  )}
                </div>
                <textarea
                  id="b64-text-input"
                  rows={5}
                  value={textInput}
                  onChange={(e) => {
                    setTextInput(e.target.value);
                    setTextCopied(false);
                  }}
                  placeholder={
                    textDirection === 'encode'
                      ? 'Type or paste English, हिन्दी, मराठी, or any UTF-8 text…'
                      : 'Paste standard or URL-safe Base64 to decode…'
                  }
                  className={`w-full resize-y rounded-[var(--radius-lg)] border p-[var(--space-4)] leading-relaxed focus-visible:outline-2 focus-visible:outline-offset-2 ${
                    textDirection === 'decode' ? 'font-mono' : ''
                  }`}
                  style={{
                    backgroundColor: 'var(--color-surface)',
                    borderColor: 'var(--color-border)',
                    color: 'var(--color-text)',
                    fontSize: 'var(--text-sm)',
                    outlineColor: 'var(--color-accent)',
                  }}
                />
              </div>

              {/* Action row */}
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={handleSwapText}
                  className="inline-flex min-h-[40px] items-center gap-1.5 rounded-[var(--radius-md)] border px-3.5 text-[var(--text-xs)] font-medium"
                  style={{
                    backgroundColor: 'var(--color-surface)',
                    borderColor: 'var(--color-border)',
                    color: 'var(--color-text)',
                  }}
                >
                  <ArrowLeftRight size={14} aria-hidden="true" />
                  <span>Swap</span>
                </button>
                <button
                  type="button"
                  disabled={!textResult.output}
                  onClick={() => void handleCopyTextOutput()}
                  className="inline-flex min-h-[40px] items-center gap-1.5 rounded-[var(--radius-md)] px-4 text-[var(--text-xs)] font-semibold text-white transition-opacity disabled:opacity-45"
                  style={{ backgroundColor: 'var(--color-accent)' }}
                >
                  {textCopied ? (
                    <Check size={14} aria-hidden="true" />
                  ) : (
                    <Copy size={14} aria-hidden="true" />
                  )}
                  <span>{textCopied ? 'Copied' : 'Copy output'}</span>
                </button>
              </div>

              {/* Text Output */}
              {textResult.error ? (
                <div
                  role="alert"
                  className="flex items-start gap-2 rounded-[var(--radius-md)] px-3 py-2.5 text-[var(--text-xs)] font-medium"
                  style={{
                    backgroundColor: 'var(--color-error-soft)',
                    color: 'var(--color-error)',
                  }}
                >
                  <AlertCircle size={15} className="mt-0.5 shrink-0" aria-hidden="true" />
                  <span>{textResult.error}</span>
                </div>
              ) : (
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between gap-2">
                    <label
                      htmlFor="b64-text-output"
                      className="text-[var(--text-sm)] font-medium"
                      style={{ color: 'var(--color-text)' }}
                    >
                      {textDirection === 'encode' ? 'Base64 output' : 'Decoded text (UTF-8)'}
                    </label>
                    {textResult.output && (
                      <span
                        className="text-[var(--text-xs)] tabular-nums"
                        style={{ color: 'var(--color-text-muted)' }}
                      >
                        {textDirection === 'encode'
                          ? `${textResult.outputBytes} chars`
                          : `${textResult.outputBytes} bytes`}
                      </span>
                    )}
                  </div>
                  <textarea
                    id="b64-text-output"
                    readOnly
                    rows={5}
                    value={textResult.output}
                    placeholder="Output will appear here…"
                    className={`w-full resize-y rounded-[var(--radius-lg)] border p-[var(--space-4)] leading-relaxed ${
                      textDirection === 'encode' ? 'font-mono break-all' : ''
                    }`}
                    style={{
                      backgroundColor: 'var(--color-bg)',
                      borderColor: 'var(--color-border)',
                      color: 'var(--color-text)',
                      fontSize: 'var(--text-sm)',
                    }}
                  />
                </div>
              )}
            </div>
          ) : (
            <div className="space-y-[var(--space-4)]">
              <div
                role="group"
                aria-label="File conversion direction"
                className="inline-grid grid-cols-2 gap-1 rounded-[var(--radius-md)] border p-1"
                style={{
                  backgroundColor: 'var(--color-bg)',
                  borderColor: 'var(--color-border)',
                }}
              >
                {(
                  [
                    { id: 'to-base64', label: 'File to Base64' },
                    { id: 'to-file', label: 'Base64 to File' },
                  ] as const
                ).map((opt) => {
                  const active = fileDirection === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      aria-pressed={active}
                      onClick={() => setFileDirection(opt.id)}
                      className="min-h-[36px] rounded-[var(--radius-sm)] px-3.5 text-[var(--text-xs)] font-semibold transition-colors"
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

              {fileDirection === 'to-base64' ? (
                <div className="space-y-[var(--space-4)]">
                  <div
                    role="note"
                    className="flex items-start gap-2 rounded-[var(--radius-md)] border px-3 py-2 text-[var(--text-xs)]"
                    style={{
                      backgroundColor: 'var(--color-warning-soft)',
                      borderColor: 'var(--color-border)',
                      color: 'var(--color-warning)',
                    }}
                  >
                    <AlertTriangle size={15} className="mt-0.5 shrink-0" aria-hidden="true" />
                    <p className="leading-snug">
                      Base64 output is about 33% larger than the original file. Large files may be slow on phones.
                    </p>
                  </div>

                  <FileDropzone
                    files={files}
                    onFilesChange={setFiles}
                    multiple={false}
                    label="Choose any file or image"
                    hint="Converted to Base64 locally in browser memory"
                  />

                  <div className="flex flex-wrap items-center gap-4">
                    <label
                      className="flex cursor-pointer items-center gap-2 text-[var(--text-xs)] font-medium"
                      style={{ color: 'var(--color-text)' }}
                    >
                      <input
                        type="checkbox"
                        checked={includeDataUri}
                        onChange={(e) => {
                          setIncludeDataUri(e.target.checked);
                          if (e.target.checked) setFileUrlSafe(false);
                        }}
                        className="h-4 w-4 accent-[var(--color-accent)]"
                      />
                      <span>Include data: URI prefix</span>
                    </label>
                    <label
                      className="flex cursor-pointer items-center gap-2 text-[var(--text-xs)] font-medium"
                      style={{ color: 'var(--color-text)' }}
                    >
                      <input
                        type="checkbox"
                        checked={fileUrlSafe}
                        onChange={(e) => {
                          setFileUrlSafe(e.target.checked);
                          if (e.target.checked) setIncludeDataUri(false);
                        }}
                        className="h-4 w-4 accent-[var(--color-accent)]"
                      />
                      <span>URL-safe (- _ without =)</span>
                    </label>
                  </div>

                  {selectedImageUrl && (
                    <div
                      className="flex items-center gap-3 rounded-[var(--radius-md)] border p-3"
                      style={{
                        backgroundColor: 'var(--color-surface)',
                        borderColor: 'var(--color-border)',
                      }}
                    >
                      <img
                        src={selectedImageUrl}
                        alt={selectedFile?.name ?? 'Selected image preview'}
                        className="h-16 w-16 rounded border object-contain"
                        style={{ borderColor: 'var(--color-border)' }}
                      />
                      <div className="min-w-0 text-[var(--text-xs)]">
                        <p className="truncate font-medium" style={{ color: 'var(--color-text)' }}>
                          {selectedFile?.name}
                        </p>
                        <p style={{ color: 'var(--color-text-muted)' }}>
                          {selectedFile ? `${formatFileSize(selectedFile.size)} · ${selectedFile.type}` : ''}
                        </p>
                      </div>
                    </div>
                  )}

                  {fileEncodeError && (
                    <p
                      role="alert"
                      className="rounded-[var(--radius-md)] px-3 py-2 text-[var(--text-xs)] font-medium"
                      style={{
                        backgroundColor: 'var(--color-error-soft)',
                        color: 'var(--color-error)',
                      }}
                    >
                      {fileEncodeError}
                    </p>
                  )}

                  {(fileEncoding || fileBase64) && !fileEncodeError && (
                    <div className="space-y-3">
                      <div className="flex items-center justify-between gap-2">
                        <label
                          htmlFor="b64-file-output"
                          className="text-[var(--text-sm)] font-medium"
                          style={{ color: 'var(--color-text)' }}
                        >
                          Base64 output
                        </label>
                        {fileBase64 && (
                          <span
                            className="text-[var(--text-xs)] tabular-nums"
                            style={{ color: 'var(--color-text-muted)' }}
                          >
                            {fileBase64.length.toLocaleString()} chars
                          </span>
                        )}
                      </div>
                      <textarea
                        id="b64-file-output"
                        readOnly
                        rows={6}
                        value={fileEncoding ? 'Encoding…' : fileBase64}
                        className="w-full resize-y rounded-[var(--radius-lg)] border p-[var(--space-3)] font-mono text-[var(--text-xs)] break-all"
                        style={{
                          backgroundColor: 'var(--color-bg)',
                          borderColor: 'var(--color-border)',
                          color: 'var(--color-text)',
                        }}
                      />
                      <div className="flex flex-wrap items-center gap-2">
                        <button
                          type="button"
                          disabled={!fileBase64 || fileEncoding}
                          onClick={() => void handleCopyFileOutput()}
                          className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-[var(--radius-md)] border px-4 text-[var(--text-sm)] font-medium disabled:opacity-45"
                          style={{
                            backgroundColor: 'var(--color-surface)',
                            borderColor: 'var(--color-border)',
                            color: 'var(--color-text)',
                          }}
                        >
                          {fileCopied ? (
                            <Check size={15} aria-hidden="true" />
                          ) : (
                            <Copy size={15} aria-hidden="true" />
                          )}
                          <span>{fileCopied ? 'Copied' : 'Copy'}</span>
                        </button>
                        <DownloadButton
                          blob={encodedTextBlob}
                          filename={`${selectedFile?.name ?? 'encoded'}.b64.txt`}
                          label="Download .txt"
                          showSize
                        />
                      </div>
                    </div>
                  )}
                </div>
              ) : (
                <div className="space-y-[var(--space-4)]">
                  <div className="space-y-1.5">
                    <label
                      htmlFor="b64-to-file-input"
                      className="block text-[var(--text-sm)] font-medium"
                      style={{ color: 'var(--color-text)' }}
                    >
                      Paste Base64 or data: URI
                    </label>
                    <textarea
                      id="b64-to-file-input"
                      rows={6}
                      value={decodeFileInput}
                      onChange={(e) => setDecodeFileInput(e.target.value)}
                      placeholder="Paste raw Base64 (standard or URL-safe) or a data:image/png;base64,… URI"
                      className="w-full resize-y rounded-[var(--radius-lg)] border p-[var(--space-3)] font-mono text-[var(--text-xs)] break-all focus-visible:outline-2 focus-visible:outline-offset-2"
                      style={{
                        backgroundColor: 'var(--color-surface)',
                        borderColor: 'var(--color-border)',
                        color: 'var(--color-text)',
                        outlineColor: 'var(--color-accent)',
                      }}
                    />
                  </div>

                  <div className="grid grid-cols-1 gap-[var(--space-3)] sm:grid-cols-2">
                    <div className="space-y-1">
                      <label
                        htmlFor="b64-filename"
                        className="block text-[var(--text-xs)] font-medium"
                        style={{ color: 'var(--color-text)' }}
                      >
                        Filename (optional)
                      </label>
                      <input
                        id="b64-filename"
                        type="text"
                        value={customFilename}
                        onChange={(e) => setCustomFilename(e.target.value)}
                        placeholder={decodedFile.filename}
                        className="min-h-[42px] w-full rounded-[var(--radius-md)] border px-3 text-[var(--text-sm)]"
                        style={{
                          backgroundColor: 'var(--color-bg)',
                          borderColor: 'var(--color-border)',
                          color: 'var(--color-text)',
                        }}
                      />
                    </div>
                    <div className="space-y-1">
                      <label
                        htmlFor="b64-mime"
                        className="block text-[var(--text-xs)] font-medium"
                        style={{ color: 'var(--color-text)' }}
                      >
                        MIME type (optional)
                      </label>
                      <input
                        id="b64-mime"
                        type="text"
                        value={customMime}
                        onChange={(e) => setCustomMime(e.target.value)}
                        placeholder={decodedFile.detectedMime ?? 'application/octet-stream'}
                        className="min-h-[42px] w-full rounded-[var(--radius-md)] border px-3 text-[var(--text-sm)]"
                        style={{
                          backgroundColor: 'var(--color-bg)',
                          borderColor: 'var(--color-border)',
                          color: 'var(--color-text)',
                        }}
                      />
                    </div>
                  </div>

                  {decodedFile.error && (
                    <div
                      role="alert"
                      className="flex items-start gap-2 rounded-[var(--radius-md)] px-3 py-2.5 text-[var(--text-xs)] font-medium"
                      style={{
                        backgroundColor: 'var(--color-error-soft)',
                        color: 'var(--color-error)',
                      }}
                    >
                      <AlertCircle size={15} className="mt-0.5 shrink-0" aria-hidden="true" />
                      <span>{decodedFile.error}</span>
                    </div>
                  )}

                  {decodedFile.blob && !decodedFile.error && (
                    <div
                      className="space-y-3 rounded-[var(--radius-lg)] border p-[var(--space-4)]"
                      style={{
                        backgroundColor: 'var(--color-surface)',
                        borderColor: 'var(--color-border)',
                      }}
                    >
                      {decodedImageUrl && (
                        <img
                          src={decodedImageUrl}
                          alt="Decoded image preview"
                          className="max-h-56 rounded border object-contain"
                          style={{ borderColor: 'var(--color-border)' }}
                        />
                      )}
                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <div className="text-[var(--text-xs)]" style={{ color: 'var(--color-text-muted)' }}>
                          <span className="font-medium" style={{ color: 'var(--color-text)' }}>
                            {decodedFile.filename}
                          </span>{' '}
                          · {formatFileSize(decodedFile.size)} · {decodedFile.mime}
                        </div>
                        <DownloadButton
                          blob={decodedFile.blob}
                          filename={decodedFile.filename}
                          label="Download file"
                          showSize
                        />
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>
          )}
        </div>
      }
    />
  );
}

export default Base64Tool;
