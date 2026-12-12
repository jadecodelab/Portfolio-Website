import Image from "next/image";
import Link from "next/link";
import type { ContentLink } from "@/lib/mdx";

type ProjectCardProps = {
  slug: string;
  title: string;
  summary?: string;
  tags?: string[];
  stack?: string[];
  links?: ContentLink[];
  cover?: string;
  /** Eyebrow label above the title, e.g. the main technology */
  eyebrow?: string;
  /** Load the cover eagerly (for cards visible on first paint) */
  priority?: boolean;
};

const MAX_CHIPS = 5;

export function ProjectCard({
  slug,
  title,
  summary,
  tags = [],
  stack = [],
  links = [],
  cover,
  eyebrow,
  priority = false,
}: ProjectCardProps) {
  const chips = stack.length > 0 ? stack : tags;
  const visibleChips = chips.slice(0, MAX_CHIPS);
  const hiddenChipCount = chips.length - visibleChips.length;
  const href = `/projects/${slug}`;

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-xl border border-ink/10 bg-white/50 transition duration-300 hover:-translate-y-1 hover:border-jade-soft/70 hover:shadow-[0_20px_40px_-20px_rgb(15_27_23/0.35)]">
      {/* Decorative duplicate of the title link, hidden from keyboard and screen readers */}
      <Link
        href={href}
        tabIndex={-1}
        aria-hidden="true"
        className="relative block aspect-[16/10] overflow-hidden border-b border-ink/10 bg-[#e6ede9]"
      >
        {cover ? (
          <div className="absolute inset-x-6 bottom-0 top-6 overflow-hidden rounded-t-lg border border-b-0 border-ink/10 bg-white shadow-[0_8px_24px_-8px_rgb(15_27_23/0.3)] transition duration-500 group-hover:-translate-y-1 sm:inset-x-8 sm:top-8">
            <Image
              src={cover}
              alt=""
              fill
              priority={priority}
              sizes="(min-width: 1024px) 560px, (min-width: 768px) 50vw, 100vw"
              className="object-cover object-left-top"
            />
          </div>
        ) : (
          <div className="absolute inset-0 flex items-center justify-center p-8">
            <span className="text-center font-display text-2xl font-medium text-jade-deep/70">
              {title}
            </span>
          </div>
        )}
      </Link>

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        {eyebrow ? (
          <p className="text-xs font-semibold uppercase tracking-[0.04em] text-jade-deep/80">
            {eyebrow}
          </p>
        ) : null}
        <Link href={href} className={eyebrow ? "mt-2 inline-block" : "inline-block"}>
          <h3 className="font-display text-xl font-medium text-ink transition group-hover:text-jade-deep">
            {title}
          </h3>
        </Link>
        {summary ? (
          <p className="mt-3 flex-1 text-sm leading-6 text-charcoal">{summary}</p>
        ) : (
          <div className="flex-1" />
        )}

        {visibleChips.length > 0 ? (
          <div className="mt-5 flex flex-wrap gap-2">
            {visibleChips.map((chip) => (
              <span
                key={chip}
                className="rounded-md border border-jade-soft/40 px-2.5 py-1 text-xs font-medium text-jade-deep"
              >
                {chip}
              </span>
            ))}
            {hiddenChipCount > 0 ? (
              <span className="px-1 py-1 text-xs font-medium text-charcoal/70">
                +{hiddenChipCount} more
              </span>
            ) : null}
          </div>
        ) : null}

        {links.length > 0 ? (
          <div className="mt-5 flex flex-wrap gap-4 border-t border-ink/10 pt-4 text-sm font-semibold">
            {links.map((link) => (
              <a
                key={`${link.label}-${link.href}`}
                href={link.href}
                target="_blank"
                rel="noreferrer"
                className="text-jade-deep transition hover:text-ink"
              >
                {link.label} ↗
              </a>
            ))}
          </div>
        ) : null}
      </div>
    </article>
  );
}
