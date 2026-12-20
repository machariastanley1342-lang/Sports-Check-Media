import {useEffect, useMemo, useState} from 'react';
import {
  Check,
  Copy,
  ExternalLink,
  Pause,
  Play,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import {HighlightVideo} from '../types/sports';
import {CommentsSection, ReaderComment} from './CommentsSection';
import {EditorialImage} from './EditorialImage';
import {EngagementBar} from './EngagementBar';

interface VideoHighlightModalProps {
  video: HighlightVideo | null;
  liked: boolean;
  likeCount: number;
  following: boolean;
  comments: ReaderComment[];
  onClose: () => void;
  onOpenMatch?: (matchId: string) => void;
  onToggleLike: (targetId: string) => void;
  onToggleFollow: () => void;
  onAddComment: (targetId: string, author: string, body: string) => void;
  onToggleCommentLike: (commentId: string) => void;
  onDeleteComment: (commentId: string) => void;
}

function formatClock(seconds: number): string {
  const clamped = Math.max(0, Math.floor(seconds));
  const m = Math.floor(clamped / 60);
  const s = clamped % 60;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

export function VideoHighlightModal({
  video,
  liked,
  likeCount,
  following,
  comments,
  onClose,
  onOpenMatch,
  onToggleLike,
  onToggleFollow,
  onAddComment,
  onToggleCommentLike,
  onDeleteComment,
}: VideoHighlightModalProps) {
  const [playing, setPlaying] = useState(true);
  const [muted, setMuted] = useState(false);
  const [progress, setProgress] = useState(0);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!video) return;
    setPlaying(true);
    setProgress(0);
    setCopied(false);

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKey);
    };
  }, [video, onClose]);

  useEffect(() => {
    if (!video || !playing) return;
    const timer = window.setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          setPlaying(false);
          return 100;
        }
        return Math.min(100, prev + 0.8);
      });
    }, 250);
    return () => window.clearInterval(timer);
  }, [video, playing]);

  const activeChapter = useMemo(() => {
    if (!video || video.chapters.length === 0) return null;
    let current = video.chapters[0];
    for (const ch of video.chapters) {
      if (progress >= ch.progressPercent) current = ch;
    }
    return current;
  }, [video, progress]);

  if (!video) return null;

  const currentSeconds = (progress / 100) * video.durationSeconds;
  const shareUrl = video.externalLinks[0]?.url || window.location.href;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-black/80 backdrop-blur-[2px] p-0 sm:p-6 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="video-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-[920px] bg-white sm:rounded-md shadow-2xl overflow-hidden my-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top bar */}
        <div className="flex items-center justify-between gap-4 px-5 py-3.5 bg-[#111318] text-white">
          <div className="text-xs text-white/80 truncate">
            <span className="font-semibold text-[#F87171]">{video.sport}</span>
            <span className="mx-1.5" aria-hidden="true">·</span>
            <span>{video.competition}</span>
            <span className="mx-1.5" aria-hidden="true">·</span>
            <span className="font-mono-num">{video.scoreline}</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close highlight player"
            className="w-8 h-8 inline-flex items-center justify-center rounded-md text-white/80 hover:text-white hover:bg-white/10 transition-colors shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Highlight Reel Player Stage */}
        <div className="relative aspect-[16/9] bg-[#0B0D12] overflow-hidden select-none">
          <EditorialImage
            src={video.thumbnail}
            alt={video.thumbnailAlt}
            label={video.matchup}
            className={`w-full h-full object-cover transition-transform duration-1000 ease-linear ${
              playing ? 'scale-[1.04]' : 'scale-100'
            }`}
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-black/25"
          />

          {/* Center play/pause button */}
          <button
            type="button"
            onClick={() => setPlaying((p) => (progress >= 100 ? (setProgress(0), true) : !p))}
            aria-label={playing ? 'Pause highlight reel' : 'Play highlight reel'}
            className="absolute inset-0 flex items-center justify-center group focus-visible:outline-none"
          >
            <span
              className={`w-16 h-16 rounded-full bg-[#C1121F]/95 text-white flex items-center justify-center shadow-lg transition-all duration-200 ${
                playing ? 'opacity-0 group-hover:opacity-100 scale-95 group-hover:scale-100' : 'opacity-100 scale-100'
              }`}
            >
              {playing ? (
                <Pause className="w-7 h-7 fill-white" />
              ) : (
                <Play className="w-7 h-7 fill-white ml-0.5" />
              )}
            </span>
          </button>

          {/* Active chapter caption & playback controls */}
          <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5 text-white">
            {activeChapter && (
              <div className="mb-3 max-w-xl">
                <div className="text-[11px] font-mono-num text-[#F87171] font-semibold mb-0.5">
                  Reel Preview · {activeChapter.timeLabel} — {activeChapter.title}
                </div>
                <p className="text-xs sm:text-sm text-white/90 line-clamp-1">
                  {activeChapter.detail}
                </p>
              </div>
            )}

            {/* Scrubber bar */}
            <input
              type="range"
              min={0}
              max={100}
              step={0.5}
              value={progress}
              aria-label="Highlight playback timeline"
              onChange={(e) => setProgress(Number(e.target.value))}
              className="w-full h-1.5 accent-[#C1121F] cursor-pointer mb-2.5"
            />

            <div className="flex items-center justify-between gap-3 text-xs">
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => setPlaying((p) => (progress >= 100 ? (setProgress(0), true) : !p))}
                  className="inline-flex items-center gap-1.5 font-semibold text-white hover:text-[#F87171] transition-colors"
                >
                  {playing ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                  <span>{playing ? 'Pause' : 'Play'}</span>
                </button>
                <button
                  type="button"
                  onClick={() => setMuted((m) => !m)}
                  aria-label={muted ? 'Unmute audio' : 'Mute audio'}
                  className="text-white/80 hover:text-white transition-colors"
                >
                  {muted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
                </button>
                <span className="font-mono-num text-white/80">
                  {formatClock(currentSeconds)} / {video.duration}
                </span>
              </div>

              <a
                href={shareUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-semibold text-white hover:text-[#F87171] transition-colors whitespace-nowrap"
              >
                <span>Open full video</span>
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        {/* Video details, chapter jump list, and external video links */}
        <div className="p-5 sm:p-7 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
            <div className="min-w-0">
              <h2
                id="video-modal-title"
                className="font-display text-2xl sm:text-3xl font-bold leading-tight text-[#111318] mb-2"
              >
                {video.title}
              </h2>
              <div className="text-xs text-[#687082] mb-2.5">
                <span>{video.matchup}</span>
                <span className="mx-1.5" aria-hidden="true">·</span>
                <span>{video.publishedAt}</span>
                <span className="mx-1.5" aria-hidden="true">·</span>
                <span>{video.views}</span>
              </div>
              <p className="text-sm text-[#4B5262] leading-relaxed max-w-2xl">
                {video.summary}
              </p>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold text-[#111318] bg-[#F4F5F7] hover:bg-[#E4E7EC] rounded-md transition-colors whitespace-nowrap"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-[#14532D]" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copied ? 'Link copied' : 'Copy link'}</span>
              </button>

              {video.relatedMatchId && onOpenMatch && (
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onOpenMatch(video.relatedMatchId!);
                  }}
                  className="px-3 py-2 text-xs font-semibold text-white bg-[#111318] hover:bg-[#C1121F] rounded-md transition-colors whitespace-nowrap"
                >
                  Match stats
                </button>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-5 border-t border-[#E4E7EC]">
            <div>
              <h3 className="font-display text-lg font-bold text-[#111318] mb-3">
                Jump to Key Moment
              </h3>
              <div className="divide-y divide-[#F0F2F5]">
                {video.chapters.map((chapter) => {
                  const isCurrent = activeChapter?.timeLabel === chapter.timeLabel;
                  return (
                    <button
                      key={chapter.timeLabel}
                      type="button"
                      onClick={() => {
                        setProgress(chapter.progressPercent);
                        setPlaying(true);
                      }}
                      className={`w-full py-2.5 flex items-baseline gap-3 text-left hover:bg-[#F8F9FA] px-2 -mx-2 rounded-sm transition-colors ${
                        isCurrent ? 'bg-[#F8F9FA]' : ''
                      }`}
                    >
                      <span className="font-mono-num text-xs font-semibold text-[#C1121F] w-12 shrink-0">
                        {chapter.timeLabel}
                      </span>
                      <div className="min-w-0">
                        <div className="text-sm font-semibold text-[#111318] truncate">
                          {chapter.title}
                        </div>
                        <div className="text-xs text-[#687082] line-clamp-1">
                          {chapter.detail}
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <h3 className="font-display text-lg font-bold text-[#111318] mb-3">
                Official Video Links
              </h3>
              <div className="space-y-2.5">
                {video.externalLinks.map((link) => (
                  <a
                    key={link.url}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center justify-between gap-3 px-4 py-3 border border-[#E4E7EC] hover:border-[#111318] rounded-md transition-colors"
                  >
                    <div className="min-w-0">
                      <div className="text-sm font-semibold text-[#111318] group-hover:text-[#C1121F] transition-colors truncate">
                        {link.label}
                      </div>
                      <div className="text-xs text-[#687082]">{link.platform}</div>
                    </div>
                    <ExternalLink
                      className="w-4 h-4 text-[#687082] group-hover:text-[#111318] shrink-0"
                      aria-hidden="true"
                    />
                  </a>
                ))}
              </div>
            </div>
          </div>

          <EngagementBar
            title={video.title}
            shareUrl={shareUrl}
            liked={liked}
            likeCount={likeCount}
            commentCount={comments.length}
            showFollow
            following={following}
            onToggleLike={() => onToggleLike(video.id)}
            onToggleFollow={onToggleFollow}
            onFocusComments={() => {
              const el = document.getElementById(`video-body-${video.id}`);
              el?.scrollIntoView({behavior: 'smooth', block: 'center'});
              el?.focus();
            }}
          />

          <CommentsSection
            targetId={video.id}
            title="Highlight Comments"
            comments={comments}
            inputIdPrefix="video"
            onAddComment={onAddComment}
            onToggleCommentLike={onToggleCommentLike}
            onDeleteComment={onDeleteComment}
          />
        </div>
      </div>
    </div>
  );
}
