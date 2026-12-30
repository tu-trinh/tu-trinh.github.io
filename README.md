# Personal website

Preview it with `npm run dev`, then open http://localhost:4321. Changes show up when you save.

## Where to edit

| To change | Edit |
|---|---|
| Greeting and bio | `src/content/about.md` |
| Papers | copy `src/content/papers/_template.md`, one file each |
| News | `src/content/news.md` |
| Experience and education | `src/content/experience.yaml`, `src/content/education.yaml` |
| Piano and tennis | `src/content/off-the-clock.md` |
| Blog posts | copy `src/content/blog/_template.md` |
| Links and menu | `src/site.ts` |
| Resume and photo | replace `public/resume.pdf`, `public/photo.jpg` |

Papers are sorted by `released`, the date they first came out, newest first. The home page shows the five newest.
List every author in the paper's file. `src/authors.ts` has the rules and shortens long lists.
The image sits next to the paper's file and can be a PNG, JPG or SVG.

## How it's built

Astro. `src/pages` has the pages, `src/components` the pieces they share, `src/styles` the look,
and `src/scripts/piano.ts` the sound, the ball and the serve.

The piano notes are recordings from the Salamander Grand Piano by Alexander Holm (see `public/piano/CREDITS.txt`).
