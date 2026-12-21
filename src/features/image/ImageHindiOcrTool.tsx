import { ImageOcrTool } from './ImageOcrTool';

export interface ImageHindiOcrToolProps {
  onBack: () => void;
}

export function ImageHindiOcrTool({ onBack }: ImageHindiOcrToolProps) {
  return <ImageOcrTool onBack={onBack} language="hin" />;
}

export default ImageHindiOcrTool;
