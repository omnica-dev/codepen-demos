import React, { useEffect, useState } from 'react';
import { Brand, DemoNav, DepartmentCard, CTA } from './components/shared.jsx';
import { DEPARTMENTS } from './data/departments.js';
import Radio from './pages/Radio.jsx';
import Explorer from './pages/Explorer.jsx';
import Booking from './pages/Booking.jsx';
import Pricing from './pages/Pricing.jsx';
import { DepartmentsHub, DepartmentPage } from './pages/Departments.jsx';
import ComponentGallery from './pages/ComponentGallery.jsx';
import { GetBookedHub, Activity, Checkout } from './get-booked/Hub.jsx';
import { Trades, Cleaning, Landing } from './get-booked/Tools.jsx';

// Hash routing: works on Vercel static hosting with no rewrites.
// Routes: #/  #/radio  #/departments-explorer  #/booking  #/pricing
//         #/departments  #/departments/<slug>
function useHashRoute() {
  const [route, setRoute] = useState(() => window.location.hash.replace(/^#/, '') || '/');
  useEffect(() => {
    const onChange = () => { setRoute(window.location.hash.replace(/^#/, '') || '/'); window.scrollTo(0, 0); };
    window.addEventListener('hashchange', onChange);
    return () => window.removeEventListener('hashchange', onChange);
  }, []);
  return route;
}

function Home() {
  return (
    <main className="wrap">
      <p className="eyebrow">Omnica · Live demos · 44 built · 29 roadmap</p>
      <h1>Omnica Live Demos</h1>
      <p className="lede">Top performers first — tune the radio, explore the departments, book in under a minute, build your price. Clear pricing, no surprises.</p>
      <div className="grid">
        <a className="card dept-card" href="#/radio"><span className="badge">Top performer</span><h3>📻 Radio Universe</h3><p>Tune the ASR-FM dial and find Omnica’s seven departments.</p></a>
        <a className="card dept-card" href="#/departments-explorer"><span className="badge">Top performer</span><h3>◎ Seven Departments</h3><p>One company, seven departments — explore the orbit.</p></a>
        <a className="card dept-card" href="#/get-booked"><span className="badge">Bundle · $449</span><h3>Get Booked Bundle</h3><p>Landing page + instant quote + booking flow as one conversion path. Trades, cleaning and landing tools inside.</p></a>
        <a className="card dept-card" href="#/booking"><span className="badge">Top performer</span><h3>🗓 Booking Flow</h3><p>Book in under a minute. No phone tag. (Simulated demo.)</p></a>
        <a className="card dept-card" href="#/pricing"><span className="badge">Top performer</span><h3>🧾 Pricing Estimator</h3><p>Build your price live: $249 / $499 / $749, tools $49/mo after pilot.</p></a>
      </div>
      <h2>Departments</h2>
      <div className="grid">{DEPARTMENTS.map((d) => <DepartmentCard key={d.slug} dept={d} />)}</div>
      <CTA title="Start with a $249 landing page" subject="Omnica — start my build" />
    </main>
  );
}

export default function App() {
  const route = useHashRoute();
  let page;
  if (route === '/' || route === '') page = <Home />;
  else if (route === '/radio') page = <Radio />;
  else if (route === '/departments-explorer') page = <Explorer />;
  else if (route === '/booking') page = <Booking />;
  else if (route === '/get-booked') page = <GetBookedHub />;
  else if (route === '/get-booked/trades') page = <Trades />;
  else if (route === '/get-booked/cleaning') page = <Cleaning />;
  else if (route === '/get-booked/landing') page = <Landing />;
  else if (route === '/get-booked/activity') page = <Activity />;
  else if (route === '/get-booked/checkout') page = <Checkout />;
  else if (route === '/pricing') page = <Pricing />;
  else if (route === '/components') page = <ComponentGallery />;
  else if (route === '/departments') page = <DepartmentsHub />;
  else if (route.startsWith('/departments/')) page = <DepartmentPage slug={route.split('/')[2]} />;
  else page = <main className="wrap"><h1>Not found</h1><p><a href="#/">All demos →</a></p></main>;
  return (
    <>
      <Brand />
      <DemoNav route={route} />
      {page}
      <footer className="wrap fine">Omnica by Alonza Searer — omni, we can build anything · <a href="mailto:asearerdev@gmail.com">asearerdev@gmail.com</a> · Demo data is labeled; sending/payments simulated. No customers or testimonials are claimed.</footer>
    </>
  );
}
