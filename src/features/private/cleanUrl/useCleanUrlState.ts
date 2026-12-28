import { useMemo, useState } from 'react';
import { useI18n } from '../../../i18n';
import { parseAndCleanUrl, toggleKeyInSet } from './cleanUrlLogic';

export function useCleanUrlState() {
  const { t } = useI18n();
  const [input, setInput] = useState('');
  const [keptTrackingKeys, setKeptTrackingKeys] = useState<Set<string>>(() => new Set());
  const [copied, setCopied] = useState(false);
  const [copyError, setCopyError] = useState(false);

  const result = useMemo(
    () => parseAndCleanUrl(input, keptTrackingKeys),
    [input, keptTrackingKeys]
  );

  const hasTrackingParams = useMemo(
    () => result.params.some((p) => p.isTracking),
    [result.params]
  );

  const handleInputChange = (nextValue: string) => {
    setInput(nextValue);
    setKeptTrackingKeys(new Set());
    setCopied(false);
    setCopyError(false);
  };

  const toggleKeepParam = (paramId: string) => {
    setKeptTrackingKeys((prev) => toggleKeyInSet(prev, paramId));
    setCopied(false);
    setCopyError(false);
  };

  const handleCopy = async () => {
    if (!result.cleanedUrl) return;
    try {
      await navigator.clipboard.writeText(result.cleanedUrl);
      setCopyError(false);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
      setCopyError(true);
    }
  };

  const handleReset = () => {
    setInput('');
    setKeptTrackingKeys(new Set());
    setCopied(false);
    setCopyError(false);
  };

  const localizedError =
    result.errorCode === 'invalidUrl'
      ? t('cleanUrl.error.invalidUrl')
      : result.errorCode === 'missingDomain'
        ? t('cleanUrl.error.missingDomain')
        : result.error;

  const removedSummary =
    result.removedParams.length === 0
      ? t('cleanUrl.noneRemoved')
      : (result.removedParams.length === 1
          ? t('cleanUrl.removedOne')
          : t('cleanUrl.removedMany')
        ).replace('{count}', String(result.removedParams.length));

  return {
    input,
    copied,
    copyError,
    result,
    hasTrackingParams,
    localizedError,
    removedSummary,
    handleInputChange,
    toggleKeepParam,
    handleCopy,
    handleReset,
  };
}
