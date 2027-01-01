import React from 'react';

export const EMAIL = 'asearerdev@gmail.com';
export const mailto = (subject, body = '') =>
  `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}${body ? `&body=${encodeURIComponent(body)}` : ''}`;

export function Brand() {
  return (
    <div className="brand-strip">
      <svg viewBox="0 0 100 100" aria-hidden="true" className="brand-mark">
        <rect width="100" height="100" rx="22" fill="#F7F0DD" />
        <circle cx="50" cy="50" r="33" fill="none" stroke="#0E4D2E" strokeWidth="4.3" />
        <text x="50" y="62.5" textAnchor="middle" fontFamily="Georgia,serif" fontSize="37" fontWeight="700" fill="#0E4D2E">O</text>
        <circle cx="50" cy="17" r="5.6" fill="#E39A2D" /><circle cx="21.4" cy="66.5" r="5.6" fill="#E39A2D" /><circle cx="78.6" cy="66.5" r="5.6" fill="#E39A2D" />
      </svg>
      <span><strong>Omnica</strong> by Alonza Searer — omni, we can build anything · <a href={`mailto:${EMAIL}`}>{EMAIL}</a></span>
    </div>
  );
}

export function DemoNav({ route }) {
  const links = [['/', 'All demos'], ['/get-booked', 'Get Booked'], ['/booking', 'Booking Flow'], ['/get-booked/trades', 'Trades'], ['/get-booked/cleaning', 'Cleaning Quote'], ['/get-booked/landing', 'Landing Pages'], ['/pricing', 'Pricing'], ['/get-booked/activity', 'My Activity'], ['/radio', 'Radio Universe'], ['/departments', 'Departments']];
  return (
    <nav className="demo-nav" aria-label="Omnica live demos">
      {links.map(([href, label]) => (
        <a key={href} href={`#${href}`} aria-current={route === href ? 'page' : undefined} className={route === href ? 'active' : ''}>{label}</a>
      ))}
    </nav>
  );
}

export function CTA({ title, subject }) {
  return (
    <section className="convert" aria-label="Start with Omnica">
      <h2>{title}</h2>
      <p>Clear pricing, no surprises: landing page $249 · starter site $499 · business site $749 · tools 14-day pilot, then $49/mo per location. Once your project and payment are approved and accepted, your build starts immediately.</p>
      <p><strong>One next step:</strong> email us what you need and we reply with a clear, written quote.</p>
      <a className="btn big" href={mailto(subject, 'Hi Omnica,\n\nI tried the demo and want this for my business.\n\nMy business: \nWhat I need: \nBest contact: \n')}>Email {EMAIL} →</a>
      <p className="fine">Don’t see what you need? Ask us! Menus aren’t the limit.</p>
    </section>
  );
}

export function DepartmentCard({ dept }) {
  return (
    <a className="card dept-card" href={`#/departments/${dept.slug}`}>
      <span className="badge">{dept.freq.toFixed(1)} FM</span>
      <h3>{dept.icon} {dept.name}</h3>
      <p className="muted">{dept.category}</p>
      <p>{dept.mission}</p>
      <p><strong>{dept.built.length} built · {dept.roadmap.length} roadmap →</strong></p>
    </a>
  );
}
