import type { LucideIcon } from 'lucide-react';
import type { DraftBox, NormalizedRect } from '../../../components/regionEditor/geometry';
import type {
  BlurEffectMode,
  BlurOutputFormat,
  BlurRegion,
} from '../../../services/blurImageService';

export type { DraftBox, NormalizedRect };

export interface LoadedImageState {
  img: HTMLImageElement;
  width: number;
  height: number;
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
