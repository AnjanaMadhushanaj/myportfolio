# Anjana Madhushan portfolio

Next.js implementation of the selected portfolio design at https://ajlive-systems-lab.dulanga-band-8424.chatgpt.site/. The original Site source (commit 44c2e6919538e957710b29de298d904af79d690e) supplies the layout, local fonts and licenses, signature, portrait cutout, particle halo, wave animation and section copy. React components preserve that design while adding GitHub synchronization, search and full project detail pages.

## Run locally

Use Node.js 22.13 or newer.

```sh
cd frontend
npm ci
npm run dev
```

## Projects update automatically

The server fetches public repositories from `AnjanaMadhushanaj` and revalidates the GitHub data hourly. New public repositories appear after cache revalidation on a subsequent visit; no code change or deployment is required. Private repositories, archives, the profile README repository and unselected forks are excluded. The owner-selected public CeyGreen fork is included explicitly. Search and filters work across every returned repository.

Repository descriptions, primary language, topics, homepage links, stars, activity, and README content come from GitHub. The featured projects are WorkZone, Health care AI and CeyGreen. Their cards and detail pages use the owner-supplied screenshots in `frontend/public/projects/`. The CeyGreen screenshot has its account username masked; the other two images are unchanged. Other projects use real README screenshots when available, with no generated artwork or GitHub social-card substitutes. Full documentation supports Markdown headings, tables, lists, and code, without running README HTML.

`GITHUB_TOKEN` is an optional **server-only** environment variable for higher API limits. Never use a `NEXT_PUBLIC_` prefix for it. The public API works without a token. All requests have timeouts; an unavailable API falls back to the checked-in public snapshot, and the UI discloses saved data. An unavailable README falls back to its saved copy. To refresh the snapshot with an authenticated GitHub CLI:

```sh
cd frontend
npm run snapshot:github
```

The snapshot contains only public repository information. The selected homepage uses the original Site content and assets through `src/components/selected/`, with scoped styles in `src/app/selected-design.css`. Its curated project captions are in `src/data/selected-projects.json`; the repository list remains dynamic. Legacy Firestore and admin source is retained, but the selected homepage does not use the legacy inline CMS editor.

## Privacy

The homepage omits the city/clock, campus biography details and direct email links. Project documentation is filtered on the server before rendering: author, contact and student-information sections are removed, and inline email addresses, student identifiers and Sri Lankan phone numbers are redacted. Refreshed checked-in README snapshots use the same filter. External GitHub, LinkedIn and resume links lead to their original sources; those external documents are not changed.

## Credentials

The original six entries are preserved from the selected Site: Linux Unhatched, Red Hat System Administration I, Python for Beginners, The Hackers’ Blueprint, Terminaled, and Security Awareness. Course, participation and digital-badge labels are preserved, with original artwork where available. These entries are copied from the owner-provided reference rather than independently verified on LinkedIn. The resume link and professional profile links remain. Resume labels use the regular Inter font and plain "View resume" text. The hero animation starts automatically without a play button and suspends only offscreen or in a hidden tab.

## Validation

```sh
cd frontend
npm test
npx tsc --noEmit
npx eslint src/components/selected src/components/portfolio src/lib/github.ts src/lib/project-utils.ts src/app/page.tsx src/app/layout.tsx src/app/projects scripts/snapshot-github.mjs tests
npm run build
```

Existing legacy CMS files have pre-existing lint issues; the focused lint command checks this redesign. The build uses the existing Google Fonts integration and needs network access to Google Fonts.

## Deployment and rollback

Vercel is connected to this repository with the application root set to `frontend`. Feature branch pushes create preview deployments. The selected-design correction targets `main`; merging its PR triggers the connected production deployment. Review the corrected preview before merging. PR #43 contains the earlier homepage implementation and has already merged.

The previous production code is preserved at commit `38e8a55ad4efa9b83e7da4a083e7c13e1537e84e`, pushed as `backup/portfolio-before-redesign-2026-12-26`.

For an immediate production rollback, use the previous successful production deployment's Rollback action in the Vercel dashboard. Also revert the merged redesign PR on GitHub to keep `main` consistent with production. Use GitHub's **Revert** action on the merged PR; review and merge the generated revert PR. The backup branch remains available for comparison or a separate recovery branch. Do not force-push or reset `main`.

No database migration is required. Existing Firestore data is retained. Changing traffic back to the earlier deployment does not undo edits made to Firestore.

## Skill badges

Seven skill categories cover project technologies, programming languages, tools and security foundations. Logos are served from local SVG files under frontend/public/skills, with pinned upstream revisions, source URLs and licenses. The icon manifest is frontend/src/data/skill-icons.json. AWS uses the current Devicon amazonwebservices-original.svg asset; no icon URL is constructed from a guessed filename. SHAP, XGBoost, ChromaDB and OCR use readable full-name badges. Additional technologies come from the existing public profile and portfolio project stacks.

## Profile evidence review

The latest source review adds Spring Boot and Spring Cloud, missing databases/frameworks, project build/test tools, six detailed project overviews and a dated TryHackMe record of 35 completed rooms. Three more current TryHackMe profile badges join the existing credentials. Room completions are labeled as labs. The review and access limits are documented in [docs/PROFILE_SOURCES.md](docs/PROFILE_SOURCES.md). LinkedIn requires sign-in; no unseen certificates were invented. Curated content is a dated snapshot, while the existing public GitHub project synchronization remains automatic.
