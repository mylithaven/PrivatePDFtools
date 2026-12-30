import { useMemo, useState } from 'react';
import { useI18n } from '../../../i18n';
import { SAMPLE_EMAIL_HEADERS, analyzeEmailHeaders } from './emailHeaderParser';

const MAX_HEADER_SLICE_BYTES = 512 * 1024;

export function useEmailHeaderState() {
  const { t } = useI18n();
  const [rawInput, setRawInput] = useState('');
  const [files, setFiles] = useState<File[]>([]);
  const [fileError, setFileError] = useState<string | null>(null);

  const analysis = useMemo(() => {
    if (!rawInput.trim()) return null;
    return analyzeEmailHeaders(rawInput);
  }, [rawInput]);

  const handleFilesChange = async (incoming: File[]) => {
    setFiles(incoming);
    setFileError(null);
    const file = incoming[0];
    if (!file) {
      setRawInput('');
      return;
    }

    try {
      // Read only up to the first 512 KB because email headers live at the top of a .eml file
      const slice = file.slice(0, MAX_HEADER_SLICE_BYTES);
      const text = await slice.text();
      setRawInput(text);
    } catch {
      setFileError(t('emailHeader.error.readEml'));
    }
  };

  const handleLoadSample = () => {
    setFiles([]);
    setFileError(null);
    setRawInput(SAMPLE_EMAIL_HEADERS);
  };

  const handleTextChange = (nextValue: string) => {
    setFiles([]);
    setRawInput(nextValue);
  };

  const handleReset = () => {
    setRawInput('');
    setFiles([]);
    setFileError(null);
  };

  return {
    rawInput,
    files,
    fileError,
    analysis,
    handleFilesChange,
    handleLoadSample,
    handleTextChange,
    handleReset,
  };
}
