import {PolicyPage} from './PolicyModal';

interface ConsentBannerProps {
  visible: boolean;
  onChoose: (mode: 'personalized' | 'non-personalized') => void;
  onOpenPolicy: (page: Exclude<PolicyPage, null>) => void;
}

export function ConsentBanner({
  visible,
  onChoose,
  onOpenPolicy,
}: ConsentBannerProps) {
  if (!visible) return null;

  return (
    <div
      role="region"
      aria-label="Cookie and advertising preferences"
      className="fixed bottom-4 inset-x-4 z-40 max-w-[920px] mx-auto bg-[#111318] text-white rounded-md shadow-xl border border-white/15 px-5 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
    >
      <p className="text-xs sm:text-[13px] text-white/85 leading-relaxed">
        Sports Check uses cookies and Google AdSense to keep our sports coverage free.
        Choose personalized ads or continue with non-personalized ads.{' '}
        <button
          type="button"
          onClick={() => onOpenPolicy('privacy')}
          className="underline text-white hover:text-[#F87171] transition-colors"
        >
          Privacy Policy
        </button>
      </p>

      <div className="flex items-center gap-2 shrink-0">
        <button
          type="button"
          onClick={() => onChoose('non-personalized')}
          className="px-3.5 py-2 text-xs font-medium text-white bg-white/10 hover:bg-white/20 rounded-md transition-colors whitespace-nowrap"
        >
          Non-personalized
        </button>
        <button
          type="button"
          onClick={() => onChoose('personalized')}
          className="px-3.5 py-2 text-xs font-semibold text-white bg-[#C1121F] hover:bg-[#9E0E19] rounded-md transition-colors whitespace-nowrap"
        >
          Accept ads
        </button>
      </div>
    </div>
  );
}
