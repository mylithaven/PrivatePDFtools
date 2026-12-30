import type { QuickActionId } from './quickActionNaming';
import { QuickActionActionsBar } from './quickActionResults/QuickActionActionsBar';
import { QuickActionItemsList } from './quickActionResults/QuickActionItemsList';
import { QuickActionOutputSelector } from './quickActionResults/QuickActionOutputSelector';
import {
  useQuickActionResultsState,
  type QuickActionOutputChoice,
} from './quickActionResults/useQuickActionResultsState';
import type { QuickActionRunResult } from './quickActionRunner';

export type { QuickActionOutputChoice };

export interface QuickActionResultsPanelProps {
  actionId: QuickActionId;
  result: QuickActionRunResult;
  suffix: string;
  onRunAgain: () => void;
  onUseInAnotherTool?: () => void;
  onExtractZip?: (zipFile: File) => void;
}

export function QuickActionResultsPanel({
  actionId,
  result,
  suffix,
  onRunAgain,
  onUseInAnotherTool,
  onExtractZip,
}: QuickActionResultsPanelProps) {
  const {
    outputChoice,
    setOutputChoice,
    downloadingAll,
    preparingExtract,
    downloadError,
    zipStatus,
    outputNames,
    savedPercent,
    unmetTarget,
    busy,
    handleDownloadAll,
    handleExtractHere,
    handleUseInAnotherTool,
  } = useQuickActionResultsState({
    actionId,
    result,
    suffix,
    onUseInAnotherTool,
    onExtractZip,
  });

  return (
    <div className="space-y-[var(--space-4)]">
      <QuickActionOutputSelector
        totalOriginalSize={result.totalOriginalSize}
        totalNewSize={result.totalNewSize}
        itemCount={result.items.length}
        savedPercent={savedPercent}
        unmetTarget={unmetTarget}
        outputChoice={outputChoice}
        zipStatus={zipStatus}
        downloadError={downloadError}
        onOutputChoiceChange={setOutputChoice}
      />

      <QuickActionActionsBar
        outputChoice={outputChoice}
        zipStatus={zipStatus}
        busy={busy}
        downloadingAll={downloadingAll}
        preparingExtract={preparingExtract}
        hasExtractZip={Boolean(onExtractZip)}
        hasUseInAnotherTool={Boolean(onUseInAnotherTool)}
        onDownloadAll={handleDownloadAll}
        onExtractHere={handleExtractHere}
        onRunAgain={onRunAgain}
        onUseInAnotherTool={handleUseInAnotherTool}
      />

      <QuickActionItemsList
        items={result.items}
        outputNames={outputNames}
        outputChoice={outputChoice}
      />
    </div>
  );
}
