import { useMemo, useState, type ReactNode } from 'react';
import { AlertTriangle, Eye, FileText, Info, PenLine } from 'lucide-react';
import { DownloadButton } from '../../components/DownloadButton';
import { FileDropzone } from '../../components/FileDropzone';
import { ProcessingStatus, type ProcessingState } from '../../components/ProcessingStatus';
import { ToolLayout } from '../../components/ToolLayout';
import { useI18n } from '../../i18n';
import { formatFileSize, getFriendlyErrorMessage } from '../../lib';
import {
  markdownToPdf,
  parseMarkdown,
  type MarkdownMarginPreset,
  type MarkdownPageSize,
  type MarkdownToPdfResult,
  type MdInline,
} from '../../services/markdownToPdfService';

export interface MarkdownToPdfToolProps {
  onBack: () => void;
}

const SAMPLE_MARKDOWN = `# Project Summary

Write or paste **Markdown** here and export it as a clean PDF using *pdf-lib*—completely in your browser.

## Highlights

- **Headings** (H1 through H6)
- *Italic*, **bold**, and ***bold italic*** text
- Ordered and unordered lists
- Inline \`code\` and fenced code blocks
- Clickable [links](https://example.com)

### Steps

1. Paste Markdown or upload a \`.md\` file
2. Check the live preview
3. Click **Export PDF**

> Note: Basic layout is used so output stays fast and lightweight with zero uploads.

\`\`\`js
function greet(name) {
  return "Hello, " + name + "!";
}
\`\`\`

---

Thank you for using Private Toolkit.`;

function renderInlines(inlines: MdInline[], keyPrefix: string): ReactNode[] {
  return inlines.map((node, idx) => {
    const key = `${keyPrefix}-${idx}`;
    switch (node.type) {
      case 'bold':
        return <strong key={key}>{renderInlines(node.children, key)}</strong>;
      case 'italic':
        return <em key={key}>{renderInlines(node.children, key)}</em>;
      case 'boldItalic':
        return (
          <strong key={key}>
            <em>{renderInlines(node.children, key)}</em>
          </strong>
        );
      case 'code':
        return (
          <code
            key={key}
            className="rounded px-1 py-0.5 font-mono text-[0.9em]"
            style={{
              backgroundColor: 'var(--color-bg)',
              border: '1px solid var(--color-border)',
            }}
          >
            {node.text}
          </code>
        );
      case 'link':
        return (
          <a
            key={key}
            href={node.url}
            target="_blank"
            rel="noopener noreferrer"
            className="underline"
            style={{ color: 'var(--color-accent)' }}
          >
            {node.text}
          </a>
        );
      case 'text':
      default:
        return <span key={key}>{node.text}</span>;
    }
  });
}

function MarkdownPreview({ markdown, emptyLabel }: { markdown: string; emptyLabel: string }) {
  const blocks = useMemo(() => parseMarkdown(markdown), [markdown]);

  if (blocks.length === 0) {
    return (
      <p className="text-[var(--text-sm)] italic" style={{ color: 'var(--color-text-muted)' }}>
        {emptyLabel}
      </p>
    );
  }

  return (
    <div className="space-y-3 text-[var(--text-sm)] leading-relaxed" style={{ color: 'var(--color-text)' }}>
      {blocks.map((block, idx) => {
        const key = `md-${idx}`;
        if (block.type === 'heading') {
          const sizeMap: Record<number, string> = {
            1: 'text-2xl font-bold pb-1.5 border-b',
            2: 'text-xl font-bold pt-2',
            3: 'text-lg font-semibold pt-1',
            4: 'text-base font-semibold',
            5: 'text-sm font-semibold',
            6: 'text-sm font-medium',
          };
          const Tag = `h${block.level}` as 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6';
          return (
            <Tag
              key={key}
              className={sizeMap[block.level]}
              style={{ borderColor: block.level === 1 ? 'var(--color-border)' : undefined }}
            >
              {renderInlines(block.inlines, key)}
            </Tag>
          );
        }

        if (block.type === 'paragraph') {
          return <p key={key}>{renderInlines(block.inlines, key)}</p>;
        }

        if (block.type === 'blockquote') {
          return (
            <blockquote
              key={key}
              className="border-l-2 pl-3 italic"
              style={{ borderColor: 'var(--color-border)', color: 'var(--color-text-muted)' }}
            >
              {renderInlines(block.inlines, key)}
            </blockquote>
          );
        }

        if (block.type === 'list') {
          const ListTag = block.ordered ? 'ol' : 'ul';
          return (
            <ListTag
              key={key}
              className={`space-y-1 pl-5 ${block.ordered ? 'list-decimal' : 'list-disc'}`}
            >
              {block.items.map((item, iIdx) => (
                <li
                  key={`${key}-li-${iIdx}`}
                  style={item.depth > 0 ? { marginLeft: `${item.depth * 16}px` } : undefined}
                >
                  {renderInlines(item.inlines, `${key}-li-${iIdx}`)}
                </li>
              ))}
            </ListTag>
          );
        }

        if (block.type === 'codeBlock') {
          return (
            <pre
              key={key}
              className="overflow-x-auto rounded-[var(--radius-md)] border p-3 font-mono text-[var(--text-xs)] leading-relaxed"
              style={{
                backgroundColor: 'var(--color-bg)',
                borderColor: 'var(--color-border)',
              }}
            >
              <code>{block.code}</code>
            </pre>
          );
        }

        if (block.type === 'hr') {
          return <hr key={key} style={{ borderColor: 'var(--color-border)' }} />;
        }

        return null;
      })}
    </div>
  );
}

export function MarkdownToPdfTool({ onBack }: MarkdownToPdfToolProps) {
  const { locale, t } = useI18n();
  const [files, setFiles] = useState<File[]>([]);
  const [markdown, setMarkdown] = useState('');
  const [mobileTab, setMobileTab] = useState<'write' | 'preview'>('write');

  const [pageSize, setPageSize] = useState<MarkdownPageSize>('a4');
  const [marginPreset, setMarginPreset] = useState<MarkdownMarginPreset>('normal');
  const [fontSize, setFontSize] = useState(11);
  const [pageNumbers, setPageNumbers] = useState(true);
  const [outputFilename, setOutputFilename] = useState('markdown-document');

  const [status, setStatus] = useState<ProcessingState>('idle');
  const [progress, setProgress] = useState(0);
  const [statusMessage, setStatusMessage] = useState('');
  const [result, setResult] = useState<MarkdownToPdfResult | null>(null);

  const isProcessing = status === 'processing';
  const hasContent = markdown.trim().length > 0;

  const clearResult = () => {
    setStatus('idle');
    setProgress(0);
    setStatusMessage('');
    setResult(null);
  };

  const handleFilesChange = (nextFiles: File[]) => {
    const selected = nextFiles.slice(0, 1);
    setFiles(selected);
    clearResult();

    if (selected.length === 0) return;
    const file = selected[0];
    const base = file.name.replace(/\.(md|markdown|txt)$/i, '').trim() || 'markdown-document';
    setOutputFilename(base);

    void file
      .text()
      .then((content) => {
        setMarkdown(content);
      })
      .catch((err) => {
        setStatus('error');
        setStatusMessage(getFriendlyErrorMessage(err, locale));
      });
  };

  const handleLoadSample = () => {
    setMarkdown(SAMPLE_MARKDOWN);
    setOutputFilename('project-summary');
    clearResult();
  };

  const handleExport = async () => {
    if (!hasContent || isProcessing) return;
    clearResult();
    setStatus('processing');
    setProgress(35);
    setStatusMessage(t('markdownToPdf.statusBuilding'));

    try {
      const output = await markdownToPdf(markdown, {
        pageSize,
        marginPreset,
        fontSize,
        pageNumbers,
        outputFilename,
      });
      setResult(output);
      setProgress(100);
      const statusTemplate =
        output.pageCount === 1
          ? t('markdownToPdf.statusCreatedOne')
          : t('markdownToPdf.statusCreatedMany');
      setStatusMessage(
        statusTemplate
          .replace('{name}', output.name)
          .replace('{count}', String(output.pageCount))
      );
      setStatus('success');
    } catch (err) {
      setStatus('error');
      setProgress(0);
      setStatusMessage(getFriendlyErrorMessage(err, locale));
    }
  };

  const handleReset = () => {
    setFiles([]);
    setMarkdown('');
    setOutputFilename('markdown-document');
    clearResult();
  };

  return (
    <ToolLayout
      title={t('markdownToPdf.title')}
      description={t('markdownToPdf.description')}
      onBack={onBack}
      backLabel={t('nav.convert')}
      onReset={hasContent || files.length > 0 || result ? handleReset : undefined}
      dropzone={
        <div className="space-y-[var(--space-4)]">
          {/* Clear basic-layout notice */}
          <div
            role="note"
            className="flex items-start gap-[var(--space-2)] rounded-[var(--radius-md)] border px-[var(--space-4)] py-[var(--space-3)] text-[var(--text-sm)]"
            style={{
              backgroundColor: 'var(--color-surface)',
              borderColor: 'var(--color-border)',
              color: 'var(--color-text-muted)',
            }}
          >
            <Info size={16} className="mt-0.5 shrink-0" style={{ color: 'var(--color-accent)' }} aria-hidden="true" />
            <span>
              <strong style={{ color: 'var(--color-text)' }}>{t('markdownToPdf.noticeTitle')}</strong>{' '}
              {t('markdownToPdf.noticeBody')}
            </span>
          </div>

          <FileDropzone
            files={files}
            onFilesChange={handleFilesChange}
            accept=".md,.markdown,.txt,text/markdown,text/plain"
            multiple={false}
            disabled={isProcessing}
            label={t('markdownToPdf.dropzone.label')}
            hint={t('markdownToPdf.dropzone.hint')}
            showFileList={true}
          />
        </div>
      }
      settings={
        <div className="space-y-[var(--space-5)]">
          {/* Editor + live preview */}
          <div
            className="space-y-[var(--space-3)] rounded-[var(--radius-lg)] border p-[var(--space-4)]"
            style={{
              backgroundColor: 'var(--color-surface)',
              borderColor: 'var(--color-border)',
            }}
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-1.5 sm:hidden">
                <button
                  type="button"
                  onClick={() => setMobileTab('write')}
                  className="inline-flex min-h-[34px] items-center gap-1.5 rounded-[var(--radius-md)] border px-3 text-[var(--text-xs)] font-medium"
                  style={{
                    backgroundColor: mobileTab === 'write' ? 'var(--color-accent)' : 'var(--color-bg)',
                    borderColor: mobileTab === 'write' ? 'var(--color-accent)' : 'var(--color-border)',
                    color: mobileTab === 'write' ? '#ffffff' : 'var(--color-text)',
                  }}
                >
                  <PenLine size={13} aria-hidden="true" />
                  <span>{t('markdownToPdf.tabWrite')}</span>
                </button>
                <button
                  type="button"
                  onClick={() => setMobileTab('preview')}
                  className="inline-flex min-h-[34px] items-center gap-1.5 rounded-[var(--radius-md)] border px-3 text-[var(--text-xs)] font-medium"
                  style={{
                    backgroundColor: mobileTab === 'preview' ? 'var(--color-accent)' : 'var(--color-bg)',
                    borderColor: mobileTab === 'preview' ? 'var(--color-accent)' : 'var(--color-border)',
                    color: mobileTab === 'preview' ? '#ffffff' : 'var(--color-text)',
                  }}
                >
                  <Eye size={13} aria-hidden="true" />
                  <span>{t('markdownToPdf.tabPreview')}</span>
                </button>
              </div>
              <span
                className="hidden text-[var(--text-sm)] font-medium sm:inline"
                style={{ color: 'var(--color-text)' }}
              >
                {t('markdownToPdf.editorTitle')}
              </span>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handleLoadSample}
                  disabled={isProcessing}
                  className="inline-flex min-h-[32px] items-center gap-1 rounded-[var(--radius-sm)] border px-2.5 text-[var(--text-xs)] font-medium"
                  style={{
                    backgroundColor: 'var(--color-bg)',
                    borderColor: 'var(--color-border)',
                    color: 'var(--color-text)',
                  }}
                >
                  <FileText size={13} aria-hidden="true" />
                  <span>{t('markdownToPdf.loadSample')}</span>
                </button>
              </div>
            </div>

            <div className="grid min-w-0 gap-[var(--space-4)] sm:grid-cols-2">
              <div className={`min-w-0 ${mobileTab === 'preview' ? 'hidden sm:block' : 'block'}`}>
                <label htmlFor="md-input" className="sr-only">
                  {t('markdownToPdf.inputLabel')}
                </label>
                <textarea
                  id="md-input"
                  value={markdown}
                  onChange={(e) => {
                    setMarkdown(e.target.value);
                    clearResult();
                  }}
                  disabled={isProcessing}
                  placeholder={t('markdownToPdf.inputPlaceholder')}
                  className="min-h-[300px] w-full resize-y rounded-[var(--radius-md)] border p-3 font-mono text-[var(--text-xs)] leading-relaxed focus-visible:outline-2 focus-visible:outline-offset-2"
                  style={{
                    backgroundColor: 'var(--color-bg)',
                    borderColor: 'var(--color-border)',
                    color: 'var(--color-text)',
                    outlineColor: 'var(--color-accent)',
                  }}
                />
              </div>

              <div
                className={`${mobileTab === 'write' ? 'hidden sm:block' : 'block'} min-w-0 min-h-[300px] max-h-[460px] overflow-y-auto rounded-[var(--radius-md)] border p-3`}
                style={{
                  backgroundColor: 'var(--color-bg)',
                  borderColor: 'var(--color-border)',
                }}
                aria-label={t('markdownToPdf.previewAria')}
              >
                <MarkdownPreview markdown={markdown} emptyLabel={t('markdownToPdf.previewEmpty')} />
              </div>
            </div>
          </div>

          {/* PDF export options */}
          <div
            className="grid gap-[var(--space-4)] rounded-[var(--radius-lg)] border p-[var(--space-4)] sm:grid-cols-2"
            style={{
              backgroundColor: 'var(--color-surface)',
              borderColor: 'var(--color-border)',
            }}
          >
            <div className="space-y-1.5">
              <span className="block text-[var(--text-sm)] font-medium" style={{ color: 'var(--color-text)' }}>
                {t('markdownToPdf.pageSizeLabel')}
              </span>
              <div className="flex flex-wrap gap-2">
                {(['a4', 'letter'] as const).map((sz) => (
                  <button
                    key={sz}
                    type="button"
                    onClick={() => {
                      setPageSize(sz);
                      clearResult();
                    }}
                    disabled={isProcessing}
                    aria-pressed={pageSize === sz}
                    className="inline-flex min-h-[38px] items-center rounded-[var(--radius-md)] border px-3 text-[var(--text-sm)] font-medium"
                    style={{
                      backgroundColor: pageSize === sz ? 'var(--color-accent)' : 'var(--color-bg)',
                      borderColor: pageSize === sz ? 'var(--color-accent)' : 'var(--color-border)',
                      color: pageSize === sz ? '#ffffff' : 'var(--color-text)',
                    }}
                  >
                    {sz === 'a4' ? t('markdownToPdf.pageSize.a4') : t('markdownToPdf.pageSize.letter')}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-1.5">
              <span className="block text-[var(--text-sm)] font-medium" style={{ color: 'var(--color-text)' }}>
                {t('markdownToPdf.marginsLabel')}
              </span>
              <div className="flex flex-wrap gap-2">
                {(['narrow', 'normal', 'wide'] as const).map((preset) => (
                  <button
                    key={preset}
                    type="button"
                    onClick={() => {
                      setMarginPreset(preset);
                      clearResult();
                    }}
                    disabled={isProcessing}
                    aria-pressed={marginPreset === preset}
                    className="inline-flex min-h-[38px] items-center rounded-[var(--radius-md)] border px-3 text-[var(--text-sm)] font-medium"
                    style={{
                      backgroundColor: marginPreset === preset ? 'var(--color-accent)' : 'var(--color-bg)',
                      borderColor: marginPreset === preset ? 'var(--color-accent)' : 'var(--color-border)',
                      color: marginPreset === preset ? '#ffffff' : 'var(--color-text)',
                    }}
                  >
                    {t(`markdownToPdf.margin.${preset}`)}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-1">
              <label htmlFor="md-font-size" className="block text-[var(--text-sm)] font-medium" style={{ color: 'var(--color-text)' }}>
                {t('markdownToPdf.fontSizeLabel')}:{' '}
                <span className="tabular-nums">
                  {fontSize} {t('markdownToPdf.unitPt')}
                </span>
              </label>
              <input
                id="md-font-size"
                type="range"
                min={9}
                max={14}
                step={1}
                value={fontSize}
                onChange={(e) => {
                  setFontSize(Number(e.target.value));
                  clearResult();
                }}
                disabled={isProcessing}
                className="h-2 w-full max-w-xs cursor-pointer accent-[var(--color-accent)]"
              />
            </div>

            <div className="space-y-1.5">
              <label htmlFor="md-filename" className="block text-[var(--text-sm)] font-medium" style={{ color: 'var(--color-text)' }}>
                {t('markdownToPdf.outputFilenameLabel')}
              </label>
              <input
                id="md-filename"
                type="text"
                value={outputFilename}
                onChange={(e) => {
                  setOutputFilename(e.target.value);
                  clearResult();
                }}
                disabled={isProcessing}
                placeholder={t('markdownToPdf.outputFilenamePlaceholder')}
                className="min-h-[38px] w-full rounded-[var(--radius-md)] border px-3 text-[var(--text-sm)]"
                style={{
                  backgroundColor: 'var(--color-bg)',
                  borderColor: 'var(--color-border)',
                  color: 'var(--color-text)',
                }}
              />
            </div>

            <label className="flex items-center gap-2 text-[var(--text-sm)] sm:col-span-2" style={{ color: 'var(--color-text)' }}>
              <input
                type="checkbox"
                checked={pageNumbers}
                onChange={(e) => {
                  setPageNumbers(e.target.checked);
                  clearResult();
                }}
                disabled={isProcessing}
                className="h-4 w-4 accent-[var(--color-accent)]"
              />
              <span>{t('markdownToPdf.pageNumbersLabel')}</span>
            </label>
          </div>
        </div>
      }
      actions={
        <div className="flex flex-wrap items-center gap-[var(--space-3)]">
          <button
            type="button"
            onClick={() => void handleExport()}
            disabled={!hasContent || isProcessing}
            className="inline-flex min-h-[44px] w-full items-center justify-center gap-[var(--space-2)] rounded-[var(--radius-md)] px-[var(--space-5)] py-[var(--space-2)] font-medium text-white transition-opacity disabled:cursor-not-allowed disabled:opacity-45 sm:w-auto"
            style={{
              backgroundColor: 'var(--color-accent)',
              fontSize: 'var(--text-sm)',
            }}
          >
            <span>
              {isProcessing ? t('markdownToPdf.actionExporting') : t('markdownToPdf.actionExport')}
            </span>
          </button>
          {!hasContent && (
            <span className="text-[var(--text-sm)]" style={{ color: 'var(--color-text-muted)' }}>
              {t('markdownToPdf.emptyHint')}
            </span>
          )}
        </div>
      }
      result={
        <>
          <ProcessingStatus state={status} progress={progress} message={statusMessage} />
          {result && status === 'success' && (
            <div className="mt-[var(--space-4)] space-y-[var(--space-3)]">
              <div
                className="flex flex-col gap-[var(--space-3)] rounded-[var(--radius-lg)] border p-[var(--space-4)] sm:flex-row sm:items-center sm:justify-between"
                style={{
                  backgroundColor: 'var(--color-surface)',
                  borderColor: 'var(--color-border)',
                }}
              >
                <div className="text-[var(--text-sm)]">
                  <p className="font-medium" style={{ color: 'var(--color-text)' }}>
                    {result.name}
                  </p>
                  <p className="tabular-nums" style={{ color: 'var(--color-text-muted)' }}>
                    {result.pageCount}{' '}
                    {result.pageCount === 1
                      ? t('markdownToPdf.pageSingular')
                      : t('markdownToPdf.pagePlural')}{' '}
                    · {formatFileSize(result.blob.size)}
                  </p>
                </div>
                <DownloadButton
                  blob={result.blob}
                  filename={result.name}
                  label={t('markdownToPdf.downloadPdf')}
                  showSize={true}
                />
              </div>

              {result.replacedUnsupportedChars > 0 && (
                <div
                  role="status"
                  className="flex items-start gap-2 rounded-[var(--radius-md)] border px-3 py-2.5 text-[var(--text-xs)]"
                  style={{
                    backgroundColor: 'var(--color-warning-soft)',
                    borderColor: 'var(--color-warning)',
                    color: 'var(--color-warning)',
                  }}
                >
                  <AlertTriangle size={14} className="mt-0.5 shrink-0" aria-hidden="true" />
                  <span>
                    {result.replacedUnsupportedChars === 1
                      ? t('markdownToPdf.replacedCharsOne')
                      : t('markdownToPdf.replacedCharsMany').replace(
                          '{count}',
                          String(result.replacedUnsupportedChars)
                        )}
                  </span>
                </div>
              )}
            </div>
          )}
        </>
      }
    />
  );
}

export default MarkdownToPdfTool;
