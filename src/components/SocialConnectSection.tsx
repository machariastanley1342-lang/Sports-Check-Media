import {FormEvent, useState} from 'react';
import {Check, ExternalLink, Link2, Unlink} from 'lucide-react';

export type SocialPlatformId =
  | 'youtube'
  | 'x'
  | 'instagram'
  | 'tiktok'
  | 'facebook'
  | 'whatsapp';

export interface SocialPlatformConfig {
  id: SocialPlatformId;
  name: string;
  handlePlaceholder: string;
  urlPrefix: string;
  description: string;
  defaultUrl?: string;
}

export interface ConnectedSocialAccount {
  id: SocialPlatformId;
  handle: string;
  url: string;
  connectedAt: string;
}

export const SOCIAL_PLATFORMS: SocialPlatformConfig[] = [
  {
    id: 'youtube',
    name: 'YouTube',
    handlePlaceholder: '@SportsCheckOfficial',
    urlPrefix: 'https://www.youtube.com/',
    description: 'Publish full match highlights, goal reels, and post-match shows.',
  },
  {
    id: 'x',
    name: 'X (Twitter)',
    handlePlaceholder: '@SportsCheckLive',
    urlPrefix: 'https://x.com/',
    description: 'Share live goal updates, breaking transfers, and final score threads.',
  },
  {
    id: 'instagram',
    name: 'Instagram',
    handlePlaceholder: '@sportscheck',
    urlPrefix: 'https://www.instagram.com/',
    description: 'Post matchday graphics, locker-room photos, and short highlight reels.',
  },
  {
    id: 'tiktok',
    name: 'TikTok',
    handlePlaceholder: '@sportscheck',
    urlPrefix: 'https://www.tiktok.com/',
    description: 'Cross-post vertical highlights, slow-motion replays, and quick takes.',
  },
  {
    id: 'facebook',
    name: 'Facebook',
    handlePlaceholder: 'SportsCheckPage',
    urlPrefix: 'https://www.facebook.com/',
    description: 'Grow your reader community with live match discussions and article links.',
  },
  {
    id: 'whatsapp',
    name: 'WhatsApp Channel',
    handlePlaceholder: 'Channel invite link',
    urlPrefix: 'https://whatsapp.com/channel/',
    description: 'Send breaking scores and highlight links directly to followers.',
  },
];

function normalizeSocialUrl(platform: SocialPlatformConfig, input: string): string {
  const trimmed = input.trim();
  if (!trimmed) return '';
  if (/^https?:\/\//i.test(trimmed)) return trimmed;
  const cleaned =
    platform.id === 'x' || platform.id === 'facebook' || platform.id === 'whatsapp'
      ? trimmed.replace(/^@+/, '')
      : trimmed;
  return `${platform.urlPrefix}${cleaned}`;
}

interface SocialConnectSectionProps {
  connectedAccounts: ConnectedSocialAccount[];
  onConnect: (account: ConnectedSocialAccount) => void;
  onDisconnect: (id: SocialPlatformId) => void;
}

export function SocialConnectSection({
  connectedAccounts,
  onConnect,
  onDisconnect,
}: SocialConnectSectionProps) {
  const [editingId, setEditingId] = useState<SocialPlatformId | null>(null);
  const [draftHandle, setDraftHandle] = useState('');
  const [errorText, setErrorText] = useState('');

  const startEditing = (platform: SocialPlatformConfig, existing?: ConnectedSocialAccount) => {
    setEditingId(platform.id);
    setDraftHandle(existing ? existing.handle : '');
    setErrorText('');
  };

  const handleSave = (e: FormEvent, platform: SocialPlatformConfig) => {
    e.preventDefault();
    const cleaned = draftHandle.trim();
    if (!cleaned) {
      setErrorText('Enter your handle or full profile URL.');
      return;
    }

    const url = normalizeSocialUrl(platform, cleaned);
    try {
      const parsed = new URL(url);
      if (parsed.protocol !== 'https:' && parsed.protocol !== 'http:') {
        setErrorText('Please enter a valid web URL.');
        return;
      }
    } catch {
      setErrorText('Please enter a valid handle or URL.');
      return;
    }

    onConnect({
      id: platform.id,
      handle: cleaned,
      url,
      connectedAt: new Date().toLocaleDateString('en-GB', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
      }),
    });
    setEditingId(null);
    setDraftHandle('');
    setErrorText('');
  };

  return (
    <section
      id="social"
      aria-label="Connect Social Media Apps"
      className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-14 border-t border-[#E4E7EC]"
    >
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-5 border-b border-[#111318] mb-8">
        <div>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#111318]">
            Connected Social Channels
          </h2>
          <p className="text-sm text-[#4B5262] mt-1">
            Link your social media profiles to cross-share scores, articles, and video
            highlights. Connected links appear in your footer automatically.
          </p>
        </div>

        <span className="text-xs font-mono-num text-[#4B5262] whitespace-nowrap">
          {connectedAccounts.length} of {SOCIAL_PLATFORMS.length} connected
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {SOCIAL_PLATFORMS.map((platform) => {
          const connected = connectedAccounts.find((a) => a.id === platform.id);
          const isEditing = editingId === platform.id;

          return (
            <div
              key={platform.id}
              className="flex flex-col justify-between p-5 bg-[#F8F9FA] border border-[#E4E7EC] rounded-md"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-2">
                  <h3 className="font-display text-xl font-bold text-[#111318]">
                    {platform.name}
                  </h3>
                  <span
                    className={`text-xs font-semibold ${
                      connected ? 'text-[#14532D]' : 'text-[#687082]'
                    }`}
                  >
                    {connected ? 'Connected' : 'Not connected'}
                  </span>
                </div>

                <p className="text-xs text-[#4B5262] leading-relaxed mb-4">
                  {platform.description}
                </p>
              </div>

              {isEditing ? (
                <form onSubmit={(e) => handleSave(e, platform)} className="space-y-2.5 pt-2 border-t border-[#E4E7EC]">
                  <label
                    htmlFor={`social-input-${platform.id}`}
                    className="block text-[11px] font-semibold text-[#111318]"
                  >
                    Handle or profile URL
                  </label>
                  <input
                    id={`social-input-${platform.id}`}
                    type="text"
                    value={draftHandle}
                    onChange={(e) => {
                      setDraftHandle(e.target.value);
                      setErrorText('');
                    }}
                    placeholder={platform.handlePlaceholder}
                    className="w-full px-3 py-2 text-xs bg-white border border-[#D0D5DD] rounded-md focus:outline-none focus:ring-2 focus:ring-[#C1121F]"
                  />
                  {errorText && (
                    <p className="text-[11px] text-[#C1121F]">{errorText}</p>
                  )}
                  <div className="flex items-center gap-2">
                    <button
                      type="submit"
                      className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-semibold text-white bg-[#111318] hover:bg-[#C1121F] rounded-md transition-colors"
                    >
                      <Check className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Save link</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setEditingId(null);
                        setErrorText('');
                      }}
                      className="px-3 py-1.5 text-xs font-medium text-[#4B5262] hover:text-[#111318] transition-colors"
                    >
                      Cancel
                    </button>
                  </div>
                </form>
              ) : connected ? (
                <div className="pt-3 border-t border-[#E4E7EC] space-y-3">
                  <a
                    href={connected.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#111318] hover:text-[#C1121F] transition-colors break-all"
                  >
                    <span className="truncate">{connected.handle}</span>
                    <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  </a>
                  <div className="flex items-center gap-4 text-xs">
                    <button
                      type="button"
                      onClick={() => startEditing(platform, connected)}
                      className="font-medium text-[#4B5262] hover:text-[#111318] transition-colors"
                    >
                      Edit
                    </button>
                    <button
                      type="button"
                      onClick={() => onDisconnect(platform.id)}
                      className="inline-flex items-center gap-1 font-medium text-[#C1121F] hover:text-[#9E0E19] transition-colors"
                    >
                      <Unlink className="w-3 h-3" aria-hidden="true" />
                      <span>Disconnect</span>
                    </button>
                  </div>
                </div>
              ) : (
                <div className="pt-3 border-t border-[#E4E7EC]">
                  <button
                    type="button"
                    onClick={() => startEditing(platform)}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-[#111318] bg-white border border-[#D0D5DD] hover:border-[#111318] rounded-md transition-colors"
                  >
                    <Link2 className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Connect {platform.name}</span>
                  </button>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
