const test = require('node:test'), assert = require('node:assert');
const E = require('./core.js'), t0 = Date.parse('2027-01-01');
test('each day totals exactly the requested hours', () => {
  const s = E.parse('M,5,2027-01-10\nP,2,2027-01-05');
  E.plan(s, t0, 6).forEach((d) => assert.equal(d.alloc.reduce((a, b) => a + b.hours, 0), 6));
});
test('sooner and harder exam gets more time', () => {
  const d = E.plan(E.parse('Near,5,2027-01-03\nFar,1,2027-01-20'), t0, 6)[0].alloc;
  const h = (n) => (d.find((a) => a.name === n) || { hours: 0 }).hours;
  assert.ok(h('Near') > h('Far'));
});
test('bad input rejected', () => assert.throws(() => E.parse('x,9,2027-01-01')));
