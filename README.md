# amirulsyamilikram (GitHub repo: `portofolio`)

Static engineering portfolio built with Astro and Tailwind CSS v4, configured for automatic GitHub Pages deployment via GitHub Actions.

## Local Development

```powershell
npm.cmd install
npm.cmd run dev
```

Build the production site:

```powershell
npm.cmd run build
```

Preview the compiled build locally:

```powershell
npm.cmd run preview
```

## Updating Your Personal Content

All editable content lives in two typed data files:

- `src/data/profile.ts`: Name, headline, experience ledger, capabilities, credentials, and optional public contact links (`email`, `linkedinUrl`, `cvPdfPath`). Leave optional strings empty until you want them displayed publicly.
- `src/data/projects.ts`: Case study entries shown on the homepage and generated at `/projects/<slug>/`.

To enable CV download:

1. Place your PDF inside `public/cv/` (for example, `public/cv/Amirul-Syamil-Ikram-CV.pdf`).
2. Set `cvPdfPath: '/cv/Amirul-Syamil-Ikram-CV.pdf'` in `src/data/profile.ts`.

## Publishing to GitHub Pages

1. On GitHub, open your `portofolio` repository settings: **Settings > Pages**.
2. Under **Build and deployment > Source**, select **GitHub Actions**.
3. Push the contents of this folder (`sites/portofolio/`) to the `main` branch of your `portofolio` repository (using GitHub Desktop or `git` CLI).
4. GitHub Actions (`.github/workflows/deploy.yml`) automatically runs `npm ci`, builds with the correct repository subpath (`BASE_PATH`), and publishes the site.

### GitHub Pages URL Note

- If your repo is named `portofolio` under username `amirulsyamilikram`, GitHub Pages serves it at `https://amirulsyamilikram.github.io/portofolio/`.
- To serve at the root URL (`https://amirulsyamilikram.github.io/`) or on a custom domain (such as `amirulsyamil.me`), either rename the repo to `amirulsyamilikram.github.io` or connect your custom domain inside **Settings > Pages > Custom domain**. No code changes are needed because every internal link and asset URL uses `withBase()`.
