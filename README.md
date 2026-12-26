# Anjana Madhushan portfolio

Next.js portfolio with a responsive navy/lavender design, interactive network hero, original portrait and signature, GitHub project gallery, full README detail pages, brand-color skill badges, and linked learning credentials.

## Run locally

Use Node.js 22.13 or newer.

```sh
cd frontend
npm ci
npm run dev
```

## Projects update automatically

The server fetches public repositories from `AnjanaMadhushanaj` and revalidates the GitHub data hourly. New public repositories appear after cache revalidation on a subsequent visit; no code change or deployment is required. Private repositories, forks, archives, and the profile README repository are excluded. Search and filters work across every returned repository.

Repository descriptions, primary language, topics, homepage links, stars, activity, and README content come from GitHub. Cards use README screenshots when available and GitHub repository preview images otherwise. Missing images have a local visual fallback. Full documentation supports Markdown headings, tables, lists, and code, without running README HTML.

`GITHUB_TOKEN` is an optional **server-only** environment variable for higher API limits. Never use a `NEXT_PUBLIC_` prefix for it. The public API works without a token. All requests have timeouts; an unavailable API falls back to the checked-in public snapshot, and the UI discloses saved data. An unavailable README falls back to its saved copy. To refresh the snapshot with an authenticated GitHub CLI:

```sh
cd frontend
npm run snapshot:github
```

The snapshot contains only public repository information. Skill data continues to load from the existing Firestore configuration when configured. Hero name/photo editing and the existing admin sign-in remain available; projects are managed through GitHub. New section copy and credential links live in `src/components/portfolio/PortfolioSections.tsx` and `src/data/credentials.ts`.

## Credentials

The four linked entries come from the owner's public GitHub profile README: Linux Unhatched, Security Awareness, Terminaled, and Intro to Docker. Course and learning-badge entries are labelled as such. LinkedIn's sign-in restricted certificate list was not scraped, and the design does not assert AWS certification or invented accomplishments.

## Validation

```sh
cd frontend
npm test
npx tsc --noEmit
npx eslint src/components/portfolio src/lib/github.ts src/lib/project-utils.ts src/app/page.tsx src/app/layout.tsx src/app/projects scripts/snapshot-github.mjs tests
npm run build
```

Existing legacy CMS files have pre-existing lint issues; the focused lint command checks this redesign. The build uses the existing Google Fonts integration and needs network access to Google Fonts.

## Deployment and rollback

Vercel is connected to this repository with the application root set to `frontend`. Feature branch pushes create preview deployments. PR #43 targets `main`; merging the PR triggers the connected production deployment. Keep the preview separate until the visual design has been reviewed.

The previous production code is preserved at commit `38e8a55ad4efa9b83e7da4a083e7c13e1537e84e`, pushed as `backup/portfolio-before-redesign-2026-12-26`.

For an immediate production rollback, use the previous successful production deployment's Rollback action in the Vercel dashboard. Also revert the merged redesign PR on GitHub to keep `main` consistent with production. Use GitHub's **Revert** action on the merged PR; review and merge the generated revert PR. The backup branch remains available for comparison or a separate recovery branch. Do not force-push or reset `main`.

No database migration is required. Existing Firestore data is retained. Changing traffic back to the earlier deployment does not undo edits made to Firestore.
