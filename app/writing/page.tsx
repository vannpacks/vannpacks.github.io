import Link from "next/link";
import type { Metadata } from "next";
import { getPosts, formatDate } from "@/lib/writing";

export const metadata: Metadata = {
  title: "Writing",
  description: "Essays and notes by Wen-Fan (Vann) Wang on human–AI collaboration, creativity, and research.",
};

export default function Writing() {
  const posts = getPosts();
  const years = [...new Set(posts.map((p) => p.year))].sort((a, b) => Number(b) - Number(a));

  return (
    <div className="max-w-3xl mx-auto px-6 py-20">
      <div className="mb-16">
        <h1 className="text-3xl font-bold mb-3" style={{ color: "var(--text)" }}>
          Writing
        </h1>
        <p className="text-sm" style={{ color: "var(--text-muted)" }}>
          Essays, research notes, and reflections. Comments are open on every post.
        </p>
      </div>

      {posts.length === 0 && (
        <p className="text-sm" style={{ color: "var(--text-muted)" }}>Nothing here yet.</p>
      )}

      {years.map((year) => (
        <section key={year} className="mb-12">
          <div className="flex items-center gap-4 mb-6">
            <h2 className="text-xs font-semibold tracking-widest uppercase flex-shrink-0" style={{ color: "var(--accent)" }}>
              {year}
            </h2>
            <div className="flex-1 h-px" style={{ background: "var(--border)" }} />
          </div>

          <div className="space-y-4">
            {posts
              .filter((p) => p.year === year)
              .map((post) => (
                <Link key={post.slug} href={`/writing/${post.slug}`} className="card block p-5">
                  <div className="flex items-baseline justify-between gap-4 mb-1">
                    <h3 className="text-base font-semibold leading-snug" style={{ color: "var(--text)" }}>
                      {post.title}
                    </h3>
                    <time dateTime={post.date} className="text-xs font-mono flex-shrink-0" style={{ color: "var(--text-muted)" }}>
                      {formatDate(post.date)}
                    </time>
                  </div>
                  {post.description && (
                    <p className="text-sm leading-relaxed mb-3" style={{ color: "var(--text-muted)" }}>
                      {post.description}
                    </p>
                  )}
                  <div className="flex items-center gap-2 flex-wrap">
                    {post.tags.map((tag) => <span key={tag} className="tag">{tag}</span>)}
                    <div className="flex-1" />
                    <span className="text-xs" style={{ color: "var(--text-muted)" }}>
                      {post.readingMinutes} min read
                    </span>
                  </div>
                </Link>
              ))}
          </div>
        </section>
      ))}
    </div>
  );
}
