import type { Dispatch, SetStateAction } from 'react';
import type { Locale, TranslationKey } from '../../../i18n';
import { getFriendlyErrorMessage, isPasswordRequiredError } from '../../../lib';
import {
  runScannedPdfWithSession,
  type OcrWorkerSession,
} from '../../../services/ocrService';
import { renderPdfFirstPageThumbnail } from '../../../services/pdfService';
import type { PdfOcrExtractedEntry, PdfOcrQueueItem } from './scannedPdfOcrConfig';

export interface PdfOcrItemOutcome {
  ok: boolean;
  noText?: boolean;
  pageCount?: number;
  entry?: PdfOcrExtractedEntry;
}

export interface ProcessPdfOcrItemParams {
  item: PdfOcrQueueItem;
  index: number;
  total: number;
  outputName: string;
  dpi: number;
  session: OcrWorkerSession;
  signal: AbortSignal;
  locale: Locale;
  t: (key: TranslationKey) => string;
  setItems: Dispatch<SetStateAction<PdfOcrQueueItem[]>>;
  onOverallProgress: (pct: number, message: string) => void;
}

export async function processPdfOcrItem({
  item,
  index,
  total,
  outputName,
  dpi,
  session,
  signal,
  locale,
  t,
  setItems,
  onOverallProgress,
}: ProcessPdfOcrItemParams): Promise<PdfOcrItemOutcome> {
  setItems((prev) =>
    prev.map((q) =>
      q.id === item.id
        ? {
            ...q,
            status: 'processing',
            error: null,
            pageNumber: 1,
            totalPages: q.pageCount,
            pageProgress: 0,
            phase: 'rendering',
          }
        : q
    )
  );

  const itemBandStart = 12 + (index / total) * 86;
  const itemBandSpan = 86 / total;

  try {
    const ocrResult = await runScannedPdfWithSession(item.file, session, {
      dpi,
      password: item.password,
      signal,
      onPageProgress: ({ phase, pageNumber, totalPages, pageProgress }) => {
        if (signal.aborted) return;
        const pageFrac =
          (pageNumber -
            1 +
            (phase === 'recognizing' ? pageProgress / 100 : phase === 'done' ? 1 : 0)) /
          Math.max(1, totalPages);
        const overallPct = Math.min(98, Math.round(itemBandStart + pageFrac * itemBandSpan));

        const pageMsg =
          phase === 'rendering'
            ? t('pdfOcr.statusRenderingPage')
                .replace('{page}', String(pageNumber))
                .replace('{total}', String(totalPages))
            : phase === 'recognizing'
              ? t('pdfOcr.statusRecognizingPage')
                  .replace('{page}', String(pageNumber))
                  .replace('{total}', String(totalPages))
                  .replace('{pct}', String(pageProgress))
              : t('pdfOcr.statusDone');

        const statusText =
          total > 1
            ? t('pdfOcr.statusFileStep')
                .replace('{done}', String(index + 1))
                .replace('{total}', String(total))
                .replace('{step}', pageMsg)
            : pageMsg;

        onOverallProgress(overallPct, statusText);
        setItems((prev) =>
          prev.map((q) =>
            q.id === item.id ? { ...q, pageNumber, totalPages, pageProgress, phase } : q
          )
        );
      },
    });

    if (!ocrResult.hasText) {
      setItems((prev) =>
        prev.map((q) =>
          q.id === item.id
            ? {
                ...q,
                status: 'empty',
                error: t('pdfOcr.itemNoTextError'),
                phase: 'done',
                result: ocrResult,
              }
            : q
        )
      );
      return { ok: false, noText: true, pageCount: ocrResult.pageCount };
    }

    setItems((prev) =>
      prev.map((q) =>
        q.id === item.id
          ? {
              ...q,
              status: 'done',
              error: null,
              phase: 'done',
              pageProgress: 100,
              result: ocrResult,
            }
          : q
      )
    );

    return {
      ok: true,
      pageCount: ocrResult.pageCount,
      entry: {
        id: item.id,
        sourceName: item.file.name,
        outputName,
        result: ocrResult,
      },
    };
  } catch (err) {
    if (signal.aborted || (err instanceof Error && err.name === 'AbortError')) {
      throw err;
    }
    const msg = getFriendlyErrorMessage(err, locale);
    setItems((prev) =>
      prev.map((q) =>
        q.id === item.id ? { ...q, status: 'error', error: msg, phase: null } : q
      )
    );
    return { ok: false };
  }
}

export async function inspectPdfOcrMeta(params: {
  id: string;
  file: File;
  sessionId: number;
  password?: string;
  locale: Locale;
  isStale: (sessionId: number) => boolean;
  setItems: Dispatch<SetStateAction<PdfOcrQueueItem[]>>;
}): Promise<void> {
  const { id, file, sessionId, password, locale, isStale, setItems } = params;
  setItems((prev) =>
    prev.map((item) =>
      item.id === id ? { ...item, metaLoading: true, metaError: null, passwordError: null } : item
    )
  );

  try {
    const res = await renderPdfFirstPageThumbnail(file, 120, password);
    if (isStale(sessionId)) return;
    setItems((prev) =>
      prev.map((item) =>
        item.id === id
          ? {
              ...item,
              thumbnailUrl: res.thumbnailUrl,
              pageCount: res.pageCount,
              metaLoading: false,
              metaError: null,
              needsPassword: false,
              passwordError: null,
              password,
            }
          : item
      )
    );
  } catch (err) {
    if (isStale(sessionId)) return;
    const message = getFriendlyErrorMessage(err, locale);
    const isPwd = isPasswordRequiredError(err);
    setItems((prev) =>
      prev.map((item) =>
        item.id === id
          ? {
              ...item,
              metaLoading: false,
              needsPassword: isPwd,
              passwordError: isPwd && password ? message : null,
              metaError: isPwd ? null : message,
              password: undefined,
            }
          : item
      )
    );
  }
}
