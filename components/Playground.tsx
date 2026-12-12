"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

export type PlaygroundApp = {
  slug: string;
  title: string;
  href: string;
  poster?: string;
  hint?: string;
};

/**
 * One browser window that runs whichever small app is picked. Nothing loads
 * until the visitor presses Play; after that, picking another app loads it
 * right away, since they've already opted in.
 */
export function Playground({ apps }: { apps: PlaygroundApp[] }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [started, setStarted] = useState(false);
  const active = apps[activeIndex];

  if (!active) return null;

  const url = new URL(active.href);
  const displayUrl = `${url.host}${url.pathname.replace(/\/$/, "")}`;

  return (
    <div className="grid gap-6 lg:grid-cols-[minmax(0,17rem)_minmax(0,1fr)] lg:gap-8">
      {/* App picker: a scrolling row on small screens, a list beside the window on large */}
      <ul
        aria-label="Choose an app"
        className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-1 sm:-mx-6 sm:px-6 lg:mx-0 lg:flex-col lg:overflow-visible lg:px-0 lg:pb-0"
      >
        {apps.map((app, index) => {
          const selected = index === activeIndex;
          return (
            <li key={app.slug} className="shrink-0 lg:shrink">
              <button
                type="button"
                aria-pressed={selected}
                onClick={() => setActiveIndex(index)}
                className={`group flex w-full items-center gap-3 rounded-lg border px-3 py-2.5 text-left transition ${
                  selected
                    ? "border-jade-soft/70 bg-white/10 text-cream"
                    : "border-transparent text-cream/70 hover:border-cream/15 hover:bg-white/5 hover:text-cream"
                }`}
              >
                <span className="relative h-9 w-12 shrink-0 overflow-hidden rounded border border-cream/15 bg-cream/10">
                  {app.poster ? (
                    <Image
                      src={app.poster}
                      alt=""
                      fill
                      sizes="48px"
                      className="object-cover object-top"
                    />
                  ) : null}
                </span>
                <span className="min-w-0">
                  <span className="block whitespace-nowrap text-sm font-semibold">
                    {app.title}
                  </span>
                  <span className="block text-xs text-cream/60">
                    App {String(index + 1).padStart(2, "0")}
                  </span>
                </span>
                {selected ? (
                  <span
                    aria-hidden="true"
                    className="ml-auto hidden h-2 w-2 rounded-full bg-jade-soft lg:block"
                  />
                ) : null}
              </button>
            </li>
          );
        })}
      </ul>

      <div className="min-w-0">
        <figure className="overflow-hidden rounded-xl border border-cream/15 bg-white shadow-[0_30px_60px_-25px_rgb(0_0_0/0.6)]">
          {/* Browser chrome */}
          <div className="flex items-center gap-1.5 border-b border-ink/10 bg-[#f1efe9] px-3 py-2">
            <span aria-hidden="true" className="h-2.5 w-2.5 shrink-0 rounded-full bg-[#e5a29a]" />
            <span aria-hidden="true" className="h-2.5 w-2.5 shrink-0 rounded-full bg-[#e8cf8f]" />
            <span aria-hidden="true" className="h-2.5 w-2.5 shrink-0 rounded-full bg-[#9fcba9]" />
            <span className="ml-3 min-w-0 truncate rounded-md bg-white px-2.5 py-0.5 text-[11px] font-medium text-charcoal/70">
              {displayUrl}
            </span>
            <a
              href={active.href}
              target="_blank"
              rel="noreferrer"
              className="ml-auto shrink-0 rounded-md px-2 py-0.5 text-[11px] font-semibold text-jade-deep transition hover:bg-white"
            >
              Full screen ↗<span className="sr-only"> (opens {active.title} in a new tab)</span>
            </a>
          </div>

          <div className="relative h-[460px] bg-cream sm:h-[560px]">
            {started ? (
              <iframe
                key={active.slug}
                title={`${active.title}, live demo`}
                src={active.href}
                className="h-full w-full"
              />
            ) : (
              <button
                type="button"
                onClick={() => setStarted(true)}
                className="group absolute inset-0 block w-full"
              >
                {active.poster ? (
                  <Image
                    src={active.poster}
                    alt=""
                    fill
                    sizes="(min-width: 1024px) 760px, 100vw"
                    className="object-cover object-top transition duration-500 group-hover:scale-[1.02]"
                  />
                ) : null}
                <span className="absolute inset-0 bg-ink/35 transition group-hover:bg-ink/25" />
                <span className="absolute left-1/2 top-1/2 flex -translate-x-1/2 -translate-y-1/2 items-center gap-2.5 rounded-full bg-jade-deep px-6 py-3.5 text-base font-semibold text-cream shadow-lg ring-4 ring-cream/30 transition group-hover:scale-105 group-hover:bg-ink motion-reduce:group-hover:scale-100">
                  <svg aria-hidden="true" viewBox="0 0 16 16" className="h-4 w-4 fill-current">
                    <path d="M4 2.5v11l9-5.5z" />
                  </svg>
                  Play {active.title}
                </span>
              </button>
            )}
          </div>
        </figure>

        <div className="mt-4 flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between sm:gap-6">
          <p aria-live="polite" className="text-sm leading-6 text-cream/80">
            {active.hint}
          </p>
          <Link
            href={`/devlog/${active.slug}`}
            className="shrink-0 text-sm font-semibold text-jade-soft transition hover:text-cream"
          >
            How I built it →
          </Link>
        </div>
      </div>
    </div>
  );
}
