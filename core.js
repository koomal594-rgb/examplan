'use strict';
(function (g) {
  const DAY = 864e5;
  function parse(text) {
    return text.split('\n').map((l) => l.trim()).filter(Boolean).map((l, i) => {
      const [name, d, date] = l.split(',').map((s) => s.trim());
      const exam = Date.parse(date), difficulty = Number(d);
      if (!name || !(difficulty >= 1 && difficulty <= 5) || Number.isNaN(exam)) throw new Error(`Line ${i + 1}: use "name, 1-5, YYYY-MM-DD"`);
      return { name, difficulty, exam };
    });
  }
  /**
   * Each day, hours are shared among subjects whose exam is still ahead, in proportion to
   * weight = difficulty / daysLeft (harder and sooner => more time). Half-hour slots are
   * assigned by the largest-remainder method, so a day always totals exactly `hoursPerDay`.
   */
  function plan(subjects, today, hoursPerDay) {
    const days = [], last = Math.max(...subjects.map((s) => s.exam)), slots = Math.round(hoursPerDay * 2);
    for (let t = today; t < last; t += DAY) {
      const act = subjects.filter((s) => s.exam > t);
      const w = act.map((s) => s.difficulty / ((s.exam - t) / DAY)), W = w.reduce((a, b) => a + b, 0);
      const raw = w.map((x) => (x / W) * slots), got = raw.map(Math.floor);
      let left = slots - got.reduce((a, b) => a + b, 0);
      raw.map((x, i) => [x - got[i], i]).sort((a, b) => b[0] - a[0]).slice(0, left).forEach(([, i]) => got[i]++);
      days.push({ date: t, alloc: act.map((s, i) => ({ name: s.name, hours: got[i] / 2 })).filter((a) => a.hours > 0) });
    }
    return days;
  }
  const api = { parse, plan, DAY };
  if (typeof module === 'object') module.exports = api; else g.ExamPlan = api;
})(this);
