import React, { useMemo, useState } from 'react';
import { CTA } from '../components/shared.jsx';
import {
  CARE, ContactFields, PLANS, PricingCards, SimulatedNote, SuccessCard,
  addRecord, deleteRecord, clearRecords, emptyContact, money, updateRecord,
  useRecords, useSimulatedSubmit, validateContact, emailOk,
} from './lib.jsx';

const TOOLS = [
  { href: '#/booking', badge: 'Booking Flow', title: 'Book in under a minute', text: 'Service → day & time → details → confirmation with a reference code. Saved to My Activity; cancel or rebook anytime.' },
  { href: '#/get-booked/trades', badge: 'Trades', title: 'Booked-jobs site + job estimator', text: 'A trades conversion page with a working estimate builder: service, urgency, add-ons, itemized range.' },
  { href: '#/get-booked/cleaning', badge: 'Cleaning Quote', title: 'Instant cleaning quote', text: 'Home size, clean type, frequency discount and extras — an honest price range in seconds, then book it.' },
  { href: '#/get-booked/landing', badge: 'Landing Pages', title: 'Campaign page brief + A/B preview', text: 'Pick a goal, preview two headline variants live, and send a build brief for a $249 landing page.' },
];

export function GetBookedHub() {
  const records = useRecords();
  return (
    <main className="wrap">
      <p className="eyebrow">Omnica · Get Booked bundle</p>
      <h1>Get booked, <em>not just found.</em></h1>
      <p className="lede">One conversion path for local service businesses: a landing page that makes the offer, an instant quote that answers “how much?”, and a booking flow that closes the job — priced in the open, no surprises.</p>
      <p className="nav" aria-label="Get Booked quick actions">
        <a className="btn primary big" href="#/booking">Try the booking flow</a>
        <a className="btn big" href="#/get-booked/checkout">Start the bundle — $449</a>
        <a className="btn ghost big" href="#/get-booked/activity">My Activity{records.length ? ` (${records.length})` : ''}</a>
      </p>
      <SimulatedNote>this is a working demo of the bundle. Bookings, quotes and checkout are simulated and saved only in this browser — no real appointments are made and no payment is taken.</SimulatedNote>

      <h2>The four pieces, working together</h2>
      <div className="grid">
        {TOOLS.map((t) => (
          <a key={t.href} className="card dept-card" href={t.href}>
            <span className="badge">{t.badge}</span>
            <h3>{t.title}</h3><p>{t.text}</p><p><strong>Open →</strong></p>
          </a>
        ))}
      </div>

      <h2>How a job gets booked</h2>
      <ol className="gb-steps">
        <li><strong>Land.</strong> A $249 campaign page (or the bundle) makes one clear offer with one clear next step.</li>
        <li><strong>Quote.</strong> Instant estimator answers price up front — customers hate surprises, so we publish ours.</li>
        <li><strong>Book.</strong> Under a minute, no phone tag, with a reference code and reminders in the live version.</li>
        <li><strong>Follow up.</strong> Every booking, quote and lead lands in one inbox (My Activity here) with statuses you control.</li>
      </ol>

      <h2>Pricing, in the open</h2>
      <PricingCards />
      <p className="fine">Landing page $249 · Get Booked bundle $449 · Starter site $499 · Business site $749 · Tool/App from $999. Booking tool: 14-day pilot, then $49/mo per location. Care plans $49/$79/$99 per month. Final quote confirmed in writing before any work or payment. Don’t see what you need? Ask us!</p>
      <CTA title="Get booked: bundle $449, or start with a $249 landing page" subject="Omnica — Get Booked bundle" />
    </main>
  );
}

const FILTERS = ['All', 'Booking', 'Quote', 'Lead', 'Order'];
const STATUSES = ['New', 'Contacted', 'Booked', 'Done', 'Cancelled'];

export function Activity() {
  const records = useRecords();
  const [filter, setFilter] = useState('All');
  const [query, setQuery] = useState('');
  const shown = useMemo(() => records.filter((r) =>
    (filter === 'All' || r.type === filter) &&
    (`${r.title} ${r.summary} ${r.id}`.toLowerCase().includes(query.trim().toLowerCase()))), [records, filter, query]);

  const download = (kind) => {
    const content = kind === 'json'
      ? JSON.stringify(records, null, 2)
      : ['id,type,title,status,createdAt,summary', ...records.map((r) => [r.id, r.type, r.title, r.status, r.createdAt, `"${r.summary.replace(/"/g, '""')}"`].join(','))].join('\n');
    const url = URL.createObjectURL(new Blob([content], { type: kind === 'json' ? 'application/json' : 'text/csv' }));
    const a = document.createElement('a'); a.href = url; a.download = `omnica-get-booked-activity.${kind}`; a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <main className="wrap">
      <p className="eyebrow">Omnica · Get Booked</p>
      <h1>My Activity</h1>
      <p className="lede">Your bookings, quotes, leads and simulated orders from this demo — saved in this browser only. In the live bundle this is the lead inbox behind your site.</p>
      <div className="gb-toolbar" role="group" aria-label="Filter activity">
        {FILTERS.map((f) => (
          <button key={f} type="button" className={filter === f ? 'btn' : 'btn ghost'} aria-pressed={filter === f} onClick={() => setFilter(f)}>
            {f}{f !== 'All' ? ` (${records.filter((r) => r.type === f).length})` : ` (${records.length})`}
          </button>
        ))}
        <label className="gb-search">Search
          <input type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Reference, service…" />
        </label>
      </div>

      {records.length === 0 ? (
        <section className="card center">
          <h2>Nothing here yet</h2>
          <p>Try the booking flow or an instant quote and it will show up here.</p>
          <p><a className="btn primary" href="#/booking">Book a demo appointment</a>{' '}<a className="btn ghost" href="#/get-booked/cleaning">Get a cleaning quote</a></p>
        </section>
      ) : shown.length === 0 ? (
        <section className="card center"><h2>No matches</h2><p>Nothing matches “{query}” under {filter}. Clear the search or pick another filter.</p>
          <button type="button" className="btn ghost" onClick={() => { setQuery(''); setFilter('All'); }}>Reset filters</button></section>
      ) : (
        <ul className="gb-records">
          {shown.map((r) => (
            <li key={r.id} className="card">
              <div className="gb-record-head">
                <span className="badge">{r.type}</span><strong>{r.title}</strong>
                <span className="muted">{new Date(r.createdAt).toLocaleString()}</span>
              </div>
              <p>{r.summary}</p>
              <p className="fine">Reference {r.id}</p>
              <div className="nav">
                <label>Status{' '}
                  <select value={r.status} onChange={(e) => updateRecord(r.id, { status: e.target.value })} aria-label={`Status for ${r.id}`}>
                    {STATUSES.map((s) => <option key={s}>{s}</option>)}
                  </select>
                </label>
                <button type="button" className="btn ghost" onClick={() => { if (window.confirm(`Delete ${r.id}? This only removes the local demo entry.`)) deleteRecord(r.id); }}>Delete</button>
              </div>
            </li>
          ))}
        </ul>
      )}

      {records.length > 0 && (
        <div className="nav">
          <button type="button" className="btn ghost" onClick={() => download('json')}>Export JSON</button>
          <button type="button" className="btn ghost" onClick={() => download('csv')}>Export CSV</button>
          <button type="button" className="btn ghost" onClick={() => { if (window.confirm('Clear all local demo activity?')) clearRecords(); }}>Clear all</button>
        </div>
      )}
      <SimulatedNote />
    </main>
  );
}

export function Checkout() {
  const [plan, setPlan] = useState(PLANS[1]);
  const [care, setCare] = useState(null);
  const [pilot, setPilot] = useState(true);
  const [form, setForm] = useState(emptyContact());
  const [business, setBusiness] = useState('');
  const [card, setCard] = useState({ number: '', expiry: '', cvc: '' });
  const [errors, setErrors] = useState({});
  const [record, setRecord] = useState(null);
  const [busy, run] = useSimulatedSubmit();
  const monthly = (care ? care.price : 0) + (pilot ? 49 : 0);
  const dueToday = plan.price; // pilot is free for 14 days; care starts with launch in live version

  const submit = (e) => {
    e.preventDefault();
    const errs = validateContact(form);
    if (business.trim().length < 2) errs.business = 'Tell us your business name (or your idea).';
    if (form.email && !emailOk(form.email)) errs.contact = 'A valid email is required for the (simulated) receipt.';
    if (!form.email) errs.contact = 'An email is required for the (simulated) receipt.';
    const digits = card.number.replace(/\D/g, '');
    if (digits.length < 12 || digits.length > 19) errs.card = 'Enter a card number — use a test number like 4242 4242 4242 4242. Never enter a real card in a demo.';
    if (!/^(0[1-9]|1[0-2])\/\d{2}$/.test(card.expiry.trim())) errs.expiry = 'Expiry as MM/YY.';
    if (!/^\d{3,4}$/.test(card.cvc.trim())) errs.cvc = '3–4 digit security code.';
    setErrors(errs);
    if (Object.keys(errs).length) return;
    run(() => setRecord(addRecord('Order', `${plan.name} — simulated checkout`,
      `${business.trim()}: ${plan.name} ${money(plan.price)} one-time${care ? ` + ${care.name} ${money(care.price)}/mo` : ''}${pilot ? ' + booking tool 14-day pilot, then $49/mo/location' : ''}. Simulated payment — no card was charged.`,
      { plan: plan.id, care: care?.id || null, pilot, business: business.trim(), contact: form.email.trim() })));
  };

  if (record) return (
    <main className="wrap"><p className="eyebrow">Omnica · Get Booked</p><h1>Order saved (simulated).</h1>
      <SuccessCard record={record} heading="You’re in — in the demo." onReset={() => setRecord(null)}>
        <p>Next in a live build: written quote confirmed, payment link from Stripe, build starts immediately once approved. Email us to start for real.</p>
      </SuccessCard></main>
  );

  return (
    <main className="wrap">
      <p className="eyebrow">Omnica · Get Booked checkout (simulated)</p>
      <h1>Start your build.</h1>
      <p className="lede">Pick a package, see the full price, and try the checkout. Payment is simulated — live checkout runs through Stripe once linked.</p>
      <PricingCards onChoose={setPlan} />
      <form className="card" noValidate onSubmit={submit} aria-label="Simulated checkout">
        <h2>Your details</h2>
        <label htmlFor="co-business">Business name / idea *</label>
        <input id="co-business" value={business} aria-invalid={!!errors.business} onChange={(e) => setBusiness(e.target.value)} placeholder="e.g. Ellis Plumbing" />
        {errors.business && <p className="error" role="alert">{errors.business}</p>}
        <ContactFields form={form} setForm={setForm} errors={errors} prefix="co" />
        <h2>Recurring (optional)</h2>
        <label className="check"><input type="checkbox" checked={pilot} onChange={(e) => setPilot(e.target.checked)} />
          <span>Booking tool pilot — free 14 days, then $49/mo per location</span></label>
        {CARE.map((c) => (
          <label key={c.id} className="check"><input type="radio" name="care" checked={care?.id === c.id} onChange={() => setCare(c)} />
            <span>{c.name} — {money(c.price)}/mo</span></label>
        ))}
        <label className="check"><input type="radio" name="care" checked={!care} onChange={() => setCare(null)} /><span>No care plan for now</span></label>

        <h2>Simulated payment</h2>
        <SimulatedNote>do not enter a real card. Use test number 4242 4242 4242 4242, any future MM/YY, any CVC. Nothing is transmitted or stored.</SimulatedNote>
        <label htmlFor="co-card">Card number (test only) *</label>
        <input id="co-card" inputMode="numeric" autoComplete="off" value={card.number} aria-invalid={!!errors.card}
          onChange={(e) => setCard({ ...card, number: e.target.value })} placeholder="4242 4242 4242 4242" />
        {errors.card && <p className="error" role="alert">{errors.card}</p>}
        <div className="grid2">
          <div><label htmlFor="co-expiry">Expiry MM/YY *</label>
            <input id="co-expiry" autoComplete="off" value={card.expiry} aria-invalid={!!errors.expiry} onChange={(e) => setCard({ ...card, expiry: e.target.value })} placeholder="12/28" />
            {errors.expiry && <p className="error" role="alert">{errors.expiry}</p>}</div>
          <div><label htmlFor="co-cvc">CVC *</label>
            <input id="co-cvc" inputMode="numeric" autoComplete="off" value={card.cvc} aria-invalid={!!errors.cvc} onChange={(e) => setCard({ ...card, cvc: e.target.value })} placeholder="123" />
            {errors.cvc && <p className="error" role="alert">{errors.cvc}</p>}</div>
        </div>
        <ul className="breakdown" aria-live="polite">
          <li><span>{plan.name} (one-time)</span><strong>{money(plan.price)}</strong></li>
          {care && <li><span>{care.name}</span><strong>{money(care.price)}/mo</strong></li>}
          {pilot && <li><span>Booking tool pilot</span><strong>$0 for 14 days, then $49/mo/location</strong></li>}
          <li><span>Due today (simulated)</span><strong>{money(dueToday)}</strong></li>
          <li><span>Ongoing after pilot</span><strong>{money(monthly)}/mo</strong></li>
        </ul>
        <button type="submit" className="btn primary big" disabled={busy} aria-busy={busy}>
          {busy ? 'Processing simulated payment…' : `Pay ${money(dueToday)} (simulated)`}
        </button>
        <p className="fine">Final quote confirmed in writing before any real work or payment. Builds start immediately once project and payment are approved and accepted.</p>
      </form>
    </main>
  );
}
