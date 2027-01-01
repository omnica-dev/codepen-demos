import React, { useMemo, useState } from 'react';
import { CTA } from '../components/shared.jsx';
import { addRecord, updateRecord } from '../get-booked/lib.jsx';

const SERVICES = [
  { name: 'Signature Facial', mins: 60, price: 85 },
  { name: 'Deep Tissue Massage', mins: 90, price: 120 },
  { name: 'Express Refresh', mins: 30, price: 45 },
  { name: 'Full Reset Ritual', mins: 120, price: 165 },
];
const SLOT_TIMES = ['9:00 AM', '10:30 AM', '12:00 PM', '1:30 PM', '3:00 PM', '4:30 PM', '6:00 PM', '7:30 PM'];
const fmtDay = (d) => d.toLocaleDateString(undefined, { weekday: 'long', month: 'long', day: 'numeric' });
// Deterministic pseudo-availability, ported from static demo (~40% taken).
const isTaken = (date, slotIndex) => {
  const seed = date.getFullYear() * 372 + (date.getMonth() + 1) * 31 + date.getDate();
  return ((seed * 7 + slotIndex * 13) % 5) < 2;
};

export default function Booking() {
  const [step, setStep] = useState(1);
  const [service, setService] = useState(null);
  const [dayIndex, setDayIndex] = useState(null);
  const [time, setTime] = useState(null);
  const [form, setForm] = useState({ name: '', email: '', phone: '', notes: '' });
  const [errors, setErrors] = useState({});
  const [refCode, setRefCode] = useState('');
  const [recordId, setRecordId] = useState('');
  const [cancelled, setCancelled] = useState(false);
  const [remind, setRemind] = useState(true);
  const [busy, setBusy] = useState(false);

  const dates = useMemo(() => {
    const today = new Date(); today.setHours(0, 0, 0, 0);
    return Array.from({ length: 7 }, (_, i) => { const d = new Date(today); d.setDate(today.getDate() + i); return d; });
  }, []);
  const date = dayIndex === null ? null : dates[dayIndex];

  const slotTaken = (t, idx) => {
    if (isTaken(date, idx)) return true;
    if (dayIndex === 0) {
      const m = t.match(/(\d+):(\d+) (AM|PM)/);
      const hour = (Number(m[1]) % 12) + (m[3] === 'PM' ? 12 : 0);
      const slot = new Date(date); slot.setHours(hour, Number(m[2]), 0, 0);
      if (slot <= new Date()) return true;
    }
    return false;
  };

  const submit = (e) => {
    e.preventDefault();
    const errs = {};
    const name = form.name.trim(), email = form.email.trim(), phone = form.phone.trim();
    if (name.length < 2) errs.name = 'Please enter your name (at least 2 characters).';
    const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email);
    const digits = phone.replace(/\D/g, '');
    const phoneOk = digits.length >= 7 && digits.length <= 15;
    if (!email && !phone) errs.contact = 'Please add an email or a phone number so the (fictional) studio could reach you.';
    else if (email && !emailOk) errs.contact = 'That email does not look complete — check for an @ and a domain, or use a phone number instead.';
    else if (phone && !phoneOk) errs.contact = 'That phone number looks too short — please include the area code, or use an email instead.';
    setErrors(errs);
    if (Object.keys(errs).length) return;
    const raw = service.name + date.toDateString() + time + name + Date.now();
    let hash = 0;
    for (let i = 0; i < raw.length; i++) hash = ((hash << 5) - hash + raw.charCodeAt(i)) | 0;
    const chars = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789'; let code = '', n = Math.abs(hash);
    for (let j = 0; j < 6; j++) { code += chars[n % chars.length]; n = Math.floor(n / chars.length) + j * 7; }
    setBusy(true);
    window.setTimeout(() => {
      const rec = addRecord('Booking', `${service.name} — demo booking`,
        `${name} booked ${service.name} (${service.mins} min, $${service.price} example) on ${fmtDay(date)} at ${time}. Ref DEMO-${code}. Simulated booking; reminder opt-in: ${remind ? 'yes' : 'no'}.`,
        { service: service.name, date: date.toISOString(), time, contact: email || phone, remind });
      setRecordId(rec.id);
      setRefCode('DEMO-' + code);
      setCancelled(false);
      setBusy(false);
      setStep(4);
    }, 650);
  };

  const startOver = () => { setRecordId(''); setCancelled(false); setService(null); setDayIndex(null); setTime(null); setForm({ name: '', email: '', phone: '', notes: '' }); setErrors({}); setStep(1); };

  return (
    <main className="wrap">
      <p className="eyebrow">Omnica · Get Booked · Booking Flow (simulated)</p>
      <h1>Book in under a minute.<br /><span>No phone tag.</span></h1>
      <ol className="stepper" aria-label="Booking progress">
        {[1, 2, 3, 4].map((n) => (
          <li key={n} className={n === step ? 'is-current' : n < step ? 'is-done' : ''} aria-current={n === step ? 'step' : undefined}>
            <span className="dot">{n < step ? '✓' : n}</span>
          </li>
        ))}
      </ol>
      <div className="progress" role="progressbar" aria-label="Booking progress" aria-valuemin="1" aria-valuemax="4" aria-valuenow={step}>
        <div className="progress-fill" style={{ width: `${(step / 4) * 100}%` }} />
      </div>

      {step === 1 && (
        <section className="card" aria-labelledby="h1step">
          <h2 id="h1step">What would you like to book?</h2>
          <div className="grid" role="radiogroup" aria-label="Service">
            {SERVICES.map((s) => (
              <button key={s.name} type="button" role="radio" aria-checked={service?.name === s.name}
                className={service?.name === s.name ? 'service selected' : 'service'} onClick={() => { setService(s); setErrors({}); }}>
                <strong>{s.name}</strong><span>{s.mins} min · ${s.price} example</span>
              </button>
            ))}
          </div>
          {errors.step1 && <p className="error" role="alert">{errors.step1}</p>}
          <div className="nav"><span /><button type="button" className="btn primary" onClick={() => service ? setStep(2) : setErrors({ step1: 'Please choose a service first — tap one of the cards above.' })}>Choose a time →</button></div>
        </section>
      )}

      {step === 2 && (
        <section className="card" aria-labelledby="h2step">
          <h2 id="h2step">Pick a day &amp; time</h2>
          <div className="days" role="group" aria-label="Choose a day">
            {dates.map((d, idx) => (
              <button key={idx} type="button" className={dayIndex === idx ? 'day selected' : 'day'} aria-pressed={dayIndex === idx} aria-label={fmtDay(d)}
                onClick={() => { if (dayIndex !== idx) setTime(null); setDayIndex(idx); setErrors({}); }}>
                <span>{idx === 0 ? 'Today' : d.toLocaleDateString(undefined, { weekday: 'short' })}</span>
                <strong>{d.getDate()}</strong><span>{d.toLocaleDateString(undefined, { month: 'short' })}</span>
              </button>
            ))}
          </div>
          <h3>{date ? `Times for ${fmtDay(date)}` : 'Times — pick a day first'}</h3>
          {!date ? <p className="hint">Choose a day above and the available times will appear here.</p> : (
            <div className="slots" role="group" aria-label="Choose a time">
              {SLOT_TIMES.map((t, idx) => {
                const taken = slotTaken(t, idx);
                return (
                  <button key={t} type="button" disabled={taken} aria-pressed={!taken && time === t}
                    aria-label={taken ? `${t}, unavailable` : t}
                    className={time === t ? 'slot selected' : 'slot'}
                    onClick={() => { setTime(t); setErrors({}); }}>
                    {t}{taken && <span className="taken">Taken</span>}
                  </button>
                );
              })}
            </div>
          )}
          {errors.step2 && <p className="error" role="alert">{errors.step2}</p>}
          <div className="nav">
            <button type="button" className="btn ghost" onClick={() => setStep(1)}>← Back</button>
            <button type="button" className="btn primary" onClick={() => {
              if (dayIndex === null) setErrors({ step2: 'Please pick a day first.' });
              else if (!time) setErrors({ step2: `Please pick an available time for ${fmtDay(date)}.` });
              else setStep(3);
            }}>Your details →</button>
          </div>
        </section>
      )}

      {step === 3 && (
        <section className="card" aria-labelledby="h3step">
          <h2 id="h3step">Almost done — your details</h2>
          <p className="summary-mini" aria-live="polite">Booking <strong>{service.name}</strong> ({service.mins} min, ${service.price} example) on <strong>{fmtDay(date)}</strong> at <strong>{time}</strong>. Wrong? Use the Back button to change it.</p>
          <form noValidate onSubmit={submit}>
            <label htmlFor="fName">Your name *</label>
            <input id="fName" autoComplete="name" placeholder="e.g. Jordan Ellis" value={form.name} aria-invalid={!!errors.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })} />
            {errors.name && <p className="error" role="alert">{errors.name}</p>}
            <label htmlFor="fEmail">Email</label>
            <input id="fEmail" type="email" autoComplete="email" placeholder="you@example.com" value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })} />
            <label htmlFor="fPhone">or phone</label>
            <input id="fPhone" type="tel" autoComplete="tel" placeholder="(555) 010-2030" value={form.phone}
              onChange={(e) => setForm({ ...form, phone: e.target.value })} />
            {errors.contact && <p className="error" role="alert">{errors.contact}</p>}
            <label className="check"><input type="checkbox" checked={remind} onChange={(e) => setRemind(e.target.checked)} />
              <span>Send me a reminder <small>Simulated in this demo; live reminders use email/SMS with consent.</small></span></label>
            <label htmlFor="fNotes">Anything we should know? <span className="muted">(optional)</span></label>
            <textarea id="fNotes" rows="3" maxLength="300" placeholder="Allergies, pressure preference, parking questions…" value={form.notes}
              onChange={(e) => setForm({ ...form, notes: e.target.value })} />
            <p className="hint">{form.notes.length}/300 characters</p>
            <div className="nav">
              <button type="button" className="btn ghost" onClick={() => setStep(2)}>← Back</button>
              <button type="submit" className="btn primary" disabled={busy} aria-busy={busy}>{busy ? 'Confirming (simulated)…' : 'Confirm simulated booking ✓'}</button>
            </div>
          </form>
        </section>
      )}

      {step === 4 && (
        <section className="card" aria-labelledby="h4step">
          <h2 id="h4step">{cancelled ? 'Booking cancelled (demo).' : 'You are booked — in the demo, at least.'}</h2>
          <dl className="confirm-list">
            <div><dt>Service</dt><dd>{service.name}</dd></div>
            <div><dt>When</dt><dd>{fmtDay(date)} at {time}</dd></div>
            <div><dt>Duration</dt><dd>{service.mins} minutes</dd></div>
            <div><dt>Example price</dt><dd>${service.price} (example — pay at the studio in a real version)</dd></div>
            <div><dt>Name</dt><dd>{form.name.trim()}</dd></div>
            <div><dt>Contact</dt><dd>{form.email.trim() || form.phone.trim()}</dd></div>
            {form.email.trim() && form.phone.trim() && <div><dt>Also</dt><dd>{form.phone.trim()}</dd></div>}
            {form.notes.trim() && <div><dt>Notes</dt><dd>{form.notes.trim()}</dd></div>}
          </dl>
          <p>Demo reference code: <strong>{refCode}</strong></p>
          <p className="fine">Simulated booking — nothing was sent. It is saved in this browser under <a href="#/get-booked/activity">My Activity</a>; in a live version availability comes from the business’s actual schedule.</p>
          <div className="nav">
            <button type="button" className="btn ghost" onClick={() => setStep(1)}>Edit service</button>
            <button type="button" className="btn ghost" onClick={() => setStep(2)}>Edit date &amp; time</button>
            <button type="button" className="btn ghost" onClick={() => setStep(3)}>Edit details</button>
            {!cancelled && <button type="button" className="btn ghost" onClick={() => { if (recordId) updateRecord(recordId, { status: 'Cancelled' }); setCancelled(true); }}>Cancel booking</button>}
            <a className="btn ghost" href="#/get-booked/activity">My Activity</a>
            <button type="button" className="btn ghost" onClick={startOver}>↺ Start over</button>
          </div>
        </section>
      )}

      <section className="card"><h2>Booking/Quote Upgrade — $199, priced in the open.</h2>
        <p>Add booking like this to your site, or run it as a tool: 14-day pilot, then $49/mo per location.</p></section>
      <CTA title="Get booking like this: 14-day pilot, then $49/mo per location" subject="Omnica — booking for my business" />
    </main>
  );
}
