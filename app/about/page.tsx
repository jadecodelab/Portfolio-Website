import Link from "next/link";
import { ContactPanel } from "@/components/ContactPanel";
import { enterDelay, revealDelay } from "@/lib/motion";

export const metadata = {
  title: "About | Ngoc Hui",
  description:
    "Ngoc (Jade) Hui: from animation to UX/UI design to computer science, building full-stack apps with a designer's eye.",
};

const facts = [
  { label: "Studying", value: "Computer Science, Cal State East Bay" },
  { label: "Background", value: "Animation (A.A.) and UX/UI design" },
  { label: "Focus", value: "Full-stack web apps and AI-powered tools" },
  { label: "Open to", value: "Internships, junior roles, collaborations" },
];

const journey = [
  {
    step: "01",
    title: "Animation",
    place: "Associate Degree, Berkeley City College",
    body: "Where I learned visual storytelling, timing, and how small details change the way something feels.",
  },
  {
    step: "02",
    title: "UX/UI design",
    place: "Figma prototypes and visual design",
    body: "I got hooked on designing interactive product experiences and thinking about how people actually use technology.",
    link: { href: "/design", label: "See design work" },
  },
  {
    step: "03",
    title: "Computer Science",
    place: "Cal State East Bay",
    body: "I wanted to go past prototypes and build real products from the ground up, so I'm now shipping full-stack apps and contributing to a production CRM.",
    link: { href: "/projects", label: "See projects" },
  },
];

const principles = [
  {
    title: "Design before code",
    body: "I start from user stories and Figma flows, so the build answers a real need instead of a guess.",
  },
  {
    title: "Build it for real",
    body: "Databases, auth, deploys, migrations. I like taking an idea all the way to something people can use.",
  },
  {
    title: "Learn in public",
    body: "I write up what I build, what breaks, and how I fix it, and I use AI tools as learning assistants along the way.",
    link: { href: "/devlog", label: "Read the devlog" },
  },
];

const toolkit = [
  { group: "Frontend", items: ["TypeScript", "React", "AngularJS", "Kendo UI", "HTML & CSS"] },
  { group: "Backend & data", items: ["Node.js", "Express", "PostgreSQL", "MySQL", "Prisma"] },
  { group: "AI", items: ["OpenAI API"] },
  { group: "Design", items: ["Figma"] },
];

const now = [
  "Building full-stack apps and deploying them end to end",
  "Contributing frontend work to a production CRM",
  "Working through The Odin Project",
  "Practicing problem-solving on LeetCode",
];

export default function AboutPage() {
  return (
    <div className="pb-20">
      {/* Intro */}
      <section className="mx-auto grid max-w-6xl gap-12 px-5 py-20 sm:px-6 lg:grid-cols-[1.35fr_1fr] lg:items-center lg:px-8">
        <div className="motion-enter">
          <p className="text-xs font-semibold uppercase tracking-[0.04em] text-jade-deep/80">
            About
          </p>
          <h1 className="mt-2 font-display text-4xl font-medium leading-[1.12] text-ink sm:text-5xl">
            From animation to design to code.
          </h1>
          <p className="mt-6 text-lg leading-8 text-charcoal">
            I'm Ngoc Hui, and you can also call me Jade. I'm a Computer Science
            student at California State University, East Bay, who enjoys
            building full-stack apps that make everyday life easier and more
            enjoyable.
          </p>
          <p className="mt-4 text-lg leading-8 text-charcoal">
            My path into tech wasn't a straight line, and that's what shapes how
            I build: with clarity, usability, and thoughtful design in mind.
          </p>
        </div>

        {/* Profile card (swap the monogram for a photo later if you like) */}
        <aside style={enterDelay(150)} className="motion-enter rounded-2xl border border-ink/10 bg-white/70 p-6 shadow-[0_18px_50px_-30px_rgba(16,42,34,0.45)]">
          <div className="flex items-center gap-4">
            <div
              aria-hidden="true"
              className="flex h-16 w-16 items-center justify-center rounded-2xl bg-jade-deep font-display text-3xl font-medium text-cream"
            >
              J
            </div>
            <div>
              <p className="font-display text-xl font-medium text-ink">Ngoc (Jade) Hui</p>
              <p className="text-sm text-charcoal">Full-stack developer in training</p>
            </div>
          </div>
          <dl className="mt-6 divide-y divide-ink/10 border-t border-ink/10">
            {facts.map((fact) => (
              <div key={fact.label} className="grid grid-cols-[96px_1fr] gap-3 py-3 text-sm">
                <dt className="font-semibold text-jade-deep/80">{fact.label}</dt>
                <dd className="text-ink">{fact.value}</dd>
              </div>
            ))}
          </dl>
        </aside>
      </section>

      {/* Journey */}
      <section className="border-y border-ink/10 bg-white/40">
        <div className="mx-auto max-w-6xl px-5 py-16 sm:px-6 lg:px-8">
          <div data-reveal>
            <p className="text-xs font-semibold uppercase tracking-[0.04em] text-jade-deep/80">
              How I got here
            </p>
            <h2 className="mt-2 font-display text-3xl font-medium text-ink">
              Three chapters, one thread: making things people enjoy using.
            </h2>
          </div>
          <ol className="mt-10 grid gap-6 md:grid-cols-3">
            {journey.map((item, index) => (
              <li key={item.title} data-reveal style={revealDelay(index * 120)} className="relative">
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-jade-deep text-sm font-semibold text-cream">
                    {item.step}
                  </span>
                  {index < journey.length - 1 ? (
                    <span aria-hidden="true" className="hidden h-px flex-1 bg-ink/15 md:block" />
                  ) : null}
                </div>
                <h3 className="mt-5 font-display text-xl font-medium text-ink">{item.title}</h3>
                <p className="mt-1 text-sm font-medium text-jade-deep/80">{item.place}</p>
                <p className="mt-3 text-base leading-7 text-charcoal">{item.body}</p>
                {item.link ? (
                  <Link
                    href={item.link.href}
                    className="mt-3 inline-block text-sm font-semibold text-jade-deep transition hover:text-ink"
                  >
                    {item.link.label} →
                  </Link>
                ) : null}
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* How I build */}
      <section className="mx-auto max-w-6xl px-5 py-16 sm:px-6 lg:px-8">
        <div data-reveal>
          <p className="text-xs font-semibold uppercase tracking-[0.04em] text-jade-deep/80">
            How I build
          </p>
          <h2 className="mt-2 font-display text-3xl font-medium text-ink">
            A designer's eye, a developer's follow-through.
          </h2>
        </div>
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {principles.map((item, index) => (
            <div
              key={item.title}
              data-reveal
              style={revealDelay(index * 100)}
              className="rounded-xl border border-ink/10 bg-white/60 p-6">
              <h3 className="font-display text-lg font-medium text-ink">{item.title}</h3>
              <p className="mt-3 text-base leading-7 text-charcoal">{item.body}</p>
              {item.link ? (
                <Link
                  href={item.link.href}
                  className="mt-3 inline-block text-sm font-semibold text-jade-deep transition hover:text-ink"
                >
                  {item.link.label} →
                </Link>
              ) : null}
            </div>
          ))}
        </div>
      </section>

      {/* Toolkit + Now */}
      <section className="mx-auto grid max-w-6xl gap-12 px-5 pb-16 sm:px-6 lg:grid-cols-[1.4fr_1fr] lg:px-8">
        <div data-reveal>
          <p className="text-xs font-semibold uppercase tracking-[0.04em] text-jade-deep/80">
            Toolkit
          </p>
          <dl className="mt-5 divide-y divide-ink/10 border-y border-ink/10">
            {toolkit.map((row) => (
              <div key={row.group} className="grid gap-3 py-4 sm:grid-cols-[140px_1fr] sm:items-center">
                <dt className="text-sm font-semibold text-ink">{row.group}</dt>
                <dd>
                  <ul className="flex flex-wrap gap-2">
                    {row.items.map((tool) => (
                      <li
                        key={tool}
                        className="rounded-md border border-ink/10 bg-white/70 px-2.5 py-1 text-xs font-medium text-charcoal"
                      >
                        {tool}
                      </li>
                    ))}
                  </ul>
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <div data-reveal style={revealDelay(120)}>
          <p className="text-xs font-semibold uppercase tracking-[0.04em] text-jade-deep/80">
            Right now
          </p>
          <ul className="mt-5 space-y-3">
            {now.map((item) => (
              <li key={item} className="flex gap-3 text-base leading-7 text-charcoal">
                <span aria-hidden="true" className="mt-2.5 h-2 w-2 shrink-0 rounded-full bg-jade-soft" />
                {item}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section data-reveal className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        <ContactPanel title="Let's connect." />
      </section>
    </div>
  );
}
