"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { deskObjects, deskPlant, deskScene, type DeskBox } from "@/lib/playground";

export type PlaygroundApp = {
  slug: string;
  title: string;
  href: string;
  /** Which object on the desk opens it */
  object?: string;
  hint?: string;
};

/** Position a box given in scene units as percentages of the scene. */
function placeOnScene({ x, y, w, h }: DeskBox) {
  return {
    left: `${(x / deskScene.width) * 100}%`,
    top: `${(y / deskScene.height) * 100}%`,
    width: `${(w / deskScene.width) * 100}%`,
    height: `${(h / deskScene.height) * 100}%`,
  };
}

/**
 * An illustrated desk where each object opens one of the small apps. The
 * drawing is inline SVG so app/playground/desk.css can animate its named layers; the
 * clickable areas are real buttons laid over it.
 */
export function Playground({ apps, sceneSvg }: { apps: PlaygroundApp[]; sceneSvg: string }) {
  const [openSlug, setOpenSlug] = useState<string | null>(null);
  const lastTrigger = useRef<HTMLButtonElement | null>(null);
  const backButton = useRef<HTMLButtonElement>(null);
  const active = apps.find((app) => app.slug === openSlug);
  const isPhone = useIsPhone();
  const [hovered, setHovered] = useState<string | null>(null);
  const [plantPops, setPlantPops] = useState(0);

  // The doodles draw in once on load (about 2.5s); after that they stay drawn
  const [settled, setSettled] = useState(false);
  useEffect(() => {
    const timer = window.setTimeout(() => setSettled(true), 2600);
    return () => window.clearTimeout(timer);
  }, []);

  const openApp = (slug: string, trigger: HTMLButtonElement) => {
    lastTrigger.current = trigger;
    setOpenSlug(slug);
  };

  const close = useCallback(() => {
    setOpenSlug(null);
    setHovered(null);
    // Give focus back to whatever opened the app
    requestAnimationFrame(() => lastTrigger.current?.focus());
  }, []);

  useEffect(() => {
    if (!active) return;
    backButton.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") close();
    };
    window.addEventListener("keydown", onKeyDown);

    // On phones the app fills the screen, so stop the page behind it scrolling
    const previousOverflow = document.body.style.overflow;
    if (isPhone) document.body.style.overflow = "hidden";

    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [active, close, isPhone]);

  const displayUrl = active
    ? (() => {
        const url = new URL(active.href);
        return `${url.host}${url.pathname.replace(/\/$/, "")}`;
      })()
    : "";

  return (
    <div>
      <div className="relative overflow-hidden rounded-2xl border border-ink/10 bg-[#F3EEE3] shadow-[0_30px_60px_-30px_rgb(15_27_23/0.35)]">
        {/* Motion lives in app/playground/desk.css and reads these data attributes */}
        <div
          inert={Boolean(active)}
          className="desk"
          data-hover={hovered ?? undefined}
          data-plant-pop={plantPops > 0 ? (plantPops % 2 ? "a" : "b") : undefined}
          data-plant-grown={plantPops > 0 ? "" : undefined}
          data-settled={settled ? "" : undefined}
        >
          <div
            className="[&>svg]:block [&>svg]:h-auto [&>svg]:w-full"
            dangerouslySetInnerHTML={{ __html: sceneSvg }}
          />

          {apps.map((app) => {
            const spot = app.object ? deskObjects[app.object] : undefined;
            if (!spot || !app.object) return null;
            return (
              <Hotspot
                key={app.slug}
                box={spot}
                label={`▶ ${app.title}`}
                labelSide={spot.label}
                srLabel={`Play ${app.title}`}
                onHover={(on) => setHovered(on ? app.object! : null)}
                onClick={(button) => openApp(app.slug, button)}
              />
            );
          })}

          <Hotspot
            box={deskPlant}
            label="💧 Water me"
            labelSide="below"
            srLabel="Water the plant"
            onHover={(on) => setHovered(on ? "plant" : null)}
            onClick={() => setPlantPops((count) => count + 1)}
          />
        </div>

        {active ? (
          <PhoneSafe portal={isPhone}>
          <div
            role="dialog"
            aria-modal="true"
            aria-label={`${active.title}, live demo`}
            className="fixed inset-0 z-[60] flex flex-col bg-white sm:absolute sm:z-10"
          >
            <div className="flex items-center gap-2 border-b border-ink/10 bg-[#f1efe9] px-3 py-2">
              <button
                ref={backButton}
                type="button"
                onClick={close}
                className="shrink-0 rounded-md px-2.5 py-1 text-xs font-semibold text-jade-deep transition hover:bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-jade-deep"
              >
                ← Back to desk
              </button>
              <span className="min-w-0 truncate rounded-md bg-white px-2.5 py-0.5 text-[11px] font-medium text-charcoal/70">
                {displayUrl}
              </span>
              <a
                href={active.href}
                target="_blank"
                rel="noreferrer"
                className="ml-auto shrink-0 rounded-md px-2 py-1 text-xs font-semibold text-jade-deep transition hover:bg-white"
              >
                Full screen ↗<span className="sr-only"> (opens {active.title} in a new tab)</span>
              </a>
            </div>

            <iframe
              key={active.slug}
              title={`${active.title}, live demo`}
              src={active.href}
              className="min-h-0 w-full flex-1"
            />

            <div className="flex flex-col gap-1 border-t border-ink/10 bg-cream px-4 py-2.5 sm:flex-row sm:items-center sm:justify-between sm:gap-6">
              <p className="text-sm text-charcoal">{active.hint}</p>
              <Link
                href={`/devlog/${active.slug}`}
                className="shrink-0 text-sm font-semibold text-jade-deep transition hover:text-ink"
              >
                How I built it →
              </Link>
            </div>
          </div>
          </PhoneSafe>
        ) : null}
      </div>

      {/* The same apps as a plain list: clearer on small screens and for keyboard users */}
      <div className="mt-5 flex flex-wrap items-center gap-2">
        <span className="mr-1 text-sm text-charcoal">Or pick one:</span>
        {apps.map((app) => {
          const selected = app.slug === openSlug;
          return (
            <button
              key={app.slug}
              type="button"
              aria-pressed={selected}
              onClick={(event) => openApp(app.slug, event.currentTarget)}
              className={`rounded-full border px-3.5 py-1.5 text-sm font-medium transition ${
                selected
                  ? "border-jade-deep bg-jade-deep text-cream"
                  : "border-ink/15 bg-white/60 text-charcoal hover:border-jade-deep/50 hover:text-jade-deep"
              }`}
            >
              {app.title}
            </button>
          );
        })}
      </div>
    </div>
  );
}

const phoneQuery = "(max-width: 639px)";

function useIsPhone() {
  const [isPhone, setIsPhone] = useState(false);
  useEffect(() => {
    const media = window.matchMedia(phoneQuery);
    const update = () => setIsPhone(media.matches);
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);
  return isPhone;
}

/**
 * On phones the app window fills the screen. A parent with a transform (the
 * page's fade-in animation) would trap position: fixed inside it, so render
 * the window at the end of <body> instead.
 */
function PhoneSafe({ portal, children }: { portal: boolean; children: ReactNode }) {
  return portal ? createPortal(children, document.body) : <>{children}</>;
}

/** A clickable area laid over one object in the scene, with a label on hover. */
function Hotspot({
  box,
  label,
  labelSide,
  srLabel,
  onHover,
  onClick,
}: {
  box: DeskBox;
  label: string;
  labelSide: "above" | "below";
  srLabel: string;
  onHover: (on: boolean) => void;
  onClick: (button: HTMLButtonElement) => void;
}) {
  return (
    <button
      type="button"
      onClick={(event) => onClick(event.currentTarget)}
      onMouseEnter={() => onHover(true)}
      onMouseLeave={() => onHover(false)}
      onFocus={() => onHover(true)}
      onBlur={() => onHover(false)}
      style={placeOnScene(box)}
      className="group absolute rounded-xl outline-none focus-visible:ring-4 focus-visible:ring-jade-deep/50"
    >
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute left-1/2 hidden -translate-x-1/2 whitespace-nowrap rounded-full bg-ink px-3 py-1 text-xs font-semibold text-cream opacity-0 shadow-md transition group-hover:opacity-100 group-focus-visible:opacity-100 sm:block ${
          labelSide === "above" ? "bottom-full mb-2" : "top-full mt-2"
        }`}
      >
        {label}
      </span>
      <span className="sr-only">{srLabel}</span>
    </button>
  );
}
