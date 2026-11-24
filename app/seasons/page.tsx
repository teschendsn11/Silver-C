import Link from "next/link";
import { getSeasons } from "@/lib/service";
import { Calendar, Trophy, Skull, ArrowRight } from "lucide-react";

export const metadata = {
  title: "17 Historical Seasons (2010–2026) | Silver Cock Fantasy",
  description: "Browse 17 seasons of champions, sackos, rosters, and weekly boxscores.",
};

export default async function SeasonsPage() {
  const seasons = await getSeasons();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      {/* Header */}
      <div className="border-b border-zinc-800 pb-6">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-emerald-500/30 bg-emerald-500/10 text-emerald-300 text-xs font-semibold uppercase tracking-wider mb-3">
          <Calendar className="w-3.5 h-3.5" />
          Historical Archive
        </div>
        <h1 className="text-3xl sm:text-5xl font-black text-white tracking-tight uppercase">
          Seasons <span className="text-emerald-400">Timeline</span>
        </h1>
        <p className="text-zinc-400 text-sm sm:text-base mt-2 max-w-2xl">
          17 years of league history from 2010 to 2026. Select any season to view full weekly box scores and matchups.
        </p>
      </div>

      {/* Grid of Seasons */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {seasons.map((s) => (
          <Link
            key={s.season}
            href={`/seasons/${s.season}`}
            className="group rounded-2xl border border-zinc-800 bg-zinc-900/40 p-6 hover:border-zinc-700 hover:bg-zinc-900/60 transition-all space-y-4 flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between mb-3">
                <span className="text-2xl font-black text-white group-hover:text-amber-400 transition-colors">
                  {s.season}
                </span>
                <span className="px-2.5 py-1 rounded-full bg-zinc-800 text-xs font-semibold text-zinc-400">
                  {s.numTeams} Teams
                </span>
              </div>
              <h3 className="text-sm font-semibold text-zinc-300 line-clamp-1">
                {s.name}
              </h3>
            </div>

            <div className="space-y-2 py-3 border-y border-zinc-800/60 text-xs">
              <div className="flex items-center justify-between">
                <span className="flex items-center gap-1.5 text-zinc-400">
                  <Trophy className="w-3.5 h-3.5 text-amber-400" />
                  Champion:
                </span>
                <span className="font-bold text-white">
                  {s.champion?.managerName || "—"}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="flex items-center gap-1.5 text-zinc-400">
                  <Skull className="w-3.5 h-3.5 text-rose-400" />
                  Sacko:
                </span>
                <span className="font-bold text-zinc-300">
                  {s.sacko?.managerName || "—"}
                </span>
              </div>
            </div>

            <div className="flex items-center justify-between text-xs text-amber-400 font-medium">
              <span>View Weekly Scores</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </div>
          </Link>
        ))}
        {seasons.length === 0 && (
          <div className="col-span-full rounded-2xl border border-zinc-800 bg-zinc-900/30 p-12 text-center text-zinc-400 text-sm">
            No seasons loaded from service.
          </div>
        )}
      </div>
    </div>
  );
}
