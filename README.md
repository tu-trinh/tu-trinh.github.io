# Personal website

Preview it with `npm run dev`, then open http://localhost:4321. Changes show up when you save.

## Where to edit

| To change | Edit |
|---|---|
| Greeting and bio | `src/content/about.md` |
| Papers | copy the folder `src/content/papers/_template`, one folder each |
| News | `src/content/news.md` |
| Experience and education | `src/content/experience.yaml`, `src/content/education.yaml` |
| Piano and tennis | `src/content/off-the-clock.md` |
| Blog posts | copy `src/content/blog/_template.md` |
| Links and menu | `src/site.ts` |
| Home-page previews (3 research + 3 experience) | the `previewPapers` / `previewExperience` lists in `src/site.ts` |
| Resume and photo | replace `public/resume.pdf`, `public/photo.jpg` |

Papers are sorted by `released`, the date they first came out, newest first. The home page instead shows the three papers and three experience entries named in `src/site.ts` (`previewPapers`, `previewExperience`), in the order listed there; news on the home page is simply the newest three.
List every author in the paper's file. `src/authors.ts` has the rules and shortens long lists.
Each folder has `paper.md` (the details) and `figure.png` (the image).

## How it's built

Astro. `src/pages` has the pages, `src/components` the pieces they share, `src/styles` the look,
and `src/scripts/piano.ts` the sound, the ball and the first-visit serve.

The piano notes are recordings from the Salamander Grand Piano by Alexander Holm (see `public/piano/CREDITS.txt`).
