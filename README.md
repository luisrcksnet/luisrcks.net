# luisrcks.net

Luis’s bilingual portfolio, built with Astro, Tailwind CSS, and TypeScript. The English site opens at `/` and the Spanish site at `/es/`.

## Local development

Use Node.js 24 LTS and npm.

```sh
npm ci
npm run dev
```

Run `npm run check` for Astro and TypeScript diagnostics, `npm run build` to build the static site into `dist/`, and `npm run preview` to serve the build locally.

Edit `src/data/profile.ts` to update the contact details, background, education, and skills across both homepages.

## Add a project or hackathon

Create a Markdown file in `src/content/projects/` with a lowercase, hyphenated filename. The filename becomes the slug, and the entry appears on both homepages and at `/projects/<slug>/` and `/es/projects/<slug>/`. Provide titles, summaries, and Markdown bodies in both languages.

```markdown
---
en:
  title: Project name
  summary: A brief description.
  body: |
    ## Overview

    Explain what you built and link to the results.
es:
  title: Nombre del proyecto
  summary: Una breve descripción.
  body: |
    ## Resumen

    Explica qué construiste y enlaza los resultados.
---
```

Optional fields include `order` (lower numbers appear first), `status: in-progress`, `technologies` (a list), and `links` (a list of objects with an `https://` URL and localized labels in `en` and `es`). Add repositories, demos, or hackathon entries through `links`.

## GitHub Pages

In the repository’s **Settings → Pages**, select **GitHub Actions** as the source and set `luisrcks.net` as the custom domain. The workflow builds and deploys on pushes to `main` and can also run manually. The workflow uses the official [Astro action](https://github.com/withastro/action/tree/v3) and [GitHub Pages deploy action](https://github.com/actions/deploy-pages/tree/v4).

## Images

The Cosmic Cliffs image is credited to NASA, ESA, CSA, and STScI. The M87* image is credited to the Event Horizon Telescope Collaboration.
