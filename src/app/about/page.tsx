import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About",
  description: "A little about Minjy and why this table exists.",
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-2xl px-6 py-16">
      <h1 className="font-display text-3xl text-[var(--ink)]">
        Hi, I&apos;m Minjy
      </h1>
      <div className="prose-post mt-6">
        <p>
          I&apos;m a home cook, an early riser (most days), and someone who
          believes the small rituals matter as much as the big milestones.
          This blog started as a place to write down the recipes I keep
          coming back to and the little observations that pile up in my
          notes app — the kind of things that don&apos;t fit anywhere else.
        </p>
        <p>
          Most of what I cook is simple: soups, grains, whatever&apos;s in
          season and looks good at the market. I&apos;m not a trained chef,
          just someone who likes feeding people and figuring things out one
          pot at a time.
        </p>
        <p>
          When I&apos;m not in the kitchen, I&apos;m usually slow-walking
          through my neighborhood, rereading old favorite books, or trying
          (and often failing) to keep a houseplant alive. Thanks for being
          here — I hope something on this table feels like it was made for
          you.
        </p>
      </div>
    </div>
  );
}
