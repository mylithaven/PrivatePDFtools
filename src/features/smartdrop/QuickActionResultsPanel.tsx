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
  onRunAgain: () => void;
  onUseInAnotherTool?: () => void;
  onExtractZip?: (zipFile: File) => void;
}

export function QuickActionResultsPanel({
  actionId,
  result,
  onRunAgain,
  onUseInAnotherTool,
  onExtractZip,
}: QuickActionResultsPanelProps) {
  const {
    isSingleOutput,
    outputChoice,
    setOutputChoice,
    setSingleEditedName,
    downloadingAll,
    preparingExtract,
    downloadError,
    zipStatus,
    zipBlob,
    zipFilename,
    downloadItems,
    outputNames,
    savedPercent,
    unmetTarget,
    busy,
    handleDownloadAllSeparately,
    handleExtractHere,
    handleUseInAnotherTool,
  } = useQuickActionResultsState({
    actionId,
    result,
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
        isSingleOutput={isSingleOutput}
        downloadItems={downloadItems}
        zipBlob={zipBlob}
        zipFilename={zipFilename}
        outputChoice={outputChoice}
        zipStatus={zipStatus}
        busy={busy}
        downloadingAll={downloadingAll}
        preparingExtract={preparingExtract}
        hasExtractZip={Boolean(onExtractZip)}
        hasUseInAnotherTool={Boolean(onUseInAnotherTool)}
        onDownloadAllSeparately={handleDownloadAllSeparately}
        onSingleEditedNameChange={setSingleEditedName}
        onExtractHere={handleExtractHere}
        onRunAgain={onRunAgain}
        onUseInAnotherTool={handleUseInAnotherTool}
      />

      {!isSingleOutput && (
        <QuickActionItemsList
          items={result.items}
          outputNames={outputNames}
          outputChoice={outputChoice}
        />
      )}
    </div>
  );
}
