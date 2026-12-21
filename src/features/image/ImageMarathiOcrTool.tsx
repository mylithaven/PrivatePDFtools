import { ImageOcrTool } from './ImageOcrTool';

export interface ImageMarathiOcrToolProps {
  onBack: () => void;
}

export function ImageMarathiOcrTool({ onBack }: ImageMarathiOcrToolProps) {
  return <ImageOcrTool onBack={onBack} language="mar" />;
}

export default ImageMarathiOcrTool;
