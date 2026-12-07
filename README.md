# J. Isaac Adams · Portfolio

Personal portfolio built with React 17 and Create React App. The design retains the original navy and silver palette, Coolvetica headings, handwritten code tags, and branching graphic.

## Development

```sh
npm ci
npm start
```

## Checks and production build

```sh
CI=true npm test -- --watchAll=false
npm run build
```

## Deploying to GitHub Pages

The live site is **https://jiadams.com/**. GitHub Pages must use **GitHub Actions** as its source (repository Settings → Pages → Build and deployment).

Push changes to `main` to publish. The `Deploy portfolio to GitHub Pages` workflow installs dependencies, runs the tests, builds the React app, and publishes only `build/`. A failed test or build prevents deployment.

To redeploy the current remote `main` without another commit, use the workflow’s **Run workflow** button on GitHub, or run `npm run deploy` with GitHub CLI authenticated as an account that has write access to this repository. That command does not publish uncommitted local changes. If the CLI selects the wrong account, run `gh auth switch --user j-isaac-adams` first.

Routes use `HashRouter`, so direct links and refreshes work on static hosting without a server rewrite. `homepage` in `package.json` sets the asset base to the custom domain root. `public/CNAME` carries the custom domain into the build. The old `gh-pages` branch is no longer the publishing source.

Do not point Pages at the root of `main`: it contains React source, not the compiled website. Deployment status and errors appear under the repository’s Actions tab.

## Updating content

- `src/data/portfolio.json`: shared project summaries, experience, metrics, and implementation details.
- `src/components/About/index.js`: education, certifications, skills, and biography.
- `public/JIsaacAdamsResume.pdf`: downloadable résumé, sourced from the supplied December 2026 résumé.
- `src/components/Contact/index.js`: contact links and the existing EmailJS service/template configuration. The form preserves the template fields `name`, `email`, `subject`, and `message`.

The degree and Azure Data Fundamentals certification are listed as expected in December 2026. Update these when confirmed. Contact delivery requires the existing EmailJS service, template, and allowed origins to remain configured; the interface provides sending, success, and failure states plus a direct email fallback.
