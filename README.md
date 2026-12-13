# mateovargas.github.io

My personal website, built with [Astro](https://astro.build), Tailwind CSS and TypeScript, and deployed to GitHub Pages.

## Develop

Requires Node.js 22 or newer.

```sh
npm install
npm run dev       # http://localhost:4321
npm run build     # type-check, then build to dist/
npm run preview   # serve the built site
```

## Layout

| Path | What it is |
| --- | --- |
| `src/pages/` | One file per page. `portfolio.astro` becomes `/portfolio.html`. |
| `src/layouts/` | `BaseLayout` (nav, sidebar, footer) and `GameLayout` (full-screen games). |
| `src/components/` | Header, sidebar, footer, `<head>` tags, project cards. |
| `src/content/projects/` | One Markdown file per portfolio project. Add a file to add a card; `kind` (Game, Web app, CLI) drives the portfolio filter. |
| `src/data/experience.ts` | Work history, education and skills shown on `/experience.html`. |
| `src/scripts/` | The Hangman and Trivia games. |
| `src/assets/images/` | Images. Astro resizes them and converts them to WebP at build time. |
| `public/` | Files served as they are: the CV, the dissertation, music, the 8-bit font. |
| `src/config.ts` | Site name, tagline, nav links, social links and the contact form endpoint. |
| `src/styles/global.css` | Colour tokens for the dark and light themes, fonts and shared styles. |

## Contact form

The form only sends once `contactFormEndpoint` in `src/config.ts` is set to a form service URL
(for example a [Formspree](https://formspree.io) form). Until then it shows a note pointing to LinkedIn and GitHub.

## Deploy

Every push to `master` runs `.github/workflows/deploy.yml`, which builds the site and publishes it.
This needs **Settings → Pages → Build and deployment → Source** set to **GitHub Actions**.
