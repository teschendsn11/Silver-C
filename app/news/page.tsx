import Link from "next/link";
import { getPosts } from "@/lib/cms";
import { Newspaper, ArrowRight, Calendar, User } from "lucide-react";

export const metadata = {
  title: "League News & Recaps | Silver Cock Fantasy",
  description: "Commissioner announcements, weekly matchup recaps, and power rankings.",
};

export default async function NewsPage() {
  const posts = await getPosts(20);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      {/* Header */}
      <div className="border-b border-zinc-800 pb-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-amber-500/30 bg-amber-500/10 text-amber-300 text-xs font-semibold uppercase tracking-wider mb-2">
            <Newspaper className="w-3.5 h-3.5" />
            Editorial Room
          </div>
          <h1 className="text-3xl sm:text-5xl font-black text-white tracking-tight uppercase">
            League <span className="text-amber-400">News</span>
          </h1>
          <p className="text-zinc-400 text-sm sm:text-base mt-2 max-w-2xl">
            Matchup recaps, commissioner announcements, power rankings, and trash talk published from Payload CMS.
          </p>
        </div>

        <a
          href="http://localhost:3050/admin/collections/posts/create"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-zinc-950 font-bold text-xs shadow-md transition-colors"
        >
          + Draft New Article
        </a>
      </div>

      {/* Posts Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {posts.map((post) => (
          <Link
            key={post.id}
            href={`/news/${post.slug}`}
            className="group rounded-2xl border border-zinc-800 bg-zinc-900/40 p-6 hover:border-zinc-700 hover:bg-zinc-900/60 transition-all space-y-4 flex flex-col justify-between"
          >
            <div className="space-y-3">
              <div className="flex items-center gap-2 text-xs text-zinc-500">
                <Calendar className="w-3.5 h-3.5 text-amber-400" />
                <span>
                  {post.publishedAt
                    ? new Date(post.publishedAt).toLocaleDateString("en-US", {
                        month: "short",
                        day: "numeric",
                        year: "numeric",
                      })
                    : "Draft"}
                </span>
                {post.categories?.[0] && (
                  <>
                    <span>•</span>
                    <span className="text-amber-400 font-medium">
                      {post.categories[0].title}
                    </span>
                  </>
                )}
              </div>

              <h2 className="text-xl font-bold text-white group-hover:text-amber-300 transition-colors line-clamp-2">
                {post.title}
              </h2>

              {post.meta?.description && (
                <p className="text-zinc-400 text-xs line-clamp-3 leading-relaxed">
                  {post.meta.description}
                </p>
              )}
            </div>

            <div className="pt-3 border-t border-zinc-800/60 flex items-center justify-between text-xs text-amber-400 font-semibold">
              <span>Read Full Story</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </div>
          </Link>
        ))}
        {posts.length === 0 && (
          <div className="col-span-full rounded-2xl border border-dashed border-zinc-800 bg-zinc-900/20 p-12 text-center space-y-3">
            <Newspaper className="w-10 h-10 text-zinc-600 mx-auto" />
            <h3 className="text-base font-bold text-white">No articles published yet</h3>
            <p className="text-zinc-400 text-xs max-w-sm mx-auto">
              Open the{" "}
              <a
                href="http://localhost:3050/admin"
                target="_blank"
                rel="noopener noreferrer"
                className="text-amber-400 underline font-semibold"
              >
                Payload CMS Admin
              </a>{" "}
              to write and publish your first league recap.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
