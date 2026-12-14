import { ImageResponse } from "next/og";
import { getAllProjects, getProjectBySlug } from "@/lib/mdx";
import { OgCard, ogContentType, ogSize, publicImageDataUrl } from "@/lib/og";

export const alt = "Project case study by Ngoc (Jade) Hui";
export const size = ogSize;
export const contentType = ogContentType;

export async function generateStaticParams() {
  const projects = await getAllProjects();
  return projects.map((project) => ({ slug: project.slug }));
}

export default async function ProjectOpenGraphImage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);
  const frontmatter = project?.frontmatter;
  const image = frontmatter?.cover
    ? await publicImageDataUrl(frontmatter.cover)
    : undefined;

  return new ImageResponse(
    (
      <OgCard
        eyebrow={`Case study${frontmatter?.tags[0] ? ` · ${frontmatter.tags[0]}` : ""}`}
        title={frontmatter?.title ?? "Project"}
        description={frontmatter?.summary}
        image={image}
      />
    ),
    size,
  );
}
