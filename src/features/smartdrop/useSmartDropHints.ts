import { useEffect, useState } from 'react';
import type { DetectedFileEntry } from '../../lib/fileKinds';
import type { SmartDropHint } from './smartDropHints';

export interface SmartDropHintsState {
  hints: SmartDropHint[];
  detectingHints: boolean;
  pdfPageCounts: Map<File, number>;
  resetHints: () => void;
}

/**
 * Lazily runs local SmartDrop hint and PDF page-count inspection whenever
 * the detected entry list settles. Aborts immediately on unmount or change.
 */
export function useSmartDropHints(
  entries: Array<DetectedFileEntry<File>>,
  detecting: boolean
): SmartDropHintsState {
  const [hints, setHints] = useState<SmartDropHint[]>([]);
  const [detectingHints, setDetectingHints] = useState(false);
  const [pdfPageCounts, setPdfPageCounts] = useState<Map<File, number>>(() => new Map());

  useEffect(() => {
    if (detecting || entries.length === 0) {
      setHints([]);
      setPdfPageCounts(new Map());
      setDetectingHints(false);
      return;
    }

    const controller = new AbortController();
    setHints([]);
    setPdfPageCounts(new Map());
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
    setDetectingHints(false);
  };

  return { hints, detectingHints, pdfPageCounts, resetHints };
}
