# ASTRA MYTHOS

An interactive journey through the twelve zodiac constellations, astronomy, and Greek myth.

## Run locally

```bash
npm install
npm run dev
```

Build a production bundle with:

```bash
npm run build
```

## Deploy to GitHub Pages

The repository is ready to deploy through GitHub Actions.

1. Create a GitHub repository named **astra-mythos** (a lowercase repository name is recommended).
2. Push this project to the **main** branch. Do not include `node_modules` or `dist`; they are ignored by `.gitignore`.
3. In the repository, open **Settings → Pages**.
4. Under **Build and deployment**, set **Source** to **GitHub Actions**.
5. The included workflow, `.github/workflows/deploy-pages.yml`, will build and publish the site.
6. After the deploy job finishes, open:
   - `https://<your-github-username>.github.io/astra-mythos/`
   - If you use a different repository name, the URL uses that name instead.

The workflow automatically chooses the correct base path for either:

- a normal project repository: `/<repository-name>/`
- a personal site repository named `<username>.github.io`: `/`

The Vite build also creates `404.html` as a direct-route fallback, so links such as
`/astra-mythos/constellations/aries` continue to work on GitHub Pages.

If the workflow runs before Pages has been switched to **GitHub Actions**, enable that
setting and re-run the workflow from the **Actions** tab.

See [ATTRIBUTION.md](ATTRIBUTION.md) for source and licensing information.
