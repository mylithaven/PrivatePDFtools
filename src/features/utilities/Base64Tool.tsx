import { Info } from 'lucide-react';
import { ToolLayout } from '../../components/ToolLayout';
import { FilePanel } from './base64/FilePanel';
import { TextPanel } from './base64/TextPanel';
import { useBase64State } from './base64/useBase64State';

export interface Base64ToolProps {
  onBack: () => void;
}

export function Base64Tool({ onBack }: Base64ToolProps) {
  const state = useBase64State();

  return (
    <ToolLayout
      title="Base64 Encoder & Decoder"
      description="Encode or decode UTF-8 text (including Hindi and Marathi) and convert files or images to Base64 and back, with URL-safe support."
      onBack={onBack}
      backLabel="More Tools"
      onReset={state.hasContent ? state.handleReset : undefined}
      dropzone={
        <div className="space-y-[var(--space-5)]">
          {/* Explicit not-encryption note */}
          <div
            role="note"
            className="flex items-start gap-2.5 rounded-[var(--radius-md)] border px-[var(--space-4)] py-[var(--space-3)] text-[var(--text-sm)]"
            style={{
              backgroundColor: 'var(--color-accent-soft)',
              borderColor: 'var(--color-border)',
              color: 'var(--color-text)',
            }}
          >
            <Info
              size={17}
              className="mt-0.5 shrink-0"
              style={{ color: 'var(--color-accent)' }}
              aria-hidden="true"
            />
            <p className="leading-snug">
              <strong>Base64 is not encryption.</strong> Anyone can decode it instantly—do not use it to hide passwords or private secrets.
            </p>
          </div>

          {/* Main mode tabs */}
          <div
            role="tablist"
            aria-label="Base64 mode"
            className="grid max-w-sm grid-cols-2 gap-1 rounded-[var(--radius-md)] border p-1"
            style={{
              backgroundColor: 'var(--color-bg)',
              borderColor: 'var(--color-border)',
            }}
          >
            {(
              [
                { id: 'text', label: 'Text (UTF-8)' },
                { id: 'file', label: 'File / Image' },
              ] as const
            ).map((opt) => {
              const active = state.mode === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => state.setMode(opt.id)}
                  className="min-h-[40px] rounded-[var(--radius-sm)] px-3 text-[var(--text-sm)] font-medium transition-colors"
                  style={{
                    backgroundColor: active ? 'var(--color-surface)' : 'transparent',
                    color: active ? 'var(--color-text)' : 'var(--color-text-muted)',
                    boxShadow: active ? '0 1px 2px rgba(0, 0, 0, 0.06)' : 'none',
                  }}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>

          {state.mode === 'text' ? (
            <TextPanel
              textDirection={state.textDirection}
              onSelectDirection={(dir) => {
                state.setTextDirection(dir);
                state.setTextCopied(false);
              }}
              textInput={state.textInput}
              onTextInputChange={(value) => {
                state.setTextInput(value);
                state.setTextCopied(false);
              }}
              textUrlSafe={state.textUrlSafe}
              onTextUrlSafeChange={state.setTextUrlSafe}
              textCopied={state.textCopied}
              textResult={state.textResult}
              onSwapText={state.handleSwapText}
              onCopyTextOutput={() => void state.handleCopyTextOutput()}
            />
          ) : (
            <FilePanel
              fileDirection={state.fileDirection}
              onFileDirectionChange={state.setFileDirection}
              files={state.files}
              onFilesChange={state.setFiles}
              selectedFile={state.selectedFile}
              includeDataUri={state.includeDataUri}
              onIncludeDataUriChange={(checked) => {
                state.setIncludeDataUri(checked);
                if (checked) state.setFileUrlSafe(false);
              }}
              fileUrlSafe={state.fileUrlSafe}
              onFileUrlSafeChange={(checked) => {
                state.setFileUrlSafe(checked);
                if (checked) state.setIncludeDataUri(false);
              }}
              selectedImageUrl={state.selectedImageUrl}
              fileEncodeError={state.fileEncodeError}
              fileEncoding={state.fileEncoding}
              fileBase64={state.fileBase64}
              fileCopied={state.fileCopied}
              onCopyFileOutput={() => void state.handleCopyFileOutput()}
              encodedTextBlob={state.encodedTextBlob}
              decodeFileInput={state.decodeFileInput}
              onDecodeFileInputChange={state.setDecodeFileInput}
              customFilename={state.customFilename}
              onCustomFilenameChange={state.setCustomFilename}
              customMime={state.customMime}
              onCustomMimeChange={state.setCustomMime}
              decodedFile={state.decodedFile}
              decodedImageUrl={state.decodedImageUrl}
            />
          )}
        </div>
      }
    />
  );
}

export default Base64Tool;
