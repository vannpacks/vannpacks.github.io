import fs from "fs";
import path from "path";
import matter from "gray-matter";

const WRITING_DIR = path.join(process.cwd(), "content", "writing");

export type Post = {
  slug: string;
  title: string;
  date: string; // YYYY-MM-DD
  year: string;
  description: string;
  tags: string[];
  readingMinutes: number;
  content: string;
};

function readingTime(text: string): number {
  // Count Latin words plus CJK characters (which have no spaces between them).
  const cjk = (text.match(/[぀-ヿ㐀-鿿豈-﫿]/g) ?? []).length;
  const words = text.replace(/[぀-ヿ㐀-鿿豈-﫿]/g, " ").split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 220 + cjk / 400));
}

function parseFile(filename: string): Post & { draft: boolean } {
  const raw = fs.readFileSync(path.join(WRITING_DIR, filename), "utf-8");
  const { data, content } = matter(raw);

  // Filename convention: YYYY-MM-DD-my-post.md → slug "my-post"
  const base = filename.replace(/\.md$/, "");
  const dateMatch = base.match(/^(\d{4}-\d{2}-\d{2})-(.+)$/);
  const slug: string = data.slug ?? (dateMatch ? dateMatch[2] : base);

  const rawDate = data.date ?? dateMatch?.[1];
  const dateObj = rawDate instanceof Date ? rawDate : new Date(rawDate ?? Date.now());
  const date = dateObj.toISOString().slice(0, 10);

  return {
    slug,
    title: data.title ?? slug,
    date,
    year: date.slice(0, 4),
    description: data.description ?? "",
    tags: Array.isArray(data.tags) ? data.tags : [],
    readingMinutes: readingTime(content),
    content: content.trim(),
    draft: data.draft === true,
  };
}

export function getPosts(): Post[] {
  if (!fs.existsSync(WRITING_DIR)) return [];
  return fs
    .readdirSync(WRITING_DIR)
    .filter((f) => f.endsWith(".md"))
    .map(parseFile)
    .filter((p) => !p.draft || process.env.NODE_ENV === "development")
    .sort((a, b) => b.date.localeCompare(a.date));
}

export function getPost(slug: string): Post | undefined {
  return getPosts().find((p) => p.slug === slug);
}

export function formatDate(date: string): string {
  return new Date(`${date}T00:00:00Z`).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
    timeZone: "UTC",
  });
}
