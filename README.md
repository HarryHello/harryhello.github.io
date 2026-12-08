# harryhello.github.io

Personal site for HarryHello, built with Astro, TypeScript, MDX, and plain CSS.

## Development

```sh
npm install
npm run dev
npm run build
```

`npm run build` runs `astro check` and builds the static site into `dist/`.

## Content

Content lives in `src/content/`:

- `src/content/blog/en/` and `src/content/blog/zh/`
- `src/content/projects/en/` and `src/content/projects/zh/`

Using the same filename in `en/` and `zh/` links the two entries as translations of one another. Blog posts support `draft: true` in frontmatter (shown in `npm run dev`, omitted from production builds).

## Project subpages

Projects can be hosted in two ways:

1. **In this repo:** add an `.mdx` file in `src/content/projects/<lang>/<slug>.mdx`. It renders at `/<lang>/projects/<slug>/`.
2. **In its own repo:** any repository with GitHub Pages enabled is served at `https://harryhello.github.io/<repo>/`. Set `homepage: "https://harryhello.github.io/<repo>/"` in the project frontmatter so links point there directly. Do not name a standalone project repository `en`, `zh`, `blog`, or `projects`, as those top-level paths are used by this site.

## Comments (giscus)

Comments are powered by [giscus](https://giscus.app/) and stay hidden until `categoryId` is configured in `src/config.ts`:

1. Enable **Discussions** in the repository settings on GitHub, and create an Announcement-type category named `Comments`.
2. Install the [giscus GitHub App](https://github.com/apps/giscus) on `HarryHello/harryhello.github.io`.
3. Visit [giscus.app](https://giscus.app/), enter `HarryHello/harryhello.github.io`, select the `Comments` category, and copy `data-category-id` into `site.giscus.categoryId` in `src/config.ts`.

## GitHub Pages setup

In the repository's **Settings → Pages**, set **Source** to **GitHub Actions**. Every push to `main` builds and deploys via `.github/workflows/deploy.yml`.
