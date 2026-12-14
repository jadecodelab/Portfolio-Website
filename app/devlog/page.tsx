import { DevlogList, type DevlogListItem } from "@/components/DevlogList";
import { devlogSeries, getDevlogSeries, getFirstImage } from "@/lib/devlog";
import { getAllDevlogPosts } from "@/lib/mdx";
import { enterDelay } from "@/lib/motion";

export const metadata = {
  title: "Devlog | Ngoc (Jade) Hui",
  description:
    "Short write-ups of what I build, what breaks, and how I fix it: real CRM work, The Odin Project, and personal projects.",
};

export default async function DevlogPage() {
  const posts = await getAllDevlogPosts();

  const items: DevlogListItem[] = posts.map((post) => ({
    slug: post.slug,
    title: post.frontmatter.title,
    date: post.frontmatter.date,
    summary: post.frontmatter.summary,
    series: getDevlogSeries(post.frontmatter.title, post.frontmatter.tags),
    image: getFirstImage(post.body) ?? post.frontmatter.demo?.poster,
    playable: Boolean(post.frontmatter.demo),
  }));

  return (
    <section className="mx-auto max-w-4xl px-5 py-20 sm:px-6 lg:px-8">
      <div className="motion-enter max-w-3xl">
        <p className="text-xs font-semibold uppercase tracking-[0.04em] text-jade-deep/80">
          Project journal
        </p>
        <h1 className="mt-2 font-display text-4xl font-medium text-ink sm:text-5xl">
          Devlog
        </h1>
        <p className="mt-5 text-lg leading-8 text-charcoal">
          Learning in public: what I build, what breaks, and how I fix it. From
          real frontend work on a production CRM to The Odin Project and my own
          apps.
        </p>
      </div>

      <div style={enterDelay(120)} className="motion-enter mt-10">
        <DevlogList posts={items} series={devlogSeries} />
      </div>
    </section>
  );
}
