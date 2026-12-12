const secondaryLinks = [
  { href: "/resume.pdf", label: "View resume" },
  { href: "https://www.linkedin.com/in/ngoc-hui", label: "LinkedIn" },
  { href: "https://github.com/jadecodelab", label: "GitHub" },
];

export function ContactPanel({
  title = "Let's build something together.",
}: {
  title?: string;
}) {
  return (
    <div className="relative overflow-hidden rounded-2xl bg-jade-deep px-6 py-12 text-cream sm:px-12 sm:py-16">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-jade-soft/25 blur-3xl"
      />
      <div className="relative grid gap-8 lg:grid-cols-[1fr_auto] lg:items-end">
        <div>
          <h2 className="font-display text-3xl font-medium sm:text-4xl">{title}</h2>
          <p className="mt-4 max-w-xl text-base leading-7 text-cream/80">
            I'm looking for internships, junior roles, and collaborative
            projects. If something here resonates, I'd love to hear from you.
          </p>
        </div>
        <div className="flex flex-wrap gap-3 lg:justify-end">
          <a
            href="mailto:nhui2@horizon.csueastbay.edu"
            className="rounded-md bg-cream px-5 py-3 text-sm font-semibold text-jade-deep transition hover:bg-white"
          >
            Email me
          </a>
          {secondaryLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-md border border-cream/40 px-5 py-3 text-sm font-semibold text-cream transition hover:bg-cream/10"
            >
              {link.label}
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}
