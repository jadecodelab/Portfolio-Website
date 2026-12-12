export type DesignProject = {
  title: string;
  description: string;
  thumbnail: string;
  href: string;
};

/** UX/UI work shown on the Design page and the home page. Full case studies live on Behance. */
export const designProjects: DesignProject[] = [
  {
    title: "Delta Chi CSU East Bay",
    description:
      "Fraternity website for students to discover Delta Chi, join events, and stay connected.",
    thumbnail: "/design/delta-chi.avif",
    href: "https://www.behance.net/gallery/239356667/Delta-Chi-Fraternity-Website-UIUX-Design",
  },
  {
    title: "LOGO",
    description:
      "E-commerce mobile app concept focused on shopping flows and product discovery.",
    thumbnail: "/design/logo-app.avif",
    href: "https://www.behance.net/gallery/176480805/E-commerce-Mobile-App-LOGO",
  },
  {
    title: "Buddy",
    description:
      "Dog walking app concept for booking walks, managing pet details, and building trust.",
    thumbnail: "/design/buddy-app.avif",
    href: "https://www.behance.net/gallery/175395131/Buddy-Dog-Walking-App",
  },
  {
    title: "Mobile Legends",
    description:
      "Gaming community app concept for watching livestreams and following Mobile Legends content.",
    thumbnail: "/design/mobile-legends.avif",
    href: "https://www.behance.net/gallery/176711323/Mobile-Game-App-Mobile-Legends",
  },
];
