import Image from "next/image";
import Link from "next/link";

import { HeroVisual } from "@/components/HeroVisual";
import { ProjectCard } from "@/components/ProjectCard";
import { designProjects } from "@/lib/design";
import { getAllDevlogPosts, getAllProjects } from "@/lib/mdx";

const stack = [
  "TypeScript",
  "React",
  "Node.js",
  "Express",
  "AngularJS",
  "Kendo UI",
  "PostgreSQL",
  "MySQL",
  "Prisma",
  "OpenAI API",
  "Figma",
];

export default async function HomePage() {
  const [projects, posts] = await Promise.all([
    getAllProjects(),
    getAllDevlogPosts(),
  ]);

  // Order comes from lib/projects.ts
  const featuredProjects = projects
    .filter((project) => project.frontmatter.featured)
    .slice(0, 4);

  const recentPosts = posts.slice(0, 3);

  const stats = [
    { value: projects.length, label: "Case studies" },
    { value: posts.length, label: "Devlog posts" },
    { value: "UX/UI", label: "Design background" },
  ];

  return (
    <div>
      <section className="hero-grid relative overflow-hidden border-b border-ink/10 bg-cream">
        <div className="mx-auto grid max-w-6xl items-center gap-14 px-5 pb-16 pt-16 sm:px-6 sm:pt-20 lg:grid-cols-[1.05fr_1fr] lg:gap-10 lg:px-8 lg:pb-24 lg:pt-24">
          <div>
            <p className="inline-flex items-center gap-2 rounded-full border border-jade-deep/20 bg-white/70 px-3 py-1 text-xs font-semibold text-jade-deep">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-jade-soft opacity-75 motion-reduce:animate-none" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-jade-deep" />
              </span>
              Open to internships &amp; junior roles
            </p>

            <h1 className="mt-6 font-display text-4xl font-medium leading-[1.12] text-ink sm:text-5xl lg:text-[2.85rem]">
              Computer Science student building{" "}
              <span className="whitespace-nowrap text-jade-deep">full-stack apps</span> — with a
              design background that shapes how I build.
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-8 text-charcoal">
              I'm Jade — currently studying CS at Cal State East Bay, sharing
              what I build and learn as I go.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/projects"
                className="rounded-md bg-jade-deep px-5 py-3 text-sm font-semibold text-cream transition hover:bg-ink"
              >
                View Projects
              </Link>
              <Link
                href="/devlog"
                className="rounded-md border border-jade-deep px-5 py-3 text-sm font-semibold text-jade-deep transition hover:bg-jade-deep hover:text-cream"
              >
                View Devlog
              </Link>
            </div>

            <dl className="mt-10 grid max-w-md grid-cols-3 divide-x divide-ink/10 border-t border-ink/10 pt-6">
              {stats.map((stat) => (
                <div key={stat.label} className="px-4 first:pl-0">
                  <dt className="sr-only">{stat.label}</dt>
                  <dd className="font-display text-2xl font-medium text-ink">
                    {stat.value}
                  </dd>
                  <dd className="mt-1 text-xs leading-5 text-charcoal">
                    {stat.label}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          <HeroVisual />
        </div>

        <div className="border-t border-ink/10 bg-white/40">
          <div className="mx-auto flex max-w-6xl flex-col gap-3 px-5 py-5 sm:px-6 md:flex-row md:items-center md:gap-6 lg:px-8">
            <p className="shrink-0 text-xs font-semibold uppercase tracking-[0.04em] text-jade-deep/80">
              Tools I work with
            </p>
            <ul className="flex flex-wrap gap-2">
              {stack.map((item) => (
                <li
                  key={item}
                  className="rounded-md border border-ink/10 bg-white/70 px-2.5 py-1 text-xs font-medium text-charcoal"
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-16 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.04em] text-jade-deep/80">
              Featured projects
            </p>
            <h2 className="mt-2 font-display text-3xl font-medium text-ink">
              Selected work
            </h2>
          </div>
          <Link
            href="/projects"
            className="text-sm font-semibold text-jade-deep transition hover:text-ink"
          >
            View all projects
          </Link>
        </div>
        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {featuredProjects.map((project) => (
            <ProjectCard
              key={project.slug}
              slug={project.slug}
              title={project.frontmatter.title}
              summary={project.frontmatter.summary}
              stack={project.frontmatter.stack}
              cover={project.frontmatter.cover}
              eyebrow={project.frontmatter.tags[0]}
            />
          ))}
        </div>
      </section>

      {/* Recent devlog */}
      <section className="border-y border-ink/10 bg-white/40">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 py-16 sm:px-6 lg:grid-cols-[1fr_2fr] lg:gap-16 lg:px-8">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.04em] text-jade-deep/80">
              Devlog
            </p>
            <h2 className="mt-2 font-display text-3xl font-medium text-ink">
              Learning in public
            </h2>
            <p className="mt-4 text-base leading-7 text-charcoal">
              Short write-ups of what I build, what breaks, and how I fix it.
            </p>
            <Link
              href="/devlog"
              className="mt-6 inline-block text-sm font-semibold text-jade-deep transition hover:text-ink"
            >
              Read all {posts.length} posts →
            </Link>
          </div>

          <ol className="relative space-y-2 border-l border-jade-soft/40 pl-6 sm:pl-8">
            {recentPosts.map((post) => (
              <li key={post.slug} className="relative">
                <span
                  aria-hidden="true"
                  className="absolute -left-[29px] top-6 h-2.5 w-2.5 rounded-full border-2 border-cream bg-jade-deep ring-1 ring-jade-soft/60 sm:-left-[37px]"
                />
                <Link
                  href={`/devlog/${post.slug}`}
                  className="group block rounded-lg p-4 transition hover:bg-white/80 sm:-mx-4"
                >
                  <time
                    dateTime={post.frontmatter.date}
                    className="text-xs font-semibold uppercase tracking-[0.04em] text-jade-deep/80"
                  >
                    {formatDate(post.frontmatter.date)}
                  </time>
                  <h3 className="mt-1 font-display text-lg font-medium text-ink transition group-hover:text-jade-deep">
                    {post.frontmatter.title}
                  </h3>
                  {post.frontmatter.summary ? (
                    <p className="mt-1 text-sm leading-6 text-charcoal">
                      {post.frontmatter.summary}
                    </p>
                  ) : null}
                </Link>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Design work */}
      <section className="mx-auto max-w-6xl px-5 py-16 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.04em] text-jade-deep/80">
              Design
            </p>
            <h2 className="mt-2 font-display text-3xl font-medium text-ink">
              Where it started: UX/UI design
            </h2>
            <p className="mt-3 max-w-2xl text-base leading-7 text-charcoal">
              Before code, I designed apps and websites in Figma. That
              background still shapes every interface I build.
            </p>
          </div>
          <Link
            href="/design"
            className="shrink-0 text-sm font-semibold text-jade-deep transition hover:text-ink"
          >
            View design work
          </Link>
        </div>

        <div className="mt-8 grid grid-cols-2 gap-4 lg:grid-cols-4">
          {designProjects.map((project) => (
            <a
              key={project.title}
              href={project.href}
              target="_blank"
              rel="noreferrer"
              className="group relative block overflow-hidden rounded-xl border border-ink/10 bg-white"
            >
              <Image
                src={project.thumbnail}
                alt=""
                width={640}
                height={400}
                sizes="(min-width: 1024px) 270px, 50vw"
                className="aspect-[16/10] w-full object-cover transition duration-500 group-hover:scale-105"
              />
              <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/80 via-ink/40 to-transparent px-3 pb-3 pt-10 text-sm font-semibold text-cream">
                {project.title}
                <span className="sr-only"> (opens Behance case study)</span>
              </span>
            </a>
          ))}
        </div>
      </section>

      {/* Contact */}
      <section className="mx-auto max-w-6xl px-5 pb-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-2xl bg-jade-deep px-6 py-12 text-cream sm:px-12 sm:py-16">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-jade-soft/25 blur-3xl"
          />
          <div className="relative grid gap-8 lg:grid-cols-[1.4fr_1fr] lg:items-end">
            <div>
              <h2 className="font-display text-3xl font-medium sm:text-4xl">
                Let's build something together.
              </h2>
              <p className="mt-4 max-w-xl text-base leading-7 text-cream/80">
                I'm looking for internships, junior roles, and collaborative
                projects. If something here resonates, I'd love to hear from
                you.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 lg:justify-end">
              <a
                href="mailto:nhui2@horizon.csueastbay.edu"
                className="rounded-md bg-cream px-5 py-3 text-sm font-semibold text-jade-deep transition hover:bg-white"
              >
                Email me
              </a>
              <a
                href="/resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-md border border-cream/40 px-5 py-3 text-sm font-semibold text-cream transition hover:bg-cream/10"
              >
                View resume
              </a>
              <a
                href="https://www.linkedin.com/in/ngoc-hui"
                target="_blank"
                rel="noreferrer"
                className="rounded-md border border-cream/40 px-5 py-3 text-sm font-semibold text-cream transition hover:bg-cream/10"
              >
                LinkedIn
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

function formatDate(date: string) {
  if (!date) return "";

  return new Intl.DateTimeFormat("en", {
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(date));
}
