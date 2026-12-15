import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { getPosts, getPost, formatDate } from "@/lib/writing";
import PostBody from "@/components/PostBody";
import Comments from "@/components/Comments";
import { about } from "@/lib/data";

// Static export: only the posts that exist at build time get pages.
export const dynamicParams = false;

export function generateStaticParams() {
  return getPosts().map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return {};
  return {
    title: post.title,
    description: post.description || undefined,
    openGraph: {
      title: post.title,
      description: post.description || undefined,
      type: "article",
      publishedTime: post.date,
    },
  };
}

export default async function PostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();

  return (
    <article className="max-w-3xl mx-auto px-6 py-20">
      <Link
        href="/writing"
        className="inline-flex items-center gap-1.5 text-sm mb-10 transition-colors hover:[color:var(--accent)]"
        style={{ color: "var(--text-muted)" }}
      >
        <ArrowLeft size={14} /> All writing
      </Link>

      <header className="mb-12">
        <h1 className="text-3xl font-bold leading-tight mb-4" style={{ color: "var(--text)" }}>
          {post.title}
        </h1>
        {post.description && (
          <p className="text-lg leading-snug mb-6" style={{ color: "var(--text-muted)" }}>
            {post.description}
          </p>
        )}
        <div className="flex items-center gap-3 flex-wrap text-sm" style={{ color: "var(--text-muted)" }}>
          <span style={{ color: "var(--text)" }}>{about.shortName}</span>
          <span>·</span>
          <time dateTime={post.date} className="font-mono">{formatDate(post.date)}</time>
          <span>·</span>
          <span>{post.readingMinutes} min read</span>
          {post.tags.length > 0 && <span>·</span>}
          {post.tags.map((tag) => <span key={tag} className="tag">{tag}</span>)}
        </div>
      </header>

      <PostBody content={post.content} />

      <section className="mt-20 pt-10" style={{ borderTop: "1px solid var(--border)" }}>
        <h2 className="text-xs font-semibold tracking-widest uppercase mb-6" style={{ color: "var(--accent)" }}>
          Comments
        </h2>
        <Comments slug={post.slug} />
      </section>
    </article>
  );
}
