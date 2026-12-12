import Image from "next/image";

/**
 * Decorative hero composition: a shipped app in a browser window (build),
 * overlapped by a Figma-style selected frame (design).
 */
export function HeroVisual() {
  return (
    <div aria-hidden="true" className="relative mx-auto w-full max-w-xl select-none lg:max-w-none">
      {/* Back layer: shipped code in a browser window */}
      <figure className="relative ml-auto w-[92%] rotate-[1.5deg] overflow-hidden rounded-xl border border-ink/10 bg-white shadow-[0_30px_60px_-25px_rgb(15_27_23/0.35)] transition duration-500 hover:rotate-0">
        <div className="flex items-center gap-1.5 border-b border-ink/10 bg-[#f1efe9] px-3 py-2">
          <span className="h-2.5 w-2.5 rounded-full bg-[#e5a29a]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#e8cf8f]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#9fcba9]" />
          <span className="ml-3 truncate rounded-md bg-white px-2.5 py-0.5 text-[10px] font-medium text-charcoal/70">
            mcs · appointment scheduler
          </span>
          <figcaption className="ml-auto shrink-0 rounded-full bg-ink/85 px-3 py-1 text-[11px] font-semibold text-cream">
            Build · AngularJS
          </figcaption>
        </div>
        <Image
          src="/mcs-calendar/after.png"
          alt=""
          width={1647}
          height={841}
          priority
          sizes="(min-width: 1024px) 480px, 90vw"
          className="h-auto w-full"
        />
      </figure>

      {/* Front layer: a Figma-style selected design frame */}
      <figure className="relative -mt-[16%] w-[76%] -rotate-[1.5deg] transition duration-500 hover:rotate-0">
        <span className="absolute -top-6 left-0 text-[11px] font-medium text-[#0d99ff]">
          ⌗ Dashboard
        </span>
        <div className="relative rounded-[3px] bg-white shadow-[0_30px_60px_-20px_rgb(15_27_23/0.45)] outline outline-[1.5px] outline-[#0d99ff]">
          <Image
            src="/projects/pet-grooming-crm/dashboard.png"
            alt=""
            width={1512}
            height={1144}
            priority
            sizes="(min-width: 1024px) 400px, 75vw"
            className="h-auto w-full rounded-[3px]"
          />
          {/* Selection handles */}
          <span className="absolute -left-[4px] -top-[4px] h-2 w-2 border-[1.5px] border-[#0d99ff] bg-white" />
          <span className="absolute -right-[4px] -top-[4px] h-2 w-2 border-[1.5px] border-[#0d99ff] bg-white" />
          <span className="absolute -bottom-[4px] -left-[4px] h-2 w-2 border-[1.5px] border-[#0d99ff] bg-white" />
          <span className="absolute -bottom-[4px] -right-[4px] h-2 w-2 border-[1.5px] border-[#0d99ff] bg-white" />
        </div>
        <span className="absolute -bottom-7 left-1/2 -translate-x-1/2 rounded-[3px] bg-[#0d99ff] px-1.5 py-0.5 text-[10px] font-medium text-white">
          1512 × 1144
        </span>
        <figcaption className="absolute -right-4 top-4 rounded-full bg-jade-deep px-3 py-1 text-[11px] font-semibold text-cream shadow-md">
          Design · Figma
        </figcaption>
      </figure>
    </div>
  );
}
