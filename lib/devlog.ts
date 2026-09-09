export type OrderedDevlogPost = {
  slug: string;
  title: string;
};

export const orderedDevlogPosts = [
  {
    slug: "mcs-task-list",
    title: "Task List UX/UI Improvements",
  },
  {
    slug: "weather-app",
    title: "Weather App",
  },
  {
    slug: "rand-gif",
    title: "RandGIF",
  },
  {
    slug: "mcs-lead-detail",
    title: "Lead Detail Page UI/UX Improvements",
  },
  {
    slug: "todo-list",
    title: "Todo List",
  },
  {
    slug: "jade-journal-render-neon",
    title: "Moving Jade Journal to Render and Neon",
  },
  {
    slug: "restaurant-page",
    title: "Jade's Restaurant",
  },
  {
    slug: "tic-tac-toe",
    title: "Tic Tac Toe",
  },
  {
    slug: "mcs-calendar-improvements",
    title: "Calendar UI/UX Improvements",
  },
  {
    slug: "onboarding-onto-mcs",
    title: "Onboarding onto MCS",
  },
  {
    slug: "admin-dashboard",
    title: "Admin Dashboard",
  },
  {
    slug: "jade-journal",
    title: "Jade Journal",
  },
  {
    slug: "sign-up-form",
    title: "Intermediate HTML & CSS: Sign-up Form",
  },
  {
    slug: "odin-foundations-calculator",
    title: "Finished The Odin Project Foundations",
  },
  {
    slug: "etch-a-sketch",
    title: "Etch-a-Sketch",
  },
] as const satisfies readonly OrderedDevlogPost[];

export function getDevlogPostNavigation(slug: string) {
  const currentIndex = orderedDevlogPosts.findIndex(
    (post) => post.slug === slug,
  );

  return {
    previousPost:
      currentIndex > 0 ? orderedDevlogPosts[currentIndex - 1] : null,
    nextPost:
      currentIndex >= 0 && currentIndex < orderedDevlogPosts.length - 1
        ? orderedDevlogPosts[currentIndex + 1]
        : null,
  };
}
