import Link from "next/link";
import { getSeasonMatchups, getSeasons } from "@/lib/service";
import { Calendar, ArrowLeft, Trophy, Swords } from "lucide-react";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ year: string }>;
}) {
  const { year } = await params;
  return {
    title: `${year} Season Matchups | Silver Cock Fantasy`,
    description: `Complete box scores and weekly scoreboard for the ${year} season.`,
  };
}

export default async function SeasonDetailPage({
  params,
}: {
  params: Promise<{ year: string }>;
}) {
  const { year } = await params;
  const matchups = await getSeasonMatchups(year);

  // Group matchups by week
  const weeksMap: Record<number, typeof matchups> = {};
  matchups.forEach((m) => {
    if (!weeksMap[m.week]) weeksMap[m.week] = [];
    weeksMap[m.week].push(m);
  });
  const weeks = Object.keys(weeksMap)
    .map(Number)
    .sort((a, b) => a - b);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      {/* Breadcrumb Back */}
      <div>
        <Link
          href="/seasons"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-zinc-400 hover:text-amber-400 transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          Back to Seasons Timeline
        </Link>
      </div>

      {/* Header */}
      <div className="border-b border-zinc-800 pb-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-emerald-500/30 bg-emerald-500/10 text-emerald-300 text-xs font-semibold uppercase tracking-wider mb-2">
            <Calendar className="w-3.5 h-3.5" />
            Season Archive
          </div>
          <h1 className="text-3xl sm:text-5xl font-black text-white tracking-tight uppercase">
            {year} <span className="text-emerald-400">Matchups</span>
          </h1>
        </div>
        <div className="text-xs text-zinc-400 font-mono">
          {matchups.length} Matchups Recorded
        </div>
      </div>

      {/* Weekly Scoreboards */}
      <div className="space-y-8">
        {weeks.map((w) => (
          <div key={w} className="space-y-3">
            <div className="flex items-center gap-3">
              <h2 className="text-base font-bold text-white uppercase tracking-wider">
                Week {w}
              </h2>
              <div className="h-px flex-1 bg-zinc-800" />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {weeksMap[w].map((m, idx) => {
                const team1Score = m.team1.points;
                const team2Score = m.team2?.points ?? 0;
                const t1Won = team1Score > team2Score;
                const t2Won = team2Score > team1Score;

                return (
                  <div
                    key={idx}
                    className={`rounded-xl border p-4 transition-colors space-y-2 ${
                      m.isPlayoffs
                        ? "border-amber-500/40 bg-amber-500/5"
                        : "border-zinc-800 bg-zinc-900/40"
                    }`}
                  >
                    {m.isPlayoffs && (
                      <span className="text-[10px] font-bold text-amber-400 tracking-wider uppercase flex items-center gap-1">
                        <Trophy className="w-3 h-3" /> Playoffs
                      </span>
                    )}

                    {/* Team 1 */}
                    <div className="flex items-center justify-between text-sm">
                      <div className="truncate mr-2">
                        <span
                          className={`font-bold block truncate ${
                            t1Won ? "text-amber-300" : "text-zinc-200"
                          }`}
                        >
                          {m.team1.name}
                        </span>
                        <span className="text-[11px] text-zinc-500">
                          {m.team1.manager}
                        </span>
                      </div>
                      <span
                        className={`font-mono font-bold text-sm ${
                          t1Won ? "text-amber-400" : "text-zinc-400"
                        }`}
                      >
                        {team1Score.toFixed(2)}
                      </span>
                    </div>

                    <div className="border-t border-zinc-800/60" />

                    {/* Team 2 */}
                    {m.team2 ? (
                      <div className="flex items-center justify-between text-sm">
                        <div className="truncate mr-2">
                          <span
                            className={`font-bold block truncate ${
                              t2Won ? "text-amber-300" : "text-zinc-200"
                            }`}
                          >
                            {m.team2.name}
                          </span>
                          <span className="text-[11px] text-zinc-500">
                            {m.team2.manager}
                          </span>
                        </div>
                        <span
                          className={`font-mono font-bold text-sm ${
                            t2Won ? "text-amber-400" : "text-zinc-400"
                          }`}
                        >
                          {team2Score.toFixed(2)}
                        </span>
                      </div>
                    ) : (
                      <div className="text-zinc-500 text-xs italic">Bye Week</div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        ))}
        {weeks.length === 0 && (
          <div className="rounded-2xl border border-zinc-800 bg-zinc-900/30 p-12 text-center text-zinc-400 text-sm">
            No matchups found for season {year}.
          </div>
        )}
      </div>
    </div>
  );
}
