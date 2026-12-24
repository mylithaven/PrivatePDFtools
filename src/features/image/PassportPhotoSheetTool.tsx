import { PassportPhotoSheetToolView } from './passportSheet/PassportPhotoSheetToolView';

export interface PassportPhotoSheetToolProps {
  onBack: () => void;
}

export function PassportPhotoSheetTool({ onBack }: PassportPhotoSheetToolProps) {
  return <PassportPhotoSheetToolView onBack={onBack} />;
}

export default PassportPhotoSheetTool;
