import fs from "node:fs/promises";
import path from "node:path";

import { Playground, type PlaygroundApp } from "@/components/Playground";
import { getAllDevlogPosts } from "@/lib/mdx";
import { enterDelay } from "@/lib/motion";
import { getDeskWeather } from "@/lib/weather";

import "./desk.css";

export const metadata = {
  title: "Playground | Ngoc (Jade) Hui",
  description:
    "Small apps I built in vanilla JavaScript while working through The Odin Project, playable right in the page.",
};

export default async function PlaygroundPage() {
  const [posts, sceneSvg, weather] = await Promise.all([
    getAllDevlogPosts(),
    fs.readFile(path.join(process.cwd(), "content", "playground", "desk.svg"), "utf8"),
    getDeskWeather(),
  ]);

  // The tag under the window shows the live temperature (hidden by CSS without weather)
  const temperature = weather ? `${weather.temperatureF}°F` : "";
  const scene = sceneSvg
    .replace("{{temperature}}", temperature)
    .replace(
      "a plant and a window",
      weather
        ? `a plant and a window, with a note on it reading ${temperature} in Hayward, CA`
        : "a plant and a window",
    );

  // Posts with a live demo, oldest first, so the list reads as a progression
  const apps: PlaygroundApp[] = posts
    .filter((post) => post.frontmatter.demo)
    .reverse()
    .map((post) => ({
      slug: post.slug,
      title: post.frontmatter.title,
      href: post.frontmatter.demo!.href,
      object: post.frontmatter.demo!.object,
      hint: post.frontmatter.demo!.hint,
    }));

  return (
    <section className="mx-auto max-w-6xl px-5 py-20 sm:px-6 lg:px-8">
      <div className="motion-enter max-w-3xl">
        <p className="text-xs font-semibold uppercase tracking-[0.04em] text-jade-deep/80">
          Playground
        </p>
        <h1 className="mt-2 font-display text-4xl font-medium text-ink sm:text-5xl">
          Welcome to my desk.
        </h1>
        <p className="mt-5 text-lg leading-8 text-charcoal">
          Everything here is a small app I built while learning with The Odin
          Project. Pick something off my desk and give it a try. Have fun!
        </p>
      </div>

      <div style={enterDelay(120)} className="motion-enter mt-10">
        <Playground apps={apps} sceneSvg={scene} weather={weather} />
      </div>
    </section>
  );
}
