# Top performers build-out audit — 2027-01-01

Facebook data driving selection: Seven Departments/radio showpiece 134 views/97 unique/1 click;
Booking Flow 63/48/0; Pricing Estimator 23 views/1 click. Reach converted poorly
(285 views → 2 clicks, 0 comments), so each demo gained a conversion layer.

## Audited demos
- omnica-seven-departments
- radio-universe-showstopper
- booking-flow-demo
- no-surprise-pricing-estimator
- hub index.html (top performers first)

## Found & fixed
- Stale catalog count "33 built" → "44 built · 29 roadmap" (Seven Departments).
- No meta description / Open Graph / theme-color on any demo → added (link previews when shared).
- No explicit priced next step on showpiece demos → conversion section on all four:
  priced offer, one next step, mailto CTA to asearerdev@gmail.com with prefilled subject/body,
  published price line ($249 / $499 / $749 / tools 14-day pilot then $49/mo per location).
- No cross-navigation → demo nav (all demos + other top performers, relative URLs so they
  resolve on Vercel as-is; no placeholder domains).
- Simulated/demo-data labeling made explicit on Booking Flow and Radio Universe;
  estimator labeled estimate-only with written-quote confirmation.
- Booking Flow keeps its $199 Booking/Quote Upgrade add-on price; conversion layer adds
  the $49/mo-after-pilot tool offer alongside it (both published prices, not a conflict).

## Verified
- `node --check` passes for all four script.js files.
- All local links resolve (style.css, ../ hub, sibling demos); no duplicate element IDs.
- Existing accessibility kept: aria labels/live regions, focus styles, reduced-motion rules,
  responsive media queries already present in each demo.

## Honest limits
- No headless browser in build environment: no live render/click-through test; JS syntax,
  ID/link audits only. First Vercel deploy is the real visual test.
- Booking availability, radio signal/audio, estimator totals are client-side simulations;
  no backend, payments, or real booking. Mailto is the only conversion path until
  lead inbox/Stripe are linked.
- OG image not set (needs a hosted PNG URL once Vercel domain exists).

## Ready for Vercel
All four: YES, as static demos under the existing vercel.json (cleanUrls, security headers).
