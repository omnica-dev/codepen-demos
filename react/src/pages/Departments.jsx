import React from 'react';
import { DEPARTMENTS } from '../data/departments.js';
import { CTA, DepartmentCard, mailto } from '../components/shared.jsx';

export function DepartmentsHub() {
  return (
    <main className="wrap">
      <p className="eyebrow">Tune in · 88–108 MHz</p>
      <h1>Seven departments. One company that builds it all.</h1>
      <p className="lede">Every station on the ASR-FM dial is a real Omnica department. Pick one below — or <a href="#/radio">tune the radio</a> and let the static decide. Catalog today: <strong>44 built offerings · 29 on the roadmap</strong>, labeled honestly on every page.</p>
      <div className="grid">
        {DEPARTMENTS.map((d) => <DepartmentCard key={d.slug} dept={d} />)}
      </div>
      <CTA title="Work with Omnica — start with a $249 landing page" subject="Omnica — department inquiry" />
    </main>
  );
}

export function DepartmentPage({ slug }) {
  const dept = DEPARTMENTS.find((d) => d.slug === slug);
  if (!dept) return <main className="wrap"><h1>Station not found</h1><p><a href="#/departments">All departments →</a></p></main>;
  return (
    <main className="wrap">
      <p className="eyebrow">{dept.freq.toFixed(1)} FM · {dept.category}</p>
      <h1>{dept.icon} {dept.name}</h1>
      <p className="lede">{dept.mission}</p>
      <p>Part of Omnica — omni, we can build anything. Departments interoperate: an {dept.name} tool can plug into booking, tracking, security and AI from its sister departments instead of living alone. Catalog: 44 built · 29 roadmap company-wide; this page labels every item honestly.</p>
      <h2>Built in {dept.name} ({dept.built.length})</h2>
      <div className="grid">
        {dept.built.map((p) => (
          <article key={p.name} className="card"><span className="badge">{p.status}</span><h3>{p.name}</h3><p>{p.desc}</p></article>
        ))}
      </div>
      <h2>Try a live demo</h2>
      <ul>
        <li><a href="#/radio">📻 Radio {dept.freq.toFixed(1)} FM →</a></li>
        <li><a href="#/booking">Booking Flow →</a></li>
        <li><a href="#/pricing">Pricing Estimator →</a></li>
      </ul>
      <p className="fine">Demo data is simulated in your browser; nothing is sent or stored.</p>
      {dept.roadmap.length > 0 && (
        <>
          <h2>Roadmap ({dept.roadmap.length})</h2>
          <div className="grid">
            {dept.roadmap.map((p) => (
              <article key={p.name} className="card"><span className="badge road">Roadmap — not yet built</span><h3>{p.name}</h3><p>{p.desc}</p></article>
            ))}
          </div>
        </>
      )}
      <section className="convert">
        <h2>Work with {dept.name}</h2>
        <p>Clear pricing, no surprises: landing page <strong>$249</strong> · starter site <strong>$499</strong> · business site <strong>$749</strong> · tools: 14-day pilot, then <strong>$49/mo per location</strong>. Once your project and payment are approved and accepted, your build starts immediately.</p>
        <p><strong>One next step:</strong> email us your {dept.name} problem and we reply with a clear written quote.</p>
        <a className="btn big" href={mailto(`Omnica — ${dept.name} inquiry (found you at ${dept.freq.toFixed(1)} FM)`)}>Talk to {dept.name} →</a>{' '}
        <a className="btn" href="#/pricing">Pricing estimator</a>
        <p className="fine">Don’t see what you need? Ask us. Compliance wording stays honest: compliance-ready/aligned, no certification claimed unless earned.</p>
      </section>
      <nav aria-label="Other departments"><h2>Other stations</h2>
        <p>{DEPARTMENTS.filter((d) => d.slug !== slug).map((d, i, arr) => (
          <span key={d.slug}><a href={`#/departments/${d.slug}`}>{d.name}</a>{i < arr.length - 1 ? ' · ' : ''}</span>
        ))}</p>
      </nav>
      <p className="fine"><a href="#/radio">Back to the radio</a> · <a href="#/departments">Department index</a> · <a href="https://omnica-site.vercel.app">Main Omnica site (placeholder URL until confirmed)</a></p>
    </main>
  );
}
