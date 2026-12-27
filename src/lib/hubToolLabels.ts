import { IMAGE_HUB_TOOL_LABELS } from './hubToolLabels/image';
import { PDF_HUB_TOOL_LABELS } from './hubToolLabels/pdf';
import { QR_UTILITIES_PRIVATE_HUB_TOOL_LABELS } from './hubToolLabels/qrUtilitiesPrivate';
import type { LocalizedToolSummaryPair } from './hubToolLabels/types';

export type {
  LocalizedToolSummary,
  LocalizedToolSummaryPair,
} from './hubToolLabels/types';

// One-line Hindi and Marathi names and descriptions for every tool displayed on hub pages.
// Keeps common English words (PDF, JPG, PNG, WebP, OCR, QR, UPI, ZIP, browser, file) natural.
export const HUB_TOOL_LABELS: Record<string, LocalizedToolSummaryPair> = {
  ...PDF_HUB_TOOL_LABELS,
  ...IMAGE_HUB_TOOL_LABELS,
  ...QR_UTILITIES_PRIVATE_HUB_TOOL_LABELS,
};
