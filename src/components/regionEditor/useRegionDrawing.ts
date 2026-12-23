import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type PointerEvent as ReactPointerEvent,
} from 'react';
import {
  clientPointToStageFrac,
  draftBoxToRect,
  hasSignificantMove,
  hitTestRects,
  isRectAboveMinSpan,
  pointerDeltaToStageFrac,
  type DraftBox,
  type NormalizedRect,
  type ResizeHandle,
  type UnitPoint,
} from './geometry';

interface ActiveMove<T> {
  kind: 'move';
  id: string;
  startClientX: number;
  startClientY: number;
  originX: number;
  originY: number;
  snapshot: T[];
  moved: boolean;
}

interface ActiveResize<T> {
  kind: 'resize';
  id: string;
  handle: ResizeHandle;
  startClientX: number;
  startClientY: number;
  origin: T;
  snapshot: T[];
  resized: boolean;
}

export interface UseRegionDrawingOptions<T extends NormalizedRect & { id: string }> {
  items: T[];
  minBoxFrac: number;
  disabled?: boolean;
  resetKey?: unknown;
  onSelect?: (id: string | null) => void;
  onBeginMove?: (item: T) => void;
  onCreateRect: (rect: NormalizedRect) => void;
  onMovePreview: (id: string, originX: number, originY: number, dx: number, dy: number) => void;
  onCommitMove?: (snapshot: T[]) => void;
  onResizePreview?: (id: string, origin: T, handle: ResizeHandle, dx: number, dy: number) => void;
  onCommitResize?: (snapshot: T[]) => void;
}

export function useRegionDrawing<T extends NormalizedRect & { id: string }>({
  items,
  minBoxFrac,
  disabled = false,
  resetKey,
  onSelect,
  onBeginMove,
  onCreateRect,
  onMovePreview,
  onCommitMove,
  onResizePreview,
  onCommitResize,
}: UseRegionDrawingOptions<T>) {
  const [draftBox, setDraftBox] = useState<DraftBox | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const drawPointerIdRef = useRef<number | null>(null);
  const draftBoxRef = useRef<DraftBox | null>(null);
  const actionRef = useRef<ActiveMove<T> | ActiveResize<T> | null>(null);

  useEffect(() => {
    draftBoxRef.current = null;
    drawPointerIdRef.current = null;
    actionRef.current = null;
    setDraftBox(null);
  }, [resetKey]);

  const getStagePoint = useCallback((clientX: number, clientY: number): UnitPoint => {
    const rect = stageRef.current?.getBoundingClientRect();
    if (!rect) return { x: 0, y: 0 };
    return clientPointToStageFrac(clientX, clientY, rect.left, rect.top, rect.width, rect.height);
  }, []);

  const hitTestAtClientPoint = useCallback(
    (clientX: number, clientY: number): T | null => {
      return hitTestRects(getStagePoint(clientX, clientY), items);
    },
    [getStagePoint, items]
  );

  const handleStagePointerDown = useCallback(
    (e: ReactPointerEvent<HTMLDivElement>) => {
      if (disabled) return;
      if (e.button !== 0 && e.pointerType === 'mouse') return;
      e.preventDefault();
      const pt = getStagePoint(e.clientX, e.clientY);
      onSelect?.(null);
      drawPointerIdRef.current = e.pointerId;
      const nextDraft: DraftBox = { startX: pt.x, startY: pt.y, currentX: pt.x, currentY: pt.y };
      draftBoxRef.current = nextDraft;
      setDraftBox(nextDraft);
      e.currentTarget.setPointerCapture?.(e.pointerId);
    },
    [disabled, getStagePoint, onSelect]
  );

  const handleBoxPointerDown = useCallback(
    (e: ReactPointerEvent<HTMLElement>, item: T) => {
      if (disabled) return;
      e.stopPropagation();
      e.preventDefault();
      onBeginMove?.(item);
      actionRef.current = {
        kind: 'move',
        id: item.id,
        startClientX: e.clientX,
        startClientY: e.clientY,
        originX: item.x,
        originY: item.y,
        snapshot: items,
        moved: false,
      };
      (stageRef.current ?? e.currentTarget).setPointerCapture?.(e.pointerId);
    },
    [disabled, items, onBeginMove]
  );

  const handleResizePointerDown = useCallback(
    (e: ReactPointerEvent<HTMLElement>, item: T, handle: ResizeHandle) => {
      if (disabled) return;
      e.stopPropagation();
      e.preventDefault();
      onSelect?.(item.id);
      actionRef.current = {
        kind: 'resize',
        id: item.id,
        handle,
        startClientX: e.clientX,
        startClientY: e.clientY,
        origin: { ...item },
        snapshot: items,
        resized: false,
      };
      (stageRef.current ?? e.currentTarget).setPointerCapture?.(e.pointerId);
    },
    [disabled, items, onSelect]
  );

  const handleStagePointerMove = useCallback(
    (e: ReactPointerEvent<HTMLDivElement>) => {
      const action = actionRef.current;
      if (action) {
        const rect = stageRef.current?.getBoundingClientRect();
        if (!rect) return;
        const delta = pointerDeltaToStageFrac(
          action.startClientX,
          action.startClientY,
          e.clientX,
          e.clientY,
          rect.width,
          rect.height
        );
        if (!delta) return;
        e.preventDefault();

        if (action.kind === 'move') {
          if (hasSignificantMove(delta.dx, delta.dy)) {
            action.moved = true;
          }
          onMovePreview(action.id, action.originX, action.originY, delta.dx, delta.dy);
        } else {
          if (hasSignificantMove(delta.dx, delta.dy)) {
            action.resized = true;
          }
          onResizePreview?.(action.id, action.origin, action.handle, delta.dx, delta.dy);
        }
        return;
      }

      if (drawPointerIdRef.current !== e.pointerId || !draftBoxRef.current) return;
      e.preventDefault();
      const pt = getStagePoint(e.clientX, e.clientY);
      const nextDraft: DraftBox = { ...draftBoxRef.current, currentX: pt.x, currentY: pt.y };
      draftBoxRef.current = nextDraft;
      setDraftBox(nextDraft);
    },
    [getStagePoint, onMovePreview, onResizePreview]
  );

  const handleStagePointerUp = useCallback(
    (e: ReactPointerEvent<HTMLDivElement>) => {
      const action = actionRef.current;
      if (action) {
        if (e.currentTarget.hasPointerCapture?.(e.pointerId)) {
          e.currentTarget.releasePointerCapture(e.pointerId);
        }
        if (action.kind === 'move' && action.moved) {
          onCommitMove?.(action.snapshot);
        } else if (action.kind === 'resize' && action.resized) {
          onCommitResize?.(action.snapshot);
        }
        actionRef.current = null;
        return;
      }

      if (drawPointerIdRef.current !== e.pointerId) return;
      if (e.currentTarget.hasPointerCapture?.(e.pointerId)) {
        e.currentTarget.releasePointerCapture(e.pointerId);
      }
      drawPointerIdRef.current = null;

      const currentDraft = draftBoxRef.current;
      draftBoxRef.current = null;
      setDraftBox(null);
      if (!currentDraft) return;

      const rect = draftBoxToRect(currentDraft);
      if (isRectAboveMinSpan(rect, minBoxFrac)) {
        onCreateRect(rect);
      }
    },
    [minBoxFrac, onCommitMove, onCommitResize, onCreateRect]
  );

  const draftRect = draftBox ? draftBoxToRect(draftBox) : null;

  return {
    stageRef,
    draftBox,
    draftRect,
    hitTestAtClientPoint,
    handleStagePointerDown,
    handleStagePointerMove,
    handleStagePointerUp,
    handleBoxPointerDown,
    handleResizePointerDown,
  };
}
