import { useMemo, type ReactNode } from 'react';
import { parseMarkdown, type MdInline } from '../../../services/markdownToPdfService';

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

export function MarkdownPreview({
  markdown,
  emptyLabel,
}: {
  markdown: string;
  emptyLabel: string;
}) {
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
