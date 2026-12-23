import type { LucideIcon } from 'lucide-react';
import type {
  BlurEffectMode,
  BlurOutputFormat,
  BlurRegion,
} from '../../../services/blurImageService';

export interface LoadedImageState {
  img: HTMLImageElement;
  width: number;
  height: number;
}

export interface DraftBox {
  startX: number;
  startY: number;
  currentX: number;
  currentY: number;
}

export interface MoveState {
  boxId: string;
  startClientX: number;
  startClientY: number;
  originX: number;
  originY: number;
  snapshot: BlurRegion[];
  moved: boolean;
}

export interface NormalizedRect {
  x: number;
  y: number;
  width: number;
  height: number;
}

export interface ModeOption {
  id: BlurEffectMode;
  label: string;
  description: string;
  icon: LucideIcon;
}

export interface FormatOption {
  id: BlurOutputFormat;
  label: string;
}
