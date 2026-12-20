export const ADSENSE_CLIENT_ID = (
  import.meta.env.VITE_ADSENSE_CLIENT_ID || ''
).trim();

export const ADSENSE_SLOTS = {
  leaderboard: (import.meta.env.VITE_ADSENSE_SLOT_LEADERBOARD || '').trim(),
  inArticle: (import.meta.env.VITE_ADSENSE_SLOT_IN_ARTICLE || '').trim(),
  rectangle: (import.meta.env.VITE_ADSENSE_SLOT_RECTANGLE || '').trim(),
};

export const isAdSenseConfigured = Boolean(
  ADSENSE_CLIENT_ID && /^ca-pub-\d{10,20}$/.test(ADSENSE_CLIENT_ID)
);

declare global {
  interface Window {
    adsbygoogle?: unknown[];
  }
}

let scriptPromise: Promise<void> | null = null;

export function loadAdSenseScript(personalized: boolean): Promise<void> {
  if (!isAdSenseConfigured || typeof window === 'undefined') {
    return Promise.resolve();
  }

  window.adsbygoogle = window.adsbygoogle || [];
  // Respect user ad personalization choice prior to loading ad units
  if (!personalized) {
    (window.adsbygoogle as unknown as {requestNonPersonalizedAds?: number}).requestNonPersonalizedAds = 1;
  }

  if (scriptPromise) return scriptPromise;

  scriptPromise = new Promise<void>((resolve, reject) => {
    const existing = document.querySelector<HTMLScriptElement>(
      'script[data-adsense-loader="true"]'
    );
    if (existing) {
      resolve();
      return;
    }

    const script = document.createElement('script');
    script.async = true;
    script.crossOrigin = 'anonymous';
    script.dataset.adsenseLoader = 'true';
    script.src = `https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${encodeURIComponent(
      ADSENSE_CLIENT_ID
    )}`;
    script.onload = () => resolve();
    script.onerror = () => reject(new Error('Failed to load Google AdSense script'));
    document.head.appendChild(script);
  });

  return scriptPromise;
}
