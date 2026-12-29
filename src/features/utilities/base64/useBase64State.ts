import { useEffect, useMemo, useState } from 'react';
import { useI18n } from '../../../i18n';
import {
  MIME_TO_EXT,
  base64ToBytes,
  bytesToBase64,
  parseDataUri,
} from '../../../lib/base64';
import { localizeBase64Error } from '../devI18nHelpers';
import { hasIncoming } from '../../../services/handoffStore';

export type MainMode = 'text' | 'file';
export type TextDirection = 'encode' | 'decode';
export type FileDirection = 'to-base64' | 'to-file';

export interface TextBase64Result {
  output: string;
  error: string | null;
  inputBytes: number;
  outputBytes: number;
}

export interface DecodedFileResult {
  blob: Blob | null;
  mime: string;
  detectedMime: string | null;
  filename: string;
  size: number;
  error: string | null;
}

export function useBase64State() {
  const { t } = useI18n();
  const [mode, setMode] = useState<MainMode>(() => (hasIncoming() ? 'file' : 'text'));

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

  const selectedFile = files.length === 1 ? files[0] : null;

  // Text encode/decode computation
  const textResult = useMemo<TextBase64Result>(() => {
    if (!textInput) {
      return { output: '', error: null, inputBytes: 0, outputBytes: 0 };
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
            ? localizeBase64Error(err.message, t)
            : textDirection === 'decode'
              ? t('base64.text.errorDecodeFallback')
              : t('base64.text.errorEncodeFallback'),
        inputBytes: 0,
        outputBytes: 0,
      };
    }
  }, [textDirection, textInput, textUrlSafe, t]);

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
          setFileEncodeError(t('base64.file.errorTooLarge'));
        }
      } finally {
        if (!cancelled) setFileEncoding(false);
      }
    }

    void encodeFile();
    return () => {
      cancelled = true;
    };
  }, [selectedFile, fileUrlSafe, includeDataUri, t]);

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
  const decodedFile = useMemo<DecodedFileResult>(() => {
    if (!decodeFileInput.trim()) {
      return {
        blob: null,
        mime: '',
        detectedMime: null,
        filename: 'decoded-file.bin',
        size: 0,
        error: null,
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
        error:
          err instanceof Error
            ? localizeBase64Error(err.message, t)
            : t('base64.file.errorInvalid'),
      };
    }
  }, [decodeFileInput, customFilename, customMime, t]);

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

  const handleRemoveFileAt = (index: number) => {
    setFiles((prev) => prev.filter((_, i) => i !== index));
  };

  const hasContent =
    mode === 'text'
      ? Boolean(textInput)
      : fileDirection === 'to-base64'
        ? files.length > 0
        : Boolean(decodeFileInput || customFilename || customMime);

  return {
    mode,
    setMode,
    textDirection,
    setTextDirection,
    textInput,
    setTextInput,
    textUrlSafe,
    setTextUrlSafe,
    textCopied,
    setTextCopied,
    textResult,
    handleSwapText,
    handleCopyTextOutput,
    fileDirection,
    setFileDirection,
    files,
    setFiles,
    selectedFile,
    fileUrlSafe,
    setFileUrlSafe,
    includeDataUri,
    setIncludeDataUri,
    fileBase64,
    fileEncoding,
    fileEncodeError,
    fileCopied,
    selectedImageUrl,
    encodedTextBlob,
    handleCopyFileOutput,
    decodeFileInput,
    setDecodeFileInput,
    customFilename,
    setCustomFilename,
    customMime,
    setCustomMime,
    decodedFile,
    decodedImageUrl,
    handleRemoveFileAt,
    handleReset,
    hasContent,
  };
}
