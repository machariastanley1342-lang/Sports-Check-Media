import {useState} from 'react';
import {ExternalLink, Play} from 'lucide-react';
import {HighlightVideo, SportCategory} from '../types/sports';
import {EditorialImage} from './EditorialImage';

interface HighlightsSectionProps {
  videos: HighlightVideo[];
  onPlayVideo: (video: HighlightVideo) => void;
}

const VIDEO_FILTERS: SportCategory[] = [
  'All',
  'Football',
  'Basketball',
  'Tennis',
  'Formula 1',
  'Athletics',
];

export function HighlightsSection({videos, onPlayVideo}: HighlightsSectionProps) {
  const [selectedSport, setSelectedSport] = useState<SportCategory>('All');

  const filtered =
    selectedSport === 'All'
      ? videos
      : videos.filter((v) => v.sport === selectedSport);

  const featured = filtered[0];
  const playlist = filtered.slice(1);

  return (
    <section
      id="highlights"
      aria-label="Match Highlights and Video Links"
      className="bg-[#111318] text-white py-14"
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 pb-5 border-b border-white/15 mb-8">
          <div>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white">
              Match Highlights & Video Links
            </h2>
            <p className="text-sm text-white/70 mt-1">
              Watch key moment reels or jump straight to official league highlight channels.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter highlights by sport"
            className="flex items-center gap-1 p-1 bg-white/10 rounded-lg overflow-x-auto no-scrollbar self-start md:self-auto"
          >
            {VIDEO_FILTERS.map((sport) => {
              const active = selectedSport === sport;
              return (
                <button
                  key={sport}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedSport(sport)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C1121F] ${
                    active
                      ? 'bg-white text-[#111318] font-semibold'
                      : 'text-white/75 hover:text-white'
                  }`}
                >
                  {sport}
                </button>
              );
            })}
          </div>
        </div>

        {featured ? (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            {/* Main Featured Video Card */}
            <div className="lg:col-span-7 flex flex-col">
              <div
                role="button"
                tabIndex={0}
                onClick={() => onPlayVideo(featured)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onPlayVideo(featured);
                  }
                }}
                className="group relative aspect-[16/9] rounded-md overflow-hidden bg-black cursor-pointer mb-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C1121F]"
              >
                <EditorialImage
                  src={featured.thumbnail}
                  alt={featured.thumbnailAlt}
                  label={featured.matchup}
                  className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent"
                />

                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="w-16 h-16 rounded-full bg-[#C1121F] text-white flex items-center justify-center shadow-lg transition-transform duration-200 group-hover:scale-105">
                    <Play className="w-7 h-7 fill-white ml-0.5" aria-hidden="true" />
                  </span>
                </div>

                <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5 flex items-end justify-between gap-4">
                  <div className="text-xs text-white/90">
                    <span className="font-semibold text-[#F87171]">{featured.matchup}</span>
                    <span className="mx-1.5" aria-hidden="true">·</span>
                    <span className="font-mono-num">{featured.scoreline}</span>
                  </div>
                  <span className="font-mono-num text-xs font-semibold text-white bg-black/75 px-2 py-0.5 rounded-sm">
                    {featured.duration}
                  </span>
                </div>
              </div>

              <div className="text-xs text-white/65 mb-2">
                <span className="text-[#F87171] font-semibold">{featured.sport}</span>
                <span className="mx-1.5" aria-hidden="true">·</span>
                <span>{featured.competition}</span>
                <span className="mx-1.5" aria-hidden="true">·</span>
                <span>{featured.publishedAt}</span>
                <span className="mx-1.5" aria-hidden="true">·</span>
                <span>{featured.views}</span>
              </div>

              <button
                type="button"
                onClick={() => onPlayVideo(featured)}
                className="text-left group focus-visible:outline-none"
              >
                <h3 className="font-display text-2xl sm:text-3xl font-bold leading-tight text-white group-hover:text-[#F87171] transition-colors mb-2">
                  {featured.title}
                </h3>
              </button>

              <p className="text-sm text-white/75 leading-relaxed mb-4 max-w-2xl">
                {featured.summary}
              </p>

              {/* Direct external video links */}
              <div className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-4 border-t border-white/15 mt-auto">
                {featured.externalLinks.map((link) => (
                  <a
                    key={link.url}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-white/90 hover:text-[#F87171] transition-colors"
                  >
                    <span>{link.label}</span>
                    <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                ))}
              </div>
            </div>

            {/* Right Playlist Rail */}
            <div className="lg:col-span-5 flex flex-col divide-y divide-white/12 border-t lg:border-t-0 border-white/15 pt-6 lg:pt-0">
              {playlist.map((video) => (
                <article
                  key={video.id}
                  className="py-4 first:pt-0 last:pb-0 flex items-start gap-4"
                >
                  <button
                    type="button"
                    onClick={() => onPlayVideo(video)}
                    className="group relative w-32 sm:w-36 aspect-[16/10] rounded-sm overflow-hidden bg-black shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C1121F]"
                  >
                    <EditorialImage
                      src={video.thumbnail}
                      alt={video.thumbnailAlt}
                      label={video.sport}
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-black/30 group-hover:bg-black/15 transition-colors flex items-center justify-center"
                    >
                      <span className="w-8 h-8 rounded-full bg-black/70 text-white flex items-center justify-center">
                        <Play className="w-3.5 h-3.5 fill-white ml-0.5" aria-hidden="true" />
                      </span>
                    </div>
                    <span className="absolute bottom-1 right-1 font-mono-num text-[10px] font-semibold bg-black/80 text-white px-1.5 py-0.5 rounded-sm">
                      {video.duration}
                    </span>
                  </button>

                  <div className="min-w-0 flex-1">
                    <div className="text-[11px] text-white/60 mb-1 truncate">
                      <span className="text-[#F87171] font-semibold">{video.sport}</span>
                      <span className="mx-1.5" aria-hidden="true">·</span>
                      <span className="font-mono-num">{video.scoreline}</span>
                      <span className="mx-1.5" aria-hidden="true">·</span>
                      <span>{video.publishedAt}</span>
                    </div>

                    <button
                      type="button"
                      onClick={() => onPlayVideo(video)}
                      className="text-left group block focus-visible:outline-none"
                    >
                      <h4 className="font-display text-lg font-bold leading-snug text-white group-hover:text-[#F87171] transition-colors line-clamp-2 mb-1.5">
                        {video.title}
                      </h4>
                    </button>

                    <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-[11px]">
                      {video.externalLinks[0] && (
                        <a
                          href={video.externalLinks[0].url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-white/75 hover:text-white transition-colors"
                        >
                          <span>{video.externalLinks[0].platform} link</span>
                          <ExternalLink className="w-3 h-3" aria-hidden="true" />
                        </a>
                      )}
                      <span className="text-white/50">{video.views}</span>
                    </div>
                  </div>
                </article>
              ))}

              {playlist.length === 0 && (
                <div className="py-6 text-sm text-white/60">
                  More {selectedSport} highlights will appear after today’s fixtures conclude.
                </div>
              )}
            </div>
          </div>
        ) : (
          <div className="py-12 text-center text-sm text-white/65">
            No highlights available for {selectedSport} yet.
          </div>
        )}
      </div>
    </section>
  );
}
