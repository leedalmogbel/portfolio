# Waleed Almogbel — Portfolio

A Next.js App Router portfolio with selected engineering work, case studies, professional experience, an independent product studio, an archive and résumé.

## Local development

Use Node.js 20.9+ (the Docker image uses Node 20).

```sh
npm ci
npm run dev
```

Open http://localhost:3000.

## Verification

```sh
npm test
npm run lint
npm run build
```

The dependency lockfile includes a same-major Next.js update and matching ESLint configuration. No new runtime dependency was added. The application uses system font stacks so builds do not need to fetch fonts from an external source.

## Update content

- `lib/data.ts`: experience, featured work, project links and archive entries.
- `lib/portfolio.ts`: profile, skill groups and case-study content.
- `app/projects/[slug]/page.tsx`: renders case studies.
- `app/globals.css`: responsive layout, design tokens and résumé print styles.
- `app/opengraph-image.tsx`: generated social-sharing image.
- `app/sitemap.ts` and `app/robots.ts`: discovery metadata.
- `public/resume.pdf`: downloadable résumé. Regenerate with `npx tsx scripts/generate-resume.tsx` after confirming content and checking the exported PDF.

## Deploy

The existing Dockerfile uses Next.js standalone output. Run the checks above and review the site at desktop and mobile sizes before deploying.

### Content review before production

- Confirm the current status and links of HRIS, Doshmate, and mobile works in progress. External links are maintained in data and may change independently of this site.
- Confirm employment dates and concurrent roles against the latest résumé, including the overlap in 2020–2022.
- Confirm the current project contributions and approval to publish them. Prefer real screenshots, approved architecture diagrams, and verified outcomes for future case-study revisions.
- Update the downloadable PDF if the résumé changes. No unpublished product or client material is included in the redesign.
- Review dependency security updates separately before publishing.
