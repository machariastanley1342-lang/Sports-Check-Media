import {useRef, useState} from 'react';
import {ChevronLeft, ChevronRight, RefreshCw} from 'lucide-react';
import {MatchItem, SportCategory} from '../types/sports';

interface ScoreboardStripProps {
  matches: MatchItem[];
  selectedSport: SportCategory;
  lastUpdated: string;
  onSelectSport: (sport: SportCategory) => void;
  onRefresh: () => void;
  onOpenMatch: (match: MatchItem) => void;
}

const SCORE_SPORTS: SportCategory[] = [
  'All',
  'Football',
  'Basketball',
  'Tennis',
  'Formula 1',
];

type StatusFilter = 'ALL' | 'LIVE' | 'FINAL' | 'UPCOMING';

export function ScoreboardStrip({
  matches,
  selectedSport,
  lastUpdated,
  onSelectSport,
  onRefresh,
  onOpenMatch,
}: ScoreboardStripProps) {
  const railRef = useRef<HTMLDivElement>(null);
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('ALL');
  const [refreshing, setRefreshing] = useState(false);

  const filtered = matches.filter((m) => {
    const sportOk = selectedSport === 'All' || m.sport === selectedSport;
    const statusOk = statusFilter === 'ALL' || m.status === statusFilter;
    return sportOk && statusOk;
  });

  const liveCount = matches.filter((m) => m.status === 'LIVE').length;

  const scrollRail = (direction: 'left' | 'right') => {
    if (!railRef.current) return;
    const offset = direction === 'left' ? -300 : 300;
    railRef.current.scrollBy({left: offset, behavior: 'smooth'});
  };

  const handleRefresh = () => {
    setRefreshing(true);
    onRefresh();
    window.setTimeout(() => setRefreshing(false), 350);
  };

  return (
    <section
      id="scores"
      aria-label="Live Scores"
      className="bg-[#F8F9FA] border-b border-[#E4E7EC]"
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
          <div className="flex flex-wrap items-center gap-3">
            <h2 className="font-display text-lg font-bold tracking-tight text-[#111318] whitespace-nowrap">
              Live Scores
            </h2>
            <span className="text-xs text-[#687082] whitespace-nowrap">
              <strong className="font-semibold text-[#C1121F]">{liveCount} live</strong>
              <span className="mx-1.5" aria-hidden="true">·</span>
              <span className="font-mono-num">Updated {lastUpdated}</span>
            </span>
            <button
              type="button"
              onClick={handleRefresh}
              aria-label="Refresh live scores"
              className="inline-flex items-center gap-1 text-xs font-medium text-[#4B5262] hover:text-[#111318] transition-colors whitespace-nowrap"
            >
              <RefreshCw
                className={`w-3.5 h-3.5 transition-transform ${
                  refreshing ? 'rotate-180' : ''
                }`}
                aria-hidden="true"
              />
              <span>Refresh</span>
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {/* Status segmented filter */}
            <div
              role="group"
              aria-label="Filter by match status"
              className="flex items-center gap-1 p-1 bg-[#ECEEF2] rounded-lg"
            >
              {(
                [
                  {id: 'ALL', label: 'All'},
                  {id: 'LIVE', label: 'Live'},
                  {id: 'FINAL', label: 'Final'},
                  {id: 'UPCOMING', label: 'Next'},
                ] as {id: StatusFilter; label: string}[]
              ).map((item) => {
                const active = statusFilter === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setStatusFilter(item.id)}
                    className={`px-2.5 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                      active
                        ? 'bg-white text-[#111318] shadow-xs font-semibold'
                        : 'text-[#4B5262] hover:text-[#111318]'
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>

            {/* Sport filter */}
            <div
              role="tablist"
              aria-label="Filter scores by sport"
              className="flex items-center gap-1 p-1 bg-[#ECEEF2] rounded-lg overflow-x-auto no-scrollbar"
            >
              {SCORE_SPORTS.map((sport) => {
                const active = selectedSport === sport;
                return (
                  <button
                    key={sport}
                    role="tab"
                    type="button"
                    aria-selected={active}
                    onClick={() => onSelectSport(sport)}
                    className={`px-2.5 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C1121F] ${
                      active
                        ? 'bg-white text-[#111318] shadow-xs font-semibold'
                        : 'text-[#4B5262] hover:text-[#111318]'
                    }`}
                  >
                    {sport}
                  </button>
                );
              })}
            </div>

            <div className="hidden xl:flex items-center gap-1 ml-1">
              <button
                type="button"
                onClick={() => scrollRail('left')}
                aria-label="Scroll scores left"
                className="w-8 h-8 inline-flex items-center justify-center rounded-md border border-[#E4E7EC] bg-white text-[#4B5262] hover:text-[#111318] hover:border-[#C7CCD4] transition-colors"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => scrollRail('right')}
                aria-label="Scroll scores right"
                className="w-8 h-8 inline-flex items-center justify-center rounded-md border border-[#E4E7EC] bg-white text-[#4B5262] hover:text-[#111318] hover:border-[#C7CCD4] transition-colors"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        <div
          ref={railRef}
          className="flex items-stretch gap-3 overflow-x-auto no-scrollbar pb-1"
        >
          {filtered.map((match) => {
            const isLive = match.status === 'LIVE';
            return (
              <button
                key={match.id}
                type="button"
                onClick={() => onOpenMatch(match)}
                className="group min-w-[238px] max-w-[258px] shrink-0 text-left bg-white border border-[#E4E7EC] hover:border-[#111318] rounded-md px-4 py-3 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C1121F]"
              >
                <div className="flex items-center justify-between gap-2 text-[11px] mb-2.5">
                  <span className="text-[#687082] truncate">
                    {match.competition}
                  </span>
                  <span
                    className={`font-mono-num font-semibold whitespace-nowrap shrink-0 ${
                      isLive ? 'text-[#C1121F]' : 'text-[#4B5262]'
                    }`}
                  >
                    {isLive ? `LIVE · ${match.clock}` : match.clock}
                  </span>
                </div>

                <div className="space-y-1.5">
                  <div className="flex items-center justify-between gap-3">
                    <span className="text-sm font-semibold text-[#111318] truncate group-hover:text-[#C1121F] transition-colors">
                      {match.homeTeam}
                    </span>
                    <span className="font-mono-num text-sm font-semibold text-[#111318] shrink-0">
                      {match.homeScore}
                    </span>
                  </div>
                  <div className="flex items-center justify-between gap-3">
                    <span className="text-sm font-medium text-[#4B5262] truncate">
                      {match.awayTeam}
                    </span>
                    <span className="font-mono-num text-sm font-semibold text-[#4B5262] shrink-0">
                      {match.awayScore}
                    </span>
                  </div>
                </div>
              </button>
            );
          })}
          {filtered.length === 0 && (
            <div className="w-full py-6 text-center text-sm text-[#687082]">
              No matches match the current filter.
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
