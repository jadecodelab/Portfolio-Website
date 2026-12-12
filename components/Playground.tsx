"use client";

import Link from "next/link";
import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { deskObjects, deskPlant, deskScene, type DeskBox } from "@/lib/playground";
import {
  deskWeatherConditions,
  type DeskWeather,
  type DeskWeatherCondition,
} from "@/lib/weather";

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
 * drawing is inline SVG so app/playground/desk.css can animate its named
 * layers; the clickable areas are real buttons laid over it. A picked app
 * grows out of the laptop screen to fill the whole browser window.
 */
export function Playground({
  apps,
  sceneSvg,
  weather,
}: {
  apps: PlaygroundApp[];
  sceneSvg: string;
  /** Real weather outside the window, or null if it couldn't be fetched */
  weather: DeskWeather | null;
}) {
  const [openSlug, setOpenSlug] = useState<string | null>(null);

  // The window follows the real weather. Add ?weather=rain&time=night (or
  // clear, partly, cloudy, snow, storm / day) to the URL to preview any look.
  const [preview, setPreview] = useState<SkyState | null>(null);
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const condition = params.get("weather");
    const time = params.get("time");
    if (!condition && !time) return;
    setPreview({
      condition: isCondition(condition) ? condition : (weather?.condition ?? "partly"),
      isDay: time ? time !== "night" : (weather?.isDay ?? true),
    });
  }, [weather]);
  const sky: SkyState = preview ?? weather ?? { condition: "partly", isDay: true };
  const active = apps.find((app) => app.slug === openSlug);
  const [hovered, setHovered] = useState<string | null>(null);
  const [plantPops, setPlantPops] = useState(0);

  // The doodles draw in once on load (about 2.5s); after that they stay drawn
  const [settled, setSettled] = useState(false);
  useEffect(() => {
    const timer = window.setTimeout(() => setSettled(true), 2600);
    return () => window.clearTimeout(timer);
  }, []);

  // The object that was clicked: it hops while the laptop screen lights up
  const [launching, setLaunching] = useState<string | null>(null);
  const desk = useRef<HTMLDivElement>(null);
  const appWindow = useRef<HTMLDivElement>(null);
  const screenCover = useRef<HTMLDivElement>(null);
  const backButton = useRef<HTMLButtonElement>(null);
  const lastTrigger = useRef<HTMLButtonElement | null>(null);
  const closing = useRef(false);
  const wasOpen = useRef(false);

  const openApp = (app: PlaygroundApp, trigger: HTMLButtonElement) => {
    if (openSlug || launching) return;
    lastTrigger.current = trigger;
    setLaunching(app.object ?? "chip");
    window.setTimeout(() => setOpenSlug(app.slug), launchDelay);
  };

  // Open: the window starts clipped to the laptop screen and grows to fill the
  // browser window. Closed: give focus back to whatever opened the app.
  useLayoutEffect(() => {
    const isOpen = Boolean(active);
    if (!isOpen && wasOpen.current) lastTrigger.current?.focus();
    if (isOpen && !wasOpen.current) {
      const fromScreen = laptopScreenClip(desk.current);
      lockPageScroll();
      appWindow.current?.animate([{ clipPath: fromScreen }, { clipPath: fullClip }], {
        duration: 700,
        easing: "cubic-bezier(0.65, 0, 0.35, 1)",
      });
      screenCover.current?.animate([{ opacity: 1 }, { opacity: 1, offset: 0.55 }, { opacity: 0 }], {
        duration: 850,
        fill: "forwards",
      });
      backButton.current?.focus();
    }
    if (!isOpen && wasOpen.current) unlockPageScroll();
    wasOpen.current = isOpen;
  }, [active]);

  // Unlock scrolling if the page is left with an app still open
  useEffect(() => unlockPageScroll, []);

  const close = useCallback(() => {
    const windowEl = appWindow.current;
    if (closing.current || !windowEl) return;
    closing.current = true;

    // The screen colour comes back and the window shrinks into the laptop
    screenCover.current?.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 250, fill: "forwards" });
    const shrink = windowEl.animate(
      [{ clipPath: fullClip }, { clipPath: laptopScreenClip(desk.current) }],
      { duration: 550, easing: "cubic-bezier(0.65, 0, 0.35, 1)", fill: "forwards" },
    );
    shrink.onfinish = () => {
      closing.current = false;
      setOpenSlug(null);
      setLaunching(null);
      setHovered(null);
    };
  }, []);

  useEffect(() => {
    if (!active) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") close();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [active, close]);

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
          ref={desk}
          inert={Boolean(active)}
          className="desk"
          data-hover={hovered ?? undefined}
          data-launch={launching ?? undefined}
          data-plant-pop={plantPops > 0 ? (plantPops % 2 ? "a" : "b") : undefined}
          data-plant-grown={plantPops > 0 ? "" : undefined}
          data-settled={settled ? "" : undefined}
          data-weather={sky.condition}
          data-time={sky.isDay ? "day" : "night"}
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
                onClick={(button) => openApp(app, button)}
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
      </div>

      {preview ? (
        <p className="mt-3 text-right text-sm text-charcoal">
          Previewing {preview.condition} weather at {preview.isDay ? "day" : "night"}
        </p>
      ) : weather ? (
        <p className="mt-3 text-right text-sm text-charcoal">
          <span aria-hidden="true">{weatherIcon(weather)} </span>
          Outside my window in Hayward, CA right now: {weather.temperatureF}°F and{" "}
          {weather.description}.
        </p>
      ) : null}

      {/* The same apps as a plain list: clearer on small screens and for keyboard users */}
      <div className="mt-5 flex flex-wrap items-center gap-2">
        <span className="mr-1 text-sm text-charcoal">Or pick one:</span>
        {apps.map((app) => (
          <button
            key={app.slug}
            type="button"
            onClick={(event) => openApp(app, event.currentTarget)}
            className="rounded-full border border-ink/15 bg-white/60 px-3.5 py-1.5 text-sm font-medium text-charcoal transition hover:border-jade-deep/50 hover:text-jade-deep"
          >
            {app.title}
          </button>
        ))}
      </div>

      {/* Rendered at the end of <body>: the page's fade-in transform would
          otherwise trap position: fixed inside this section */}
      {active
        ? createPortal(
            <div
              ref={appWindow}
              role="dialog"
              aria-modal="true"
              aria-label={`${active.title}, live demo`}
              className="fixed inset-0 z-[60] flex flex-col bg-white"
            >
              {/* The lit-up laptop screen colour (see desk-glow in desk.css), faded out as the window opens */}
              <div
                ref={screenCover}
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 z-10 bg-[#2E6B57] opacity-0"
              />

              <div className="flex items-center gap-3 border-b border-ink/10 bg-[#f1efe9] px-3 py-2 sm:px-4">
                <button
                  ref={backButton}
                  type="button"
                  onClick={close}
                  className="shrink-0 rounded-md px-2.5 py-1.5 text-sm font-semibold text-jade-deep transition hover:bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-jade-deep"
                >
                  ← Back to desk
                </button>
                <span className="min-w-0 truncate rounded-md bg-white px-2.5 py-0.5 text-xs font-medium text-charcoal/70">
                  {displayUrl}
                </span>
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
            </div>,
            document.body,
          )
        : null}
    </div>
  );
}

type SkyState = { condition: DeskWeatherCondition; isDay: boolean };

function isCondition(value: string | null): value is DeskWeatherCondition {
  return (deskWeatherConditions as readonly string[]).includes(value ?? "");
}

function weatherIcon({ condition, isDay }: SkyState) {
  const icons: Record<DeskWeatherCondition, string> = {
    clear: isDay ? "☀️" : "🌙",
    partly: isDay ? "⛅" : "☁️",
    cloudy: "☁️",
    rain: "🌧️",
    snow: "❄️",
    storm: "⛈️",
  };
  return icons[condition];
}

/** How long the clicked object hops before the laptop screen starts to open, in ms. */
const launchDelay = 320;

const fullClip = "inset(0px 0px 0px 0px round 0px)";

/** Where the laptop screen is right now, as a clip-path inset of the whole browser window. */
function laptopScreenClip(desk: HTMLElement | null) {
  const screen = desk?.querySelector('[id="screen"]');
  const viewWidth = document.documentElement.clientWidth;
  const viewHeight = document.documentElement.clientHeight;
  if (!screen) return `inset(${viewHeight / 2}px ${viewWidth / 2}px round 6px)`;

  const box = screen.getBoundingClientRect();
  return `inset(${box.top}px ${viewWidth - box.right}px ${viewHeight - box.bottom}px ${box.left}px round 6px)`;
}

/** Stop the page behind an open app from scrolling, without the layout jumping
 *  sideways when the scrollbar disappears. */
function lockPageScroll() {
  const scrollbar = window.innerWidth - document.documentElement.clientWidth;
  document.body.style.overflow = "hidden";
  if (scrollbar > 0) document.body.style.paddingRight = `${scrollbar}px`;
}

function unlockPageScroll() {
  document.body.style.overflow = "";
  document.body.style.paddingRight = "";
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
