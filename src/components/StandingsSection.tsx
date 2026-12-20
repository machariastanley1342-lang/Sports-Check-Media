import {useMemo, useState} from 'react';
import {ArrowUpDown} from 'lucide-react';
import {
  BASKETBALL_STANDINGS,
  F1_STANDINGS,
  FOOTBALL_STANDINGS,
} from '../data/sportsData';

type LeagueTab = 'premier-league' | 'nba' | 'f1';

export function StandingsSection() {
  const [league, setLeague] = useState<LeagueTab>('premier-league');
  const [sortAsc, setSortAsc] = useState(false);

  const sortedFootball = useMemo(() => {
    const copy = [...FOOTBALL_STANDINGS];
    return copy.sort((a, b) => (sortAsc ? a.points - b.points : b.points - a.points));
  }, [sortAsc]);

  const sortedBasketball = useMemo(() => {
    const copy = [...BASKETBALL_STANDINGS];
    return copy.sort((a, b) => (sortAsc ? a.pct - b.pct : b.pct - a.pct));
  }, [sortAsc]);

  const sortedF1 = useMemo(() => {
    const copy = [...F1_STANDINGS];
    return copy.sort((a, b) => (sortAsc ? a.points - b.points : b.points - a.points));
  }, [sortAsc]);

  return (
    <section
      id="standings"
      aria-label="League Standings"
      className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-14 border-b border-[#E4E7EC]"
    >
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-5 border-b border-[#111318] mb-6">
        <div>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#111318]">
            Standings
          </h2>
          <p className="text-sm text-[#4B5262] mt-1">
            Current tables across top-flight football, basketball, and Formula 1.
          </p>
        </div>

        <div
          role="tablist"
          aria-label="Select league standings"
          className="flex items-center gap-1 p-1 bg-[#F4F5F7] rounded-lg self-start sm:self-auto"
        >
          {[
            {id: 'premier-league' as const, label: 'Premier League'},
            {id: 'nba' as const, label: 'NBA'},
            {id: 'f1' as const, label: 'F1 Drivers'},
          ].map((tab) => {
            const active = league === tab.id;
            return (
              <button
                key={tab.id}
                role="tab"
                type="button"
                aria-selected={active}
                onClick={() => {
                  setLeague(tab.id);
                  setSortAsc(false);
                }}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C1121F] ${
                  active
                    ? 'bg-white text-[#111318] shadow-xs font-semibold'
                    : 'text-[#4B5262] hover:text-[#111318]'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      <div className="overflow-x-auto">
        {league === 'premier-league' && (
          <table className="w-full min-w-[640px] text-sm border-collapse">
            <thead>
              <tr className="border-b border-[#E4E7EC] text-xs font-semibold text-[#687082] text-left">
                <th className="py-3 pr-3 w-12">Pos</th>
                <th className="py-3 px-3">Club</th>
                <th className="py-3 px-3 text-right">MP</th>
                <th className="py-3 px-3 text-right">W</th>
                <th className="py-3 px-3 text-right">D</th>
                <th className="py-3 px-3 text-right">L</th>
                <th className="py-3 px-3 text-right">GD</th>
                <th className="py-3 px-3 text-right">
                  <button
                    type="button"
                    onClick={() => setSortAsc((prev) => !prev)}
                    className="inline-flex items-center gap-1 hover:text-[#111318] transition-colors"
                  >
                    <span>Pts</span>
                    <ArrowUpDown className="w-3 h-3" aria-hidden="true" />
                  </button>
                </th>
                <th className="py-3 pl-3 text-right">Form</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E4E7EC]">
              {sortedFootball.map((row) => (
                <tr
                  key={row.code}
                  className="hover:bg-[#F8F9FA] transition-colors"
                >
                  <td className="py-3.5 pr-3 font-mono-num text-[#687082]">
                    {row.pos}
                  </td>
                  <td className="py-3.5 px-3 font-semibold text-[#111318]">
                    {row.team}
                    <span className="ml-2 text-xs font-normal text-[#687082]">
                      {row.code}
                    </span>
                  </td>
                  <td className="py-3.5 px-3 text-right font-mono-num text-[#4B5262]">
                    {row.played}
                  </td>
                  <td className="py-3.5 px-3 text-right font-mono-num text-[#4B5262]">
                    {row.won}
                  </td>
                  <td className="py-3.5 px-3 text-right font-mono-num text-[#4B5262]">
                    {row.drawn}
                  </td>
                  <td className="py-3.5 px-3 text-right font-mono-num text-[#4B5262]">
                    {row.lost}
                  </td>
                  <td className="py-3.5 px-3 text-right font-mono-num text-[#4B5262]">
                    {row.gd > 0 ? `+${row.gd}` : row.gd}
                  </td>
                  <td className="py-3.5 px-3 text-right font-mono-num font-semibold text-[#111318]">
                    {row.points}
                  </td>
                  <td className="py-3.5 pl-3 text-right font-mono-num text-xs tracking-wider">
                    {row.form.split('').map((ch, i) => (
                      <span
                        key={i}
                        className={`ml-1 font-semibold ${
                          ch === 'W'
                            ? 'text-[#14532D]'
                            : ch === 'L'
                            ? 'text-[#C1121F]'
                            : 'text-[#687082]'
                        }`}
                      >
                        {ch}
                      </span>
                    ))}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}

        {league === 'nba' && (
          <table className="w-full min-w-[640px] text-sm border-collapse">
            <thead>
              <tr className="border-b border-[#E4E7EC] text-xs font-semibold text-[#687082] text-left">
                <th className="py-3 pr-3 w-12">Rank</th>
                <th className="py-3 px-3">Team</th>
                <th className="py-3 px-3">Conf</th>
                <th className="py-3 px-3 text-right">W</th>
                <th className="py-3 px-3 text-right">L</th>
                <th className="py-3 px-3 text-right">
                  <button
                    type="button"
                    onClick={() => setSortAsc((prev) => !prev)}
                    className="inline-flex items-center gap-1 hover:text-[#111318] transition-colors"
                  >
                    <span>Pct</span>
                    <ArrowUpDown className="w-3 h-3" aria-hidden="true" />
                  </button>
                </th>
                <th className="py-3 px-3 text-right">Diff</th>
                <th className="py-3 pl-3 text-right">Streak</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E4E7EC]">
              {sortedBasketball.map((row) => (
                <tr
                  key={row.code}
                  className="hover:bg-[#F8F9FA] transition-colors"
                >
                  <td className="py-3.5 pr-3 font-mono-num text-[#687082]">
                    {row.pos}
                  </td>
                  <td className="py-3.5 px-3 font-semibold text-[#111318]">
                    {row.team}
                    <span className="ml-2 text-xs font-normal text-[#687082]">
                      {row.code}
                    </span>
                  </td>
                  <td className="py-3.5 px-3 text-[#4B5262]">{row.conference}</td>
                  <td className="py-3.5 px-3 text-right font-mono-num text-[#4B5262]">
                    {row.won}
                  </td>
                  <td className="py-3.5 px-3 text-right font-mono-num text-[#4B5262]">
                    {row.lost}
                  </td>
                  <td className="py-3.5 px-3 text-right font-mono-num font-semibold text-[#111318]">
                    {row.pct.toFixed(3)}
                  </td>
                  <td className="py-3.5 px-3 text-right font-mono-num text-[#4B5262]">
                    {row.diff}
                  </td>
                  <td
                    className={`py-3.5 pl-3 text-right font-mono-num font-semibold ${
                      row.streak.startsWith('W')
                        ? 'text-[#14532D]'
                        : 'text-[#C1121F]'
                    }`}
                  >
                    {row.streak}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}

        {league === 'f1' && (
          <table className="w-full min-w-[600px] text-sm border-collapse">
            <thead>
              <tr className="border-b border-[#E4E7EC] text-xs font-semibold text-[#687082] text-left">
                <th className="py-3 pr-3 w-12">Pos</th>
                <th className="py-3 px-3">Driver</th>
                <th className="py-3 px-3">Constructor</th>
                <th className="py-3 px-3 text-right">Wins</th>
                <th className="py-3 px-3 text-right">Podiums</th>
                <th className="py-3 px-3 text-right">
                  <button
                    type="button"
                    onClick={() => setSortAsc((prev) => !prev)}
                    className="inline-flex items-center gap-1 hover:text-[#111318] transition-colors"
                  >
                    <span>Pts</span>
                    <ArrowUpDown className="w-3 h-3" aria-hidden="true" />
                  </button>
                </th>
                <th className="py-3 pl-3 text-right">Gap</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E4E7EC]">
              {sortedF1.map((row) => (
                <tr
                  key={row.driver}
                  className="hover:bg-[#F8F9FA] transition-colors"
                >
                  <td className="py-3.5 pr-3 font-mono-num text-[#687082]">
                    {row.pos}
                  </td>
                  <td className="py-3.5 px-3 font-semibold text-[#111318]">
                    {row.driver}
                  </td>
                  <td className="py-3.5 px-3 text-[#4B5262]">{row.team}</td>
                  <td className="py-3.5 px-3 text-right font-mono-num text-[#4B5262]">
                    {row.wins}
                  </td>
                  <td className="py-3.5 px-3 text-right font-mono-num text-[#4B5262]">
                    {row.podiums}
                  </td>
                  <td className="py-3.5 px-3 text-right font-mono-num font-semibold text-[#111318]">
                    {row.points}
                  </td>
                  <td className="py-3.5 pl-3 text-right font-mono-num text-[#4B5262]">
                    {row.gap}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </section>
  );
}
