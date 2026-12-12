export type OrderedProject = {
  slug: string;
  title: string;
};

/**
 * Display order for projects everywhere on the site: the Projects page,
 * the home page's featured section (first featured ones), and the
 * previous/next links on each case study.
 */
export const orderedProjects = [
  {
    slug: "mcs-crm-platform",
    title: "MCS CRM Platform",
  },
  {
    slug: "pet-grooming-crm",
    title: "The Grooming Book: Pet Grooming CRM",
  },
  {
    slug: "jade-journal",
    title: "Jade Journal",
  },
  {
    slug: "online-food-delivery-app",
    title: "Online Food Delivery System",
  },
] as const satisfies readonly OrderedProject[];

export function getProjectNavigation(slug: string) {
  const currentIndex = orderedProjects.findIndex(
    (project) => project.slug === slug,
  );

  return {
    previousProject:
      currentIndex > 0 ? orderedProjects[currentIndex - 1] : null,
    nextProject:
      currentIndex >= 0 && currentIndex < orderedProjects.length - 1
        ? orderedProjects[currentIndex + 1]
        : null,
  };
}
