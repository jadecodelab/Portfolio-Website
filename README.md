# Portfolio Website

This is my portfolio website. I’m a Computer Science student focused on full-stack development, AI-powered tools and features, and practical, product-minded engineering. The site puts my strongest development work first, and also shows my design background, which helps me build better user experiences.

## Live Site

[jade-hui-portfolio.vercel.app](https://jade-hui-portfolio.vercel.app/)

## Website Content

### Home

The home page introduces me, then shows featured projects, recent devlog posts, a preview of the design work, and a contact panel.

### Projects

The projects section is the main content of the site. It contains curated full-stack, AI-powered, and product-focused builds with stack details, project links, and full case study pages. Each case study explains the problem, approach, technical decisions, what could be improved, and what was learned.

Current featured projects:

- MCS CRM Platform
- The Grooming Book: Pet Grooming CRM
- Jade Journal
- Online Food Delivery System

The display order is set in `lib/projects.ts`.

### Devlog

The devlog is a lightweight writing section for shorter, more frequent updates. It documents learning progress, coursework, build notes, and reflections from projects such as The Odin Project exercises. Posts can be filtered by series, and posts with a live demo get a **▶ Playable** badge and filter.

### Playground

The Playground (`/playground`) is an illustrated, animated desk where each object opens one of the small apps I built while working through The Odin Project:

| Object on the desk | App             |
| ------------------ | --------------- |
| Sketchbook         | Etch-a-Sketch   |
| Calculator         | Jade Calculator |
| Sticky note        | Tic Tac Toe     |
| Tiny TV            | RandGIF         |
| Window             | Weather App     |

Picking an object makes it hop, then the app grows out of the laptop screen to fill the browser window and shrinks back into the laptop on "Back to desk". Objects react on hover, the laptop types code, the plant can be watered, and the window shows the real weather and day/night in Hayward, CA (from [Open-Meteo](https://open-meteo.com/), fetched server-side and refreshed every 30 minutes).

### Design

The design page is a secondary portfolio section for UX/UI work. It uses short cards that link out to Behance case studies instead of rebuilding full design case studies inside this site.

### About

The about page gives a short bio and resume access.

## Working on the Playground

- **Add a playable app:** give its devlog post a `demo` block in the front matter. `object` must match a desk object in `lib/playground.ts`; `poster` is the screenshot used for the devlog thumbnail.

  ```yaml
  demo:
    href: "https://jadecodelab.github.io/etch-a-sketch/"
    object: "sketchbook"
    poster: "/playground/etch-a-sketch.png"
    hint: "Hover over the grid to draw. I promise not to judge."
  ```

- **Edit the artwork:** the scene is `content/playground/desk.svg`, drawn in Figma. Export it as SVG with **Include "id" attribute** turned on, so layer names like `calculator/button-7` survive. If an object moves, update its box in `lib/playground.ts`.
- **Change the motion:** all animation is CSS in `app/playground/desk.css`, organized by object and keyed to the SVG layer names.
- **Preview the weather:** add `?weather=clear|partly|cloudy|rain|snow|storm&time=day|night` to the Playground URL.

## Stack

- Next.js App Router
- TypeScript
- Tailwind CSS
- MDX content with gray-matter and next-mdx-remote
- Open-Meteo for the Playground weather (no API key needed)
- Vercel deploy target

## Local Development

Install dependencies first:

```bash
npm install
```

Run the dev server:

```bash
npm run dev
```

Check types and build for production:

```bash
npm run typecheck
npm run build
```
