import { useEffect, useRef } from 'react';
import {
  ChevronDown,
  ChevronRight,
  File as FileIcon,
  Folder,
  FolderOpen,
} from 'lucide-react';
import { useI18n } from '../../../i18n';
import { formatFileSize } from '../../../lib/format';
import { getFolderCheckState, type ZipTreeNode } from './zipTree';

export interface ZipTreeViewProps {
  nodes: readonly ZipTreeNode[];
  selectedPaths: ReadonlySet<string>;
  expandedFolders: ReadonlySet<string>;
  isSearching: boolean;
  onToggleFolderExpanded: (path: string) => void;
  onToggleFolderSelection: (node: ZipTreeNode) => void;
  onToggleFileSelection: (path: string) => void;
  disabled?: boolean;
}

interface IndeterminateCheckboxProps {
  checked: boolean;
  indeterminate: boolean;
  onChange: () => void;
  ariaLabel: string;
  disabled?: boolean;
}

function IndeterminateCheckbox({
  checked,
  indeterminate,
  onChange,
  ariaLabel,
  disabled = false,
}: IndeterminateCheckboxProps) {
  const ref = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (ref.current) {
      ref.current.indeterminate = indeterminate;
    }
  }, [indeterminate]);

  return (
    <input
      ref={ref}
      type="checkbox"
      checked={checked}
      onChange={onChange}
      aria-label={ariaLabel}
      disabled={disabled}
      className="h-5 w-5 shrink-0 cursor-pointer rounded accent-[var(--color-accent)] focus-visible:outline-2 focus-visible:outline-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
      style={{ outlineColor: 'var(--color-accent)' }}
    />
  );
}

interface TreeRowProps {
  node: ZipTreeNode;
  depth: number;
  selectedPaths: ReadonlySet<string>;
  expandedFolders: ReadonlySet<string>;
  isSearching: boolean;
  onToggleFolderExpanded: (path: string) => void;
  onToggleFolderSelection: (node: ZipTreeNode) => void;
  onToggleFileSelection: (path: string) => void;
  disabled?: boolean;
}

function TreeRow({
  node,
  depth,
  selectedPaths,
  expandedFolders,
  isSearching,
  onToggleFolderExpanded,
  onToggleFolderSelection,
  onToggleFileSelection,
  disabled = false,
}: TreeRowProps) {
  const { t } = useI18n();
  const indentPx = Math.min(depth, 6) * 16;

  if (node.type === 'folder') {
    const isExpanded = isSearching || expandedFolders.has(node.path);
    const checkState = getFolderCheckState(node, selectedPaths);
    const isChecked = checkState === 'checked';
    const isIndeterminate = checkState === 'indeterminate';

    return (
      <li>
        <div
          className="flex min-h-[44px] items-center gap-2 px-3 py-1 transition-colors duration-100 hover:bg-[var(--color-bg)]"
          style={{ paddingLeft: `${12 + indentPx}px` }}
        >
          <button
            type="button"
            onClick={() => onToggleFolderExpanded(node.path)}
            aria-expanded={isExpanded}
            aria-label={`${isExpanded ? t('zipEditor.collapseFolder') : t('zipEditor.expandFolder')} ${node.name}`}
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[var(--radius-sm)] focus-visible:outline-2 focus-visible:outline-offset-2"
            style={{
              color: 'var(--color-text-muted)',
              outlineColor: 'var(--color-accent)',
            }}
          >
            {isExpanded ? (
              <ChevronDown size={16} strokeWidth={1.75} aria-hidden="true" />
            ) : (
              <ChevronRight size={16} strokeWidth={1.75} aria-hidden="true" />
            )}
          </button>

          <IndeterminateCheckbox
            checked={isChecked}
            indeterminate={isIndeterminate}
            onChange={() => onToggleFolderSelection(node)}
            ariaLabel={`${t('zipEditor.selectFolder')} ${node.name}`}
            disabled={disabled}
          />

          <button
            type="button"
            onClick={() => onToggleFolderExpanded(node.path)}
            className="flex min-w-0 flex-1 items-center gap-2 text-left focus-visible:outline-2 focus-visible:outline-offset-2"
            style={{ outlineColor: 'var(--color-accent)' }}
          >
            {isExpanded ? (
              <FolderOpen
                size={16}
                strokeWidth={1.75}
                className="shrink-0"
                style={{ color: 'var(--color-accent)' }}
                aria-hidden="true"
              />
            ) : (
              <Folder
                size={16}
                strokeWidth={1.75}
                className="shrink-0"
                style={{ color: 'var(--color-accent)' }}
                aria-hidden="true"
              />
            )}
            <span
              className="min-w-0 truncate font-medium"
              style={{ color: 'var(--color-text)', fontSize: 'var(--text-sm)' }}
              title={node.path}
            >
              {node.name}
            </span>
          </button>

          <span
            className="shrink-0 tabular-nums"
            style={{ color: 'var(--color-text-muted)', fontSize: 'var(--text-xs)' }}
          >
            {formatFileSize(node.size)}
          </span>
        </div>

        {isExpanded && node.children.length > 0 && (
          <ul
            className="divide-y"
            style={{ borderColor: 'var(--color-border)' }}
          >
            {node.children.map((child) => (
              <TreeRow
                key={child.path}
                node={child}
                depth={depth + 1}
                selectedPaths={selectedPaths}
                expandedFolders={expandedFolders}
                isSearching={isSearching}
                onToggleFolderExpanded={onToggleFolderExpanded}
                onToggleFolderSelection={onToggleFolderSelection}
                onToggleFileSelection={onToggleFileSelection}
                disabled={disabled}
              />
            ))}
          </ul>
        )}
      </li>
    );
  }

  const isSelected = selectedPaths.has(node.path);

  return (
    <li>
      <label
        className="flex min-h-[44px] cursor-pointer items-center gap-2 px-3 py-1 transition-colors duration-100 hover:bg-[var(--color-bg)]"
        style={{
          paddingLeft: `${44 + indentPx}px`,
          backgroundColor: isSelected ? 'var(--color-error-soft)' : undefined,
        }}
      >
        <input
          type="checkbox"
          checked={isSelected}
          onChange={() => onToggleFileSelection(node.path)}
          aria-label={`${t('zipEditor.selectFile')} ${node.path}`}
          disabled={disabled}
          className="h-5 w-5 shrink-0 cursor-pointer rounded accent-[var(--color-accent)] focus-visible:outline-2 focus-visible:outline-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
          style={{ outlineColor: 'var(--color-accent)' }}
        />

        <FileIcon
          size={15}
          strokeWidth={1.75}
          className="shrink-0"
          style={{ color: isSelected ? 'var(--color-error)' : 'var(--color-text-muted)' }}
          aria-hidden="true"
        />

        <span
          className="min-w-0 flex-1 truncate"
          style={{
            color: isSelected ? 'var(--color-error)' : 'var(--color-text)',
            fontSize: 'var(--text-sm)',
            textDecoration: isSelected ? 'line-through' : 'none',
          }}
          title={node.path}
        >
          {node.name}
        </span>

        <span
          className="shrink-0 tabular-nums"
          style={{ color: 'var(--color-text-muted)', fontSize: 'var(--text-xs)' }}
        >
          {formatFileSize(node.size)}
        </span>
      </label>
    </li>
  );
}

export function ZipTreeView({
  nodes,
  selectedPaths,
  expandedFolders,
  isSearching,
  onToggleFolderExpanded,
  onToggleFolderSelection,
  onToggleFileSelection,
  disabled = false,
}: ZipTreeViewProps) {
  const { t } = useI18n();

  if (nodes.length === 0) {
    return (
      <div
        className="rounded-[var(--radius-md)] border px-4 py-8 text-center"
        style={{
          backgroundColor: 'var(--color-bg)',
          borderColor: 'var(--color-border)',
          color: 'var(--color-text-muted)',
          fontSize: 'var(--text-sm)',
        }}
      >
        {isSearching ? t('zipEditor.noSearchMatches') : t('zipEditor.emptyArchive')}
      </div>
    );
  }

  return (
    <div
      className="max-h-[420px] overflow-x-hidden overflow-y-auto rounded-[var(--radius-md)] border"
      style={{
        backgroundColor: 'var(--color-surface)',
        borderColor: 'var(--color-border)',
      }}
    >
      <ul
        aria-label={t('zipEditor.treeAriaLabel')}
        className="divide-y"
        style={{ borderColor: 'var(--color-border)' }}
      >
        {nodes.map((node) => (
          <TreeRow
            key={node.path}
            node={node}
            depth={0}
            selectedPaths={selectedPaths}
            expandedFolders={expandedFolders}
            isSearching={isSearching}
            onToggleFolderExpanded={onToggleFolderExpanded}
            onToggleFolderSelection={onToggleFolderSelection}
            onToggleFileSelection={onToggleFileSelection}
            disabled={disabled}
          />
        ))}
      </ul>
    </div>
  );
}
