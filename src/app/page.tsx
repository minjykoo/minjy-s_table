import Link from "next/link";
import PostCard from "@/components/PostCard";
import { getAllPosts } from "@/lib/posts";

export default function Home() {
  const recentPosts = getAllPosts().slice(0, 3);

  return (
    <div className="mx-auto max-w-4xl px-6">
      <section className="flex flex-col items-center gap-6 py-20 text-center sm:py-28">
        <h1 className="font-display max-w-2xl text-4xl italic leading-tight text-[var(--ink)] sm:text-5xl">
          Stories, recipes &amp; everyday moments
        </h1>
        <p className="max-w-xl text-[var(--ink-soft)]">
          Welcome to my table — a quiet corner of the internet for slow
          mornings, simple recipes, and the small moments that make up a
          life. Pull up a chair and stay a while.
        </p>
        <Link
          href="/blog"
          className="mt-2 rounded-full bg-[var(--accent)] px-6 py-3 text-sm font-medium text-white transition-opacity hover:opacity-90"
        >
          Read the blog
        </Link>
      </section>

      <section className="pb-24">
        <h2 className="font-display mb-8 text-2xl text-[var(--ink)]">
          Recent posts
        </h2>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {recentPosts.map((post) => (
            <PostCard key={post.slug} post={post} />
          ))}
        </div>
      </section>
    </div>
  );
}
