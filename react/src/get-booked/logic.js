// Pure Get Booked logic (unit-tested in tests/).
export const money = (n) => '$' + Math.round(n).toLocaleString();
export const PLANS = [
  { id: 'landing', name: 'Campaign Landing Page', price: 249, unit: 'one-time', blurb: 'One focused page built to convert one offer. $149 as a bundle add-on with a site build.' },
  { id: 'get-booked', name: 'Get Booked Bundle', price: 449, unit: 'one-time', blurb: 'Landing page + booking flow + instant quote, wired as one conversion path.', featured: true },
  { id: 'starter', name: 'Starter Site', price: 499, unit: 'one-time', blurb: 'For getting found and getting calls.' },
  { id: 'business', name: 'Business Site', price: 749, unit: 'one-time', blurb: 'More pages, more proof, more ways to book.' },
];
export const CARE = [
  { id: 'essential', name: 'Care Essential', price: 49 },
  { id: 'growth', name: 'Care Growth', price: 79 },
  { id: 'partner', name: 'Care Partner', price: 99 },
];


export const emailOk = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(String(v || '').trim());
export const phoneOk = (v) => { const d = String(v || '').replace(/\D/g, ''); return d.length >= 7 && d.length <= 15; };
export function validateContact(form) {
  const errs = {};
  if ((form.name || '').trim().length < 2) errs.name = 'Please enter your name (at least 2 characters).';
  const email = (form.email || '').trim(); const phone = (form.phone || '').trim();
  if (!email && !phone) errs.contact = 'Add an email or a phone number so we can reply.';
  else if (email && !emailOk(email)) errs.contact = 'That email does not look complete — check for an @ and a domain.';
  else if (phone && !phoneOk(phone)) errs.contact = 'That phone number looks too short — include the area code.';
  if (form.consent === false) errs.consent = 'Please tick the consent box so we may contact you about this request.';
  return errs;
}

