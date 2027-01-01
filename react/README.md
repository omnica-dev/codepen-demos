# Omnica Demos — React + Vite (incl. Get Booked bundle)

React port of the top-performing Omnica demos (Radio Universe, Seven
Departments, Booking Flow, Pricing Estimator, department pages) plus the
**Get Booked bundle**: hub, trades estimator, instant cleaning quote,
landing-page brief with A/B preview, simulated checkout, and a local
activity/lead inbox (`src/get-booked/`). Static HTML in the repo root
remains the production fallback until the Vercel root is switched — see
`../docs/REACT-MIGRATION.md` and `../docs/GET-BOOKED.md`.

```bash
npm install
npm run dev     # local dev
npm test        # pricing + validation unit tests
npm run build   # production build to dist/
```

Honest labels: demo/example data, simulated sending and payments
(test card only, nothing stored), localStorage persistence in this
browser only. Pricing: landing $249 · Get Booked $449 · starter $499 ·
business $749 · booking tool 14-day pilot then $49/mo/location ·
care $49/$79/$99/mo. Contact: asearerdev@gmail.com.
Live gates (Stripe, backend/auth, email/SMS, counsel) are listed in
`../docs/GET-BOOKED.md`.
