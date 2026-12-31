import { useMemo, useRef, useState } from 'react';
import { useI18n } from '../../../i18n';
import type { EmailHeaderFileItem } from './EmailHeaderFileList';
import { SAMPLE_EMAIL_HEADERS, analyzeEmailHeaders } from './emailHeaderParser';

const MAX_HEADER_SLICE_BYTES = 512 * 1024;

export function useEmailHeaderState() {
  const { t } = useI18n();
  const [rawInput, setRawInput] = useState('');
  const [fileItems, setFileItems] = useState<EmailHeaderFileItem[]>([]);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [fileError, setFileError] = useState<string | null>(null);
  const idCounter = useRef(0);

  const files = useMemo(() => fileItems.map((item) => item.file), [fileItems]);

  const activeItem = useMemo(
    () => fileItems.find((item) => item.id === selectedId) ?? fileItems[0] ?? null,
    [fileItems, selectedId]
  );

  const analysis = useMemo(() => {
    if (fileItems.length > 0) {
      return activeItem?.analysis ?? null;
    }
    if (!rawInput.trim()) return null;
    return analyzeEmailHeaders(rawInput);
  }, [fileItems.length, activeItem, rawInput]);

  const reportEntries = useMemo(() => {
    if (fileItems.length > 0) {
      return fileItems
        .filter((item) => item.analysis && item.analysis.headers.length > 0)
        .map((item) => ({ label: item.file.name, analysis: item.analysis! }));
    }
    if (analysis && analysis.headers.length > 0) {
      return [{ label: 'email-headers', analysis }];
    }
    return [];
  }, [fileItems, analysis]);

  const activeLabel = activeItem?.file.name ?? 'email-headers';

  const handleFilesChange = async (incoming: File[]) => {
    setFileError(null);
    const existing = new Set(fileItems.map((item) => item.file));
    const added = incoming.filter((file) => !existing.has(file));
    if (added.length === 0) return;

    const loaded: EmailHeaderFileItem[] = [];
    for (const file of added) {
      idCounter.current += 1;
      const id = `eml-${idCounter.current}`;
      try {
        // Read only up to the first 512 KB because email headers live at the top of a .eml file
        const slice = file.slice(0, MAX_HEADER_SLICE_BYTES);
        const text = await slice.text();
        loaded.push({
          id,
          file,
          rawText: text,
          analysis: text.trim() ? analyzeEmailHeaders(text) : null,
          error: null,
        });
      } catch {
        loaded.push({
          id,
          file,
          rawText: '',
          analysis: null,
          error: t('emailHeader.error.readEml'),
        });
      }
    }

    setFileItems((prev) => {
      const next = [...prev, ...loaded];
      return next;
    });
    const firstLoaded = loaded[0];
    if (firstLoaded && (!selectedId || fileItems.length === 0)) {
      setSelectedId(firstLoaded.id);
      setRawInput(firstLoaded.rawText);
    }
  };

  const handleSelectItem = (id: string) => {
    const target = fileItems.find((item) => item.id === id);
    if (!target) return;
    setSelectedId(id);
    setRawInput(target.rawText);
  };

  const handleRemoveItem = (id: string) => {
    const remaining = fileItems.filter((item) => item.id !== id);
    setFileItems(remaining);
    if (activeItem?.id === id) {
      const nextActive = remaining[0] ?? null;
      setSelectedId(nextActive?.id ?? null);
      setRawInput(nextActive?.rawText ?? '');
    }
  };

  const handleLoadSample = () => {
    setFileItems([]);
    setSelectedId(null);
    setFileError(null);
    setRawInput(SAMPLE_EMAIL_HEADERS);
  };

  const handleTextChange = (nextValue: string) => {
    setFileItems([]);
    setSelectedId(null);
    setRawInput(nextValue);
  };

  const handleReset = () => {
    setRawInput('');
    setFileItems([]);
    setSelectedId(null);
    setFileError(null);
  };

  return {
    rawInput,
    files,
    fileItems,
    selectedId: activeItem?.id ?? null,
    activeLabel,
    fileError,
    analysis,
    reportEntries,
    handleFilesChange,
    handleSelectItem,
    handleRemoveItem,
    handleLoadSample,
    handleTextChange,
    handleReset,
  };
}
