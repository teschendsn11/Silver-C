"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Trophy,
  Flame,
  Swords,
  Calendar,
  Newspaper,
  BookOpen,
  Shield,
  ExternalLink,
} from "lucide-react";

export function Navbar() {
  const pathname = usePathname();

  const navItems = [
    { label: "Dashboard", href: "/", icon: Shield },
    { label: "Hall of Fame", href: "/hall-of-fame", icon: Trophy },
    { label: "Records", href: "/records", icon: Flame },
    { label: "Rivalries", href: "/rivalries", icon: Swords },
    { label: "Seasons", href: "/seasons", icon: Calendar },
    { label: "News", href: "/news", icon: Newspaper },
    { label: "Rules", href: "/rules", icon: BookOpen },
  ];

  return (
    <header className="sticky top-0 z-50 w-full border-b border-zinc-800 bg-zinc-950/80 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Brand */}
          <Link href="/" className="flex items-center gap-3 group">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-amber-600 via-amber-500 to-yellow-300 flex items-center justify-center shadow-lg shadow-amber-500/20 group-hover:scale-105 transition-transform">
              <Trophy className="w-5 h-5 text-zinc-950 font-bold" />
            </div>
            <div>
              <span className="text-lg font-black tracking-wider text-white uppercase block leading-none">
                Silver Cock
              </span>
              <span className="text-[10px] tracking-widest text-amber-400 font-semibold uppercase">
                League Archive
              </span>
            </div>
          </Link>

          {/* Navigation Items */}
          <nav className="hidden md:flex items-center gap-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium transition-all ${
                    isActive
                      ? "bg-zinc-800/80 text-amber-400 border border-zinc-700/60 shadow-sm"
                      : "text-zinc-400 hover:text-white hover:bg-zinc-900"
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Admin CTA */}
          <div className="flex items-center gap-3">
            <a
              href="http://localhost:3050/admin"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-zinc-700 bg-zinc-900 hover:bg-zinc-800 text-xs font-medium text-zinc-300 hover:text-white transition-colors"
              title="Open Payload CMS Admin Panel"
            >
              <span>CMS Admin</span>
              <ExternalLink className="w-3 h-3 text-zinc-500" />
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}
