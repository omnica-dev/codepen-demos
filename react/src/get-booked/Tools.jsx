import React, { useMemo, useState } from 'react';
import { CTA } from '../components/shared.jsx';
import {
  ContactFields, Field, SimulatedNote, SuccessCard, addRecord, emptyContact,
  money, useSimulatedSubmit, validateContact,
} from './lib.jsx';

/* ---------------- Trades ---------------- */
const TRADES = [
  { id: 'plumbing', name: 'Plumbing repair', base: 180, note: 'Leaks, fixtures, water heaters' },
  { id: 'electrical', name: 'Electrical work', base: 220, note: 'Panels, lighting, outlets' },
  { id: 'hvac', name: 'HVAC service', base: 160, note: 'Tune-ups, no-heat / no-cool calls' },
  { id: 'remodel', name: 'Bath / kitchen refresh', base: 2400, note: 'Scoped on site before work starts' },
  { id: 'handyman', name: 'Handyman half-day', base: 320, note: 'Punch lists, doors, drywall' },
];
const TRADE_EXTRAS = [
  { id: 'permit', name: 'Permit handling', price: 95 },
  { id: 'haul', name: 'Debris haul-away', price: 75 },
  { id: 'warranty', name: 'Extended workmanship warranty', price: 120 },
];

export function Trades() {
  const [service, setService] = useState(TRADES[0]);
  const [urgency, setUrgency] = useState('standard');
  const [extras, setExtras] = useState([]);
  const [form, setForm] = useState(emptyContact());
  const [details, setDetails] = useState('');
  const [errors, setErrors] = useState({});
  const [record, setRecord] = useState(null);
  const [busy, run] = useSimulatedSubmit();
  const estimate = useMemo(() => {
    const mult = urgency === 'emergency' ? 1.5 : urgency === 'soon' ? 1.15 : 1;
    const subtotal = service.base * mult + extras.reduce((s, e) => s + e.price, 0);
    return { low: subtotal, high: subtotal * 1.3 };
  }, [service, urgency, extras]);
  const toggle = (x) => setExtras((p) => (p.includes(x) ? p.filter((e) => e !== x) : [...p, x]));

  const submit = (e) => {
    e.preventDefault();
    const errs = validateContact(form);
    setErrors(errs);
    if (Object.keys(errs).length) return;
    run(() => setRecord(addRecord('Quote', `Trades estimate — ${service.name}`,
      `${service.name} (${urgency}) estimated ${money(estimate.low)}–${money(estimate.high)} example range for ${form.name.trim()}. Simulated send; final price confirmed on site.`,
      { service: service.id, urgency, extras: extras.map((x) => x.id), details: details.trim() })));
  };

  return (
    <main className="wrap">
      <p className="eyebrow">Omnica · Get Booked for trades (example business)</p>
      <h1>Booked jobs, <em>not phone tag.</em></h1>
      <p className="lede">This is the conversion page your trades business gets: services up front, an honest estimate range, and one booking path. Example services and prices — yours are configured with you.</p>
      <div className="grid" role="radiogroup" aria-label="Trade service">
        {TRADES.map((s) => (
          <button key={s.id} type="button" role="radio" aria-checked={service.id === s.id}
            className={service.id === s.id ? 'service selected' : 'service'} onClick={() => setService(s)}>
            <strong>{s.name}</strong><span>{s.note}</span><span>from {money(s.base)} example</span>
          </button>
        ))}
      </div>
      <form className="card" noValidate onSubmit={submit} aria-label="Trades estimate request">
        <h2>Your estimate</h2>
        <fieldset className="gb-fieldset"><legend>How soon?</legend>
          {[['standard', 'Standard scheduling'], ['soon', 'Within 48 hours (+15% example)'], ['emergency', 'Emergency / same day (+50% example)']].map(([v, label]) => (
            <label key={v} className="check"><input type="radio" name="urgency" checked={urgency === v} onChange={() => setUrgency(v)} /><span>{label}</span></label>
          ))}
        </fieldset>
        <fieldset className="gb-fieldset"><legend>Add-ons</legend>
          {TRADE_EXTRAS.map((x) => (
            <label key={x.id} className="check"><input type="checkbox" checked={extras.includes(x)} onChange={() => toggle(x)} />
              <span>{x.name} — {money(x.price)} example</span></label>
          ))}
        </fieldset>
        <p className="price" aria-live="polite">{money(estimate.low)}–{money(estimate.high)}</p>
        <p className="muted">Example range for {service.name.toLowerCase()}. Final price confirmed in writing before work starts — no surprises.</p>
        <Field id="tr-details" label="Job details (optional)" hint="What, where, and anything that affects access.">
          <textarea id="tr-details" rows="3" maxLength="500" value={details} onChange={(e) => setDetails(e.target.value)} />
        </Field>
        <ContactFields form={form} setForm={setForm} errors={errors} prefix="tr" />
        <button type="submit" className="btn primary big" disabled={busy} aria-busy={busy}>
          {busy ? 'Sending (simulated)…' : 'Request this job →'}
        </button>
        <SimulatedNote />
      </form>
      <SuccessCard record={record} heading="Job request saved." onReset={() => setRecord(null)} />
      <CTA title="Want a booked-jobs page like this? Bundle $449" subject="Omnica — trades Get Booked page" />
    </main>
  );
}

/* ---------------- Cleaning quote ---------------- */
const CLEAN_TYPES = [
  { id: 'standard', name: 'Standard clean', mult: 1 },
  { id: 'deep', name: 'Deep clean', mult: 1.6 },
  { id: 'move', name: 'Move in / out', mult: 1.9 },
];
const FREQUENCY = [
  { id: 'once', name: 'One-time', off: 0 },
  { id: 'monthly', name: 'Monthly (−10%)', off: 0.1 },
  { id: 'biweekly', name: 'Every 2 weeks (−15%)', off: 0.15 },
  { id: 'weekly', name: 'Weekly (−20%)', off: 0.2 },
];
const CLEAN_EXTRAS = [
  { id: 'fridge', name: 'Inside fridge', price: 35 },
  { id: 'oven', name: 'Inside oven', price: 35 },
  { id: 'windows', name: 'Interior windows', price: 45 },
  { id: 'laundry', name: 'Laundry wash & fold', price: 30 },
  { id: 'pets', name: 'Pet hair treatment', price: 25 },
];

export function Cleaning() {
  const [beds, setBeds] = useState(2);
  const [baths, setBaths] = useState(1);
  const [type, setType] = useState(CLEAN_TYPES[0]);
  const [freq, setFreq] = useState(FREQUENCY[0]);
  const [extras, setExtras] = useState([]);
  const [form, setForm] = useState(emptyContact());
  const [errors, setErrors] = useState({});
  const [record, setRecord] = useState(null);
  const [busy, run] = useSimulatedSubmit();
  const quote = useMemo(() => {
    const base = (95 + beds * 35 + baths * 40) * type.mult;
    const subtotal = base + extras.reduce((s, e) => s + e.price, 0);
    const total = subtotal * (1 - freq.off);
    return { low: total, high: total * 1.2, saved: subtotal - total };
  }, [beds, baths, type, freq, extras]);
  const toggle = (x) => setExtras((p) => (p.includes(x) ? p.filter((e) => e !== x) : [...p, x]));
  const stepper = (label, value, set, min, max) => (
    <div className="gb-stepper">
      <span id={`cl-${label}`}>{label}</span>
      <button type="button" className="btn ghost" aria-label={`Fewer ${label}`} disabled={value <= min} onClick={() => set(value - 1)}>−</button>
      <strong aria-live="polite">{value}</strong>
      <button type="button" className="btn ghost" aria-label={`More ${label}`} disabled={value >= max} onClick={() => set(value + 1)}>+</button>
    </div>
  );

  const submit = (e) => {
    e.preventDefault();
    const errs = validateContact(form);
    setErrors(errs);
    if (Object.keys(errs).length) return;
    run(() => setRecord(addRecord('Quote', `Cleaning quote — ${type.name}`,
      `${beds} bed / ${baths} bath ${type.name.toLowerCase()}, ${freq.name.toLowerCase()}: ${money(quote.low)}–${money(quote.high)} example range for ${form.name.trim()}. Simulated send.`,
      { beds, baths, type: type.id, freq: freq.id, extras: extras.map((x) => x.id) })));
  };

  return (
    <main className="wrap">
      <p className="eyebrow">Omnica · Get Booked for cleaning companies (example pricing)</p>
      <h1>Instant quote. <em>No surprises.</em></h1>
      <p className="lede">Answer four things and see an honest range — the exact widget your cleaning company gets, with your prices configured in.</p>
      <div className="grid2">
        <section className="card" aria-label="Quote options">
          {stepper('Bedrooms', beds, setBeds, 0, 8)}
          {stepper('Bathrooms', baths, setBaths, 1, 6)}
          <fieldset className="gb-fieldset"><legend>Clean type</legend>
            {CLEAN_TYPES.map((t) => (
              <label key={t.id} className="check"><input type="radio" name="ctype" checked={type.id === t.id} onChange={() => setType(t)} /><span>{t.name}</span></label>
            ))}
          </fieldset>
          <fieldset className="gb-fieldset"><legend>Frequency</legend>
            {FREQUENCY.map((f) => (
              <label key={f.id} className="check"><input type="radio" name="freq" checked={freq.id === f.id} onChange={() => setFreq(f)} /><span>{f.name}</span></label>
            ))}
          </fieldset>
          <fieldset className="gb-fieldset"><legend>Extras</legend>
            {CLEAN_EXTRAS.map((x) => (
              <label key={x.id} className="check"><input type="checkbox" checked={extras.includes(x)} onChange={() => toggle(x)} />
                <span>{x.name} — {money(x.price)} example</span></label>
            ))}
          </fieldset>
        </section>
        <aside className="card" aria-live="polite">
          <span className="badge">Your instant quote</span>
          <p className="price">{money(quote.low)}–{money(quote.high)}</p>
          <p className="muted">per visit, example pricing{quote.saved > 0 ? ` · frequency saves about ${money(quote.saved)}` : ''}. Final price confirmed before the first clean.</p>
          <form noValidate onSubmit={submit} aria-label="Book this cleaning quote">
            <ContactFields form={form} setForm={setForm} errors={errors} prefix="cl" />
            <button type="submit" className="btn primary big" disabled={busy} aria-busy={busy}>
              {busy ? 'Sending (simulated)…' : 'Book this clean →'}
            </button>
          </form>
          <SimulatedNote />
        </aside>
      </div>
      <SuccessCard record={record} heading="Cleaning quote saved." onReset={() => setRecord(null)}>
        <p><a className="btn ghost" href="#/booking">Pick a demo time slot →</a></p>
      </SuccessCard>
      <CTA title="Want instant quotes on your site? Bundle $449" subject="Omnica — cleaning quote widget" />
    </main>
  );
}

/* ---------------- Landing pages ---------------- */
const GOALS = [
  { id: 'bookings', name: 'Book appointments', cta: 'Book now' },
  { id: 'quotes', name: 'Get quote requests', cta: 'Get my quote' },
  { id: 'calls', name: 'Drive phone calls', cta: 'Call today' },
  { id: 'leads', name: 'Collect leads', cta: 'Send my details' },
];

export function Landing() {
  const [business, setBusiness] = useState('');
  const [offer, setOffer] = useState('');
  const [audience, setAudience] = useState('');
  const [goal, setGoal] = useState(GOALS[0]);
  const [variant, setVariant] = useState('A');
  const [form, setForm] = useState(emptyContact());
  const [errors, setErrors] = useState({});
  const [record, setRecord] = useState(null);
  const [busy, run] = useSimulatedSubmit();
  const biz = business.trim() || 'Your Business';
  const off = offer.trim() || 'your best offer';
  const aud = audience.trim() || 'local customers';
  const headlines = {
    A: `${biz}: ${off}, booked in under a minute.`,
    B: `${aud}, meet ${biz} — ${off} without the phone tag.`,
  };

  const submit = (e) => {
    e.preventDefault();
    const errs = validateContact(form);
    if (business.trim().length < 2) errs.business = 'Your business name helps us draft the page.';
    if (offer.trim().length < 4) errs.offer = 'Describe the offer in a few words (e.g. “same-week plumbing repairs”).';
    setErrors(errs);
    if (Object.keys(errs).length) return;
    run(() => setRecord(addRecord('Lead', `Landing page brief — ${biz}`,
      `$249 campaign landing page for ${biz}: goal “${goal.name}”, offer “${off}”, audience “${aud}”, preferred headline variant ${variant}. Simulated send.`,
      { business: biz, offer: off, audience: aud, goal: goal.id, variant })));
  };

  return (
    <main className="wrap">
      <p className="eyebrow">Omnica · Landing pages — $249, priced in the open</p>
      <h1>One page. One offer. <em>Booked.</em></h1>
      <p className="lede">A campaign landing page built to convert one offer — $249 standalone, $149 as a bundle add-on with a site build, fee credited toward a full site upgrade within 90 days. Draft yours below and preview both headline variants.</p>
      <div className="grid2">
        <form className="card" noValidate onSubmit={submit} aria-label="Landing page brief">
          <Field id="lp-business" label="Business name *" error={errors.business}>
            <input id="lp-business" value={business} aria-invalid={!!errors.business} onChange={(e) => setBusiness(e.target.value)} placeholder="e.g. Ellis Plumbing" />
          </Field>
          <Field id="lp-offer" label="Your offer *" error={errors.offer} hint="The one thing this page sells.">
            <input id="lp-offer" value={offer} aria-invalid={!!errors.offer} onChange={(e) => setOffer(e.target.value)} placeholder="e.g. same-week plumbing repairs" />
          </Field>
          <Field id="lp-audience" label="Who is it for?">
            <input id="lp-audience" value={audience} onChange={(e) => setAudience(e.target.value)} placeholder="e.g. homeowners in town" />
          </Field>
          <fieldset className="gb-fieldset"><legend>Page goal</legend>
            {GOALS.map((g) => (
              <label key={g.id} className="check"><input type="radio" name="goal" checked={goal.id === g.id} onChange={() => setGoal(g)} /><span>{g.name}</span></label>
            ))}
          </fieldset>
          <ContactFields form={form} setForm={setForm} errors={errors} prefix="lp" />
          <button type="submit" className="btn primary big" disabled={busy} aria-busy={busy}>
            {busy ? 'Sending (simulated)…' : 'Send my $249 landing page brief →'}
          </button>
          <SimulatedNote />
        </form>
        <section className="card" aria-label="Live landing page preview">
          <div className="nav" role="group" aria-label="Headline variant">
            <span className="badge">Live preview</span>
            {['A', 'B'].map((v) => (
              <button key={v} type="button" className={variant === v ? 'btn' : 'btn ghost'} aria-pressed={variant === v} onClick={() => setVariant(v)}>Variant {v}</button>
            ))}
          </div>
          <div className="gb-preview" aria-live="polite">
            <p className="eyebrow">{biz}</p>
            <h2>{headlines[variant]}</h2>
            <p>Clear pricing, no surprises. One clear next step for {aud}.</p>
            <p><span className="btn primary" aria-hidden="true">{goal.cta} →</span></p>
            <p className="fine">Preview only — your real page is designed, written and wired to booking/quote by Omnica.</p>
          </div>
          <ul className="gb-checklist">
            <li>✓ One offer, one call to action, mobile-first</li>
            <li>✓ Booking or instant-quote widget included in the bundle</li>
            <li>✓ A/B headline variants to test what converts</li>
            <li>✓ $249 flat, confirmed in writing before work starts</li>
          </ul>
        </section>
      </div>
      <SuccessCard record={record} heading="Landing page brief saved." onReset={() => setRecord(null)} />
      <CTA title="Start with the $249 landing page — upgrade credit within 90 days" subject="Omnica — $249 landing page" />
    </main>
  );
}
