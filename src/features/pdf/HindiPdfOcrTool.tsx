import { ScannedPdfToTextTool } from './ScannedPdfToTextTool';

export interface HindiPdfOcrToolProps {
  onBack: () => void;
}

export function HindiPdfOcrTool({ onBack }: HindiPdfOcrToolProps) {
  return <ScannedPdfToTextTool onBack={onBack} language="hin" />;
}

export default HindiPdfOcrTool;
