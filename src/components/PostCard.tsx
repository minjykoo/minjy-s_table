import Link from "next/link";
import { format } from "date-fns";
import type { Post } from "@/lib/posts";

export default function PostCard({ post }: { post: Post }) {
  return (
    <Link
      href={`/blog/${post.slug}`}
      className="group flex flex-col overflow-hidden rounded-2xl border border-[var(--line)] bg-[var(--card)] transition-shadow hover:shadow-lg"
    >
      <div className="flex aspect-[4/3] items-center justify-center bg-gradient-to-br from-[var(--accent-soft)] to-[var(--paper)]">
        <span className="font-display text-2xl italic text-[var(--accent)]">
          {post.tags[0] ?? "Minjy's Table"}
        </span>
      </div>
      <div className="flex flex-1 flex-col gap-2 p-5">
        <span className="text-xs font-medium uppercase tracking-wide text-[var(--accent)]">
          {post.tags[0]}
        </span>
        <h3 className="font-display text-xl text-[var(--ink)] transition-colors group-hover:text-[var(--accent)]">
          {post.title}
        </h3>
        <p className="line-clamp-2 text-sm text-[var(--ink-soft)]">
          {post.excerpt}
        </p>
        <div className="mt-auto flex items-center gap-2 pt-2 text-xs text-[var(--ink-soft)]">
          <time dateTime={post.date}>
            {format(new Date(post.date), "MMMM d, yyyy")}
          </time>
          <span>·</span>
          <span>{post.readingTime}</span>
        </div>
      </div>
    </Link>
  );
}
