import { IdCardMergerToolView } from './idCardMerger/IdCardMergerToolView';

export interface IdCardMergerToolProps {
  onBack: () => void;
}

export function IdCardMergerTool({ onBack }: IdCardMergerToolProps) {
  return <IdCardMergerToolView onBack={onBack} />;
}

export default IdCardMergerTool;
