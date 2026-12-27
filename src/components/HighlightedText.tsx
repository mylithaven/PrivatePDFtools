import { useMemo } from 'react';

function escapeRegExp(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function getHighlightTerms(query: string): string[] {
  const words = query
    .toLowerCase()
    .replace(/[^\p{L}\p{M}\p{N}.+]+/gu, ' ')
    .trim()
    .split(/\s+/)
    .filter((w) => w.length >= 2);
  // Longest terms first so multi-letter matches take priority
  return Array.from(new Set(words)).sort((a, b) => b.length - a.length);
}

export interface HighlightedTextProps {
  text: string;
  query: string;
}

export function HighlightedText({ text, query }: HighlightedTextProps) {
  const parts = useMemo(() => {
    const terms = getHighlightTerms(query);
    if (terms.length === 0) return [{ text, match: false }];

    const pattern = new RegExp(`(${terms.map(escapeRegExp).join('|')})`, 'gi');
    const segments: Array<{ text: string; match: boolean }> = [];
    let lastIndex = 0;
    let match: RegExpExecArray | null;

    while ((match = pattern.exec(text)) !== null) {
      if (match.index > lastIndex) {
        segments.push({ text: text.slice(lastIndex, match.index), match: false });
      }
      segments.push({ text: match[0], match: true });
      lastIndex = match.index + match[0].length;
      if (match[0].length === 0) break;
    }

    if (lastIndex < text.length) {
      segments.push({ text: text.slice(lastIndex), match: false });
    }
    return segments.length > 0 ? segments : [{ text, match: false }];
  }, [text, query]);

  return (
    <>
      {parts.map((part, idx) =>
        part.match ? (
          <mark
            key={idx}
            className="rounded-[3px] px-0.5 font-semibold"
            style={{
              backgroundColor: 'var(--color-accent-soft)',
              color: 'var(--color-text)',
            }}
          >
            {part.text}
          </mark>
        ) : (
          <span key={idx}>{part.text}</span>
        )
      )}
    </>
  );
}
