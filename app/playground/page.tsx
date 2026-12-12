import { Playground, type PlaygroundApp } from "@/components/Playground";
import { getAllDevlogPosts } from "@/lib/mdx";
import { enterDelay } from "@/lib/motion";

export const metadata = {
  title: "Playground | Ngoc Hui",
  description:
    "Small apps I built in vanilla JavaScript while working through The Odin Project, playable right in the page.",
};

export default async function PlaygroundPage() {
  const posts = await getAllDevlogPosts();

  // Posts with a live demo, oldest first, so the list reads as a progression
  const apps: PlaygroundApp[] = posts
    .filter((post) => post.frontmatter.demo)
    .reverse()
    .map((post) => ({
      slug: post.slug,
      title: post.frontmatter.title,
      href: post.frontmatter.demo!.href,
      poster: post.frontmatter.demo!.poster,
      hint: post.frontmatter.demo!.hint,
    }));

  return (
    <section className="bg-ink text-cream">
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-6 lg:px-8">
        <div className="motion-enter max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-[0.04em] text-jade-soft">
            Playground
          </p>
          <h1 className="mt-2 font-display text-4xl font-medium sm:text-5xl">
            Don&apos;t just read about it. Try it.
          </h1>
          <p className="mt-5 text-lg leading-8 text-cream/75">
            Small apps I built in vanilla JavaScript while working through The
            Odin Project, in the order I built them. Each one runs right here.
          </p>
        </div>

        <div style={enterDelay(120)} className="motion-enter mt-12">
          <Playground apps={apps} />
        </div>
      </div>
    </section>
  );
}
