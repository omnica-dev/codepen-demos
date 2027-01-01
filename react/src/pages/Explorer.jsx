import React, { useEffect, useState } from 'react';
import { DEPARTMENTS } from '../data/departments.js';
import { CTA, mailto } from '../components/shared.jsx';

const NOTES = {
  omnimed: 'Compliance-ready by design — honest wording, no certification claims we have not earned.',
  omnimanu: 'Built for shops that would rather be making than admin-ing.',
  omnitrack: 'The department that chases the paperwork so you do not have to.',
  omnisafe: 'Authorized-scope only. We help you defend what is yours.',
  omniai: 'AI drafts, humans approve. Nothing sends itself.',
  omniflow: 'If it is copy-paste work, it probably belongs here.',
  rnd: 'Join the pilot waitlist and help shape what ships next.',
};

export default function Explorer() {
  const [idx, setIdx] = useState(0);
  const dept = DEPARTMENTS[idx];
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'ArrowRight') setIdx((i) => (i + 1) % DEPARTMENTS.length);
      if (e.key === 'ArrowLeft') setIdx((i) => (i + DEPARTMENTS.length - 1) % DEPARTMENTS.length);
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, []);
  return (
    <main className="wrap">
      <p className="eyebrow">Omnica · 44 built · 29 roadmap</p>
      <h1>One company.<br />Seven departments.</h1>
      <p className="lede">Omni — we can build anything. Explore the orbit: click a department, or use ← → arrow keys.</p>
      <div className="grid2">
        <section className="card" aria-label="Department orbit">
          <div className="orbit">
            <div className="core">OMNICA<span>we can build anything</span></div>
            {DEPARTMENTS.map((d, i) => {
              const a = (i / DEPARTMENTS.length) * Math.PI * 2 - Math.PI / 2;
              return (
                <button key={d.slug} type="button" aria-label={`Explore ${d.name}`}
                  className={i === idx ? 'node active' : 'node'}
                  style={{ left: `${50 + 42 * Math.cos(a)}%`, top: `${50 + 42 * Math.sin(a)}%` }}
                  onClick={() => setIdx(i)}>{d.name}</button>
              );
            })}
          </div>
          <p className="muted center">Tip: Tab to a department, Enter to open it.</p>
        </section>
        <aside className="card" aria-live="polite">
          <span className="badge">{dept.freq.toFixed(1)} FM · Department</span>
          <h2>{dept.name}</h2>
          <p className="lede">{dept.mission}</p>
          <h3>What we build here</h3>
          <ul>{dept.examples.map((e) => <li key={e}>{e}</li>)}</ul>
          <p className="muted">{NOTES[dept.slug]}</p>
          <p><a className="btn big" href={`#/departments/${dept.slug}`}>Visit {dept.name} — products, demos &amp; pricing →</a></p>
          <p><a className="btn" href={mailto(dept.name === 'R&D' ? 'R&D pilot waitlist' : `Omnica — ${dept.name} inquiry`)}>
            {dept.name === 'R&D' ? 'Join the R&D pilot waitlist →' : `Talk to ${dept.name} →`}</a></p>
          <p className="muted">Once your project and payment are approved and accepted, your build starts immediately.</p>
        </aside>
      </div>
      <CTA title="Start with a $249 landing page or a $499 starter site" subject="Omnica — start my build" />
      <p className="fine">Interactive demo: department details are illustrative; pricing shown is Omnica’s published pricing.</p>
    </main>
  );
}
