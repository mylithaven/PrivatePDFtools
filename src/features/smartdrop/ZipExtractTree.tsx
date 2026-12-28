import { useEffect, useRef } from 'react';
import {
  ChevronDown,
  ChevronRight,
  File as FileIcon,
  Folder,
  FolderOpen,
} from 'lucide-react';
import { useI18n } from '../../i18n';
import type { FileKind } from '../../lib/fileKinds';
import { formatFileSize } from '../../lib/format';
import { getFolderCheckState, type ZipTreeNode } from '../utilities/zipEditor/zipTree';
import { getFileKindLabel } from './smartDropUtils';

export interface ZipExtractTreeProps {
  nodes: readonly ZipTreeNode[];
  kindByPath: ReadonlyMap<string, FileKind>;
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
      className="h-5 w-5 shrink-0 cursor-pointer rounded accent-[var(--color-accent)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-accent)] disabled:cursor-not-allowed disabled:opacity-50"
    />
  );
}

interface TreeRowProps {
  node: ZipTreeNode;
  depth: number;
  kindByPath: ReadonlyMap<string, FileKind>;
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
  kindByPath,
  selectedPaths,
  expandedFolders,
  isSearching,
  onToggleFolderExpanded,
  onToggleFolderSelection,
  onToggleFileSelection,
  disabled = false,
}: TreeRowProps) {
  const { t } = useI18n();
  const indentRem = Math.min(depth, 5) * 0.75;

  if (node.type === 'folder') {
    const isExpanded = isSearching || expandedFolders.has(node.path);
    const checkState = getFolderCheckState(node, selectedPaths);
    const isChecked = checkState === 'checked';
    const isIndeterminate = checkState === 'indeterminate';

    return (
      <li>
        <div
          className="flex min-h-[44px] items-center gap-1.5 pr-3 transition-colors duration-100 hover:bg-[var(--color-bg)] motion-reduce:transition-none"
          style={{ paddingLeft: `${0.25 + indentRem}rem` }}
        >
          <button
            type="button"
            onClick={() => onToggleFolderExpanded(node.path)}
            aria-expanded={isExpanded}
            aria-label={`${isExpanded ? t('zipExtract.collapseFolder') : t('zipExtract.expandFolder')} ${node.name}`}
            className="flex h-11 w-9 shrink-0 items-center justify-center rounded-[var(--radius-sm)] text-[var(--color-text-muted)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-accent)]"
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
            ariaLabel={`${t('zipExtract.selectFolder')} ${node.name}`}
            disabled={disabled}
          />

          <button
            type="button"
            onClick={() => onToggleFolderExpanded(node.path)}
            className="flex min-h-[44px] min-w-0 flex-1 items-center gap-2 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-accent)]"
          >
            {isExpanded ? (
              <FolderOpen
                size={16}
                strokeWidth={1.75}
                className="shrink-0 text-[var(--color-accent)]"
                aria-hidden="true"
              />
            ) : (
              <Folder
                size={16}
                strokeWidth={1.75}
                className="shrink-0 text-[var(--color-accent)]"
                aria-hidden="true"
              />
            )}
            <span
              className="min-w-0 truncate text-[var(--text-sm)] font-medium text-[var(--color-text)]"
              title={node.path}
            >
              {node.name}
            </span>
          </button>

          <span className="shrink-0 tabular-nums text-[var(--text-xs)] text-[var(--color-text-muted)]">
            {formatFileSize(node.size)}
          </span>
        </div>

        {isExpanded && node.children.length > 0 && (
          <ul className="divide-y divide-[var(--color-border)] border-t border-[var(--color-border)]">
            {node.children.map((child) => (
              <TreeRow
                key={child.path}
                node={child}
                depth={depth + 1}
                kindByPath={kindByPath}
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
  const kind = kindByPath.get(node.path) ?? 'unknown';
  const kindLabel = kind === 'zip' ? t('zipExtract.nestedZipBadge') : getFileKindLabel(kind, t);

  return (
    <li>
      <label
        className={`flex min-h-[44px] cursor-pointer items-center gap-2 pr-3 py-1 transition-colors duration-100 hover:bg-[var(--color-bg)] motion-reduce:transition-none ${
          isSelected ? 'bg-[var(--color-accent-soft)]' : ''
        }`}
        style={{ paddingLeft: `${2.875 + indentRem}rem` }}
      >
        <input
          type="checkbox"
          checked={isSelected}
          onChange={() => onToggleFileSelection(node.path)}
          aria-label={`${t('zipExtract.selectFile')} ${node.path}`}
          disabled={disabled}
          className="h-5 w-5 shrink-0 cursor-pointer rounded accent-[var(--color-accent)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-accent)] disabled:cursor-not-allowed disabled:opacity-50"
        />

        <FileIcon
          size={15}
          strokeWidth={1.75}
          className={`shrink-0 ${isSelected ? 'text-[var(--color-accent)]' : 'text-[var(--color-text-muted)]'}`}
          aria-hidden="true"
        />

        <span
          className="min-w-0 flex-1 truncate text-[var(--text-sm)] text-[var(--color-text)]"
          title={node.path}
        >
          {node.name}
        </span>

        <span className="shrink-0 rounded-[var(--radius-sm)] border border-[var(--color-border)] bg-[var(--color-surface)] px-1.5 py-0.5 text-[11px] font-medium text-[var(--color-text-muted)]">
          {kindLabel}
        </span>

        <span className="shrink-0 tabular-nums text-[var(--text-xs)] text-[var(--color-text-muted)]">
          {formatFileSize(node.size)}
        </span>
      </label>
    </li>
  );
}

export function ZipExtractTree({
  nodes,
  kindByPath,
  selectedPaths,
  expandedFolders,
  isSearching,
  onToggleFolderExpanded,
  onToggleFolderSelection,
  onToggleFileSelection,
  disabled = false,
}: ZipExtractTreeProps) {
  const { t } = useI18n();

  if (nodes.length === 0) {
    return (
      <div className="rounded-[var(--radius-md)] border border-[var(--color-border)] bg-[var(--color-bg)] px-4 py-8 text-center text-[var(--text-sm)] text-[var(--color-text-muted)]">
        {isSearching ? t('zipExtract.noSearchMatches') : t('zipExtract.empty')}
      </div>
    );
  }

  return (
    <div className="max-h-[300px] overflow-x-hidden overflow-y-auto rounded-[var(--radius-md)] border border-[var(--color-border)] bg-[var(--color-surface)]">
      <ul
        aria-label={t('zipExtract.treeAriaLabel')}
        className="divide-y divide-[var(--color-border)]"
      >
        {nodes.map((node) => (
          <TreeRow
            key={node.path}
            node={node}
            depth={0}
            kindByPath={kindByPath}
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
