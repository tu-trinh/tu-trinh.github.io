# Personal website

Preview it with `npm run dev`, then open http://localhost:4321. Changes show up when you save.

## Where to edit

| To change | Edit |
|---|---|
| Greeting and bio | `src/content/about.md` |
| Papers | `src/content/papers/`, one file each |
| News | `src/content/news.yaml` |
| Experience and education | `src/content/experience.yaml`, `src/content/education.yaml` |
| Piano and tennis | `src/content/off-the-clock.md` |
| Blog posts | copy `src/content/blog/_template.md` |
| Links, menu, research headings | `src/site.ts` |
| Resume and photo | replace `public/resume.pdf`, `public/photo.jpg` |

Papers appear by `order`. Set `featured: true` to show one on the home page with its image.
The image sits next to the paper's file and can be a PNG, JPG or SVG.

## How it's built

Astro. `src/pages` has the pages, `src/components` the pieces they share, `src/styles` the look,
and `src/scripts/piano.ts` the sound, the ball and the serve.

The piano notes are recordings from the Salamander Grand Piano by Alexander Holm (see `public/piano/CREDITS.txt`).
