'use strict';
const day = (ms) => new Date(ms).toISOString().slice(0, 10);
const today = Date.parse(day(Date.now()));
const fmt = (n) => new Date(today + n * ExamPlan.DAY).toISOString().slice(0, 10);
$('#in').value = `Maths, 5, ${fmt(14)}\nPhysics, 4, ${fmt(10)}\nProgramming, 3, ${fmt(18)}`;
function run() {
  const out = $('#out'); out.replaceChildren();
  try {
    const days = ExamPlan.plan(ExamPlan.parse($('#in').value), today, +$('#h').value);
    if (!days.length) return void out.append(el('p', {}, 'All exam dates are in the past.'));
    out.append(el('table', {}, el('tr', {}, el('th', {}, 'Date'), el('th', {}, 'Plan')),
      ...days.map((d) => el('tr', {}, el('td', {}, day(d.date)), el('td', {}, d.alloc.map((a) => `${a.name} ${a.hours}h`).join(', '))))));
  } catch (e) { out.append(el('p', { className: 'err' }, e.message)); }
}
$('#in').addEventListener('input', run); $('#h').addEventListener('input', run); run();
