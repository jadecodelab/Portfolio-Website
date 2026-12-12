"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import type { DevlogSeries } from "@/lib/devlog";

export type DevlogListItem = {
  slug: string;
  title: string;
  date: string;
  summary?: string;
  series: DevlogSeries;
  image?: string;
  /** Has a live demo that runs on the post page */
  playable?: boolean;
};

type Filter = "All" | "Playable" | DevlogSeries;

export function PlayableBadge() {
  return (
    <span className="inline-flex items-center gap-1 rounded-full border border-jade-deep/30 bg-white px-2.5 py-0.5 text-xs font-semibold text-jade-deep">
      <svg aria-hidden="true" viewBox="0 0 16 16" className="h-2.5 w-2.5 fill-current">
        <path d="M4 2.5v11l9-5.5z" />
      </svg>
      Playable
    </span>
  );
}

function formatDay(date: string) {
  return new Intl.DateTimeFormat("en", {
    month: "short",
    day: "numeric",
    timeZone: "UTC",
  }).format(new Date(date));
}

function formatMonth(date: string) {
  return new Intl.DateTimeFormat("en", {
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(date));
}

export function DevlogList({
  posts,
  series,
}: {
  posts: DevlogListItem[];
  series: readonly DevlogSeries[];
}) {
  const [filter, setFilter] = useState<Filter>("All");

  const counts = useMemo(() => {
    const result = new Map<Filter, number>([
      ["All", posts.length],
      ["Playable", posts.filter((post) => post.playable).length],
    ]);
    for (const post of posts) {
      result.set(post.series, (result.get(post.series) ?? 0) + 1);
    }
    return result;
  }, [posts]);

  const filters: Filter[] = [
    "All",
    ...((counts.get("Playable") ?? 0) > 0 ? (["Playable"] as const) : []),
    ...series.filter((name) => (counts.get(name) ?? 0) > 0),
  ];

  // Group visible posts by month, newest first (posts arrive sorted by date)
  const groups = useMemo(() => {
    const visible =
      filter === "All"
        ? posts
        : filter === "Playable"
          ? posts.filter((post) => post.playable)
          : posts.filter((post) => post.series === filter);
    const byMonth: { month: string; posts: DevlogListItem[] }[] = [];
    for (const post of visible) {
      const month = formatMonth(post.date);
      const last = byMonth[byMonth.length - 1];
      if (last && last.month === month) last.posts.push(post);
      else byMonth.push({ month, posts: [post] });
    }
    return byMonth;
  }, [filter, posts]);

  return (
    <div>
      <div
        role="group"
        aria-label="Filter posts by series"
        className="flex flex-wrap gap-2"
      >
        {filters.map((name) => {
          const active = filter === name;
          return (
            <button
              key={name}
              type="button"
              aria-pressed={active}
              onClick={() => setFilter(name)}
              className={`rounded-full border px-3.5 py-1.5 text-sm font-medium transition ${
                active
                  ? "border-jade-deep bg-jade-deep text-cream"
                  : "border-ink/15 bg-white/60 text-charcoal hover:border-jade-deep/50 hover:text-jade-deep"
              }`}
            >
              {name}
              <span
                className={`ml-1.5 text-xs ${active ? "text-cream/75" : "text-charcoal/60"}`}
              >
                {counts.get(name) ?? 0}
              </span>
            </button>
          );
        })}
      </div>

      <div className="mt-10 space-y-12">
        {groups.map((group) => (
          <section key={group.month} data-reveal aria-labelledby={`month-${group.month}`}>
            <h2
              id={`month-${group.month}`}
              className="sticky top-[73px] sm:top-[61px] z-10 -mx-2 bg-cream/90 px-2 py-2 font-display text-sm font-medium uppercase tracking-[0.06em] text-jade-deep/80 backdrop-blur"
            >
              {group.month}
            </h2>

            <ol className="mt-2 divide-y divide-ink/10 border-y border-ink/10">
              {group.posts.map((post) => (
                <li key={post.slug}>
                  <Link
                    href={`/devlog/${post.slug}`}
                    className="group -mx-3 flex gap-5 rounded-lg px-3 py-5 transition hover:bg-white/70 sm:gap-8"
                  >
                    <time
                      dateTime={post.date}
                      className="hidden w-16 shrink-0 pt-1 text-sm font-medium text-charcoal/70 sm:block"
                    >
                      {formatDay(post.date)}
                    </time>

                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                        <span className="rounded-full bg-jade-deep/10 px-2.5 py-0.5 text-xs font-semibold text-jade-deep">
                          {post.series}
                        </span>
                        {post.playable ? <PlayableBadge /> : null}
                        <time
                          dateTime={post.date}
                          className="text-xs font-medium text-charcoal/70 sm:hidden"
                        >
                          {formatDay(post.date)}
                        </time>
                      </div>
                      <h3 className="mt-2 font-display text-lg font-medium text-ink transition group-hover:text-jade-deep sm:text-xl">
                        {post.title}
                      </h3>
                      {post.summary ? (
                        <p className="mt-1.5 text-sm leading-6 text-charcoal">
                          {post.summary}
                        </p>
                      ) : null}
                    </div>

                    {post.image ? (
                      <div className="relative hidden h-24 w-40 shrink-0 overflow-hidden rounded-md border border-ink/10 bg-[#e6ede9] sm:block">
                        <Image
                          src={post.image}
                          alt=""
                          fill
                          sizes="160px"
                          className="object-cover object-left-top transition duration-500 group-hover:scale-105"
                        />
                      </div>
                    ) : null}
                  </Link>
                </li>
              ))}
            </ol>
          </section>
        ))}
      </div>
    </div>
  );
}
