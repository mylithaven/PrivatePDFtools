import type { ToolGuideContent } from './types';
import { UTILITIES_PRIVATE_ZIP_CONTENT } from './utilitiesAndPrivate/zip';
import { UTILITIES_PRIVATE_WORD_COUNTER_CONTENT } from './utilitiesAndPrivate/word-counter';
import { UTILITIES_PRIVATE_BASE64_CONTENT } from './utilitiesAndPrivate/base64';
import { UTILITIES_PRIVATE_AGE_CALCULATOR_CONTENT } from './utilitiesAndPrivate/age-calculator';
import { UTILITIES_PRIVATE_JSON_FORMATTER_CONTENT } from './utilitiesAndPrivate/json-formatter';
import { UTILITIES_PRIVATE_CSV_JSON_CONTENT } from './utilitiesAndPrivate/csv-json';
import { UTILITIES_PRIVATE_DIFF_CHECKER_CONTENT } from './utilitiesAndPrivate/diff-checker';
import { UTILITIES_PRIVATE_JWT_DECODER_CONTENT } from './utilitiesAndPrivate/jwt-decoder';
import { UTILITIES_PRIVATE_UUID_ULID_CONTENT } from './utilitiesAndPrivate/uuid-ulid';
import { UTILITIES_PRIVATE_TIMESTAMP_CONVERTER_CONTENT } from './utilitiesAndPrivate/timestamp-converter';

export const UTILITIES_PRIVATE_TOOL_CONTENT: Record<string, ToolGuideContent> = {
  ...UTILITIES_PRIVATE_ZIP_CONTENT,
  ...UTILITIES_PRIVATE_WORD_COUNTER_CONTENT,
  ...UTILITIES_PRIVATE_BASE64_CONTENT,
  ...UTILITIES_PRIVATE_AGE_CALCULATOR_CONTENT,
  ...UTILITIES_PRIVATE_JSON_FORMATTER_CONTENT,
  ...UTILITIES_PRIVATE_CSV_JSON_CONTENT,
  ...UTILITIES_PRIVATE_DIFF_CHECKER_CONTENT,
  ...UTILITIES_PRIVATE_JWT_DECODER_CONTENT,
  ...UTILITIES_PRIVATE_UUID_ULID_CONTENT,
  ...UTILITIES_PRIVATE_TIMESTAMP_CONVERTER_CONTENT,
};
