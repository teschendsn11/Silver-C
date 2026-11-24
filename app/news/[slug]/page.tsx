import Link from "next/link";
import { notFound } from "next/navigation";
import { getPostBySlug } from "@/lib/cms";
import { RichTextRenderer } from "@/components/RichTextRenderer";
import { ArrowLeft, Calendar, User, Newspaper } from "lucide-react";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = await getPostBySlug(slug);
  if (!post) return { title: "Post Not Found" };
  return {
    title: `${post.title} | Silver Cock Fantasy`,
    description: post.meta?.description || `League article published on Silver Cock Fantasy.`,
  };
}

export default async function NewsArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = await getPostBySlug(slug);

  if (!post) {
    notFound();
  }

  return (
    <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      {/* Back button */}
      <div>
        <Link
          href="/news"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-zinc-400 hover:text-amber-400 transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          Back to League News
        </Link>
      </div>

      {/* Article Header */}
      <div className="space-y-4 border-b border-zinc-800 pb-8">
        <div className="flex items-center gap-2 text-xs text-amber-400 font-semibold uppercase tracking-wider">
          <Newspaper className="w-3.5 h-3.5" />
          <span>
            {post.categories?.[0]?.title || "League Article"}
          </span>
        </div>

        <h1 className="text-3xl sm:text-5xl font-black text-white tracking-tight leading-tight">
          {post.title}
        </h1>

        <div className="flex flex-wrap items-center gap-4 text-xs text-zinc-400 pt-2">
          {post.publishedAt && (
            <span className="flex items-center gap-1.5">
              <Calendar className="w-3.5 h-3.5 text-zinc-500" />
              {new Date(post.publishedAt).toLocaleDateString("en-US", {
                weekday: "long",
                year: "numeric",
                month: "long",
                day: "numeric",
              })}
            </span>
          )}
          {post.authors?.[0] && (
            <span className="flex items-center gap-1.5">
              <User className="w-3.5 h-3.5 text-zinc-500" />
              {post.authors[0].name}
            </span>
          )}
        </div>
      </div>

      {/* Article Body */}
      <div className="py-4">
        <RichTextRenderer content={post.content} />
      </div>
    </article>
  );
}
