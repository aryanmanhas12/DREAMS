#!/usr/bin/env node
/* Record that entries were re-read against their official pages.

     node tools/stamp.js chevening gates-cambridge      stamps this month
     node tools/stamp.js --month 2026-09 chevening      stamps a given month
     node tools/stamp.js --accept chevening             page change was irrelevant
     node tools/stamp.js --seed                         first baselines from a sweep

   Writes `checked: "YYYY-MM",` into each entry (after its url line), or
   updates the one already there. tools/recheck.js uses the stamp to put the
   longest-unchecked entries first, so a monthly pass never has to remember
   what the last one covered.

   Only stamp what you actually verified: the window, the money line and the
   eligibility rules against the programme's own page. A stamp on an entry
   nobody read is worse than no stamp, because it moves that entry to the
   bottom of the worklist. The stamp is data only; the page never shows it,
   because the official page, not this index, is the authority on dates.

   Stamping also saves the entry's page, as the latest sweep read it, into
   tools/snapshots.json. That is the baseline later sweeps compare against:
   while the page stays the same, tools/recheck.js leaves the entry alone.
   The pages tools/reads.txt lists for the entry are part of that baseline,
   so an entry whose link is a homepage is still tracked by the page that
   states its dates.
   --accept saves the page without stamping, for a change you read and found
   irrelevant (a new news item, a reworded menu), so it stops being listed.
   An entry whose official link opens a "not found" page is refused: nobody
   can have checked it there. Fix url= first (--force if you read the page
   from somewhere GitHub's runner is refused).
   --seed adds a baseline for every readable entry that has none, marking as
   verified only the entries stamped this month.

   Every edit is re-loaded through the real data loader afterwards; if the
   file no longer parses, or the entry did not pick up the stamp, the file is
   restored and the tool exits with an error. */

const fs = require("fs");
const { load, entrySpan } = require("./lib/data");
const { latestSweep, loadSnapshots, saveSnapshots, pagesFor, baselineOf, gone } = require("./lib/sweep");

const args = process.argv.slice(2);
const flag = (f) => { const i = args.indexOf(f); if (i === -1) return false; args.splice(i, 1); return true; };
const accept = flag("--accept"), seed = flag("--seed"), force = flag("--force");
let month = new Date().toISOString().slice(0, 7);
const mi = args.indexOf("--month");
if (mi !== -1) { month = args[mi + 1]; args.splice(mi, 2); }
if (!/^\d{4}-(0[1-9]|1[0-2])$/.test(month || "")) { console.error(`--month must be YYYY-MM, got ${month}`); process.exit(1); }
if (month > new Date().toISOString().slice(0, 7)) { console.error(`${month} is in the future`); process.exit(1); }
if (!args.length && !seed) { console.error("usage: node tools/stamp.js [--month YYYY-MM] [--accept] <id> [<id> ...]  |  --seed"); process.exit(1); }

/* ── the page baseline ── */
const sweep = latestSweep();
const snaps = loadSnapshots();
const byId = new Map(load().items.map((i) => [i.id, i]));
function baseline(id, verified) {
  const item = byId.get(id);
  const b = item && sweep && baselineOf(sweep, item, verified, snaps[id]);
  if (!b) return false;
  snaps[id] = b;
  return true;
}
/* Why this entry cannot be marked as read on its official page, if it cannot. */
function refusal(id) {
  const item = byId.get(id), main = item && sweep && pagesFor(sweep, item).main;
  return !force && gone(main) ? `its official link opens a not-found page (${main.status}): ${item.url}\n      find the programme's new page, set url= with tools/set.js, then stamp` : null;
}
if (seed) {
  if (!sweep) { console.error("✗ no sweep to seed from: run node tools/sweep.js --trigger first"); process.exit(1); }
  const { items } = load();
  let n = 0;
  for (const i of items) if (!snaps[i.id] && baseline(i.id, i.checked === month ? month : null)) n++;
  saveSnapshots(snaps);
  console.log(`✓ seeded ${n} baselines from the sweep of ${sweep.when.slice(0, 10)} (${Object.values(snaps).filter((s) => s.verified).length} marked verified)`);
  process.exit(0);
}
if (accept) {
  let failed = 0;
  for (const id of args) {
    const no = refusal(id);
    if (no) { console.error(`  ✗ ${id}: ${no}`); failed++; continue; }
    if (baseline(id)) console.log(`  ✓ ${id.padEnd(28)} page accepted as the new baseline`);
    else { console.error(`  ✗ ${id}: no readable page for it in the latest sweep`); failed++; }
  }
  saveSnapshots(snaps);
  process.exit(failed ? 1 : 0);
}

let failed = 0;
for (const id of args) {
  let span;
  const no = refusal(id);
  if (no) { console.error(`  ✗ ${id}: ${no}`); failed++; continue; }
  try { span = entrySpan(id); } catch (e) { console.error(`  ✗ ${e.message}`); failed++; continue; }
  const { abs, file, lines, start, end, indent } = span;
  const before = lines.join("\n");
  const stampLine = `${indent}checked: "${month}",`;

  let done = false;
  for (let i = start; i < end; i++) {
    if (/^\s*checked:\s*"[^"]*",?\s*$/.test(lines[i])) { lines[i] = stampLine; done = true; break; }
  }
  if (!done) {
    let after = start;
    for (let i = start; i < end; i++) if (new RegExp(`^${indent}url:`).test(lines[i])) { after = i; break; }
    // a url line can wrap; step past any continuation lines that do not open a new key
    while (after + 1 < end && !new RegExp(`^${indent}[A-Za-z_]+:`).test(lines[after + 1]) && !/^\s*\}/.test(lines[after + 1])) after++;
    lines.splice(after + 1, 0, stampLine);
  }

  fs.writeFileSync(abs, lines.join("\n"));
  let ok = false;
  try { ok = load().all.some((x) => x.id === id && x.checked === month); } catch (e) {}
  if (!ok) {
    fs.writeFileSync(abs, before);
    console.error(`  ✗ ${id}: the edit did not load cleanly, so ${file} was restored`);
    failed++;
    continue;
  }
  const based = baseline(id, month);
  console.log(`  ✓ ${id.padEnd(28)} checked ${month}   ${file}${based ? "   + page baseline" : sweep ? "   (page unreadable in the sweep: no baseline)" : ""}`);
}
saveSnapshots(snaps);
process.exitCode = failed ? 1 : 0;
