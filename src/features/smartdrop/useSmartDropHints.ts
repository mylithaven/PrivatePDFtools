import { useCallback, useEffect, useMemo, useState } from 'react';
import type { DetectedFileEntry } from '../../lib/fileKinds';
import type { ImageDimensions } from '../../lib/imageDimensions';
import {
  getSmartDropFilenameCuesEnabled,
  setSmartDropFilenameCuesEnabled,
} from '../../services/smartDropSession';
import { detectFilenameWorkflowCues } from './smartDropFilenameCues';
import type { SmartDropHint } from './smartDropHints';

export interface SmartDropHintsState {
  hints: SmartDropHint[];
  filenameCues: SmartDropHint[];
  filenameCuesEnabled: boolean;
  toggleFilenameCues: (enabled: boolean) => void;
  detectingHints: boolean;
  pdfPageCounts: Map<File, number>;
  imageDimensions: Map<File, ImageDimensions>;
  resetHints: () => void;
}

/**
 * Lazily runs local SmartDrop hint, PDF page-count, and image dimension inspection
 * whenever the detected entry list settles. Aborts immediately on unmount or change.
 */
export function useSmartDropHints(
  entries: Array<DetectedFileEntry<File>>,
  detecting: boolean,
  persistSession = false
): SmartDropHintsState {
  const [hints, setHints] = useState<SmartDropHint[]>([]);
  const [detectingHints, setDetectingHints] = useState(false);
  const [pdfPageCounts, setPdfPageCounts] = useState<Map<File, number>>(() => new Map());
  const [imageDimensions, setImageDimensions] = useState<Map<File, ImageDimensions>>(
    () => new Map()
  );
  const [filenameCuesEnabled, setFilenameCuesEnabled] = useState(() =>
    persistSession ? getSmartDropFilenameCuesEnabled() : false
  );

  const toggleFilenameCues = useCallback(
    (enabled: boolean) => {
      if (persistSession) {
        setFilenameCuesEnabled(setSmartDropFilenameCuesEnabled(enabled));
      } else {
        setFilenameCuesEnabled(Boolean(enabled));
      }
    },
    [persistSession]
  );

  const filenameCues = useMemo(
    () => (filenameCuesEnabled && !detecting ? detectFilenameWorkflowCues(entries) : []),
    [detecting, entries, filenameCuesEnabled]
  );

  useEffect(() => {
    if (detecting || entries.length === 0) {
      setHints([]);
      setPdfPageCounts(new Map());
      setImageDimensions(new Map());
      setDetectingHints(false);
      return;
    }

    const controller = new AbortController();
    setHints([]);
    setPdfPageCounts(new Map());
    setImageDimensions(new Map());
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
          onPdfPageCounts: (counts) => {
            if (!controller.signal.aborted) {
              setPdfPageCounts(counts);
            }
          },
          onImageDimensions: (dimensions) => {
            if (!controller.signal.aborted) {
              setImageDimensions(dimensions);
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

  const resetHints = () => {
    setHints([]);
    setPdfPageCounts(new Map());
    setImageDimensions(new Map());
    setDetectingHints(false);
  };

  return {
    hints,
    filenameCues,
    filenameCuesEnabled,
    toggleFilenameCues,
    detectingHints,
    pdfPageCounts,
    imageDimensions,
    resetHints,
  };
}
