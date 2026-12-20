import {useState} from 'react';
import {
  Check,
  Copy,
  Heart,
  MessageSquare,
  Share2,
  UserCheck,
  UserPlus,
} from 'lucide-react';

interface EngagementBarProps {
  title: string;
  shareUrl?: string;
  liked: boolean;
  likeCount: number;
  commentCount: number;
  showFollow?: boolean;
  following?: boolean;
  onToggleLike: () => void;
  onToggleFollow?: () => void;
  onFocusComments?: () => void;
  compact?: boolean;
}

export function EngagementBar({
  title,
  shareUrl,
  liked,
  likeCount,
  commentCount,
  showFollow = false,
  following = false,
  onToggleLike,
  onToggleFollow,
  onFocusComments,
  compact = false,
}: EngagementBarProps) {
  const [shareOpen, setShareOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  const resolvedUrl =
    shareUrl || (typeof window !== 'undefined' ? window.location.href : '');
  const encodedUrl = encodeURIComponent(resolvedUrl);
  const encodedText = encodeURIComponent(`${title} — Sports Check`);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(resolvedUrl);
      setCopied(true);
      window.setTimeout(() => {
        setCopied(false);
        setShareOpen(false);
      }, 1600);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div
      className={`relative flex flex-wrap items-center justify-between gap-3 ${
        compact ? 'py-2' : 'py-3 border-y border-[#E4E7EC]'
      }`}
    >
      <div className="flex flex-wrap items-center gap-2 sm:gap-3">
        <button
          type="button"
          onClick={onToggleLike}
          aria-pressed={liked}
          className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-md border transition-colors whitespace-nowrap ${
            liked
              ? 'bg-[#C1121F] text-white border-[#C1121F]'
              : 'bg-white text-[#111318] border-[#D0D5DD] hover:border-[#111318]'
          }`}
        >
          <Heart
            className={`w-3.5 h-3.5 ${liked ? 'fill-white text-white' : ''}`}
            aria-hidden="true"
          />
          <span>{liked ? 'Liked' : 'Like'}</span>
          <span className="font-mono-num opacity-85">{likeCount}</span>
        </button>

        {onFocusComments && (
          <button
            type="button"
            onClick={onFocusComments}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-[#111318] bg-white border border-[#D0D5DD] hover:border-[#111318] rounded-md transition-colors whitespace-nowrap"
          >
            <MessageSquare className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Comment</span>
            <span className="font-mono-num text-[#687082]">{commentCount}</span>
          </button>
        )}

        <div className="relative">
          <button
            type="button"
            onClick={() => setShareOpen((prev) => !prev)}
            aria-expanded={shareOpen}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-[#111318] bg-white border border-[#D0D5DD] hover:border-[#111318] rounded-md transition-colors whitespace-nowrap"
          >
            <Share2 className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Share</span>
          </button>

          {shareOpen && (
            <div className="absolute left-0 top-full mt-2 z-20 w-48 bg-white border border-[#E4E7EC] rounded-md shadow-lg py-1.5 text-xs">
              <a
                href={`https://twitter.com/intent/tweet?text=${encodedText}&url=${encodedUrl}`}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setShareOpen(false)}
                className="block px-3.5 py-2 text-[#111318] hover:bg-[#F4F5F7] transition-colors"
              >
                Share to X (Twitter)
              </a>
              <a
                href={`https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setShareOpen(false)}
                className="block px-3.5 py-2 text-[#111318] hover:bg-[#F4F5F7] transition-colors"
              >
                Share to Facebook
              </a>
              <a
                href={`https://wa.me/?text=${encodedText}%20${encodedUrl}`}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setShareOpen(false)}
                className="block px-3.5 py-2 text-[#111318] hover:bg-[#F4F5F7] transition-colors"
              >
                Share on WhatsApp
              </a>
              <button
                type="button"
                onClick={handleCopy}
                className="w-full flex items-center gap-2 px-3.5 py-2 text-left text-[#111318] hover:bg-[#F4F5F7] transition-colors border-t border-[#F0F2F5]"
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-[#14532D]" />
                    <span className="text-[#14532D] font-semibold">Link copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5 text-[#687082]" />
                    <span>Copy link</span>
                  </>
                )}
              </button>
            </div>
          )}
        </div>
      </div>

      {showFollow && onToggleFollow && (
        <button
          type="button"
          onClick={onToggleFollow}
          aria-pressed={following}
          className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap ${
            following
              ? 'bg-[#111318] text-white hover:bg-[#323743]'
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
      )}
    </div>
  );
}
