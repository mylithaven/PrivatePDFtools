import type { PointerEvent as ReactPointerEvent } from 'react';
import { useI18n, type TranslationKey } from '../../../i18n';
import type { BlurEffectMode, BlurRegion } from '../../../services/blurImageService';

const REGION_ARIA_KEYS: Record<BlurEffectMode, TranslationKey> = {
  blur: 'imageBlur.regionAria.blur',
  pixelate: 'imageBlur.regionAria.pixelate',
  black: 'imageBlur.regionAria.black',
};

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
  const { t } = useI18n();
  return (
    <>
      {regions.map((region) => {
        const isSelected = region.id === selectedId;
        return (
          <div
            key={region.id}
            role="button"
            tabIndex={0}
            aria-label={t(REGION_ARIA_KEYS[region.mode])}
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
