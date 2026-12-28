export interface BatchProgress {
  completed: number;
  total: number;
  percent: number;
  index: number;
}

export interface BatchRunResult<T> {
  results: T[];
  aborted: boolean;
}

export interface BatchRunnerOptions {
  signal?: AbortSignal;
  onProgress?: (progress: BatchProgress) => void;
}

function isAbortError(error: unknown): boolean {
  return error instanceof Error && error.name === 'AbortError';
}

/**
 * Processes items strictly one at a time in sequence (PERF-2),
 * respecting an optional AbortSignal and reporting completion progress.
 */
export async function runSequentialBatch<TItem, TResult>(
  items: readonly TItem[],
  worker: (item: TItem, index: number, signal?: AbortSignal) => Promise<TResult>,
  optionsOrSignal?: AbortSignal | BatchRunnerOptions,
  onProgressArg?: (progress: BatchProgress) => void
): Promise<BatchRunResult<TResult>> {
  const isOptionsObject =
    optionsOrSignal !== undefined &&
    !(optionsOrSignal instanceof AbortSignal);

  const signal = isOptionsObject ? optionsOrSignal.signal : optionsOrSignal;
  const onProgress = isOptionsObject ? optionsOrSignal.onProgress ?? onProgressArg : onProgressArg;

  const total = items.length;
  const results: TResult[] = [];

  if (signal?.aborted) {
    return { results, aborted: true };
  }

  for (let index = 0; index < total; index += 1) {
    if (signal?.aborted) {
      return { results, aborted: true };
    }

    let output: TResult;
    try {
      output = await worker(items[index], index, signal);
    } catch (error) {
      if (signal?.aborted || isAbortError(error)) {
        return { results, aborted: true };
      }
      throw error;
    }

    if (signal?.aborted) {
      return { results, aborted: true };
    }

    results.push(output);
    const completed = index + 1;
    onProgress?.({
      completed,
      total,
      percent: Math.round((completed / total) * 100),
      index,
    });
  }

  return { results, aborted: false };
}
