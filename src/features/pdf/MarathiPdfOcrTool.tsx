import { ScannedPdfToTextTool } from './ScannedPdfToTextTool';

export interface MarathiPdfOcrToolProps {
  onBack: () => void;
}

export function MarathiPdfOcrTool({ onBack }: MarathiPdfOcrToolProps) {
  return <ScannedPdfToTextTool onBack={onBack} language="mar" />;
}

export default MarathiPdfOcrTool;
