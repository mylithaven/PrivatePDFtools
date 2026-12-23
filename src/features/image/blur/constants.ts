import { Droplet, Grid, Square } from 'lucide-react';
import type { FormatOption, ModeOption } from './types';

export const MODE_OPTIONS: ModeOption[] = [
  {
    id: 'blur',
    label: 'Blur',
    description: 'Soft Gaussian blur',
    icon: Droplet,
  },
  {
    id: 'pixelate',
    label: 'Pixelate',
    description: 'Mosaic blocks',
    icon: Grid,
  },
  {
    id: 'black',
    label: 'Solid black',
    description: 'Best for sensitive info',
    icon: Square,
  },
];

export const FORMAT_OPTIONS: FormatOption[] = [
  { id: 'image/png', label: 'PNG' },
  { id: 'image/jpeg', label: 'JPG' },
  { id: 'image/webp', label: 'WebP' },
];

export const MIN_BOX_FRAC = 0.01;
export const MAX_PREVIEW_DIM = 1100;
export const MOVE_THRESHOLD_FRAC = 0.002;
export const MAX_HISTORY_ENTRIES = 30;
