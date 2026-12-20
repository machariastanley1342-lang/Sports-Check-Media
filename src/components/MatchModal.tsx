import {useEffect} from 'react';
import {ExternalLink, MapPin, Play, Tv, X} from 'lucide-react';
import {MatchItem} from '../types/sports';
import {CommentsSection, ReaderComment} from './CommentsSection';
import {EngagementBar} from './EngagementBar';

interface MatchModalProps {
  match: MatchItem | null;
  liked: boolean;
  likeCount: number;
  following: boolean;
  comments: ReaderComment[];
  onClose: () => void;
  onPlayHighlight?: (matchId: string) => void;
  onToggleLike: (targetId: string) => void;
  onToggleFollow: () => void;
  onAddComment: (targetId: string, author: string, body: string) => void;
  onToggleCommentLike: (commentId: string) => void;
  onDeleteComment: (commentId: string) => void;
}

export function MatchModal({
  match,
  liked,
  likeCount,
  following,
  comments,
  onClose,
  onPlayHighlight,
  onToggleLike,
  onToggleFollow,
  onAddComment,
  onToggleCommentLike,
  onDeleteComment,
}: MatchModalProps) {
  useEffect(() => {
    if (!match) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKey);
    };
  }, [match, onClose]);

  if (!match) return null;
  const isLive = match.status === 'LIVE';

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 backdrop-blur-[2px] p-4 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="match-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-[680px] bg-white rounded-md shadow-xl overflow-hidden my-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-6 py-4 bg-[#111318] text-white">
          <div className="text-xs text-white/80">
            <span>{match.sport}</span>
            <span className="mx-1.5" aria-hidden="true">·</span>
            <span>{match.competition}</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close match details"
            className="w-8 h-8 inline-flex items-center justify-center rounded-md text-white/80 hover:text-white hover:bg-white/10 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scoreboard header */}
        <div className="bg-[#181C24] text-white px-6 py-8">
          <div className="text-center mb-4">
            <span
              className={`font-mono-num text-xs font-semibold tracking-wide ${
                isLive ? 'text-[#F87171]' : 'text-white/75'
              }`}
            >
              {isLive
                ? `LIVE · ${match.clock}`
                : match.status === 'UPCOMING'
                ? `KICKOFF · ${match.clock}`
                : match.clock}
            </span>
          </div>

          <div className="grid grid-cols-3 items-center gap-4 text-center">
            <div>
              <h2
                id="match-modal-title"
                className="font-display text-2xl sm:text-3xl font-bold leading-tight"
              >
                {match.homeTeam}
              </h2>
              <div className="text-xs text-white/60 mt-1">{match.homeCode}</div>
            </div>

            <div className="font-mono-num text-3xl sm:text-4xl font-semibold tracking-tight whitespace-nowrap">
              {match.homeScore}{' '}
              <span className="text-white/40 mx-1">:</span>{' '}
              {match.awayScore}
            </div>

            <div>
              <div className="font-display text-2xl sm:text-3xl font-bold leading-tight">
                {match.awayTeam}
              </div>
              <div className="text-xs text-white/60 mt-1">{match.awayCode}</div>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs text-white/70 mt-6 pt-5 border-t border-white/10">
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
              {match.venue}, {match.city}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Tv className="w-3.5 h-3.5" aria-hidden="true" />
              {match.broadcast}
            </span>
          </div>
        </div>

        <div className="p-6 space-y-6 max-h-[62vh] overflow-y-auto">
          <p className="text-sm text-[#4B5262] leading-relaxed">{match.summary}</p>

          {/* Match Highlight & Official Video Links */}
          {(match.videoLinks?.length || onPlayHighlight) && (
            <div className="p-4 bg-[#F8F9FA] border border-[#E4E7EC] rounded-md space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h3 className="font-display text-lg font-bold text-[#111318]">
                  Match Highlights & Video Links
                </h3>
                {onPlayHighlight && match.status !== 'UPCOMING' && (
                  <button
                    type="button"
                    onClick={() => onPlayHighlight(match.id)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-white bg-[#C1121F] hover:bg-[#9E0E19] rounded-md transition-colors"
                  >
                    <Play className="w-3.5 h-3.5 fill-white" aria-hidden="true" />
                    <span>Play highlight reel</span>
                  </button>
                )}
              </div>

              {match.videoLinks && match.videoLinks.length > 0 && (
                <div className="flex flex-col sm:flex-row sm:flex-wrap gap-2.5">
                  {match.videoLinks.map((link) => (
                    <a
                      key={link.url}
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold text-[#111318] bg-white border border-[#D0D5DD] hover:border-[#111318] rounded-md transition-colors"
                    >
                      <span>{link.label}</span>
                      <span className="text-[#687082] font-normal">
                        ({link.platform})
                      </span>
                      <ExternalLink className="w-3.5 h-3.5 text-[#687082]" aria-hidden="true" />
                    </a>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* Key Events */}
          <div>
            <h3 className="font-display text-lg font-bold text-[#111318] pb-2 border-b border-[#E4E7EC] mb-3">
              Key Moments
            </h3>
            <div className="divide-y divide-[#F0F2F5]">
              {match.events.map((ev, idx) => (
                <div key={idx} className="py-2.5 flex items-baseline gap-4 text-sm">
                  <span className="font-mono-num text-xs font-semibold text-[#C1121F] w-20 shrink-0">
                    {ev.minute}
                  </span>
                  <div className="min-w-0">
                    <span className="font-semibold text-[#111318] mr-2">
                      {ev.player}
                    </span>
                    <span className="text-xs text-[#687082] mr-2">
                      ({ev.team === 'home' ? match.homeCode : match.awayCode})
                    </span>
                    <span className="text-[#4B5262]">{ev.detail}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Match Stats */}
          <div>
            <h3 className="font-display text-lg font-bold text-[#111318] pb-2 border-b border-[#E4E7EC] mb-4">
              Team Comparison
            </h3>
            <div className="space-y-4">
              {match.stats.map((stat) => (
                <div key={stat.label}>
                  <div className="flex items-center justify-between text-xs mb-1.5">
                    <span className="font-mono-num font-semibold text-[#111318]">
                      {stat.homeValue}
                    </span>
                    <span className="text-[#687082]">{stat.label}</span>
                    <span className="font-mono-num font-semibold text-[#4B5262]">
                      {stat.awayValue}
                    </span>
                  </div>
                  <div className="h-1.5 w-full bg-[#ECEEF2] rounded-full overflow-hidden flex">
                    <div
                      className="h-full bg-[#111318]"
                      style={{width: `${stat.homePercent}%`}}
                    />
                    <div
                      className="h-full bg-[#C1121F]/70"
                      style={{width: `${100 - stat.homePercent}%`}}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <EngagementBar
            title={`${match.homeTeam} ${match.homeScore}–${match.awayScore} ${match.awayTeam}`}
            liked={liked}
            likeCount={likeCount}
            commentCount={comments.length}
            showFollow
            following={following}
            onToggleLike={() => onToggleLike(match.id)}
            onToggleFollow={onToggleFollow}
            onFocusComments={() => {
              const el = document.getElementById(`match-body-${match.id}`);
              el?.scrollIntoView({behavior: 'smooth', block: 'center'});
              el?.focus();
            }}
          />

          <CommentsSection
            targetId={match.id}
            title="Match Discussion"
            comments={comments}
            inputIdPrefix="match"
            onAddComment={onAddComment}
            onToggleCommentLike={onToggleCommentLike}
            onDeleteComment={onDeleteComment}
          />
        </div>
      </div>
    </div>
  );
}
