import { ProjectCard } from "@/components/ProjectCard";
import { getAllProjects } from "@/lib/mdx";
import { revealDelay } from "@/lib/motion";

export const metadata = {
  title: "Projects | Ngoc (Jade) Hui",
};

export default async function ProjectsPage() {
  const projects = await getAllProjects();

  return (
    <section className="mx-auto max-w-6xl px-5 py-20 sm:px-6 lg:px-8">
      <div className="motion-enter max-w-3xl">
        <p className="text-xs font-semibold uppercase tracking-[0.04em] text-jade-deep/80">
          Dev portfolio
        </p>
        <h1 className="mt-2 font-display text-4xl font-medium text-ink">
          Projects
        </h1>
        <p className="mt-5 text-lg leading-8 text-charcoal">
          Real-world frontend work, full-stack apps, database design, and
          product design, from requirements and prototypes to shipped code.
        </p>
      </div>
      <div className="mt-10 grid gap-6 md:grid-cols-2">
        {projects.map((project, index) => (
          <div key={project.slug} data-reveal style={revealDelay((index % 2) * 100)}>
            <ProjectCard
              slug={project.slug}
              title={project.frontmatter.title}
              summary={project.frontmatter.summary}
              tags={project.frontmatter.tags}
              stack={project.frontmatter.stack}
              links={project.frontmatter.links}
              cover={project.frontmatter.cover}
              priority={index < 2}
            />
          </div>
        ))}
      </div>
    </section>
  );
}
