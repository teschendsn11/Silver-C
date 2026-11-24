import { getRules } from "@/lib/cms";
import { RichTextRenderer } from "@/components/RichTextRenderer";
import { BookOpen, DollarSign, Skull, Shield, Award, Edit } from "lucide-react";

export const metadata = {
  title: "Constitution & League Rules | Silver Cock Fantasy",
  description: "Official bylaws, scoring settings, buy-in/payout structures, and sacko punishments.",
};

const DEFAULT_SECTIONS = [
  {
    title: "1. League Constitution & Overview",
    summary: "Foundational charter of the Silver Cock Fantasy Football League.",
    points: [
      "12-team, full-season competitive PPR format founded in 2010.",
      "6 teams qualify for the postseason playoffs (Weeks 15–17).",
      "Waivers operate on standard weekly reverse-standings or FAAB balance.",
      "Trade deadline is typically Wednesday before Thanksgiving kickoff.",
    ],
  },
  {
    title: "2. Buy-In & Payout Structure",
    summary: "Annual entry dues and championship prize distributions.",
    points: [
      "Annual buy-in must be paid to commissioner prior to the draft.",
      "1st Place (Champion): 70% of prize pool + Silver Cock Championship Ring.",
      "2nd Place (Runner-Up): 20% of prize pool.",
      "3rd Place (Bronze): 10% of prize pool.",
    ],
  },
  {
    title: "3. The Sacko Punishment",
    summary: "The sacred punishment for the dead-last 12th place finisher.",
    points: [
      "The last-place team in the consolation bracket earns the official Sacko / Dildo title.",
      "Punishment must be carried out prior to the subsequent year's draft.",
      "Refusal or forfeit incurs automatic league expulsion and forfeits all historical podium records.",
    ],
  },
];

export default async function RulesPage() {
  const rules = await getRules();

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
      {/* Header */}
      <div className="border-b border-zinc-800 pb-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-amber-500/30 bg-amber-500/10 text-amber-300 text-xs font-semibold uppercase tracking-wider mb-2">
            <BookOpen className="w-3.5 h-3.5" />
            Official Bylaws
          </div>
          <h1 className="text-3xl sm:text-5xl font-black text-white tracking-tight uppercase">
            Constitution & <span className="text-amber-400">Rules</span>
          </h1>
          <p className="text-zinc-400 text-sm sm:text-base mt-2 max-w-2xl">
            The codified laws, payout schedules, and disciplinary punishments governing the Silver Cock League. Managed headlessly in Payload CMS.
          </p>
        </div>

        <a
          href="http://localhost:3050/admin/collections/rules"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-zinc-900 border border-zinc-700 hover:bg-zinc-800 text-zinc-200 hover:text-white font-medium text-xs transition-colors"
        >
          <Edit className="w-3.5 h-3.5 text-amber-400" />
          Edit Rules in CMS
        </a>
      </div>

      {/* Render Dynamic Rules from CMS or Default Charter */}
      {rules.length > 0 ? (
        <div className="space-y-8">
          {rules.map((rule) => (
            <div
              key={rule.id}
              className="rounded-2xl border border-zinc-800 bg-zinc-900/40 p-6 sm:p-8 space-y-4"
            >
              <div className="border-b border-zinc-800/80 pb-4">
                <h2 className="text-2xl font-bold text-white tracking-tight">
                  {rule.title}
                </h2>
                {rule.summary && (
                  <p className="text-zinc-400 text-sm mt-1">{rule.summary}</p>
                )}
              </div>
              <div className="pt-2">
                <RichTextRenderer content={rule.content} />
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="space-y-6">
          <div className="p-4 rounded-xl border border-amber-500/30 bg-amber-500/10 text-amber-200 text-xs flex items-center justify-between">
            <span>
              ℹ️ Displaying default charter. Add custom sections anytime in the{" "}
              <strong>Payload CMS Admin → Rules</strong>.
            </span>
            <a
              href="http://localhost:3050/admin/collections/rules/create"
              target="_blank"
              rel="noopener noreferrer"
              className="underline font-bold hover:text-white"
            >
              Add Section →
            </a>
          </div>

          <div className="space-y-6">
            {DEFAULT_SECTIONS.map((sec, idx) => (
              <div
                key={idx}
                className="rounded-2xl border border-zinc-800 bg-zinc-900/40 p-6 sm:p-8 space-y-4"
              >
                <div>
                  <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
                    {sec.title}
                  </h2>
                  <p className="text-zinc-400 text-xs sm:text-sm mt-1">
                    {sec.summary}
                  </p>
                </div>
                <ul className="space-y-2 pt-2 text-sm text-zinc-300">
                  {sec.points.map((pt, pIdx) => (
                    <li key={pIdx} className="flex items-start gap-2.5">
                      <span className="text-amber-400 font-bold">•</span>
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
