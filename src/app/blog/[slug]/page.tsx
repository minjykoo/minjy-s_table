import { notFound } from "next/navigation";
import { format } from "date-fns";
import { MDXRemote } from "next-mdx-remote/rsc";
import type { Metadata } from "next";
import { getAllPosts, getPostBySlug, getPostSlugs } from "@/lib/posts";

export function generateStaticParams() {
  return getPostSlugs().map((slug) => ({ slug }));
}

export function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Metadata {
  const post = getAllPosts().find((p) => p.slug === params.slug);
  if (!post) return {};

  return {
    title: post.title,
    description: post.excerpt,
  };
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const slugs = getPostSlugs();
  if (!slugs.includes(slug)) notFound();

  const post = getPostBySlug(slug);

  return (
    <article className="mx-auto max-w-2xl px-6 py-16">
      <header className="mb-10">
        <span className="text-xs font-medium uppercase tracking-wide text-[var(--accent)]">
          {post.tags[0]}
        </span>
        <h1 className="font-display mt-2 text-4xl text-[var(--ink)]">
          {post.title}
        </h1>
        <div className="mt-3 flex items-center gap-2 text-sm text-[var(--ink-soft)]">
          <time dateTime={post.date}>
            {format(new Date(post.date), "MMMM d, yyyy")}
          </time>
          <span>·</span>
          <span>{post.readingTime}</span>
        </div>
      </header>
      <div className="prose-post">
        <MDXRemote source={post.content} />
      </div>
    </article>
  );
}
