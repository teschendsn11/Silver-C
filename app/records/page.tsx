import { getRecords } from "@/lib/service";
import { Flame, Skull, Zap, HeartCrack, Award, ShieldAlert } from "lucide-react";
import { RecordItem } from "@/lib/types";

export const metadata = {
  title: "League Records & Extremes | Silver Cock Fantasy",
  description: "All-time Top 10 single-game scores, blowouts, nailbiters, and seasonal extremes.",
};

function RecordList({
  title,
  subtitle,
  icon: Icon,
  items = [],
  valueLabel,
  renderValue,
  accent = "text-amber-400",
}: {
  title: string;
  subtitle: string;
  icon: any;
  items: RecordItem[];
  valueLabel: string;
  renderValue: (item: RecordItem) => string;
  accent?: string;
}) {
  return (
    <div className="rounded-2xl border border-zinc-800 bg-zinc-900/40 p-6 space-y-4">
      <div className="flex items-center gap-3 border-b border-zinc-800/80 pb-4">
        <div className={`p-2 rounded-xl bg-zinc-800/60 ${accent}`}>
          <Icon className="w-5 h-5" />
        </div>
        <div>
          <h3 className="text-lg font-bold text-white tracking-tight">{title}</h3>
          <p className="text-zinc-400 text-xs">{subtitle}</p>
        </div>
      </div>

      <div className="space-y-2">
        {items.slice(0, 10).map((item, idx) => (
          <div
            key={idx}
            className="flex items-center justify-between p-2.5 rounded-xl hover:bg-zinc-800/50 transition-colors text-xs"
          >
            <div className="flex items-center gap-3">
              <span className="w-5 text-center font-bold text-zinc-500 font-mono">
                #{idx + 1}
              </span>
              <div>
                <span className="font-bold text-white block text-sm">
                  {item.managerName || item.teamName}
                </span>
                <span className="text-zinc-500 text-[11px]">
                  {item.season} {item.week ? `Week ${item.week}` : ""}
                  {item.opponentName ? ` vs ${item.opponentName}` : ""}
                </span>
              </div>
            </div>
            <div className="text-right">
              <span className={`font-mono font-bold text-sm ${accent} block`}>
                {renderValue(item)}
              </span>
              <span className="text-zinc-500 text-[10px] uppercase font-semibold">
                {valueLabel}
              </span>
            </div>
          </div>
        ))}
        {items.length === 0 && (
          <div className="text-center py-6 text-zinc-500 text-xs">
            No record entries recorded.
          </div>
        )}
      </div>
    </div>
  );
}

export default async function RecordsPage() {
  const recordsData = await getRecords();
  const rec = recordsData?.records;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
      {/* Page Header */}
      <div className="border-b border-zinc-800 pb-6">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-orange-500/30 bg-orange-500/10 text-orange-300 text-xs font-semibold uppercase tracking-wider mb-3">
          <Flame className="w-3.5 h-3.5" />
          The Record Books
        </div>
        <h1 className="text-3xl sm:text-5xl font-black text-white tracking-tight uppercase">
          League <span className="text-orange-400">Records</span>
        </h1>
        <p className="text-zinc-400 text-sm sm:text-base mt-2 max-w-2xl">
          Top 10 single-game leaderboards and seasonal extreme awards compiled from 17 full seasons of box scores.
        </p>
      </div>

      {/* Single-Game Records Grid */}
      <div className="space-y-4">
        <h2 className="text-xl font-bold text-white uppercase tracking-wider text-zinc-300">
          Single-Game Leaderboards
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <RecordList
            title="Highest Scores"
            subtitle="Most points scored in a single week"
            icon={Flame}
            items={rec?.highestScores || []}
            valueLabel="Points"
            renderValue={(i) => `${i.score?.toFixed(2)}`}
            accent="text-amber-400"
          />

          <RecordList
            title="Lowest Scores"
            subtitle="Fewest points scored in a week"
            icon={Skull}
            items={rec?.lowestScores || []}
            valueLabel="Points"
            renderValue={(i) => `${i.score?.toFixed(2)}`}
            accent="text-zinc-400"
          />

          <RecordList
            title="Biggest Blowouts"
            subtitle="Largest margin of victory"
            icon={Zap}
            items={rec?.biggestBlowouts || []}
            valueLabel="Margin"
            renderValue={(i) => `+${i.margin?.toFixed(2)}`}
            accent="text-rose-400"
          />

          <RecordList
            title="Closest Nailbiters"
            subtitle="Narrowest margin of victory"
            icon={Award}
            items={rec?.closestNailbiters || []}
            valueLabel="Margin"
            renderValue={(i) => `${i.margin?.toFixed(2)} pts`}
            accent="text-emerald-400"
          />

          <RecordList
            title="High-Scoring Shootouts"
            subtitle="Highest combined points between both teams"
            icon={Flame}
            items={rec?.shootouts || []}
            valueLabel="Combined"
            renderValue={(i) => `${i.combinedScore?.toFixed(2)}`}
            accent="text-orange-400"
          />

          <RecordList
            title="Tough Luck Losses"
            subtitle="Highest scores resulting in an L"
            icon={HeartCrack}
            items={rec?.toughLuckLosses || []}
            valueLabel="Score in L"
            renderValue={(i) => `${i.score?.toFixed(2)}`}
            accent="text-red-400"
          />
        </div>
      </div>

      {/* Season-Level Extremes */}
      <div className="space-y-4 pt-6">
        <h2 className="text-xl font-bold text-white uppercase tracking-wider text-zinc-300">
          Seasonal Extremes & Awards
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <RecordList
            title="Highest Scoring Seasons"
            subtitle="Highest Points Per Game over a full season"
            icon={Flame}
            items={rec?.highestScoringSeasons || []}
            valueLabel="PPG"
            renderValue={(i) => `${i.ppg?.toFixed(2)}`}
            accent="text-amber-400"
          />

          <RecordList
            title="Worst Winners (Lucky Champs)"
            subtitle="Lowest PPG to win the championship"
            icon={Award}
            items={rec?.worstWinners || []}
            valueLabel="PPG"
            renderValue={(i) => `${i.ppg?.toFixed(2)}`}
            accent="text-yellow-400"
          />

          <RecordList
            title="Biggest Chokes"
            subtitle="Highest scoring teams to miss the title"
            icon={ShieldAlert}
            items={rec?.biggestChokes || []}
            valueLabel="Rank"
            renderValue={(i) => `#${i.finalRank} (${i.ppg?.toFixed(1)} PPG)`}
            accent="text-purple-400"
          />

          <RecordList
            title="Highest Scoring Sackos"
            subtitle="Unluckiest last-place finishers"
            icon={HeartCrack}
            items={rec?.highestDildos || []}
            valueLabel="PPG"
            renderValue={(i) => `${i.ppg?.toFixed(2)}`}
            accent="text-pink-400"
          />

          <RecordList
            title="Lowest Scoring Sackos"
            subtitle="Most pathetic last-place finishers"
            icon={Skull}
            items={rec?.lowestDildos || []}
            valueLabel="PPG"
            renderValue={(i) => `${i.ppg?.toFixed(2)}`}
            accent="text-zinc-500"
          />

          <RecordList
            title="Unluckiest Schedules"
            subtitle="Most points against per game"
            icon={HeartCrack}
            items={rec?.unluckiestSchedules || []}
            valueLabel="Opponent PPG"
            renderValue={(i) => `${i.ppg?.toFixed(2)}`}
            accent="text-red-400"
          />
        </div>
      </div>
    </div>
  );
}
