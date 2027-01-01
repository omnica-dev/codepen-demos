import test from 'node:test';
import assert from 'node:assert/strict';
import { PLANS, CARE, money, emailOk, phoneOk, validateContact } from '../src/get-booked/logic.js';

test('published pricing is exact', () => {
  assert.deepEqual(PLANS.map((p) => [p.id, p.price]),
    [['landing', 249], ['get-booked', 449], ['starter', 499], ['business', 749]]);
  assert.deepEqual(CARE.map((c) => c.price), [49, 79, 99]);
  assert.equal(money(1249.4), '$1,249');
});
test('contact validation', () => {
  assert.equal(emailOk('a@b.co'), true); assert.equal(emailOk('nope'), false);
  assert.equal(phoneOk('(555) 010-2030'), true); assert.equal(phoneOk('123'), false);
  assert.ok(validateContact({ name: 'J', email: '', phone: '', consent: false }).name);
  assert.ok(validateContact({ name: 'Jordan', email: '', phone: '', consent: true }).contact);
  assert.deepEqual(validateContact({ name: 'Jordan', email: 'j@example.com', phone: '', consent: true }), {});
});
