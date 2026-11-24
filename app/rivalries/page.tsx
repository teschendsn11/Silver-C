import { getRivalries } from "@/lib/service";
import { Swords, Users, Shield } from "lucide-react";

export const metadata = {
  title: "Head-to-Head Rivalries | Silver Cock Fantasy",
  description: "All-time head-to-head records and points scored between managers.",
};

export default async function RivalriesPage() {
  const rivalries = await getRivalries();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      {/* Header */}
      <div className="border-b border-zinc-800 pb-6">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-indigo-500/30 bg-indigo-500/10 text-indigo-300 text-xs font-semibold uppercase tracking-wider mb-3">
          <Swords className="w-3.5 h-3.5" />
          Pairwise Grudges
        </div>
        <h1 className="text-3xl sm:text-5xl font-black text-white tracking-tight uppercase">
          Head-to-Head <span className="text-indigo-400">Rivalries</span>
        </h1>
        <p className="text-zinc-400 text-sm sm:text-base mt-2 max-w-2xl">
          Pairwise lifetime match records between all managers across 17 seasons.
        </p>
      </div>

      {/* Rivalries Grid */}
      {rivalries.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {rivalries.map((r, idx) => {
            const m1Leader = r.manager1Wins > r.manager2Wins;
            const m2Leader = r.manager2Wins > r.manager1Wins;
            return (
              <div
                key={idx}
                className="rounded-2xl border border-zinc-800 bg-zinc-900/40 p-5 hover:border-zinc-700 transition-colors space-y-4"
              >
                <div className="flex items-center justify-between">
                  <div className="text-left flex-1">
                    <span
                      className={`text-sm font-bold block ${
                        m1Leader ? "text-amber-400" : "text-white"
                      }`}
                    >
                      {r.manager1Name}
                    </span>
                    <span className="text-xs font-mono text-zinc-400">
                      {r.manager1Points.toFixed(1)} pts
                    </span>
                  </div>

                  <div className="px-3 py-1 rounded-lg bg-zinc-800/80 border border-zinc-700/60 text-center mx-2 font-mono font-bold text-xs text-white">
                    {r.manager1Wins} - {r.manager2Wins}
                    {r.ties > 0 && ` (${r.ties}T)`}
                  </div>

                  <div className="text-right flex-1">
                    <span
                      className={`text-sm font-bold block ${
                        m2Leader ? "text-amber-400" : "text-white"
                      }`}
                    >
                      {r.manager2Name}
                    </span>
                    <span className="text-xs font-mono text-zinc-400">
                      {r.manager2Points.toFixed(1)} pts
                    </span>
                  </div>
                </div>

                <div className="pt-2 border-t border-zinc-800/60 flex items-center justify-between text-[11px] text-zinc-500">
                  <span>{r.totalMatchups} total matchups</span>
                  <span>
                    {m1Leader
                      ? `${r.manager1Name} leads +${r.manager1Wins - r.manager2Wins}`
                      : m2Leader
                      ? `${r.manager2Name} leads +${r.manager2Wins - r.manager1Wins}`
                      : "Tied all-time"}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="rounded-2xl border border-zinc-800 bg-zinc-900/30 p-12 text-center text-zinc-400 text-sm">
          No rivalry records loaded. Start the service on port 4000 to display rivalry statistics.
        </div>
      )}
    </div>
  );
}
