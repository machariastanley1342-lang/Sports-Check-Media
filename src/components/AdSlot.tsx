import {useEffect, useRef} from 'react';
import {
  ADSENSE_CLIENT_ID,
  ADSENSE_SLOTS,
  isAdSenseConfigured,
  loadAdSenseScript,
} from '../lib/adsense';

export type AdVariant = 'leaderboard' | 'in-article' | 'rectangle';

interface AdSlotProps {
  variant: AdVariant;
  consentMode: 'personalized' | 'non-personalized' | 'unset';
  className?: string;
}

const VARIANT_META: Record<
  AdVariant,
  {
    slotKey: keyof typeof ADSENSE_SLOTS;
    minHeightClass: string;
    format: string;
    dimensionsLabel: string;
  }
> = {
  leaderboard: {
    slotKey: 'leaderboard',
    minHeightClass: 'min-h-[90px] sm:min-h-[100px]',
    format: 'horizontal',
    dimensionsLabel: 'Responsive Display Ad · 728 × 90 / 320 × 100',
  },
  'in-article': {
    slotKey: 'inArticle',
    minHeightClass: 'min-h-[120px]',
    format: 'fluid',
    dimensionsLabel: 'In-Article Ad Unit · Fluid Responsive',
  },
  rectangle: {
    slotKey: 'rectangle',
    minHeightClass: 'min-h-[250px]',
    format: 'rectangle',
    dimensionsLabel: 'Display Ad Unit · 300 × 250 Responsive',
  },
};

export function AdSlot({variant, consentMode, className = ''}: AdSlotProps) {
  const insRef = useRef<HTMLModElement>(null);
  const pushedRef = useRef(false);
  const meta = VARIANT_META[variant];
  const slotId = ADSENSE_SLOTS[meta.slotKey];
  const canRenderLiveAd = isAdSenseConfigured && Boolean(slotId);

  useEffect(() => {
    if (!canRenderLiveAd || pushedRef.current) return;
    let cancelled = false;

    loadAdSenseScript(consentMode === 'personalized')
      .then(() => {
        if (cancelled || pushedRef.current || !insRef.current) return;
        try {
          (window.adsbygoogle = window.adsbygoogle || []).push({});
          pushedRef.current = true;
        } catch {
          // Ignore duplicate push attempts in strict re-renders
        }
      })
      .catch(() => {
        // Blocked by browser ad blocker or offline
      });

    return () => {
      cancelled = true;
    };
  }, [canRenderLiveAd, consentMode]);

  return (
    <aside
      aria-label="Advertisement"
      className={`w-full my-0 ${className}`}
    >
      <div className="flex items-center justify-between text-[11px] text-[#687082] mb-1.5 px-0.5">
        <span>Advertisement</span>
      </div>

      {canRenderLiveAd ? (
        <div
          className={`w-full overflow-hidden bg-[#F8F9FA] border border-[#E4E7EC] rounded-sm ${meta.minHeightClass} flex items-center justify-center`}
        >
          <ins
            ref={insRef}
            className="adsbygoogle block w-full"
            data-ad-client={ADSENSE_CLIENT_ID}
            data-ad-slot={slotId}
            data-ad-format={meta.format}
            data-full-width-responsive="true"
            {...(variant === 'in-article' ? {'data-ad-layout': 'in-article'} : {})}
          />
        </div>
      ) : (
        <div
          className={`w-full bg-[#F8F9FA] border border-dashed border-[#D0D5DD] rounded-sm ${meta.minHeightClass} flex flex-col items-center justify-center px-4 py-5 text-center`}
        >
          <span className="text-xs font-semibold text-[#4B5262]">
            Google AdSense Slot
          </span>
          <span className="text-[11px] text-[#687082] mt-0.5">
            {meta.dimensionsLabel}
          </span>
        </div>
      )}
    </aside>
  );
}
