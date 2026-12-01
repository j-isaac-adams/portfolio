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

The existing `npm run deploy` command publishes `build/` to GitHub Pages. Routes use `HashRouter` so direct links and page refreshes work on static hosting without a server rewrite. The `homepage` in `package.json` controls the asset base path; set it to your hosting URL before deploying elsewhere.

## Updating content

- `src/data/portfolio.json`: shared project summaries, experience, metrics, and implementation details.
- `src/components/About/index.js`: education, certifications, skills, and biography.
- `public/JIsaacAdamsResume.pdf`: downloadable résumé, sourced from the supplied December 2026 résumé.
- `src/components/Contact/index.js`: contact links and the existing EmailJS service/template configuration. The form preserves the template fields `name`, `email`, `subject`, and `message`.

The degree and Azure Data Fundamentals certification are listed as expected in December 2026. Update these when confirmed. Contact delivery requires the existing EmailJS service, template, and allowed origins to remain configured; the interface provides sending, success, and failure states plus a direct email fallback.
