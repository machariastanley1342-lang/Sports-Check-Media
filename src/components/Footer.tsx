import {FormEvent, useState} from 'react';
import {Check, ExternalLink, UserCheck, UserPlus} from 'lucide-react';
import {NavSection} from '../types/sports';
import {PolicyPage} from './PolicyModal';
import {ConnectedSocialAccount, SOCIAL_PLATFORMS} from './SocialConnectSection';

interface FooterProps {
  following: boolean;
  followerCount: number;
  connectedAccounts: ConnectedSocialAccount[];
  onToggleFollow: () => void;
  onNavigate: (section: NavSection) => void;
  onJumpToId: (elementId: string) => void;
  onOpenPolicy: (page: Exclude<PolicyPage, null>) => void;
  onOpenConsent: () => void;
}

export function Footer({
  following,
  followerCount,
  connectedAccounts,
  onToggleFollow,
  onNavigate,
  onJumpToId,
  onOpenPolicy,
  onOpenConsent,
}: FooterProps) {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !email.includes('@')) return;
    setSubscribed(true);
    setEmail('');
  };

  return (
    <footer className="bg-[#111318] text-white border-t border-[#1E222B]">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-10 border-b border-white/15">
          <div className="md:col-span-5">
            <div className="font-display text-3xl font-bold tracking-tight text-white mb-2">
              Sports Check
            </div>
            <p className="text-sm text-white/70 max-w-sm leading-relaxed mb-4">
              Live scores, match video highlights, standings, and independent reporting
              across global sport.
            </p>

            <div className="flex flex-wrap items-center gap-3 mb-5">
              <button
                type="button"
                onClick={onToggleFollow}
                aria-pressed={following}
                className={`inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold rounded-md transition-colors ${
                  following
                    ? 'bg-white text-[#111318] hover:bg-white/90'
                    : 'bg-[#C1121F] text-white hover:bg-[#9E0E19]'
                }`}
              >
                {following ? (
                  <>
                    <UserCheck className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Following</span>
                  </>
                ) : (
                  <>
                    <UserPlus className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Follow Sports Check</span>
                  </>
                )}
              </button>
              <span className="font-mono-num text-xs text-white/65">
                {followerCount.toLocaleString()} followers
              </span>
            </div>

            {connectedAccounts.length > 0 ? (
              <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs">
                {connectedAccounts.map((acc) => {
                  const label =
                    SOCIAL_PLATFORMS.find((p) => p.id === acc.id)?.name || acc.id;
                  return (
                    <a
                      key={acc.id}
                      href={acc.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-white/80 hover:text-white transition-colors"
                    >
                      <span>{label}</span>
                      <ExternalLink className="w-3 h-3" aria-hidden="true" />
                    </a>
                  );
                })}
              </div>
            ) : (
              <button
                type="button"
                onClick={() => onJumpToId('social')}
                className="text-xs text-white/65 hover:text-white underline underline-offset-2 transition-colors"
              >
                Connect your social media apps
              </button>
            )}
          </div>

          <div className="md:col-span-2">
            <h3 className="text-xs font-semibold text-white/60 mb-3">
              Sections
            </h3>
            <ul className="space-y-2 text-sm text-white/80">
              {(['scores', 'highlights', 'stories', 'standings', 'saved'] as NavSection[]).map(
                (section) => (
                  <li key={section}>
                    <button
                      type="button"
                      onClick={() => onNavigate(section)}
                      className="capitalize hover:text-white transition-colors"
                    >
                      {section}
                    </button>
                  </li>
                )
              )}
              <li>
                <button
                  type="button"
                  onClick={() => onJumpToId('schedule')}
                  className="hover:text-white transition-colors"
                >
                  Schedule
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onJumpToId('social')}
                  className="hover:text-white transition-colors"
                >
                  Social Apps
                </button>
              </li>
            </ul>
          </div>

          <div className="md:col-span-2">
            <h3 className="text-xs font-semibold text-white/60 mb-3">
              Publication
            </h3>
            <ul className="space-y-2 text-sm text-white/80">
              <li>
                <button
                  type="button"
                  onClick={() => onOpenPolicy('about')}
                  className="hover:text-white transition-colors"
                >
                  About
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onOpenPolicy('contact')}
                  className="hover:text-white transition-colors"
                >
                  Contact
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onOpenPolicy('advertising')}
                  className="hover:text-white transition-colors"
                >
                  Advertising
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onOpenPolicy('privacy')}
                  className="hover:text-white transition-colors"
                >
                  Privacy Policy
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onOpenPolicy('terms')}
                  className="hover:text-white transition-colors"
                >
                  Terms of Service
                </button>
              </li>
            </ul>
          </div>

          <div className="md:col-span-3">
            <h3 className="text-xs font-semibold text-white/60 mb-3">
              Morning Briefing
            </h3>
            <p className="text-xs text-white/70 mb-3 leading-relaxed">
              Get final scores, highlights, and the lead report delivered each morning.
            </p>
            {subscribed ? (
              <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#86EFAC] py-2">
                <Check className="w-4 h-4" aria-hidden="true" />
                <span>You are subscribed.</span>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex gap-2">
                <label htmlFor="newsletter-email" className="sr-only">
                  Email address
                </label>
                <input
                  id="newsletter-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Email address"
                  className="flex-1 min-w-0 px-3 py-2 text-xs bg-white/10 border border-white/20 rounded-md text-white placeholder:text-white/50 focus:outline-none focus:ring-2 focus:ring-[#C1121F]"
                />
                <button
                  type="submit"
                  className="px-4 py-2 text-xs font-semibold bg-[#C1121F] hover:bg-[#9E0E19] text-white rounded-md transition-colors whitespace-nowrap shrink-0"
                >
                  Subscribe
                </button>
              </form>
            )}
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-white/55">
          <span>© 2026 Sports Check. All rights reserved.</span>
          <button
            type="button"
            onClick={onOpenConsent}
            className="hover:text-white underline underline-offset-2 transition-colors"
          >
            Ad & Privacy Preferences
          </button>
        </div>
      </div>
    </footer>
  );
}
