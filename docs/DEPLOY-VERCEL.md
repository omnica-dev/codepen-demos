# Deploy on Vercel — CodePen Demos

Live demo site for `omnica-dev/codepen-demos`, deployed from GitHub with Vercel CI/CD:
every push to `main` auto-deploys production; pull requests get preview URLs.

## Import steps (one time)
1. Vercel dashboard → **Add New → Project** → Import Git Repository.
2. Select **`omnica-dev/codepen-demos`**.
3. Project name: **`omnica-codepen-demos`**
4. Framework Preset: **Other** (plain static site — `vercel.json` in repo root handles routing/headers).
5. Root Directory: **`.`** (repository root)
6. Build Command: **leave empty** · Output Directory: **leave empty/default**
7. Production Branch: **`main`** (Settings → Git, if not default).
8. Deploy. No environment variables required for this static demo.

## Live URL
Placeholder pattern: `https://omnica-codepen-demos.vercel.app`
(Vercel may append a suffix if the name is taken; update posts/README with the actual URL once live. Custom domain can be added later under Settings → Domains.)

Demo paths:
- `/no-surprise-pricing-estimator/`
- `/radio-universe-showstopper/`
- `/instant-quote-calculator/`
- `/omnica-seven-departments/`
- `/booking-flow-demo/`
- `/kept-overload-demo/`
- `/landing-page-ab-toggle/`
- `/omnisafe-security-check/`
- `/character-sheet-forge/`

## CI/CD behavior
- Push/merge to `main` → production deploy automatically.
- Pull request → preview deployment URL for review.
- Rollback: Vercel dashboard → Deployments → previous deployment → Promote.

## Notes
- Static demo only: demo/sample data, simulated sending/payments where labeled. Do not enter real customer, patient, or payment data.
- `.vercelignore` keeps tests/docs/tooling out of the deployment upload.
- Contact: asearerdev@gmail.com

## React Get Booked bundle
The React app in `react/` now contains the full Get Booked bundle
(`#/get-booked`, `#/booking`, `#/get-booked/trades`,
`#/get-booked/cleaning`, `#/get-booked/landing`,
`#/get-booked/checkout`, `#/get-booked/activity`).
To deploy it as its own Vercel project (or flip this project after a
preview): Root Directory `react`, Framework Preset **Vite**,
Build Command `npm run build`, Output Directory `dist`.
Hash routing means no rewrites are required. No env vars for the demo;
Stripe/backend/email keys belong in Vercel env settings only when the
live gates in `docs/GET-BOOKED.md` are cleared — never in the repo.
