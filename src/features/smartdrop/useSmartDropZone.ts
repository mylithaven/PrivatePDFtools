import { useCallback, useEffect, useMemo, useRef, useState, type DragEvent } from 'react';
import { useI18n } from '../../i18n';
import {
  groupFilesByKind,
  type DetectedFileEntry,
  type GroupedFileKinds,
} from '../../lib/fileKinds';
import type { SmartDropHint } from './smartDropHints';
import {
  MAX_SMART_DROP_FILES,
  applyFileCountCap,
  hasDraggedFiles,
  isTextInputFocused,
  readClipboardFiles,
  readDroppedDataTransferFiles,
} from './smartDropUtils';

export interface SmartDropZoneState {
  files: File[];
  entries: Array<DetectedFileEntry<File>>;
  grouped: GroupedFileKinds<File> | null;
  detecting: boolean;
  hints: SmartDropHint[];
  detectingHints: boolean;
  skippedCount: number;
  error: string | null;
  isDraggingOverZone: boolean;
  draggedItemCount: number | null;
  isPageDragging: boolean;
  pickerOpen: boolean;
  openToolPicker: () => void;
  closeToolPicker: () => void;
  addFiles: (incoming: readonly File[], options?: { showEmptyError?: boolean }) => void;
  removeFile: (index: number) => void;
  removeIndices: (indices: readonly number[]) => void;
  clearFiles: () => void;
  handleZoneDragOver: (e: DragEvent<HTMLDivElement>) => void;
  handleZoneDragLeave: (e: DragEvent<HTMLDivElement>) => void;
  handleZoneDrop: (e: DragEvent<HTMLDivElement>) => void;
}

export function useSmartDropZone(): SmartDropZoneState {
  const { t } = useI18n();
  const [files, setFiles] = useState<File[]>([]);
  const [grouped, setGrouped] = useState<GroupedFileKinds<File> | null>(null);
  const [detecting, setDetecting] = useState(false);
  const [hints, setHints] = useState<SmartDropHint[]>([]);
  const [detectingHints, setDetectingHints] = useState(false);
  const [skippedCount, setSkippedCount] = useState(0);
  const [error, setError] = useState<string | null>(null);
  const [isDraggingOverZone, setIsDraggingOverZone] = useState(false);
  const [draggedItemCount, setDraggedItemCount] = useState<number | null>(null);
  const [isPageDragging, setIsPageDragging] = useState(false);
  const [pickerOpen, setPickerOpen] = useState(false);
  const [addRevision, setAddRevision] = useState(0);

  const filesRef = useRef<File[]>(files);
  filesRef.current = files;

  const dragDepthRef = useRef(0);
  const detectionRunIdRef = useRef(0);
  const handledRevisionRef = useRef(0);
  const tRef = useRef(t);
  tRef.current = t;

  useEffect(() => {
    const runId = ++detectionRunIdRef.current;

    if (files.length === 0) {
      setGrouped(null);
      setDetecting(false);
      return;
    }

    setDetecting(true);
    void groupFilesByKind(files).then((result) => {
      if (detectionRunIdRef.current !== runId) return;
      setGrouped(result);
      setDetecting(false);
    });
  }, [files]);

  const entries = useMemo<Array<DetectedFileEntry<File>>>(() => {
    if (!grouped) return [];
    const entryMap = new Map<File, DetectedFileEntry<File>>();
    for (const group of grouped.groups) {
      for (const entry of group.files) {
        entryMap.set(entry.file, entry);
      }
    }
    const ordered: Array<DetectedFileEntry<File>> = [];
    for (const file of files) {
      const matched = entryMap.get(file);
      if (matched) ordered.push(matched);
    }
    return ordered;
  }, [files, grouped]);

  useEffect(() => {
    if (detecting || entries.length === 0) {
      setHints([]);
      setDetectingHints(false);
      return;
    }

    const controller = new AbortController();
    setHints([]);
    setDetectingHints(true);

    void import('./smartDropHints')
      .then(({ detectSmartDropHints }) =>
        detectSmartDropHints(entries, {
          signal: controller.signal,
          onPartialHints: (partial) => {
            if (!controller.signal.aborted) {
              setHints(partial);
            }
          },
        })
      )
      .then((finalHints) => {
        if (!controller.signal.aborted) {
          setHints(finalHints);
        }
      })
      .catch(() => {
        // Ignore aborted or unexpected local inspection failures cleanly
      })
      .finally(() => {
        if (!controller.signal.aborted) {
          setDetectingHints(false);
        }
      });

    return () => {
      controller.abort();
    };
  }, [detecting, entries]);

  const addFiles = useCallback(
    (incoming: readonly File[], options?: { showEmptyError?: boolean }) => {
      if (incoming.length === 0) {
        if (options?.showEmptyError) {
          setError(tRef.current('smartDrop.error.emptyDrop'));
        }
        return;
      }

      setError(null);
      const { nextFiles, skippedCount: newlySkipped } = applyFileCountCap(
        filesRef.current,
        incoming,
        MAX_SMART_DROP_FILES
      );
      setFiles(nextFiles);
      setSkippedCount(newlySkipped);
      if (nextFiles.length > 0) {
        setAddRevision((prev) => prev + 1);
      }
    },
    []
  );

  const handleDataTransferDrop = useCallback(
    async (dataTransfer: DataTransfer | null) => {
      if (!dataTransfer) return;
      try {
        const droppedFiles = await readDroppedDataTransferFiles(dataTransfer);
        addFiles(droppedFiles, { showEmptyError: true });
      } catch {
        setError(tRef.current('smartDrop.error.readFailed'));
      }
    },
    [addFiles]
  );

  const removeFile = useCallback((index: number) => {
    setFiles((prev) => {
      const next = prev.filter((_, i) => i !== index);
      if (next.length < MAX_SMART_DROP_FILES) {
        setSkippedCount(0);
      }
      if (next.length === 0) {
        setError(null);
      }
      return next;
    });
  }, []);

  const removeIndices = useCallback((indices: readonly number[]) => {
    if (indices.length === 0) return;
    const removeSet = new Set(indices);
    setFiles((prev) => {
      const next = prev.filter((_, i) => !removeSet.has(i));
      if (next.length < MAX_SMART_DROP_FILES) {
        setSkippedCount(0);
      }
      if (next.length === 0) {
        setError(null);
      }
      return next;
    });
  }, []);

  const clearFiles = useCallback(() => {
    setFiles([]);
    setGrouped(null);
    setDetecting(false);
    setHints([]);
    setDetectingHints(false);
    setSkippedCount(0);
    setError(null);
    setPickerOpen(false);
  }, []);

  const openToolPicker = useCallback(() => {
    if (filesRef.current.length > 0) {
      setPickerOpen(true);
    }
  }, []);

  const closeToolPicker = useCallback(() => {
    setPickerOpen(false);
  }, []);

  useEffect(() => {
    if (
      !detecting &&
      grouped &&
      files.length > 0 &&
      addRevision > handledRevisionRef.current
    ) {
      handledRevisionRef.current = addRevision;
      setPickerOpen(true);
    }
  }, [addRevision, detecting, files.length, grouped]);

  const resetDragState = useCallback(() => {
    dragDepthRef.current = 0;
    setIsPageDragging(false);
    setIsDraggingOverZone(false);
    setDraggedItemCount(null);
  }, []);

  useEffect(() => {
    const onWindowDragEnter = (e: globalThis.DragEvent) => {
      if (!hasDraggedFiles(e.dataTransfer)) return;
      e.preventDefault();
      dragDepthRef.current += 1;
      setIsPageDragging(true);
    };

    const onWindowDragOver = (e: globalThis.DragEvent) => {
      if (!hasDraggedFiles(e.dataTransfer)) return;
      e.preventDefault();
      if (e.dataTransfer) {
        e.dataTransfer.dropEffect = 'copy';
      }
    };

    const onWindowDragLeave = () => {
      if (dragDepthRef.current <= 0) return;
      dragDepthRef.current = Math.max(0, dragDepthRef.current - 1);
      if (dragDepthRef.current === 0) {
        setIsPageDragging(false);
        setIsDraggingOverZone(false);
        setDraggedItemCount(null);
      }
    };

    const onWindowDrop = (e: globalThis.DragEvent) => {
      const hasFiles = hasDraggedFiles(e.dataTransfer);
      resetDragState();
      if (!hasFiles) return;
      e.preventDefault();
      void handleDataTransferDrop(e.dataTransfer);
    };

    const onWindowPaste = (e: ClipboardEvent) => {
      if (isTextInputFocused(document.activeElement) || isTextInputFocused(e.target)) {
        return;
      }
      const pasted = readClipboardFiles(e.clipboardData);
      if (pasted.length === 0) return;
      e.preventDefault();
      addFiles(pasted);
    };

    const onWindowBlur = () => {
      resetDragState();
    };

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        resetDragState();
      }
    };

    window.addEventListener('dragenter', onWindowDragEnter);
    window.addEventListener('dragover', onWindowDragOver);
    window.addEventListener('dragleave', onWindowDragLeave);
    window.addEventListener('drop', onWindowDrop);
    window.addEventListener('paste', onWindowPaste);
    window.addEventListener('blur', onWindowBlur);
    window.addEventListener('keydown', onKeyDown);

    return () => {
      window.removeEventListener('dragenter', onWindowDragEnter);
      window.removeEventListener('dragover', onWindowDragOver);
      window.removeEventListener('dragleave', onWindowDragLeave);
      window.removeEventListener('drop', onWindowDrop);
      window.removeEventListener('paste', onWindowPaste);
      window.removeEventListener('blur', onWindowBlur);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [addFiles, handleDataTransferDrop, resetDragState]);

  const handleZoneDragOver = useCallback((e: DragEvent<HTMLDivElement>) => {
    if (!hasDraggedFiles(e.dataTransfer)) return;
    e.preventDefault();
    setIsDraggingOverZone(true);
    const rawCount = e.dataTransfer?.items?.length ?? 0;
    const nextCount = rawCount > 0 ? rawCount : null;
    setDraggedItemCount((prev) => (prev === nextCount ? prev : nextCount));
  }, []);

  const handleZoneDragLeave = useCallback((e: DragEvent<HTMLDivElement>) => {
    if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
      setIsDraggingOverZone(false);
      setDraggedItemCount(null);
    }
  }, []);

  const handleZoneDrop = useCallback(
    (e: DragEvent<HTMLDivElement>) => {
      const hasFiles = hasDraggedFiles(e.dataTransfer);
      resetDragState();
      if (!hasFiles) return;
      e.preventDefault();
      e.stopPropagation();
      void handleDataTransferDrop(e.dataTransfer);
    },
    [handleDataTransferDrop, resetDragState]
  );

  return {
    files,
    entries,
    grouped,
    detecting,
    hints,
    detectingHints,
    skippedCount,
    error,
    isDraggingOverZone,
    draggedItemCount,
    isPageDragging,
    pickerOpen,
    openToolPicker,
    closeToolPicker,
    addFiles,
    removeFile,
    removeIndices,
    clearFiles,
    handleZoneDragOver,
    handleZoneDragLeave,
    handleZoneDrop,
  };
}
