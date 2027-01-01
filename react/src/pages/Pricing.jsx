import React, { useMemo, useState } from 'react';
import { CTA, mailto } from '../components/shared.jsx';
import { addRecord } from '../get-booked/lib.jsx';

const BASES = [
  { name: 'Campaign Landing Page', value: 249, label: 'Campaign Landing Page — $249', small: 'One focused page built to convert. $149 as a bundle add-on with a site build.' },
  { name: 'Starter Site', value: 499, label: 'Starter Site — $499', small: 'For getting found and getting calls.' },
  { name: 'Business Site', value: 749, label: 'Business Site — $749', small: 'More pages, more proof, more ways to book.' },
  { name: 'Tool / App (from)', value: 999, label: 'Tool / App — $999+', small: 'Scoped in writing before work starts. Final price depends on scope.' },
];
const CARES = [
  { name: 'No care plan', value: 0, label: 'None for now' },
  { name: 'Care Essential', value: 49, label: 'Essential — $49/mo' },
  { name: 'Care Growth', value: 79, label: 'Growth — $79/mo' },
  { name: 'Care Partner', value: 99, label: 'Partner — $99/mo' },
];
const EXTRAS = [
  { group: '3 · Growth extras', name: 'Conversion Audit', value: 99, label: 'Conversion Audit — $99' },
  { group: '3 · Growth extras', name: 'Booking/Quote Upgrade', value: 199, label: 'Booking/Quote Upgrade — $199' },
  { group: '3 · Growth extras', name: 'Lead Magnet Funnel', value: 349, label: 'Lead Magnet Funnel — $349' },
  { group: '4 · Popular add-ons', name: 'E-commerce store add-on (with a site build)', value: 399, label: 'E-commerce store add-on — $399', small: 'Added to a site build — sell online without a separate storefront project.' },
  { group: '4 · Popular add-ons', name: 'Logo & brand starter', value: 199, label: 'Logo & brand starter — $199' },
  { group: '4 · Popular add-ons', name: 'Google Business Profile', value: 99, label: 'Google Business Profile — $99' },
  { group: '4 · Popular add-ons', name: 'Analytics + Search Console', value: 79, label: 'Analytics + Search Console — $79' },
];
const money = (n) => '$' + n.toLocaleString();

export default function Pricing() {
  const [base, setBase] = useState(BASES[0]);
  const [care, setCare] = useState(CARES[0]);
  const [extras, setExtras] = useState([]);
  const toggle = (x) => setExtras((prev) => prev.includes(x) ? prev.filter((e) => e !== x) : [...prev, x]);

  const { once, monthly, lines } = useMemo(() => {
    const lines = [[base.name, base.value]];
    let once = base.value;
    for (const e of extras) { once += e.value; lines.push([e.name, e.value]); }
    if (care.value) lines.push([`${care.name} (monthly)`, care.value]);
    return { once, monthly: care.value, lines };
  }, [base, care, extras]);

  const body = 'Hi Omnica,\n\nI built this package in your pricing estimator:\n' +
    lines.map(([k, v]) => `- ${k}: ${money(v)}`).join('\n') +
    `\n\nOne-time: ${money(once)}  Monthly: ${money(monthly)}/mo\n\nMy business / idea:\n`;

  return (
    <main className="wrap">
      <p className="eyebrow">Omnica · Pricing in the open</p>
      <h1>No surprises.<br />Build your price.</h1>
      <p className="lede">Customers hate surprises — so here is ours, itemized, before you contact us. Pick what you need and watch the total.</p>
      <div className="grid2">
        <section className="card" aria-label="Choose your build">
          <h2>1 · Your build</h2>
          {BASES.map((b) => (
            <label key={b.name} className="check"><input type="radio" name="base" checked={base === b} onChange={() => setBase(b)} />
              <span>{b.label}{b.small && <small>{b.small}</small>}</span></label>
          ))}
          <h2>2 · Care plan <span className="muted">(optional)</span></h2>
          {CARES.map((c) => (
            <label key={c.name} className="check"><input type="radio" name="care" checked={care === c} onChange={() => setCare(c)} /><span>{c.label}</span></label>
          ))}
          {['3 · Growth extras', '4 · Popular add-ons'].map((group) => (
            <React.Fragment key={group}>
              <h2>{group}</h2>
              {EXTRAS.filter((e) => e.group === group).map((e) => (
                <label key={e.name} className="check"><input type="checkbox" checked={extras.includes(e)} onChange={() => toggle(e)} />
                  <span>{e.label}{e.small && <small>{e.small}</small>}</span></label>
              ))}
            </React.Fragment>
          ))}
        </section>
        <aside className="card" aria-live="polite">
          <span className="badge">Your itemized price</span>
          <p className="price">{money(once)}{base.name.includes('Tool') ? '+' : ''}</p>
          <p className="muted">one-time · <strong>{money(monthly)}/mo</strong> ongoing</p>
          <ul className="breakdown">{lines.map(([k, v]) => <li key={k}><span>{k}</span><strong>{money(v)}</strong></li>)}</ul>
          <p className="muted">Tools: 14-day pilot, then $49/mo/location. Landing-page fee credited toward a full site upgrade within 90 days.</p>
          <p className="muted">Save with a bundle: <strong>Sell Online $549</strong> · <strong>Get Booked $449</strong> · <strong>Launch Complete $749</strong> — mention a bundle in your email and we’ll confirm the bundle price in writing before work starts.</p>
          <a className="btn big" href="#/get-booked/checkout" onClick={() => addRecord('Lead', `Pricing estimate — ${base.name}`, `Estimator: ${lines.map(([k, v]) => `${k} $${v}`).join(', ')}. One-time $${once}, monthly $${monthly}/mo. Simulated lead saved locally.`, { base: base.name, once, monthly })}>Start this build (simulated checkout) →</a>
          <p><a href={mailto(`My Omnica build: ${base.name}`, body)}>Or email this exact package to asearerdev@gmail.com</a></p>
          <p className="muted">Once your project and payment are approved and accepted, your build starts immediately.</p>
          <p className="muted">Opens your email with this exact package prefilled. Nothing is sent until you hit send.</p>
        </aside>
      </div>
      <CTA title="Like your number? Lock it in — builds start immediately once approved" subject="Omnica — lock in my estimator price" />
      <p className="fine">Estimate only: final quote confirmed in writing before any work or payment; tool/app builds are scoped from $999.</p>
    </main>
  );
}
