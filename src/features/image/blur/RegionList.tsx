import type { PointerEvent as ReactPointerEvent } from 'react';
import type { BlurRegion } from '../../../services/blurImageService';
import { describeRegionAriaLabel } from './regionGeometry';

export interface RegionListProps {
  regions: BlurRegion[];
  selectedId: string | null;
  onSelectRegion: (id: string) => void;
  onRegionPointerDown: (e: ReactPointerEvent<HTMLDivElement>, region: BlurRegion) => void;
}

export function RegionList({
  regions,
  selectedId,
  onSelectRegion,
  onRegionPointerDown,
}: RegionListProps) {
  return (
    <>
      {regions.map((region) => {
        const isSelected = region.id === selectedId;
        return (
          <div
            key={region.id}
            role="button"
            tabIndex={0}
            aria-label={describeRegionAriaLabel(region)}
            onPointerDown={(e) => onRegionPointerDown(e, region)}
            onClick={(e) => e.stopPropagation()}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                onSelectRegion(region.id);
              }
            }}
            className="absolute cursor-move"
            style={{
              left: `${region.x * 100}%`,
              top: `${region.y * 100}%`,
              width: `${region.width * 100}%`,
              height: `${region.height * 100}%`,
              boxShadow: isSelected
                ? '0 0 0 2px var(--color-accent), inset 0 0 0 1px rgba(255,255,255,0.85)'
                : 'inset 0 0 0 1px rgba(255,255,255,0.35)',
            }}
          />
        );
      })}
    </>
  );
}
