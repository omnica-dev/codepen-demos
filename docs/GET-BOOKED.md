# Get Booked Bundle — production checklist

Bundle (1) from the 2027-01-01 production report: Booking Flow + Trades
Demo + Cleaning Quote + Landing Pages as one conversion path, in
`react/` (hash routes, no server rewrites needed).

## Routes
- `#/get-booked` — bundle hub, pricing, how-it-works
- `#/booking` — booking flow (service → day/time → details → confirm/cancel)
- `#/get-booked/trades` — trades estimator + job request
- `#/get-booked/cleaning` — instant cleaning quote + book request
- `#/get-booked/landing` — $249 landing-page brief + live A/B headline preview
- `#/get-booked/checkout` — simulated checkout (test card only)
- `#/get-booked/activity` — local lead inbox: filter/search/status/delete/export
- `#/pricing` — itemized estimator; saves a local lead, links to checkout

## What works today (demo, honestly labeled)
- Complete client-side workflows with validation, loading, error, empty
  and success states; keyboard/screen-reader labels, focus styles,
  reduced-motion respect, responsive layout.
- Persistence: `localStorage` key `omnica.getbooked.v1` (this browser only).
- Sending and payments are **simulated and labeled**; checkout accepts
  test numbers only and stores no card data.
- Pricing published: landing $249 · Get Booked bundle $449 · starter
  $499 · business $749 · tool/app from $999 · booking tool 14-day pilot
  then $49/mo/location · care $49/$79/$99/mo. Contact asearerdev@gmail.com.
- SEO/meta: title/description/OG/Twitter/JSON-LD in `react/index.html`,
  `public/robots.txt`, favicon + OG SVG. No invented customers,
  testimonials, revenue, or traction anywhere.

## Verify
```bash
cd react && npm install && npm test && npm run build
```

## Live gates (before real customers/data)
1. **Stripe**: link Alonza's account, test checkout/webhooks. Inline
   server-side pricing — do NOT create Dashboard products.
2. **Backend/auth**: deploy omnica-backend; replace localStorage with
   authenticated lead inbox, real availability/calendar, multi-location.
3. **Email/SMS**: provider + consent/opt-out for confirmations/reminders.
4. **Counsel**: terms, privacy, refund/cancellation policy review.
5. **Deploy**: Vercel preview of `react/`, visual check, then flip root
   (see DEPLOY-VERCEL.md); add analytics + real OG PNG if desired.
6. **Client config**: per-client services/prices/hours; employer-conflict
   check and town/mailing before outreach sends.
