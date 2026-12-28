export interface PageToolsValidationInput {
  hasFile: boolean;
  pageCount: number | null;
  hasMetaError: boolean;
  isProcessing: boolean;
  insertEnabled: boolean;
  resizeEnabled: boolean;
  placement: 'start' | 'before' | 'after' | 'end';
  targetPage: string;
  blankCount: string;
}

export interface PageToolsValidationResult {
  parsedCount: number;
  parsedPageNum: number;
  isBlankCountValid: boolean;
  isTargetPageValid: boolean;
  canApply: boolean;
}

export function computePageToolsValidation(
  input: PageToolsValidationInput
): PageToolsValidationResult {
  const {
    hasFile,
    pageCount,
    hasMetaError,
    isProcessing,
    insertEnabled,
    resizeEnabled,
    placement,
    targetPage,
    blankCount,
  } = input;

  const numericBlankCount = Number(blankCount);
  const numericTargetPage = Number(targetPage);

  const parsedCount = Math.max(1, Math.min(100, Math.round(numericBlankCount || 0)));
  const parsedPageNum = pageCount
    ? Math.max(1, Math.min(pageCount, Math.round(numericTargetPage || 1)))
    : 1;

  const isBlankCountValid =
    !insertEnabled ||
    (Number.isFinite(numericBlankCount) && numericBlankCount >= 1 && numericBlankCount <= 100);
  const isTargetPageValid =
    !insertEnabled ||
    placement === 'start' ||
    placement === 'end' ||
    (Boolean(pageCount) &&
      Number.isFinite(numericTargetPage) &&
      numericTargetPage >= 1 &&
      numericTargetPage <= pageCount!);

  const canApply =
    hasFile &&
    Boolean(pageCount) &&
    !hasMetaError &&
    !isProcessing &&
    (insertEnabled || resizeEnabled) &&
    isBlankCountValid &&
    isTargetPageValid;

  return {
    parsedCount,
    parsedPageNum,
    isBlankCountValid,
    isTargetPageValid,
    canApply,
  };
}
