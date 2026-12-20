import {useEffect, useMemo, useRef, useState} from 'react';
import {Play, Search, X} from 'lucide-react';
import {ArticleItem, HighlightVideo, MatchItem} from '../types/sports';

interface SearchModalProps {
  open: boolean;
  articles: ArticleItem[];
  matches: MatchItem[];
  highlights: HighlightVideo[];
  onClose: () => void;
  onSelectArticle: (article: ArticleItem) => void;
  onSelectMatch: (match: MatchItem) => void;
  onSelectVideo: (video: HighlightVideo) => void;
}

export function SearchModal({
  open,
  articles,
  matches,
  highlights,
  onClose,
  onSelectArticle,
  onSelectMatch,
  onSelectVideo,
}: SearchModalProps) {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!open) return;
    setQuery('');
    const t = window.setTimeout(() => inputRef.current?.focus(), 40);
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      window.clearTimeout(t);
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKey);
    };
  }, [open, onClose]);

  const trimmed = query.trim().toLowerCase();

  const matchingMatches = useMemo(() => {
    if (!trimmed) return matches.slice(0, 3);
    return matches.filter((m) =>
      `${m.homeTeam} ${m.awayTeam} ${m.competition} ${m.sport} ${m.venue}`
        .toLowerCase()
        .includes(trimmed)
    );
  }, [matches, trimmed]);

  const matchingVideos = useMemo(() => {
    if (!trimmed) return highlights.slice(0, 3);
    return highlights.filter((v) =>
      `${v.title} ${v.matchup} ${v.competition} ${v.sport}`
        .toLowerCase()
        .includes(trimmed)
    );
  }, [highlights, trimmed]);

  const matchingArticles = useMemo(() => {
    if (!trimmed) return articles.slice(0, 3);
    return articles.filter((a) =>
      `${a.title} ${a.deck} ${a.sport} ${a.author} ${a.kicker}`
        .toLowerCase()
        .includes(trimmed)
    );
  }, [articles, trimmed]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-black/60 backdrop-blur-[2px] p-4 sm:pt-16"
      role="dialog"
      aria-modal="true"
      aria-label="Search Sports Check"
      onClick={onClose}
    >
      <div
        className="w-full max-w-[640px] bg-white rounded-md shadow-xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 px-4 py-3.5 border-b border-[#E4E7EC]">
          <Search className="w-4 h-4 text-[#687082] shrink-0" aria-hidden="true" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search live scores, video highlights, teams, or stories..."
            className="flex-1 text-sm text-[#111318] placeholder:text-[#687082] focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close search"
            className="w-8 h-8 inline-flex items-center justify-center rounded-md text-[#4B5262] hover:bg-[#F4F5F7] transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="max-h-[65vh] overflow-y-auto divide-y divide-[#E4E7EC]">
          {matchingMatches.length > 0 && (
            <div className="p-4">
              <h3 className="text-xs font-semibold text-[#687082] mb-2.5">
                {trimmed ? 'Matching Scores' : 'Live & Recent Scores'}
              </h3>
              <div className="space-y-1">
                {matchingMatches.map((m) => (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => {
                      onSelectMatch(m);
                      onClose();
                    }}
                    className="w-full flex items-center justify-between gap-4 px-3 py-2.5 rounded-md hover:bg-[#F4F5F7] text-left transition-colors"
                  >
                    <div className="min-w-0">
                      <div className="text-sm font-semibold text-[#111318] truncate">
                        {m.homeTeam} vs {m.awayTeam}
                      </div>
                      <div className="text-xs text-[#687082]">
                        {m.competition} · {m.venue}
                      </div>
                    </div>
                    <div className="font-mono-num text-xs font-semibold text-[#111318] shrink-0">
                      {m.homeScore}–{m.awayScore}
                      <span
                        className={`ml-2 ${
                          m.status === 'LIVE' ? 'text-[#C1121F]' : 'text-[#687082]'
                        }`}
                      >
                        {m.clock}
                      </span>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}

          {matchingVideos.length > 0 && (
            <div className="p-4">
              <h3 className="text-xs font-semibold text-[#687082] mb-2.5">
                {trimmed ? 'Matching Video Highlights' : 'Latest Highlights'}
              </h3>
              <div className="space-y-1">
                {matchingVideos.map((v) => (
                  <button
                    key={v.id}
                    type="button"
                    onClick={() => {
                      onSelectVideo(v);
                      onClose();
                    }}
                    className="w-full flex items-center justify-between gap-3 px-3 py-2.5 rounded-md hover:bg-[#F4F5F7] text-left transition-colors"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <Play className="w-3.5 h-3.5 text-[#C1121F] fill-[#C1121F] shrink-0" aria-hidden="true" />
                      <div className="min-w-0">
                        <div className="text-sm font-semibold text-[#111318] truncate">
                          {v.title}
                        </div>
                        <div className="text-xs text-[#687082]">
                          {v.sport} · {v.matchup}
                        </div>
                      </div>
                    </div>
                    <span className="font-mono-num text-xs text-[#687082] shrink-0">
                      {v.duration}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {matchingArticles.length > 0 && (
            <div className="p-4">
              <h3 className="text-xs font-semibold text-[#687082] mb-2.5">
                {trimmed ? 'Matching Stories' : 'Top Stories'}
              </h3>
              <div className="space-y-1">
                {matchingArticles.map((a) => (
                  <button
                    key={a.id}
                    type="button"
                    onClick={() => {
                      onSelectArticle(a);
                      onClose();
                    }}
                    className="w-full px-3 py-2.5 rounded-md hover:bg-[#F4F5F7] text-left transition-colors"
                  >
                    <div className="text-xs text-[#C1121F] font-semibold mb-0.5">
                      {a.sport} · {a.publishedAt}
                    </div>
                    <div className="text-sm font-semibold text-[#111318] leading-snug">
                      {a.title}
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}

          {matchingMatches.length === 0 &&
            matchingVideos.length === 0 &&
            matchingArticles.length === 0 && (
              <div className="py-12 px-6 text-center text-sm text-[#687082]">
                No results found for “{query}”. Try searching for Arsenal, Celtics, Alcaraz, or Formula 1.
              </div>
            )}
        </div>
      </div>
    </div>
  );
}
