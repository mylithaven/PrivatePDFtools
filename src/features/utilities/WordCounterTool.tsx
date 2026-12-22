import { useMemo, useState } from 'react';
import { Check, Copy, Sparkles } from 'lucide-react';
import { ToolLayout } from '../../components/ToolLayout';

export interface WordCounterToolProps {
  onBack: () => void;
}

interface TextStats {
  words: number;
  characters: number;
  charactersNoSpaces: number;
  sentences: number;
  paragraphs: number;
  lines: number;
  readingMinutes: number;
}

interface FormLimitItem {
  label: string;
  limit: number;
  unit: 'chars' | 'words';
}

const COMMON_FORM_LIMITS: readonly FormLimitItem[] = [
  { label: 'SEO title', limit: 60, unit: 'chars' },
  { label: 'SMS / Meta description', limit: 160, unit: 'chars' },
  { label: 'LinkedIn headline', limit: 220, unit: 'chars' },
  { label: 'X / Twitter post', limit: 280, unit: 'chars' },
  { label: 'Short form / Bio', limit: 500, unit: 'chars' },
  { label: 'Short answer', limit: 250, unit: 'words' },
  { label: 'Statement / Essay', limit: 500, unit: 'words' },
];

const MINOR_TITLE_WORDS = new Set([
  'a',
  'an',
  'the',
  'and',
  'but',
  'or',
  'for',
  'nor',
  'on',
  'at',
  'to',
  'from',
  'by',
  'of',
  'in',
  'with',
]);

function computeTextStats(text: string): TextStats {
  const characters = text.length;
  const charactersNoSpaces = text.replace(/\s+/g, '').length;
  const trimmed = text.trim();
  const words = trimmed ? trimmed.split(/\s+/).length : 0;
  const lines = text ? text.split(/\r?\n/).length : 0;
  const paragraphs = trimmed
    ? trimmed
        .split(/\r?\n\s*\r?\n+/)
        .map((p) => p.trim())
        .filter(Boolean).length
    : 0;
  const sentences = trimmed
    ? trimmed
        .split(/[.!?।]+/)
        .map((s) => s.trim())
        .filter(Boolean).length
    : 0;
  const readingMinutes = words > 0 ? Math.max(1, Math.ceil(words / 200)) : 0;

  return {
    words,
    characters,
    charactersNoSpaces,
    sentences,
    paragraphs,
    lines,
    readingMinutes,
  };
}

function toTitleCase(input: string): string {
  const tokens = input.split(/(\s+)/);
  let wordIndex = 0;
  return tokens
    .map((token) => {
      if (!token || /^\s+$/.test(token)) return token;
      const lower = token.toLowerCase();
      const isFirst = wordIndex === 0;
      wordIndex += 1;
      if (!isFirst && MINOR_TITLE_WORDS.has(lower)) {
        return lower;
      }
      return lower.replace(/^([("'“‘]*)(\p{L})/u, (_, lead: string, ch: string) => `${lead}${ch.toUpperCase()}`);
    })
    .join('');
}

function cleanupExtraSpaces(input: string): string {
  return input
    .replace(/\r\n/g, '\n')
    .split('\n')
    .map((line) => line.replace(/[ \t]+/g, ' ').trim())
    .join('\n')
    .replace(/\n{3,}/g, '\n\n')
    .trim();
}

export function WordCounterTool({ onBack }: WordCounterToolProps) {
  const [text, setText] = useState('');
  const [copied, setCopied] = useState(false);

  const stats = useMemo(() => computeTextStats(text), [text]);

  const handleCopy = async () => {
    if (!text) return;
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  const statItems: Array<{ label: string; value: string | number }> = [
    { label: 'Words', value: stats.words },
    { label: 'Characters', value: stats.characters },
    { label: 'No spaces', value: stats.charactersNoSpaces },
    { label: 'Sentences', value: stats.sentences },
    { label: 'Paragraphs', value: stats.paragraphs },
    { label: 'Lines', value: stats.lines },
    { label: 'Read time', value: stats.readingMinutes ? `~${stats.readingMinutes} min` : '0 min' },
  ];

  return (
    <ToolLayout
      title="Word & Character Counter"
      description="Count words, characters, sentences, and paragraphs, convert text case, clean up extra spaces, and check common form limits—all in your browser."
      onBack={onBack}
      backLabel="More Tools"
      onReset={text ? () => setText('') : undefined}
      dropzone={
        <div className="space-y-[var(--space-5)]">
          {/* Live stats row */}
          <div className="grid grid-cols-2 gap-[var(--space-3)] sm:grid-cols-4 lg:grid-cols-7">
            {statItems.map((item) => (
              <div
                key={item.label}
                className="rounded-[var(--radius-md)] border px-[var(--space-3)] py-2.5"
                style={{
                  backgroundColor: 'var(--color-surface)',
                  borderColor: 'var(--color-border)',
                }}
              >
                <div
                  className="text-[var(--text-lg)] font-semibold tabular-nums leading-tight"
                  style={{ color: 'var(--color-text)' }}
                >
                  {item.value}
                </div>
                <div
                  className="mt-0.5 text-[var(--text-xs)]"
                  style={{ color: 'var(--color-text-muted)' }}
                >
                  {item.label}
                </div>
              </div>
            ))}
          </div>

          {/* Text area */}
          <div className="space-y-2">
            <label
              htmlFor="word-counter-input"
              className="block text-[var(--text-sm)] font-medium"
              style={{ color: 'var(--color-text)' }}
            >
              Paste or type your text
            </label>
            <textarea
              id="word-counter-input"
              rows={9}
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder="Paste your essay, application answer, caption, or note here…"
              className="w-full resize-y rounded-[var(--radius-lg)] border p-[var(--space-4)] leading-relaxed focus-visible:outline-2 focus-visible:outline-offset-2"
              style={{
                backgroundColor: 'var(--color-surface)',
                borderColor: 'var(--color-border)',
                color: 'var(--color-text)',
                fontSize: 'var(--text-sm)',
                outlineColor: 'var(--color-accent)',
              }}
            />
          </div>

          {/* Transform actions */}
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              disabled={!text}
              onClick={() => setText((prev) => prev.toUpperCase())}
              className="inline-flex min-h-[38px] items-center rounded-[var(--radius-md)] border px-3.5 text-[var(--text-xs)] font-medium transition-opacity disabled:opacity-50"
              style={{
                backgroundColor: 'var(--color-surface)',
                borderColor: 'var(--color-border)',
                color: 'var(--color-text)',
              }}
            >
              UPPERCASE
            </button>
            <button
              type="button"
              disabled={!text}
              onClick={() => setText((prev) => prev.toLowerCase())}
              className="inline-flex min-h-[38px] items-center rounded-[var(--radius-md)] border px-3.5 text-[var(--text-xs)] font-medium transition-opacity disabled:opacity-50"
              style={{
                backgroundColor: 'var(--color-surface)',
                borderColor: 'var(--color-border)',
                color: 'var(--color-text)',
              }}
            >
              lowercase
            </button>
            <button
              type="button"
              disabled={!text}
              onClick={() => setText((prev) => toTitleCase(prev))}
              className="inline-flex min-h-[38px] items-center rounded-[var(--radius-md)] border px-3.5 text-[var(--text-xs)] font-medium transition-opacity disabled:opacity-50"
              style={{
                backgroundColor: 'var(--color-surface)',
                borderColor: 'var(--color-border)',
                color: 'var(--color-text)',
              }}
            >
              Title Case
            </button>
            <button
              type="button"
              disabled={!text}
              onClick={() => setText((prev) => cleanupExtraSpaces(prev))}
              className="inline-flex min-h-[38px] items-center gap-1.5 rounded-[var(--radius-md)] border px-3.5 text-[var(--text-xs)] font-medium transition-opacity disabled:opacity-50"
              style={{
                backgroundColor: 'var(--color-surface)',
                borderColor: 'var(--color-border)',
                color: 'var(--color-text)',
              }}
            >
              <Sparkles size={14} aria-hidden="true" />
              <span>Clean extra spaces</span>
            </button>
            <button
              type="button"
              disabled={!text}
              onClick={() => void handleCopy()}
              className="inline-flex min-h-[38px] items-center gap-1.5 rounded-[var(--radius-md)] px-3.5 text-[var(--text-xs)] font-semibold text-white transition-opacity disabled:opacity-50"
              style={{ backgroundColor: 'var(--color-accent)' }}
            >
              {copied ? <Check size={14} aria-hidden="true" /> : <Copy size={14} aria-hidden="true" />}
              <span>{copied ? 'Copied' : 'Copy text'}</span>
            </button>
          </div>

          {/* Common form limits */}
          <div
            className="rounded-[var(--radius-lg)] border p-[var(--space-4)]"
            style={{
              backgroundColor: 'var(--color-surface)',
              borderColor: 'var(--color-border)',
            }}
          >
            <h2
              className="text-[var(--text-sm)] font-semibold"
              style={{ color: 'var(--color-text)' }}
            >
              Common form limits
            </h2>
            <div className="mt-[var(--space-3)] grid grid-cols-1 gap-[var(--space-3)] sm:grid-cols-2 lg:grid-cols-3">
              {COMMON_FORM_LIMITS.map((item) => {
                const current = item.unit === 'chars' ? stats.characters : stats.words;
                const diff = item.limit - current;
                const isOver = diff < 0;
                const pct = Math.min(100, Math.round((current / item.limit) * 100));
                const unitLabel = item.unit === 'chars' ? 'chars' : 'words';
                return (
                  <div
                    key={item.label}
                    className="rounded-[var(--radius-md)] border p-3"
                    style={{
                      backgroundColor: 'var(--color-bg)',
                      borderColor: isOver ? 'rgba(180, 83, 9, 0.45)' : 'var(--color-border)',
                    }}
                  >
                    <div className="flex items-baseline justify-between gap-2">
                      <span
                        className="text-[var(--text-xs)] font-medium"
                        style={{ color: 'var(--color-text)' }}
                      >
                        {item.label}
                      </span>
                      <span
                        className="text-[var(--text-xs)] font-medium tabular-nums"
                        style={{ color: isOver ? '#b45309' : 'var(--color-text-muted)' }}
                      >
                        {current} / {item.limit} {unitLabel}
                      </span>
                    </div>
                    <div
                      className="mt-2 h-1.5 w-full overflow-hidden rounded-full"
                      style={{ backgroundColor: 'var(--color-border)' }}
                    >
                      <div
                        className="h-full rounded-full transition-all duration-150"
                        style={{
                          width: `${pct}%`,
                          backgroundColor: isOver ? '#b45309' : 'var(--color-accent)',
                        }}
                      />
                    </div>
                    <p
                      className="mt-1.5 text-[var(--text-xs)] tabular-nums"
                      style={{ color: isOver ? '#b45309' : 'var(--color-text-muted)' }}
                    >
                      {isOver
                        ? `${Math.abs(diff)} ${unitLabel} over limit`
                        : `${diff} ${unitLabel} remaining`}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>

          <p className="text-[var(--text-xs)]" style={{ color: 'var(--color-text-muted)' }}>
            Everything stays in your browser memory—no text is saved or sent anywhere.
          </p>
        </div>
      }
    />
  );
}

export default WordCounterTool;
