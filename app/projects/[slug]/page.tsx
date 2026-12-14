import Link from "next/link";
import { notFound } from "next/navigation";
import { getAllProjects, getCompiledProjectBySlug } from "@/lib/mdx";
import { enterDelay } from "@/lib/motion";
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

  const title = project
    ? `${project.frontmatter.title} | Ngoc (Jade) Hui`
    : "Project | Ngoc (Jade) Hui";
  const description = project?.frontmatter.summary;

  return {
    title,
    description,
    openGraph: {
      type: "article",
      title,
      description,
      url: `/projects/${slug}`,
    },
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
  const { title, summary, tags, stack, links, cover, details } =
    project.frontmatter;

  return (
    <article className="mx-auto max-w-5xl px-5 pb-20 pt-12 sm:px-6 sm:pt-16 lg:px-8">
      <Link
        href="/projects"
        className="inline-block text-sm font-semibold text-jade-deep transition hover:text-ink"
      >
        ← Back to projects
      </Link>

      <header className="motion-enter mt-8 grid gap-10 lg:grid-cols-[1fr_300px] lg:gap-12">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.04em] text-jade-deep/80">
            Case study{tags.length > 0 ? ` · ${tags.slice(0, 2).join(" · ")}` : ""}
          </p>
          <h1 className="mt-3 font-display text-4xl font-medium leading-tight text-ink sm:text-5xl">
            {title}
          </h1>
          {summary ? (
            <p className="mt-5 text-lg leading-8 text-charcoal">{summary}</p>
          ) : null}

          {links.length > 0 ? (
            <div className="mt-8 flex flex-wrap gap-3">
              {links.map((link, index) => (
                <a
                  key={`${link.label}-${link.href}`}
                  href={link.href}
                  target="_blank"
                  rel="noreferrer"
                  className={
                    index === 0
                      ? "rounded-md bg-jade-deep px-4 py-2.5 text-sm font-semibold text-cream transition hover:bg-ink"
                      : "rounded-md border border-jade-deep/40 bg-white/60 px-4 py-2.5 text-sm font-semibold text-jade-deep transition hover:border-jade-deep hover:bg-white"
                  }
                >
                  {link.label} ↗
                </a>
              ))}
            </div>
          ) : null}
        </div>

        <aside
          aria-label="Project details"
          className="self-start rounded-xl border border-ink/10 bg-white/60 p-5"
        >
          {details.length > 0 ? (
            <dl className="space-y-4">
              {details.map((detail) => (
                <div key={detail.label}>
                  <dt className="text-xs font-semibold uppercase tracking-[0.04em] text-jade-deep/80">
                    {detail.label}
                  </dt>
                  <dd className="mt-1 text-sm leading-6 text-ink">
                    {detail.value}
                  </dd>
                </div>
              ))}
            </dl>
          ) : null}

          {stack.length > 0 ? (
            <div
              className={
                details.length > 0 ? "mt-5 border-t border-ink/10 pt-5" : ""
              }
            >
              <p className="text-xs font-semibold uppercase tracking-[0.04em] text-jade-deep/80">
                Stack &amp; tools
              </p>
              <ul className="mt-2 flex flex-wrap gap-1.5">
                {stack.map((item) => (
                  <li
                    key={item}
                    className="rounded-md border border-jade-soft/40 bg-white/70 px-2 py-0.5 text-xs font-medium text-jade-deep"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ) : null}
        </aside>
      </header>

      {cover ? (
        <div style={enterDelay(150)} className="motion-enter mt-12 rounded-2xl border border-ink/10 bg-[#e6ede9] p-4 sm:p-8">
          {/* Natural size so portrait and landscape covers both frame correctly */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={cover}
            alt={`${title} screenshot`}
            className="mx-auto block max-h-[560px] w-auto max-w-full rounded-lg border border-ink/10 bg-white shadow-[0_24px_48px_-18px_rgb(15_27_23/0.35)]"
          />
        </div>
      ) : null}

      <div className="content-prose mt-12 border-t border-ink/10 pt-10">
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
