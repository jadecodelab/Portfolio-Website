import Link from "next/link";

import { ProjectCard } from "@/components/ProjectCard";
import { getAllProjects } from "@/lib/mdx";

export default async function HomePage() {
  // Order comes from lib/projects.ts
  const featuredProjects = (await getAllProjects())
    .filter((project) => project.frontmatter.featured)
    .slice(0, 4);

  return (
    <div>
      <section className="border-b border-ink/10 bg-cream">
        <div className="mx-auto flex min-h-[78vh] max-w-6xl flex-col items-center justify-center gap-12 px-5 py-24 text-center sm:px-6 lg:px-8 lg:py-28">
          <div className="mx-auto flex max-w-5xl flex-col items-center">
            <h1 className="max-w-[960px] font-display text-4xl font-medium leading-tight text-ink sm:text-5xl lg:text-6xl">
              Computer Science student building{" "}
              <span className="text-jade-deep">full-stack apps</span> — with a
              design background that shapes how I build.
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-charcoal">
              I'm Jade — currently studying CS at Cal State East Bay, sharing
              what I build and learn as I go.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <Link
                href="/projects"
                className="rounded-md bg-jade-deep px-4 py-2.5 text-sm font-semibold text-cream transition hover:bg-ink"
              >
                View Projects
              </Link>
              <Link
                href="/devlog"
                className="rounded-md border border-jade-deep px-4 py-2.5 text-sm font-semibold text-jade-deep transition hover:bg-jade-deep hover:text-cream"
              >
                View Devlog
              </Link>
            </div>
          </div>

          <div className="grid w-full gap-3 text-left text-sm leading-6 text-charcoal md:grid-cols-3">
            <div className="rounded-md border border-ink/10 p-4">
              <p className="font-display font-medium text-ink">Current focus</p>
              <p className="mt-1">
                Full-stack apps, AI-powered features, and reliable product
                workflows.
              </p>
            </div>
            <div className="rounded-md border border-ink/10 p-4">
              <p className="font-display font-medium text-ink">Core stack</p>
              <p className="mt-1">
                TypeScript, Python, React, Next.js, Flask, SQLite, OpenAI APIs.
              </p>
            </div>
            <div className="rounded-md border border-ink/10 p-4">
              <p className="font-display font-medium text-ink">
                What's different
              </p>
              <p className="mt-1">
                UX/UI design experience grounded in practical engineering work.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-16 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.04em] text-jade-soft">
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
    </div>
  );
}
