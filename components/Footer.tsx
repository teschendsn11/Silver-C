import Link from "next/link";
import { Trophy, Database, FileText, Activity } from "lucide-react";

export function Footer() {
  return (
    <footer className="mt-auto border-t border-zinc-900 bg-zinc-950 text-zinc-500 text-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Column 1: Info */}
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 rounded-md bg-amber-500 flex items-center justify-center">
                <Trophy className="w-3.5 h-3.5 text-zinc-950 font-bold" />
              </div>
              <span className="text-sm font-bold text-zinc-200 uppercase tracking-wider">
                Silver Cock
              </span>
            </div>
            <p className="text-zinc-400 text-xs leading-relaxed">
              Official historical archive and statistics vault for the Yahoo Fantasy Football League (2010–2026).
            </p>
          </div>

          {/* Column 2: Navigation */}
          <div>
            <h4 className="text-zinc-300 font-semibold mb-3 uppercase tracking-wider text-[11px]">
              Archive
            </h4>
            <ul className="space-y-2">
              <li>
                <Link href="/hall-of-fame" className="hover:text-amber-400 transition-colors">
                  Hall of Fame
                </Link>
              </li>
              <li>
                <Link href="/records" className="hover:text-amber-400 transition-colors">
                  League Records
                </Link>
              </li>
              <li>
                <Link href="/rivalries" className="hover:text-amber-400 transition-colors">
                  Head-to-Head Rivalries
                </Link>
              </li>
              <li>
                <Link href="/seasons" className="hover:text-amber-400 transition-colors">
                  Historical Seasons
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: League Content */}
          <div>
            <h4 className="text-zinc-300 font-semibold mb-3 uppercase tracking-wider text-[11px]">
              Editorial & Rules
            </h4>
            <ul className="space-y-2">
              <li>
                <Link href="/news" className="hover:text-amber-400 transition-colors">
                  League News & Recaps
                </Link>
              </li>
              <li>
                <Link href="/rules" className="hover:text-amber-400 transition-colors">
                  League Constitution & Bylaws
                </Link>
              </li>
              <li>
                <Link href="/rules#payouts" className="hover:text-amber-400 transition-colors">
                  Payouts & Buy-in Structure
                </Link>
              </li>
              <li>
                <Link href="/rules#sacko" className="hover:text-amber-400 transition-colors">
                  Sacko Punishments
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Architecture Status */}
          <div>
            <h4 className="text-zinc-300 font-semibold mb-3 uppercase tracking-wider text-[11px]">
              Stack Endpoints
            </h4>
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-zinc-400">
                <Database className="w-3.5 h-3.5 text-blue-400" />
                <span>Service API: Port 4000</span>
              </div>
              <div className="flex items-center gap-2 text-zinc-400">
                <FileText className="w-3.5 h-3.5 text-emerald-400" />
                <a
                  href="http://localhost:3050/admin"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-emerald-300 transition-colors underline"
                >
                  Payload CMS: Port 3050
                </a>
              </div>
              <div className="flex items-center gap-2 text-zinc-400">
                <Activity className="w-3.5 h-3.5 text-amber-400" />
                <span>Frontend: Port 3000</span>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-zinc-900 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-zinc-600 text-[11px]">
          <p>© 2010–2026 Silver Cock League. All rights reserved.</p>
          <p>Powered by Bun, Next.js 16, Payload CMS 3 & PostgreSQL.</p>
        </div>
      </div>
    </footer>
  );
}
