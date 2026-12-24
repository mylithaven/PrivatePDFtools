import { ScreenshotSplitterToolView } from './screenshotSplitter/ScreenshotSplitterToolView';

export interface ScreenshotSplitterToolProps {
  onBack: () => void;
}

export function ScreenshotSplitterTool({ onBack }: ScreenshotSplitterToolProps) {
  return <ScreenshotSplitterToolView onBack={onBack} />;
}

export default ScreenshotSplitterTool;
