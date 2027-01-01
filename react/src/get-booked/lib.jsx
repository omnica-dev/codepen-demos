import React, { useEffect, useState } from 'react';
import { EMAIL, mailto } from '../components/shared.jsx';

export { EMAIL, mailto };
export { money, PLANS, CARE, emailOk, phoneOk, validateContact } from './logic.js';
import { money } from './logic.js';

/* ---- localStorage store (demo persistence; no backend yet) ---- */
const KEY = 'omnica.getbooked.v1';
const EVENT = 'omnica-getbooked-change';
export function loadRecords() {
  try {
    const raw = localStorage.getItem(KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch { return []; }
}
function saveRecords(records) {
  try { localStorage.setItem(KEY, JSON.stringify(records)); } catch { /* storage full/blocked: demo continues in-memory */ }
  window.dispatchEvent(new Event(EVENT));
}
export function refCode(prefix) {
  const chars = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789';
  let code = '';
  const buf = new Uint32Array(6);
  (window.crypto || {}).getRandomValues ? window.crypto.getRandomValues(buf) : buf.forEach((_, i) => { buf[i] = Math.floor(Math.random() * 1e9); });
  buf.forEach((n) => { code += chars[n % chars.length]; });
  return `${prefix}-${code}`;
}
export function addRecord(type, title, summary, data = {}) {
  const record = { id: refCode(type.slice(0, 3).toUpperCase()), type, title, summary, data, status: 'New', createdAt: new Date().toISOString() };
  saveRecords([record, ...loadRecords()]);
  return record;
}
export function updateRecord(id, patch) { saveRecords(loadRecords().map((r) => (r.id === id ? { ...r, ...patch } : r))); }
export function deleteRecord(id) { saveRecords(loadRecords().filter((r) => r.id !== id)); }
export function clearRecords() { saveRecords([]); }
export function useRecords() {
  const [records, setRecords] = useState(loadRecords);
  useEffect(() => {
    const sync = () => setRecords(loadRecords());
    window.addEventListener(EVENT, sync);
    window.addEventListener('storage', sync);
    return () => { window.removeEventListener(EVENT, sync); window.removeEventListener('storage', sync); };
  }, []);
  return records;
}

/* ---- shared UI ---- */
export function Field({ id, label, error, hint, children }) {
  return (
    <div className="gb-field">
      <label htmlFor={id}>{label}</label>
      {children}
      {hint && !error && <p className="hint" id={`${id}-hint`}>{hint}</p>}
      {error && <p className="error" role="alert">{error}</p>}
    </div>
  );
}

export function ContactFields({ form, setForm, errors, prefix }) {
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.type === 'checkbox' ? e.target.checked : e.target.value });
  return (
    <>
      <Field id={`${prefix}-name`} label="Your name *" error={errors.name}>
        <input id={`${prefix}-name`} autoComplete="name" value={form.name} aria-invalid={!!errors.name} onChange={set('name')} placeholder="e.g. Jordan Ellis" />
      </Field>
      <div className="grid2">
        <Field id={`${prefix}-email`} label="Email" error={errors.contact && form.email ? errors.contact : undefined}>
          <input id={`${prefix}-email`} type="email" autoComplete="email" value={form.email} onChange={set('email')} placeholder="you@example.com" />
        </Field>
        <Field id={`${prefix}-phone`} label="or phone">
          <input id={`${prefix}-phone`} type="tel" autoComplete="tel" value={form.phone} onChange={set('phone')} placeholder="(555) 010-2030" />
        </Field>
      </div>
      {errors.contact && !form.email && <p className="error" role="alert">{errors.contact}</p>}
      <label className="check">
        <input type="checkbox" checked={!!form.consent} onChange={set('consent')} />
        <span>Contact me about this request. <small>Demo only: nothing is sent anywhere; your entry is saved in this browser.</small></span>
      </label>
      {errors.consent && <p className="error" role="alert">{errors.consent}</p>}
    </>
  );
}
export const emptyContact = () => ({ name: '', email: '', phone: '', consent: false });

export function SimulatedNote({ children }) {
  return <p className="gb-sim" role="note"><strong>Simulated:</strong> {children || 'sending and payments are simulated in this demo. Nothing leaves your browser; entries are saved locally so you can review them under My Activity.'}</p>;
}

export function SuccessCard({ record, heading, children, onReset }) {
  if (!record) return null;
  return (
    <section className="card gb-success" aria-live="polite">
      <span className="badge">Saved locally · simulated send</span>
      <h2>{heading}</h2>
      <p>{record.summary}</p>
      <p>Reference: <strong>{record.id}</strong> · Status: {record.status}</p>
      {children}
      <div className="nav">
        <a className="btn" href="#/get-booked/activity">View in My Activity →</a>
        <a className="btn ghost" href={mailto(`Omnica Get Booked — ${record.title} (${record.id})`, `Hi Omnica,\n\n${record.summary}\nReference: ${record.id}\n\nMy business:\nBest contact:\n`)}>Email this to Omnica</a>
        {onReset && <button type="button" className="btn ghost" onClick={onReset}>Start another</button>}
      </div>
      <SimulatedNote />
    </section>
  );
}

export function useSimulatedSubmit() {
  const [busy, setBusy] = useState(false);
  const run = (fn) => { setBusy(true); window.setTimeout(() => { fn(); setBusy(false); }, 650); };
  return [busy, run];
}

export function PricingCards({ onChoose }) {
  return (
    <div className="grid" role="list" aria-label="Get Booked pricing">
      {PLANS.map((p) => (
        <article key={p.id} className={p.featured ? 'card gb-plan featured' : 'card gb-plan'} role="listitem">
          {p.featured && <span className="badge">Bundle</span>}
          <h3>{p.name}</h3>
          <p className="price">{money(p.price)}</p>
          <p className="muted">{p.unit} · clear price, confirmed in writing before work starts</p>
          <p>{p.blurb}</p>
          {onChoose
            ? <button type="button" className="btn primary" onClick={() => onChoose(p)}>Start with {p.name}</button>
            : <a className="btn primary" href="#/get-booked/checkout">Start with {p.name}</a>}
        </article>
      ))}
      <article className="card gb-plan" role="listitem">
        <span className="badge">Recurring</span>
        <h3>Booking tool + Care plans</h3>
        <p className="price">$49<span className="gb-per">/mo</span></p>
        <p className="muted">Booking tool: 14-day pilot, then $49/mo per location.</p>
        <p>Care plans keep it running: Essential $49/mo · Growth $79/mo · Partner $99/mo.</p>
        <a className="btn" href="#/pricing">Build my price →</a>
      </article>
    </div>
  );
}
