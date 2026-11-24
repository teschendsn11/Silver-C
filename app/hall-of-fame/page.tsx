import { getHallOfFame } from "@/lib/service";
import { Trophy, Medal, Award, Flame, AlertCircle } from "lucide-react";

export const metadata = {
  title: "Hall of Fame | Silver Cock Fantasy League",
  description: "All-time career records, championships, podiums, win %, and points per game.",
};

export default async function HallOfFamePage() {
  const managers = await getHallOfFame();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      {/* Header */}
      <div className="border-b border-zinc-800 pb-6">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-amber-500/30 bg-amber-500/10 text-amber-300 text-xs font-semibold uppercase tracking-wider mb-3">
          <Trophy className="w-3.5 h-3.5" />
          All-Time Leaderboard
        </div>
        <h1 className="text-3xl sm:text-5xl font-black text-white tracking-tight uppercase">
          Hall of <span className="text-amber-400">Fame</span>
        </h1>
        <p className="text-zinc-400 text-sm sm:text-base mt-2 max-w-2xl">
          Historical career rankings compiled across 17 seasons (2010–2026). Ranked primarily by rings (🏆), then podium finishes (🥈/🥉), and career winning percentage.
        </p>
      </div>

      {/* Table */}
      {managers.length > 0 ? (
        <div className="overflow-x-auto rounded-2xl border border-zinc-800 bg-zinc-900/40">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-zinc-800 bg-zinc-900/80 text-[11px] font-bold uppercase tracking-wider text-zinc-400">
              <tr>
                <th className="py-4 px-4 text-center">Rank</th>
                <th className="py-4 px-6">Manager</th>
                <th className="py-4 px-4 text-center">Active Era</th>
                <th className="py-4 px-4 text-center text-amber-400">Rings 💍</th>
                <th className="py-4 px-4 text-center text-zinc-300">Podiums 🥈</th>
                <th className="py-4 px-4 text-center text-rose-400">Sackos 🍆</th>
                <th className="py-4 px-4 text-center">Record (W-L-T)</th>
                <th className="py-4 px-4 text-center text-amber-400">Win %</th>
                <th className="py-4 px-4 text-right">Points For</th>
                <th className="py-4 px-6 text-right text-amber-400">PPG</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-800/60">
              {managers.map((m, idx) => (
                <tr
                  key={m.guid}
                  className="hover:bg-zinc-800/40 transition-colors group"
                >
                  <td className="py-4 px-4 text-center font-black text-xs text-zinc-500 group-hover:text-amber-400">
                    {idx === 0 ? "🥇" : idx === 1 ? "🥈" : idx === 2 ? "🥉" : `#${idx + 1}`}
                  </td>
                  <td className="py-4 px-6">
                    <span className="font-bold text-white text-base block group-hover:text-amber-300 transition-colors">
                      {m.nickname}
                    </span>
                    <span className="text-[11px] text-zinc-500">
                      {m.seasonsCount} Seasons • {m.totalMatchups} Matchups
                    </span>
                  </td>
                  <td className="py-4 px-4 text-center text-xs text-zinc-400 font-mono">
                    {m.firstSeason}–{m.lastSeason}
                  </td>
                  <td className="py-4 px-4 text-center font-black text-amber-400 text-base">
                    {m.championships > 0 ? `${m.championships}` : "—"}
                  </td>
                  <td className="py-4 px-4 text-center font-bold text-zinc-300">
                    {m.podiums > 0 ? `${m.podiums}` : "—"}
                  </td>
                  <td className="py-4 px-4 text-center font-bold text-rose-400">
                    {m.sackos > 0 ? `${m.sackos}` : "—"}
                  </td>
                  <td className="py-4 px-4 text-center font-mono text-xs text-zinc-300">
                    {m.wins}-{m.losses}{m.ties > 0 ? `-${m.ties}` : ""}
                  </td>
                  <td className="py-4 px-4 text-center font-bold text-amber-400 font-mono">
                    {m.winPercentage}%
                  </td>
                  <td className="py-4 px-4 text-right font-mono text-zinc-300">
                    {m.totalPointsFor.toLocaleString(undefined, {
                      minimumFractionDigits: 1,
                      maximumFractionDigits: 1,
                    })}
                  </td>
                  <td className="py-4 px-6 text-right font-mono font-bold text-amber-400">
                    {m.pointsPerGame.toFixed(2)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <div className="rounded-2xl border border-zinc-800 bg-zinc-900/30 p-12 text-center space-y-3">
          <AlertCircle className="w-8 h-8 text-amber-400 mx-auto" />
          <h3 className="text-lg font-bold text-white">Service Connecting...</h3>
          <p className="text-zinc-400 text-sm max-w-md mx-auto">
            Make sure <code className="text-amber-300 font-mono">silver-cock-service</code> is running on port 4000 (<code className="text-zinc-300">bun run dev</code>).
          </p>
        </div>
      )}
    </div>
  );
}
