import {FormEvent, useEffect, useState} from 'react';
import {Check, X} from 'lucide-react';

export type PolicyPage =
  | 'about'
  | 'contact'
  | 'privacy'
  | 'terms'
  | 'advertising'
  | null;

interface PolicyModalProps {
  page: PolicyPage;
  onClose: () => void;
  onOpenConsent: () => void;
}

export function PolicyModal({page, onClose, onOpenConsent}: PolicyModalProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState('Editorial Inquiry');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (!page) return;
    setSubmitted(false);
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKey);
    };
  }, [page, onClose]);

  if (!page) return null;

  const titles: Record<Exclude<PolicyPage, null>, string> = {
    about: 'About Sports Check',
    contact: 'Contact & Editorial Desk',
    privacy: 'Privacy Policy & Cookies',
    terms: 'Terms of Service',
    advertising: 'Advertising Policy & Disclosure',
  };

  const handleContactSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !message.trim()) return;
    setSubmitted(true);
    setName('');
    setEmail('');
    setMessage('');
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-black/65 backdrop-blur-[2px] p-4 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="policy-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-[700px] bg-white rounded-md shadow-xl overflow-hidden my-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-6 py-4 border-b border-[#E4E7EC] bg-white sticky top-0">
          <h2
            id="policy-modal-title"
            className="font-display text-2xl font-bold text-[#111318]"
          >
            {titles[page]}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close dialog"
            className="w-9 h-9 inline-flex items-center justify-center rounded-md text-[#4B5262] hover:bg-[#F4F5F7] hover:text-[#111318] transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 sm:p-8 text-sm text-[#323743] leading-relaxed space-y-5 max-h-[75vh] overflow-y-auto">
          {page === 'about' && (
            <>
              <p>
                <strong>Sports Check</strong> is an independent sports journalism and
                matchday coverage publication covering international football, basketball,
                tennis, Formula 1, and track and field athletics.
              </p>
              <p>
                Our newsroom produces original match reports, tactical analysis, league
                standings, and fixture schedules with an emphasis on factual accuracy,
                clear attribution, and clutter-free reading across desktop and mobile
                devices.
              </p>
              <div className="pt-4 border-t border-[#E4E7EC]">
                <h3 className="font-display text-lg font-bold text-[#111318] mb-2">
                  Editorial Standards
                </h3>
                <ul className="list-disc pl-5 space-y-1.5 text-[#4B5262]">
                  <li>Independent reporting separated strictly from commercial sponsorships.</li>
                  <li>Corrections are issued promptly when factual errors are identified.</li>
                  <li>Statistics and match events are cross-checked against official league feeds.</li>
                </ul>
              </div>
              <p className="text-xs text-[#687082] pt-2">
                Editorial desk: editorial@sportscheck.example · Partnerships & Ads: ads@sportscheck.example
              </p>
            </>
          )}

          {page === 'contact' && (
            <>
              <p>
                Reach the Sports Check editorial team for story tips, corrections,
                press credentials, or Google AdSense and direct sponsorship inquiries.
              </p>

              {submitted ? (
                <div className="p-5 bg-[#F4F5F7] border border-[#E4E7EC] rounded-md flex items-start gap-3">
                  <Check className="w-5 h-5 text-[#14532D] shrink-0 mt-0.5" />
                  <div>
                    <div className="font-semibold text-[#111318]">
                      Message received
                    </div>
                    <p className="text-xs text-[#4B5262] mt-1">
                      Thank you for contacting Sports Check. Our desk typically responds
                      within two business days.
                    </p>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleContactSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="contact-name" className="block text-xs font-semibold text-[#111318] mb-1">
                        Name
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Your name"
                        className="w-full px-3 py-2 text-sm border border-[#D0D5DD] rounded-md focus:outline-none focus:ring-2 focus:ring-[#C1121F]"
                      />
                    </div>
                    <div>
                      <label htmlFor="contact-email" className="block text-xs font-semibold text-[#111318] mb-1">
                        Email
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@example.com"
                        className="w-full px-3 py-2 text-sm border border-[#D0D5DD] rounded-md focus:outline-none focus:ring-2 focus:ring-[#C1121F]"
                      />
                    </div>
                  </div>
                  <div>
                    <label htmlFor="contact-topic" className="block text-xs font-semibold text-[#111318] mb-1">
                      Department
                    </label>
                    <select
                      id="contact-topic"
                      value={topic}
                      onChange={(e) => setTopic(e.target.value)}
                      className="w-full px-3 py-2 text-sm border border-[#D0D5DD] rounded-md bg-white focus:outline-none focus:ring-2 focus:ring-[#C1121F]"
                    >
                      <option>Editorial Inquiry</option>
                      <option>Correction Request</option>
                      <option>Advertising & Sponsorships</option>
                      <option>Privacy & Data Request</option>
                    </select>
                  </div>
                  <div>
                    <label htmlFor="contact-message" className="block text-xs font-semibold text-[#111318] mb-1">
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      required
                      rows={4}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Write your note to the desk..."
                      className="w-full px-3 py-2 text-sm border border-[#D0D5DD] rounded-md focus:outline-none focus:ring-2 focus:ring-[#C1121F]"
                    />
                  </div>
                  <button
                    type="submit"
                    className="px-5 py-2.5 text-xs font-semibold text-white bg-[#111318] hover:bg-[#C1121F] rounded-md transition-colors"
                  >
                    Send message
                  </button>
                </form>
              )}
            </>
          )}

          {page === 'privacy' && (
            <>
              <p className="text-xs text-[#687082]">Last updated: December 20, 2026</p>
              <p>
                Sports Check respects your privacy. This policy explains what information
                is stored locally in your browser and how third-party advertising partners,
                including Google AdSense, use cookies when serving ads on this website.
              </p>
              <div>
                <h3 className="font-display text-lg font-bold text-[#111318] mb-1.5">
                  Third-Party Advertising & Google AdSense
                </h3>
                <p>
                  We use Google AdSense to display advertisements across Sports Check.
                  Third-party vendors, including Google, use cookies to serve ads based on
                  a visitor’s prior visits to this website or other websites on the internet.
                  Google’s use of advertising cookies enables it and its partners to serve
                  relevant ads to visitors.
                </p>
              </div>
              <div>
                <h3 className="font-display text-lg font-bold text-[#111318] mb-1.5">
                  Opting Out of Personalized Advertising
                </h3>
                <p>
                  You can opt out of personalized advertising at any time by updating your
                  preferences on this site using the button below, or by visiting Google’s
                  Ad Settings (<span className="font-medium">adssettings.google.com</span>)
                  or <span className="font-medium">aboutads.info</span>.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onOpenConsent();
                  }}
                  className="mt-3 px-4 py-2 text-xs font-semibold text-[#111318] bg-[#F4F5F7] hover:bg-[#E4E7EC] rounded-md transition-colors"
                >
                  Update ad consent preferences
                </button>
              </div>
              <div>
                <h3 className="font-display text-lg font-bold text-[#111318] mb-1.5">
                  Local Storage
                </h3>
                <p>
                  Saved articles, tracked fixtures, and your ad consent selection are
                  stored locally on your device using browser storage and are not sold to
                  third parties.
                </p>
              </div>
            </>
          )}

          {page === 'terms' && (
            <>
              <p className="text-xs text-[#687082]">Last updated: December 20, 2026</p>
              <p>
                By accessing Sports Check, you agree to use the site for lawful personal,
                non-commercial reading and reference.
              </p>
              <p>
                All original articles, summaries, and site layout elements are published
                for informational and editorial purposes. Match schedules, broadcast times,
                and statistics are provided on a best-effort basis and may change without
                prior notice.
              </p>
              <p>
                External advertisements displayed via Google AdSense are governed by the
                respective advertiser’s terms and policies. Sports Check is not responsible
                for the content of third-party external websites linked from ads.
              </p>
            </>
          )}

          {page === 'advertising' && (
            <>
              <p>
                Sports Check is supported through programmatic advertising served by Google
                AdSense and occasional direct partnerships. Advertising revenue allows us
                to keep match reports, standings, and schedules free to read.
              </p>
              <p>
                Every paid or programmatic placement is clearly labeled{' '}
                <strong>“Advertisement”</strong> and visually separated from editorial
                content, navigation controls, and match scores to prevent accidental
                clicks and uphold strict editorial independence.
              </p>
              <p>
                Ad inventory complies with the Coalition for Better Ads standards — no
                auto-playing pop-ups, interstitial arrival blockers, or deceptive download
                buttons are used on Sports Check.
              </p>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
