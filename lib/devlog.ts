export type OrderedDevlogPost = {
  slug: string;
  title: string;
};

export const orderedDevlogPosts = [
  {
    slug: "playground-desk",
    title: "Building the Playground Desk",
  },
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

/** Series a post belongs to, used for the filter chips on /devlog. Order here is the chip order. */
export const devlogSeries = [
  "MCS CRM",
  "The Odin Project",
  "Jade Journal",
  "Other",
] as const;

export type DevlogSeries = (typeof devlogSeries)[number];

export function getDevlogSeries(title: string, tags: string[]): DevlogSeries {
  if (tags.includes("Kendo UI") || tags.includes("AngularJS")) return "MCS CRM";
  if (tags.includes("The Odin Project")) return "The Odin Project";
  if (title.includes("Jade Journal") || tags.includes("Jade Journal")) {
    return "Jade Journal";
  }
  return "Other";
}

/** First image in a post body (JSX <img>, a <video>'s poster, or Markdown), used as its list thumbnail. */
export function getFirstImage(body: string): string | undefined {
  const match =
    body.match(/<img[\s\S]*?src="([^"]+)"/) ??
    body.match(/<video[\s\S]*?poster="([^"]+)"/) ??
    body.match(/!\[[^\]]*\]\(([^)\s]+)/);
  return match?.[1];
}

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
