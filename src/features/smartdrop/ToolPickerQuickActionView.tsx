import { useEffect, useRef, useState } from 'react';
import { ArrowLeft, Play, XCircle } from 'lucide-react';
import { useI18n } from '../../i18n';
import { normalizeError } from '../../lib/errors';
import { QuickActionImageSettings } from './QuickActionImageSettings';
import { QuickActionPdfSettings } from './QuickActionPdfSettings';
import { QuickActionResultsPanel } from './QuickActionResultsPanel';
import {
  DEFAULT_QUICK_ACTION_SETTINGS,
  type QuickActionDefinition,
  type QuickActionSettings,
} from './quickActionConfig';
import { type QuickActionId } from './quickActionNaming';
import {
  isQuickActionCancelledError,
  runQuickAction,
  type QuickActionProgress,
  type QuickActionRunResult,
} from './quickActionRunner';

export interface ToolPickerQuickActionViewProps {
  action: QuickActionDefinition;
  files: File[];
  initialPresetKb?: number;
  onBack: () => void;
  onUseResultInAnotherTool?: (resultKind: 'image' | 'pdf' | 'zip') => void;
  onExtractZip?: (zipFile: File) => void;
}

function getQuickActionResultKind(actionId: QuickActionId): 'image' | 'pdf' | 'zip' {
  if (actionId === 'create-zip') {
    return 'zip';
  }
  if (
    actionId === 'combine-pdf' ||
    actionId === 'pdf-merge' ||
    actionId === 'pdf-compress' ||
    actionId === 'pdf-split'
  ) {
    return 'pdf';
  }
  return 'image';
}

function resolveInitialTargetMode(presetKb?: number): '50' | '100' | '200' | 'custom' {
  if (presetKb === 50 || presetKb === 100 || presetKb === 200) {
    return String(presetKb) as '50' | '100' | '200';
  }
  if (typeof presetKb === 'number' && presetKb > 0) {
    return 'custom';
  }
  return '100';
}

function buildInitialSettings(presetKb?: number): QuickActionSettings {
  if (typeof presetKb !== 'number' || presetKb <= 0) {
    return DEFAULT_QUICK_ACTION_SETTINGS;
  }
  return {
    ...DEFAULT_QUICK_ACTION_SETTINGS,
    targetKb: presetKb,
    pdfCompressMode: 'target',
    pdfTargetKb: presetKb,
  };
}

export function ToolPickerQuickActionView({
  action,
  files,
  initialPresetKb,
  onBack,
  onUseResultInAnotherTool,
  onExtractZip,
}: ToolPickerQuickActionViewProps) {
  const { t } = useI18n();

  const [settings, setSettings] = useState<QuickActionSettings>(() =>
    buildInitialSettings(initialPresetKb)
  );
  const [targetMode, setTargetMode] = useState<'50' | '100' | '200' | 'custom'>(() =>
    resolveInitialTargetMode(initialPresetKb)
  );
  const [resizePreset, setResizePreset] = useState<'800' | '1280' | '1920' | 'custom'>('1280');

  const [running, setRunning] = useState(false);
  const [cancelling, setCancelling] = useState(false);
  const [progress, setProgress] = useState<QuickActionProgress>({
    percent: 0,
    currentFile: 0,
    totalFiles: files.length,
    detail: '',
  });
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [result, setResult] = useState<QuickActionRunResult | null>(null);

  const abortRef = useRef<AbortController | null>(null);

  useEffect(() => {
    setResult(null);
    setErrorMessage(null);
    setStatusMessage(null);
    setSettings(buildInitialSettings(initialPresetKb));
    setTargetMode(resolveInitialTargetMode(initialPresetKb));
  }, [action.id, initialPresetKb]);

  useEffect(() => {
    return () => {
      abortRef.current?.abort();
      abortRef.current = null;
    };
  }, []);

  const handleBack = () => {
    abortRef.current?.abort();
    onBack();
  };

  const handleCancel = () => {
    if (!abortRef.current) return;
    setCancelling(true);
    abortRef.current.abort();
  };

  const handleRun = async () => {
    if (running) return;
    const controller = new AbortController();
    abortRef.current = controller;

    setRunning(true);
    setCancelling(false);
    setErrorMessage(null);
    setStatusMessage(null);
    setResult(null);
    setProgress({
      percent: 4,
      currentFile: 1,
      totalFiles: files.length,
      detail: files[0]?.name ?? '',
    });

    try {
      const effectiveSettings: QuickActionSettings = {
        ...settings,
        preserveAspect: resizePreset !== 'custom' || settings.resizeHeight <= 0,
      };
      const out = await runQuickAction(
        action.id,
        files,
        effectiveSettings,
        (p) => setProgress(p),
        controller.signal
      );
      if (!controller.signal.aborted) {
        setResult(out);
      }
    } catch (err) {
      if (isQuickActionCancelledError(err) || controller.signal.aborted) {
        setStatusMessage(t('quickActions.cancelledNotice'));
      } else {
        setErrorMessage(normalizeError(err).message);
      }
    } finally {
      if (abortRef.current === controller) {
        abortRef.current = null;
      }
      setRunning(false);
      setCancelling(false);
    }
  };

  const fileCountLabel =
    files.length === 1
      ? t('quickActions.filesSelectedOne')
      : t('quickActions.filesSelectedMany').replace('{count}', String(files.length));

  return (
    <div className="space-y-[var(--space-4)]">
      <div className="flex flex-wrap items-center justify-between gap-[var(--space-2)]">
        <button
          type="button"
          onClick={handleBack}
          className="inline-flex min-h-[44px] items-center gap-[var(--space-2)] rounded-[var(--radius-md)] border px-[var(--space-3)] text-[var(--text-sm)] font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2"
          style={{
            backgroundColor: 'var(--color-bg)',
            borderColor: 'var(--color-border)',
            color: 'var(--color-text)',
            outlineColor: 'var(--color-accent)',
          }}
        >
          <ArrowLeft size={16} strokeWidth={1.75} aria-hidden="true" />
          <span>{t('toolPicker.backToTools')}</span>
        </button>

        <span
          className="text-[var(--text-xs)] font-medium"
          style={{ color: 'var(--color-text-muted)' }}
        >
          {fileCountLabel}
        </span>
      </div>

      {!result && (
        <div className="space-y-[var(--space-4)]">
          <QuickActionImageSettings
            actionId={action.id}
            running={running}
            settings={settings}
            targetMode={targetMode}
            resizePreset={resizePreset}
            onChangeSettings={setSettings}
            onChangeTargetMode={setTargetMode}
            onChangeResizePreset={setResizePreset}
          />

          <QuickActionPdfSettings
            actionId={action.id}
            fileCount={files.length}
            running={running}
            settings={settings}
            onChangeSettings={setSettings}
          />
        </div>
      )}

      {running && (
        <div
          className="space-y-[var(--space-2)] rounded-[var(--radius-md)] border p-[var(--space-3)]"
          style={{
            backgroundColor: 'var(--color-bg)',
            borderColor: 'var(--color-border)',
          }}
        >
          <div className="flex items-center justify-between gap-2 text-[var(--text-xs)] font-medium">
            <span style={{ color: 'var(--color-text)' }}>
              {t('quickActions.progressFile')
                .replace('{current}', String(Math.max(1, progress.currentFile)))
                .replace('{total}', String(Math.max(1, progress.totalFiles)))}
            </span>
            <span className="tabular-nums" style={{ color: 'var(--color-text-muted)' }}>
              {progress.percent}%
            </span>
          </div>
          <div
            role="progressbar"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={progress.percent}
            className="h-2 w-full overflow-hidden rounded-full"
            style={{ backgroundColor: 'var(--color-border)' }}
          >
            <div
              className="h-full transition-[width] duration-150 motion-reduce:transition-none"
              style={{
                width: `${Math.max(4, progress.percent)}%`,
                backgroundColor: 'var(--color-accent)',
              }}
            />
          </div>
          {progress.detail && (
            <p className="truncate text-[11px]" style={{ color: 'var(--color-text-muted)' }}>
              {progress.detail}
            </p>
          )}
        </div>
      )}

      {statusMessage && (
        <div
          role="status"
          className="rounded-[var(--radius-md)] border px-[var(--space-3)] py-[var(--space-2)] text-[var(--text-xs)]"
          style={{
            backgroundColor: 'var(--color-bg)',
            borderColor: 'var(--color-border)',
            color: 'var(--color-text-muted)',
          }}
        >
          {statusMessage}
        </div>
      )}

      {errorMessage && (
        <div
          role="alert"
          className="rounded-[var(--radius-md)] border px-[var(--space-3)] py-[var(--space-2)] text-[var(--text-xs)]"
          style={{
            backgroundColor: 'var(--color-warning-soft)',
            borderColor: 'var(--color-border)',
            color: 'var(--color-warning)',
          }}
        >
          {errorMessage}
        </div>
      )}

      {!result ? (
        <div className="flex flex-wrap items-center gap-[var(--space-2)]">
          {!running ? (
            <button
              type="button"
              onClick={handleRun}
              className="inline-flex min-h-[44px] items-center justify-center gap-[var(--space-2)] rounded-[var(--radius-md)] px-[var(--space-4)] text-[var(--text-sm)] font-semibold transition-opacity duration-150 hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2"
              style={{
                backgroundColor: 'var(--color-accent)',
                color: '#ffffff',
                outlineColor: 'var(--color-accent)',
              }}
            >
              <Play size={15} strokeWidth={1.75} aria-hidden="true" />
              <span>{t('quickActions.runButton')}</span>
            </button>
          ) : (
            <button
              type="button"
              onClick={handleCancel}
              disabled={cancelling}
              className="inline-flex min-h-[44px] items-center justify-center gap-[var(--space-2)] rounded-[var(--radius-md)] border px-[var(--space-4)] text-[var(--text-sm)] font-semibold transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2"
              style={{
                backgroundColor: 'var(--color-bg)',
                borderColor: 'var(--color-border)',
                color: 'var(--color-text)',
                outlineColor: 'var(--color-accent)',
              }}
            >
              <XCircle size={16} strokeWidth={1.75} aria-hidden="true" />
              <span>
                {cancelling ? t('quickActions.cancellingButton') : t('quickActions.cancelButton')}
              </span>
            </button>
          )}
        </div>
      ) : (
        <QuickActionResultsPanel
          actionId={action.id}
          result={result}
          onRunAgain={() => {
            setResult(null);
            setErrorMessage(null);
            setStatusMessage(null);
          }}
          onUseInAnotherTool={
            onUseResultInAnotherTool
              ? () => onUseResultInAnotherTool(getQuickActionResultKind(action.id))
              : undefined
          }
          onExtractZip={onExtractZip}
        />
      )}
    </div>
  );
}
