import Link from "next/link";
import { getHallOfFame, getRecords } from "@/lib/service";
import { getPosts, getCmsMediaUrl } from "@/lib/cms";
import {
  Trophy,
  Flame,
  Swords,
  Calendar,
  Newspaper,
  BookOpen,
  ArrowRight,
  Medal,
  Sparkles,
} from "lucide-react";

export default async function HomePage() {
  const [hallOfFame, recordsData, posts] = await Promise.all([
    getHallOfFame(),
    getRecords(),
    getPosts(3),
  ]);

  const topManagers = hallOfFame.slice(0, 4);
  const highestScore = recordsData?.records?.highestScores?.[0];
  const biggestBlowout = recordsData?.records?.biggestBlowouts?.[0];

  return (
    <div className="space-y-12 pb-16">
      {/* Hero Section */}
      <section className="relative overflow-hidden border-b border-zinc-800 bg-gradient-to-b from-zinc-900/50 via-zinc-950 to-zinc-950 py-16 md:py-24">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(245,158,11,0.15),rgba(255,255,255,0))]" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="text-center max-w-3xl mx-auto space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-amber-500/30 bg-amber-500/10 text-amber-300 text-xs font-semibold uppercase tracking-wider">
              <Sparkles className="w-3.5 h-3.5" />
              17 Historical Seasons • 2010–2026 Archive
            </div>
            <h1 className="text-4xl sm:text-6xl font-black text-white tracking-tight uppercase">
              Silver Cock <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 via-yellow-300 to-amber-500">Fantasy</span>
            </h1>
            <p className="text-base sm:text-lg text-zinc-400 leading-relaxed">
              The official permanent record of championships, podiums, sackos, nailbiters, and bitter rivalries across seventeen years of Yahoo Fantasy Football.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
              <Link
                href="/hall-of-fame"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-amber-500 hover:bg-amber-400 text-zinc-950 font-bold text-sm shadow-lg shadow-amber-500/20 transition-all hover:scale-[1.02]"
              >
                <Trophy className="w-4 h-4" />
                View Hall of Fame
              </Link>
              <Link
                href="/records"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl border border-zinc-800 bg-zinc-900/80 hover:bg-zinc-800 text-white font-semibold text-sm transition-all"
              >
                <Flame className="w-4 h-4 text-orange-400" />
                Explore Records
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Hall of Fame Snapshot */}
        <section className="space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-bold text-white tracking-tight flex items-center gap-2">
                <Trophy className="w-6 h-6 text-amber-400" />
                Hall of Fame Leaders
              </h2>
              <p className="text-zinc-400 text-sm">
                Most decorated managers in league history
              </p>
            </div>
            <Link
              href="/hall-of-fame"
              className="text-amber-400 hover:text-amber-300 text-sm font-medium flex items-center gap-1 group"
            >
              Full Rankings
              <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {topManagers.map((m, idx) => (
              <div
                key={m.guid}
                className="relative rounded-2xl border border-zinc-800/80 bg-zinc-900/50 p-5 hover:border-zinc-700 transition-colors"
              >
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <span className="text-xs font-bold text-amber-400 tracking-wider">
                      RANK #{idx + 1}
                    </span>
                    <h3 className="text-lg font-bold text-white">{m.nickname}</h3>
                  </div>
                  <div className="w-8 h-8 rounded-full bg-zinc-800/80 border border-zinc-700/60 flex items-center justify-center text-xs font-black text-amber-300">
                    {m.championships}💍
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-2 py-3 border-y border-zinc-800/60 text-center">
                  <div>
                    <span className="text-[10px] text-zinc-500 uppercase font-semibold block">
                      Titles
                    </span>
                    <span className="text-sm font-bold text-white">
                      {m.championships}
                    </span>
                  </div>
                  <div>
                    <span className="text-[10px] text-zinc-500 uppercase font-semibold block">
                      Win %
                    </span>
                    <span className="text-sm font-bold text-white">
                      {m.winPercentage}%
                    </span>
                  </div>
                  <div>
                    <span className="text-[10px] text-zinc-500 uppercase font-semibold block">
                      PPG
                    </span>
                    <span className="text-sm font-bold text-white">
                      {m.pointsPerGame}
                    </span>
                  </div>
                </div>

                <div className="mt-3 flex items-center justify-between text-xs text-zinc-400">
                  <span>{m.wins}W - {m.losses}L</span>
                  <span>{m.seasonsCount} Seasons</span>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Records & Extremes Banner */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="rounded-2xl border border-zinc-800 bg-gradient-to-br from-zinc-900 to-zinc-950 p-6 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 text-orange-400 text-xs font-bold uppercase tracking-wider mb-2">
                <Flame className="w-4 h-4" />
                All-Time High Score
              </div>
              <h3 className="text-2xl font-black text-white">
                {highestScore ? `${highestScore.score?.toFixed(2)} Points` : "234.66 Points"}
              </h3>
              <p className="text-zinc-400 text-sm mt-1">
                {highestScore
                  ? `${highestScore.managerName} (${highestScore.season} Week ${highestScore.week})`
                  : "Brian Diedrich (2018 Week 11)"}
              </p>
            </div>
            <div className="mt-6">
              <Link
                href="/records"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-amber-400 hover:text-amber-300"
              >
                View Top 10 Single-Game Scores <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>

          <div className="rounded-2xl border border-zinc-800 bg-gradient-to-br from-zinc-900 to-zinc-950 p-6 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 text-rose-400 text-xs font-bold uppercase tracking-wider mb-2">
                <Swords className="w-4 h-4" />
                Biggest Historic Blowout
              </div>
              <h3 className="text-2xl font-black text-white">
                {biggestBlowout ? `+${biggestBlowout.margin?.toFixed(2)} Margin` : "+187.30 Margin"}
              </h3>
              <p className="text-zinc-400 text-sm mt-1">
                {biggestBlowout
                  ? `${biggestBlowout.managerName} vs ${biggestBlowout.opponentName} (${biggestBlowout.season})`
                  : "Nate vs Opponent (+187.30 pt blowout)"}
              </p>
            </div>
            <div className="mt-6">
              <Link
                href="/records"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-amber-400 hover:text-amber-300"
              >
                View All Historic Blowouts & Nailbiters <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </section>

        {/* Latest League Editorial / News (CMS) */}
        <section className="space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-bold text-white tracking-tight flex items-center gap-2">
                <Newspaper className="w-6 h-6 text-amber-400" />
                League News & Recaps
              </h2>
              <p className="text-zinc-400 text-sm">
                Power rankings, weekly recaps, and commissioner notes from Payload CMS
              </p>
            </div>
            <Link
              href="/news"
              className="text-amber-400 hover:text-amber-300 text-sm font-medium flex items-center gap-1 group"
            >
              All Articles
              <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
            </Link>
          </div>

          {posts.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {posts.map((post) => (
                <Link
                  key={post.id}
                  href={`/news/${post.slug}`}
                  className="group rounded-2xl border border-zinc-800 bg-zinc-900/40 p-5 hover:border-zinc-700 transition-all flex flex-col justify-between"
                >
                  <div className="space-y-3">
                    <span className="text-xs text-amber-400 font-semibold">
                      {post.publishedAt
                        ? new Date(post.publishedAt).toLocaleDateString("en-US", {
                            month: "short",
                            day: "numeric",
                            year: "numeric",
                          })
                        : "Article"}
                    </span>
                    <h3 className="text-lg font-bold text-white group-hover:text-amber-300 transition-colors line-clamp-2">
                      {post.title}
                    </h3>
                    {post.meta?.description && (
                      <p className="text-zinc-400 text-xs line-clamp-3">
                        {post.meta.description}
                      </p>
                    )}
                  </div>
                  <div className="mt-4 pt-3 border-t border-zinc-800/80 flex items-center justify-between text-xs text-zinc-500">
                    <span>Read Article</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform text-amber-400" />
                  </div>
                </Link>
              ))}
            </div>
          ) : (
            <div className="rounded-2xl border border-dashed border-zinc-800 bg-zinc-900/20 p-8 text-center space-y-3">
              <Newspaper className="w-8 h-8 text-zinc-600 mx-auto" />
              <p className="text-zinc-400 text-sm">
                No articles published yet. Publish recaps or power rankings in the{" "}
                <a
                  href="http://localhost:3050/admin"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-amber-400 underline hover:text-amber-300"
                >
                  Payload CMS Admin Panel
                </a>
                .
              </p>
            </div>
          )}
        </section>

        {/* Feature Navigation Cards */}
        <section className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <Link
            href="/rivalries"
            className="rounded-2xl border border-zinc-800 bg-zinc-900/30 p-6 hover:border-zinc-700 hover:bg-zinc-900/50 transition-all group"
          >
            <Swords className="w-6 h-6 text-indigo-400 mb-3" />
            <h3 className="text-base font-bold text-white group-hover:text-amber-300 transition-colors">
              Head-to-Head Rivalries
            </h3>
            <p className="text-zinc-400 text-xs mt-1">
              Compare pairwise all-time match histories, points, and records between any two managers.
            </p>
          </Link>

          <Link
            href="/seasons"
            className="rounded-2xl border border-zinc-800 bg-zinc-900/30 p-6 hover:border-zinc-700 hover:bg-zinc-900/50 transition-all group"
          >
            <Calendar className="w-6 h-6 text-emerald-400 mb-3" />
            <h3 className="text-base font-bold text-white group-hover:text-amber-300 transition-colors">
              17 Seasons Timeline
            </h3>
            <p className="text-zinc-400 text-xs mt-1">
              Explore past seasons from 2010 to 2026, including weekly scores, playoff brackets, and champions.
            </p>
          </Link>

          <Link
            href="/rules"
            className="rounded-2xl border border-zinc-800 bg-zinc-900/30 p-6 hover:border-zinc-700 hover:bg-zinc-900/50 transition-all group"
          >
            <BookOpen className="w-6 h-6 text-amber-400 mb-3" />
            <h3 className="text-base font-bold text-white group-hover:text-amber-300 transition-colors">
              Constitution & Rules
            </h3>
            <p className="text-zinc-400 text-xs mt-1">
              Official bylaws, payout structures, scoring settings, and sacko punishments from CMS.
            </p>
          </Link>
        </section>
      </div>
    </div>
  );
}
