import Link from "next/link";
import { notFound } from "next/navigation";
import { getAllProjects, getCompiledProjectBySlug } from "@/lib/mdx";
import { getProjectNavigation } from "@/lib/projects";

export async function generateStaticParams() {
  const projects = await getAllProjects();
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = await getCompiledProjectBySlug(slug);

  return {
    title: project
      ? `${project.frontmatter.title} | Ngoc Hui`
      : "Project | Ngoc Hui",
    description: project?.frontmatter.summary,
  };
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = await getCompiledProjectBySlug(slug);

  if (!project) notFound();

  const { previousProject, nextProject } = getProjectNavigation(slug);

  return (
    <article className="mx-auto max-w-5xl px-5 py-20 sm:px-6 lg:px-8">
      <Link
        href="/projects"
        className="mb-5 inline-block text-sm font-semibold text-jade-deep transition hover:text-ink"
      >
        ← Back to projects
      </Link>

      <p className="text-xs font-semibold uppercase tracking-[0.04em] text-jade-soft">
        Project case study
      </p>
      <h1 className="mt-2 font-display text-4xl font-medium text-ink">
        {project.frontmatter.title}
      </h1>
      {project.frontmatter.summary ? (
        <p className="mt-5 text-lg leading-8 text-charcoal">
          {project.frontmatter.summary}
        </p>
      ) : null}

      <div className="mt-8 flex flex-wrap gap-2">
        {project.frontmatter.stack.map((item) => (
          <span
            key={item}
            className="rounded-md border border-jade-soft/40 px-2.5 py-1 text-xs font-medium text-jade-deep"
          >
            {item}
          </span>
        ))}
      </div>

      <div className="mt-8 flex flex-wrap gap-4 text-sm font-semibold">
        {project.frontmatter.links.map((link) => (
          <a
            key={`${link.label}-${link.href}`}
            href={link.href}
            target="_blank"
            rel="noreferrer"
            className="text-jade-deep transition hover:text-ink"
          >
            {link.label}
          </a>
        ))}
      </div>

      <div className="mt-10 space-y-6 border-t border-ink/10 pt-10 text-base leading-7 text-charcoal [&_h2]:font-display [&_h2]:text-2xl [&_h2]:font-medium [&_h2]:text-ink [&_p]:leading-7 [&_ul]:list-disc [&_ul]:space-y-2 [&_ul]:pl-6 [&_blockquote]:space-y-3 [&_blockquote]:rounded-r-md [&_blockquote]:border-l-4 [&_blockquote]:border-jade-deep [&_blockquote]:bg-jade-soft/10 [&_blockquote]:px-5 [&_blockquote]:py-4 [&_a]:font-medium [&_a]:text-jade-deep [&_a]:underline [&_a]:decoration-jade-soft/60 hover:[&_a]:text-ink">
        {project.content}
      </div>

      <nav
        aria-label="Project navigation"
        className="mt-12 grid gap-4 border-t border-ink/10 pt-6 sm:grid-cols-2"
      >
        <div>
          {previousProject ? (
            <Link
              href={`/projects/${previousProject.slug}`}
              className="text-sm font-semibold text-jade-deep transition hover:text-ink"
            >
              ← {previousProject.title}
            </Link>
          ) : null}
        </div>

        <div className="sm:text-right">
          {nextProject ? (
            <Link
              href={`/projects/${nextProject.slug}`}
              className="text-sm font-semibold text-jade-deep transition hover:text-ink"
            >
              {nextProject.title} →
            </Link>
          ) : null}
        </div>
      </nav>
    </article>
  );
}
