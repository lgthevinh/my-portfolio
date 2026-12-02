# my-portfolio

Personal portfolio and blog, built with SvelteKit and hosted on GitHub Pages.

## Develop

```sh
npm install
npm run dev
```

## Content

- Resume data (experience, projects, achievements): `src/lib/resume.ts`
- Blog posts: one Markdown file per post in `src/posts/`, named after its URL slug. To write one, copy `src/posts/post-template.md` to `src/posts/<slug>.md` and edit it. The template is itself a published post (`/blog/post-template`) showing the frontmatter and every supported element.

## Deploy

Pushing to `main` runs `.github/workflows/deploy.yml`, which builds the site with `BASE_PATH=/my-portfolio` and deploys it to GitHub Pages. In the repo settings, Pages → Source must be set to **GitHub Actions**.
