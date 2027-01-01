# React + Vite migration — Omnica top performers

Status: React app lives in `react/` alongside the static HTML demos.
**Production root is NOT switched yet** — the static site keeps deploying
exactly as before (root `vercel.json`, cleanUrls, security headers).
Switch only after the React build is verified on a Vercel preview.

## What's migrated (parity with static)

| Static | React route (hash) |
|---|---|
| `radio-universe-showstopper/` | `#/radio` — tuner, presets, signal meter, waveform scope, optional sound, department link card on lock |
| `omnica-seven-departments/` | `#/departments-explorer` — orbit, arrow keys, department detail |
| `booking-flow-demo/` | `#/booking` — 4-step simulated booking, deterministic availability, validation, DEMO- reference |
| `no-surprise-pricing-estimator/` | `#/pricing` — base/care/extras, itemized total, prefilled mailto |
| `departments/` + 7 pages | `#/departments`, `#/departments/<slug>` — built/roadmap catalog, honest labels |
| hub `index.html` | `#/` — top performers first |

Shared: `src/components/shared.jsx` (Brand, DemoNav, CTA/pricing,
DepartmentCard), `src/data/departments.js` (catalog ported from the
department pages: 44 built · 29 roadmap), pine `#0E4D2E` / amber
`#E39A2D` / cream `#F7F0DD` in `src/styles.css`.

Routing is hash-based, so no server rewrites are needed. If switching to
history routing later, add a Vercel rewrite `/(.*)` → `/index.html`.

Honest limits: booking/radio/pricing remain client-side simulations
(labeled); conversion is prefilled mailto until lead inbox/Stripe;
main-site URL `https://omnica-site.vercel.app` is a labeled placeholder.

## Local dev

```bash
cd react
npm install
npm run dev      # local preview
npm run build    # outputs react/dist
```

## Vercel switch steps (when ready — do not do yet)

1. In Vercel, open the `omnica-codepen-demos` project (or create a
   preview project from `omnica-dev/codepen-demos` first).
2. Settings → General → **Root Directory: `react`**.
3. Framework Preset: **Vite**. Build Command: `npm run build`.
   Output Directory: `dist`. Install Command: default (`npm install`).
4. Production Branch: `main` — push-to-main stays the CI/CD trigger.
5. Deploy a preview, click through `#/radio`, `#/booking`, `#/pricing`,
   `#/departments/omnisafe` etc. on desktop + mobile.
6. Only then promote to production. Rollback = set Root Directory back
   to `.` (static HTML is untouched in the repo root).
7. After promotion, update Facebook/CodePen/README links to the React
   routes and confirm the main-site placeholder URL.

Note: root `vercel.json` (static headers/cleanUrls) applies to the
current static deploy. When Root Directory becomes `react`, add an
equivalent `react/vercel.json` with the same security headers if wanted;
hash routes need no rewrites.
