import { useCallback, useEffect, useMemo, useRef, useState, type DragEvent } from 'react';
import { useI18n } from '../../i18n';
import {
  groupFilesByKind,
  type DetectedFileEntry,
  type GroupedFileKinds,
} from '../../lib/fileKinds';
import {
  addSmartDropFiles,
  clearSmartDropSession,
  getSmartDropSession,
  getSmartDropUndoState,
  removeSmartDropIndices,
  undoSmartDropSession,
  type SmartDropSessionSnapshot,
  type SmartDropUndoReason,
} from '../../services/smartDropSession';
import type { ImageDimensions } from '../../lib/imageDimensions';
import type { SmartDropHint } from './smartDropHints';
import { useSmartDropHints } from './useSmartDropHints';
import {
  MAX_SMART_DROP_FILES,
  applyFileCountCap,
  hasDraggedFiles,
  isTextInputFocused,
  readClipboardFiles,
  readDroppedDataTransferFiles,
} from './smartDropUtils';

export interface UseSmartDropZoneOptions {
  persistSession?: boolean;
  onFilesAccepted?: (files: readonly File[]) => void;
}

export interface SmartDropZoneState {
  files: File[];
  entries: Array<DetectedFileEntry<File>>;
  grouped: GroupedFileKinds<File> | null;
  detecting: boolean;
  hints: SmartDropHint[];
  filenameCues: SmartDropHint[];
  filenameCuesEnabled: boolean;
  toggleFilenameCues: (enabled: boolean) => void;
  detectingHints: boolean;
  pdfPageCounts: Map<File, number>;
  imageDimensions: Map<File, ImageDimensions>;
  skippedCount: number;
  canUndo: boolean;
  undoReason: SmartDropUndoReason | null;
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
  undoLastChange: () => void;
  handleZoneDragOver: (e: DragEvent<HTMLDivElement>) => void;
  handleZoneDragLeave: (e: DragEvent<HTMLDivElement>) => void;
  handleZoneDrop: (e: DragEvent<HTMLDivElement>) => void;
}

export function useSmartDropZone(options?: UseSmartDropZoneOptions): SmartDropZoneState {
  const persistSession = Boolean(options?.persistSession);
  const { t } = useI18n();
  const [files, setFiles] = useState<File[]>(() =>
    persistSession ? getSmartDropSession().files : []
  );
  const [grouped, setGrouped] = useState<GroupedFileKinds<File> | null>(null);
  const [detecting, setDetecting] = useState(() =>
    persistSession ? getSmartDropSession().files.length > 0 : false
  );
  const [skippedCount, setSkippedCount] = useState(() =>
    persistSession ? getSmartDropSession().skippedCount : 0
  );
  const [undoState, setUndoState] = useState<{
    canUndo: boolean;
    reason: SmartDropUndoReason | null;
  }>(() => (persistSession ? getSmartDropUndoState() : { canUndo: false, reason: null }));
  const [error, setError] = useState<string | null>(null);
  const [isDraggingOverZone, setIsDraggingOverZone] = useState(false);
  const [draggedItemCount, setDraggedItemCount] = useState<number | null>(null);
  const [isPageDragging, setIsPageDragging] = useState(false);
  const [pickerOpen, setPickerOpen] = useState(false);
  const [addRevision, setAddRevision] = useState(0);

  const filesRef = useRef<File[]>(files);
  filesRef.current = files;
  const skippedCountRef = useRef(skippedCount);
  skippedCountRef.current = skippedCount;
  const localUndoRef = useRef<{
    snapshot: SmartDropSessionSnapshot;
    reason: SmartDropUndoReason;
  } | null>(null);

  const dragDepthRef = useRef(0);
  const detectionRunIdRef = useRef(0);
  const handledRevisionRef = useRef(0);
  const tRef = useRef(t);
  tRef.current = t;
  const onFilesAcceptedRef = useRef(options?.onFilesAccepted);
  onFilesAcceptedRef.current = options?.onFilesAccepted;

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

  const {
    hints,
    filenameCues,
    filenameCuesEnabled,
    toggleFilenameCues,
    detectingHints,
    pdfPageCounts,
    imageDimensions,
    resetHints,
  } = useSmartDropHints(entries, detecting, persistSession);

  const addFiles = useCallback(
    (incoming: readonly File[], options?: { showEmptyError?: boolean }) => {
      if (incoming.length === 0) {
        if (options?.showEmptyError) {
          setError(tRef.current('smartDrop.error.emptyDrop'));
        }
        return;
      }

      setError(null);
      if (onFilesAcceptedRef.current) {
        onFilesAcceptedRef.current(incoming);
        return;
      }
      const next = persistSession
        ? addSmartDropFiles(incoming, MAX_SMART_DROP_FILES)
        : (() => {
            const capped = applyFileCountCap(filesRef.current, incoming, MAX_SMART_DROP_FILES);
            return { files: capped.nextFiles, skippedCount: capped.skippedCount };
          })();
      setFiles(next.files);
      setSkippedCount(next.skippedCount);
      localUndoRef.current = null;
      setUndoState(
        persistSession ? getSmartDropUndoState() : { canUndo: false, reason: null }
      );
      if (next.files.length > 0 && !persistSession) setAddRevision((prev) => prev + 1);
    },
    [persistSession]
  );

  const handleDataTransferDrop = useCallback(
    async (dataTransfer: DataTransfer | null) => {
      if (!dataTransfer) return;
      try {
        addFiles(await readDroppedDataTransferFiles(dataTransfer), { showEmptyError: true });
      } catch {
        setError(tRef.current('smartDrop.error.readFailed'));
      }
    },
    [addFiles]
  );

  const saveLocalUndo = useCallback((reason: SmartDropUndoReason) => {
    localUndoRef.current = {
      snapshot: { files: [...filesRef.current], skippedCount: skippedCountRef.current },
      reason,
    };
    setUndoState({ canUndo: true, reason });
  }, []);

  const removeIndices = useCallback(
    (indices: readonly number[]) => {
      if (indices.length === 0) return;
      if (persistSession) {
        const next = removeSmartDropIndices(indices);
        setFiles(next.files);
        setSkippedCount(next.skippedCount);
        setUndoState(getSmartDropUndoState());
        if (next.files.length === 0) setError(null);
        return;
      }
      const removeSet = new Set(indices);
      if (!filesRef.current.some((_, i) => removeSet.has(i))) return;
      saveLocalUndo('remove');
      const next = filesRef.current.filter((_, i) => !removeSet.has(i));
      setFiles(next);
      if (next.length < MAX_SMART_DROP_FILES) setSkippedCount(0);
      if (next.length === 0) setError(null);
    },
    [persistSession, saveLocalUndo]
  );

  const removeFile = useCallback((index: number) => removeIndices([index]), [removeIndices]);

  const clearFiles = useCallback(() => {
    if (persistSession) {
      clearSmartDropSession();
      setUndoState(getSmartDropUndoState());
    } else if (filesRef.current.length > 0) {
      saveLocalUndo('clear');
    }
    setFiles([]);
    setGrouped(null);
    setDetecting(false);
    resetHints();
    setSkippedCount(0);
    setError(null);
    setPickerOpen(false);
  }, [persistSession, resetHints, saveLocalUndo]);

  const undoLastChange = useCallback(() => {
    if (persistSession) {
      if (!getSmartDropUndoState().canUndo) return;
      const restored = undoSmartDropSession();
      setFiles(restored.files);
      setSkippedCount(restored.skippedCount);
      setError(null);
      setUndoState(getSmartDropUndoState());
      return;
    }
    if (!localUndoRef.current) return;
    const { snapshot } = localUndoRef.current;
    localUndoRef.current = null;
    setFiles([...snapshot.files]);
    setSkippedCount(snapshot.skippedCount);
    setError(null);
    setUndoState({ canUndo: false, reason: null });
  }, [persistSession]);

  const openToolPicker = useCallback(() => {
    if (filesRef.current.length > 0) setPickerOpen(true);
  }, []);

  const closeToolPicker = useCallback(() => setPickerOpen(false), []);

  useEffect(() => {
    if (!persistSession && !detecting && grouped && files.length > 0 && addRevision > handledRevisionRef.current) {
      handledRevisionRef.current = addRevision;
      setPickerOpen(true);
    }
  }, [addRevision, detecting, files.length, grouped, persistSession]);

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

    const onWindowBlur = () => resetDragState();
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') resetDragState();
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
    files, entries, grouped, detecting, hints, filenameCues, filenameCuesEnabled, toggleFilenameCues,
    detectingHints, pdfPageCounts, imageDimensions, skippedCount,
    canUndo: undoState.canUndo, undoReason: undoState.reason, error,
    isDraggingOverZone, draggedItemCount, isPageDragging, pickerOpen,
    openToolPicker, closeToolPicker, addFiles, removeFile, removeIndices, clearFiles, undoLastChange,
    handleZoneDragOver, handleZoneDragLeave, handleZoneDrop,
  };
}
