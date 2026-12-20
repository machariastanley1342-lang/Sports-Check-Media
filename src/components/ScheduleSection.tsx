import {useState} from 'react';
import {Bell, BellRing} from 'lucide-react';
import {ScheduleFixture} from '../types/sports';

interface ScheduleSectionProps {
  fixtures: ScheduleFixture[];
  trackedIds: string[];
  onToggleTrack: (id: string) => void;
}

type DayFilter = 'All' | 'Today' | 'Tomorrow' | 'This Week';

export function ScheduleSection({
  fixtures,
  trackedIds,
  onToggleTrack,
}: ScheduleSectionProps) {
  const [dayFilter, setDayFilter] = useState<DayFilter>('All');

  const visible =
    dayFilter === 'All'
      ? fixtures
      : fixtures.filter((f) => f.dayGroup === dayFilter);

  return (
    <section
      id="schedule"
      aria-label="Upcoming Schedule"
      className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-14"
    >
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-5 border-b border-[#111318] mb-2">
        <div>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#111318]">
            Upcoming Schedule
          </h2>
          <p className="text-sm text-[#4B5262] mt-1">
            Key fixtures across the week. Track any event to add it to your Saved list.
          </p>
        </div>

        <div
          role="tablist"
          aria-label="Filter schedule by day"
          className="flex items-center gap-1 p-1 bg-[#F4F5F7] rounded-lg self-start sm:self-auto"
        >
          {(['All', 'Today', 'Tomorrow', 'This Week'] as DayFilter[]).map((day) => {
            const active = dayFilter === day;
            return (
              <button
                key={day}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setDayFilter(day)}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C1121F] ${
                  active
                    ? 'bg-white text-[#111318] shadow-xs font-semibold'
                    : 'text-[#4B5262] hover:text-[#111318]'
                }`}
              >
                {day}
              </button>
            );
          })}
        </div>
      </div>

      <div className="divide-y divide-[#E4E7EC]">
        {visible.map((fixture) => {
          const isTracked = trackedIds.includes(fixture.id);
          return (
            <div
              key={fixture.id}
              className="py-5 flex flex-col md:flex-row md:items-center justify-between gap-4"
            >
              <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-6 min-w-0">
                <div className="w-36 shrink-0">
                  <div className="font-mono-num text-sm font-semibold text-[#111318]">
                    {fixture.kickoff}
                  </div>
                  <div className="text-xs text-[#687082]">{fixture.dateLabel}</div>
                </div>

                <div className="min-w-0">
                  <div className="text-xs text-[#687082] mb-0.5">
                    <span className="font-semibold text-[#C1121F]">{fixture.sport}</span>
                    <span className="mx-1.5" aria-hidden="true">·</span>
                    <span>{fixture.competition}</span>
                    <span className="mx-1.5" aria-hidden="true">·</span>
                    <span>{fixture.round}</span>
                  </div>
                  <div className="font-display text-2xl font-bold text-[#111318] leading-tight">
                    {fixture.home} <span className="text-[#687082] font-semibold">vs</span>{' '}
                    {fixture.away}
                  </div>
                  <div className="text-xs text-[#4B5262] mt-0.5">
                    {fixture.venue} · Broadcast: {fixture.broadcast}
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={() => onToggleTrack(fixture.id)}
                className={`inline-flex items-center justify-center gap-2 px-4 py-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 self-start md:self-center border focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C1121F] ${
                  isTracked
                    ? 'bg-[#111318] text-white border-[#111318] hover:bg-[#C1121F] hover:border-[#C1121F]'
                    : 'bg-white text-[#111318] border-[#D0D5DD] hover:border-[#111318]'
                }`}
              >
                {isTracked ? (
                  <>
                    <BellRing className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Tracked</span>
                  </>
                ) : (
                  <>
                    <Bell className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Track</span>
                  </>
                )}
              </button>
            </div>
          );
        })}
      </div>
    </section>
  );
}
