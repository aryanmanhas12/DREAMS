/* Dates written in window text, read the same way by the worklist
   (tools/recheck.js) and the build check (tools/check.js). They lived in
   recheck.js alone until December 2026, so the worklist could call a window
   stale while the build shipped it under an "open now" badge.

   Only dates that carry a year can be judged; "closes 6 October" could be
   any year. A window is stale when it names at least one dated deadline and
   every one of them is behind us, which is exactly how EMERALD looked: a
   2022 call described as if it were the current one. */
const MON = { jan: 0, feb: 1, mar: 2, apr: 3, may: 4, jun: 5, jul: 6, aug: 7, sep: 8, oct: 9, nov: 10, dec: 11 };
const MRE = "(jan(?:uary)?|feb(?:ruary)?|mar(?:ch)?|apr(?:il)?|may|june?|july?|aug(?:ust)?|sept?(?:ember)?|oct(?:ober)?|nov(?:ember)?|dec(?:ember)?)";
const mon = (s) => MON[s.slice(0, 3).toLowerCase()];
function datesIn(text) {
  let t = String(text || "");
  const out = [];
  const take = (re, fn) => { t = t.replace(re, (...m) => { out.push(fn(m)); return " "; }); };
  take(new RegExp(`\\b(\\d{1,2})(?:st|nd|rd|th)?\\s+${MRE}\\.?,?\\s+(\\d{4})\\b`, "gi"), (m) => ({ d: new Date(+m[3], mon(m[2]), +m[1]), s: m[0] }));
  take(new RegExp(`\\b${MRE}\\.?\\s+(\\d{1,2})(?:st|nd|rd|th)?,?\\s+(\\d{4})\\b`, "gi"), (m) => ({ d: new Date(+m[3], mon(m[1]), +m[2]), s: m[0] }));
  take(new RegExp(`\\b${MRE}\\.?\\s+(\\d{4})\\b`, "gi"), (m) => ({ d: new Date(+m[2], mon(m[1]) + 1, 0), s: m[0] }));
  return out;
}
function staleReason(i, when = new Date()) {
  const today = new Date(when.getFullYear(), when.getMonth(), when.getDate());
  const ds = datesIn(i.window);
  if (ds.length && ds.every((x) => x.d < today)) {
    const last = ds.reduce((a, b) => (b.d > a.d ? b : a));
    return `every date in the window has passed (latest: ${last.s.trim()})`;
  }
  // "since 2015" describes something still running, so it is not a stale year
  const years = [...String(i.window || "").matchAll(/\b(20\d{2})(?:\s*[-–]\s*(\d{2,4}))?\b/g)]
    .filter((m) => !/\b(since|from|founded in|started in)\s+$/i.test(String(i.window).slice(Math.max(0, m.index - 14), m.index)))
    .map((m) => (m[2] ? Number(m[2].length === 2 ? m[1].slice(0, 2) + m[2] : m[2]) : Number(m[1])));
  if (!ds.length && years.length && Math.max(...years) < when.getFullYear())
    return `mentions no year later than ${Math.max(...years)}`;
  return null;
}

/* A day earlier in THIS month, with or without a year, is the one yearless
   date that can be judged, and it is the failure the month-level badge cannot
   see: Chevening and Knight-Hennessy closed on 6 October 2026 and both still
   read "open now" for the rest of October, because October was in their
   deadlineMonths. Such an entry is listed under ACT NOW even when it was
   stamped this month, since the stamp may predate the deadline. */
function passedThisMonth(i, when = new Date()) {
  const re = new RegExp(`\\b(\\d{1,2})(?:st|nd|rd|th)?\\s+${MRE}\\b(?:\\.?,?\\s+(\\d{4}))?|\\b${MRE}\\.?\\s+(\\d{1,2})(?:st|nd|rd|th)?\\b(?:,?\\s+(\\d{4}))?`, "gi");
  for (const m of String(i.window || "").matchAll(re)) {
    const day = +(m[1] || m[5]), month = mon(m[2] || m[4]), year = m[3] || m[6];
    if (month !== when.getMonth() || (year && +year !== when.getFullYear()) || day >= when.getDate()) continue;
    // Only a closing date counts: "closes 6 October" yes, "between 1 October and 16 November" no.
    const before = String(i.window).slice(Math.max(0, m.index - 28), m.index);
    if (/\b(between|from|opened|opens|open on|starting|started|runs)\s+$/i.test(before)) continue;
    if (/\b(close[sd]?|closing|deadlines?|due|until|by|ends?|last date|before)\b[^.;·]*$/i.test(before)) return m[0].trim();
  }
  return null;
}

module.exports = { MRE, mon, datesIn, staleReason, passedThisMonth };
