/* The latest sweep of official pages, and the baseline it is compared with.

   - The SWEEP is written by tools/sweep.js, normally on GitHub Actions
     (.github/workflows/recheck.yml) because this sandbox cannot reach most
     sites. The workflow pushes it to the `recheck` branch; latestSweep()
     fetches that branch, so any session gets it with no copying.
   - The BASELINE, tools/snapshots.json, holds each entry's signal lines as
     they were when someone last verified the entry (tools/stamp.js writes
     it). An entry whose page still matches its verified baseline needs no
     work this month; one whose page moved is shown as a diff.

   An entry is read as its own page PLUS any page tools/reads.txt lists for
   it. Fifty links open a homepage or a hub that states no date at all, and
   such a page "not changing" proved nothing; with the timeline or admissions
   page behind it listed in reads.txt, that page is what gets compared.

   pageState(item) → { state, page, lines, diff, confirmed }
     dead        the official URL answers 404 or 410, or opens a page that
                 says it is not there (see isGone in page.js)
     unreadable  bot wall, geo-block or empty after the reader fallback, or a
                 page the baseline relied on could not be read this time
     changed     signal lines differ from the baseline
     same        identical to the baseline
     new         readable, but no baseline yet
     none        not in the sweep (or its link changed since)
   confirmed is true only when the entry was verified and every page that
   verification relied on was read again and still says the same thing. */

const fs = require("fs");
const path = require("path");
const { execFileSync } = require("child_process");
const { diff } = require("./page");
const { ROOT } = require("./data");

const SNAP = path.join(ROOT, "tools", "snapshots.json");

function git(args, timeout = 25000) {
  return execFileSync("git", args, { cwd: ROOT, encoding: "utf8", stdio: ["ignore", "pipe", "ignore"], timeout, maxBuffer: 64 * 1024 * 1024 });
}

/* From a file (--sweep path), else from origin/recheck after a quick fetch.
   A failed fetch falls back to the copy already in the local repo. */
function latestSweep(file) {
  if (file) return JSON.parse(fs.readFileSync(path.resolve(file), "utf8"));
  try { git(["fetch", "-q", "origin", "+recheck:refs/remotes/origin/recheck"]); } catch (e) { /* offline: use what we have */ }
  try { return JSON.parse(git(["show", "origin/recheck:latest.json"])); } catch (e) { return null; }
}

const loadSnapshots = () => (fs.existsSync(SNAP) ? JSON.parse(fs.readFileSync(SNAP, "utf8")) : {});
function saveSnapshots(s) {
  const sorted = {};
  Object.keys(s).sort().forEach((k) => (sorted[k] = s[k]));
  fs.writeFileSync(SNAP, JSON.stringify(sorted, null, 1) + "\n");
}

const gone = (p) => !!p && (p.status === 404 || p.status === 410 || !!p.gone);
const usable = (p) => !!p && p.readable && !gone(p);

/* The sweep's pages for one entry. After `set.js url=…` the last sweep still
   holds the OLD link; if the new one was in reads.txt, that read is the
   entry's page now, and otherwise the entry simply has no page yet. */
function pagesFor(sweep, item) {
  if (!sweep || !sweep.pages) return { main: null, extra: [] };
  const ex = Object.values(sweep.extra || {}).filter((x) => x.label === item.id);
  const m = sweep.pages[item.id];
  if (m && m.url === item.url) return { main: m, extra: ex.filter((x) => x.url !== item.url) };
  const now = ex.find((x) => x.url === item.url) || null;
  return { main: now, extra: ex.filter((x) => x !== now) };
}

function makeState(sweep, snaps) {
  return function pageState(item) {
    const { main, extra } = pagesFor(sweep, item);
    if (!main && !extra.length) return { state: "none", lines: [] };
    if (gone(main)) return { state: "dead", page: main, lines: [] };

    const base = snaps[item.id] || {};
    const was = (x) => (x === main ? (base.url === item.url ? base.lines : null) : (base.extra || {})[x.url]) || null;
    const all = [main, ...extra].filter(Boolean);
    const read = all.filter(usable);
    const lines = [...new Set(read.flatMap((x) => x.lines || []))];
    const page = main || extra[0];
    if (!read.length) return { state: "unreadable", page, lines };

    const tracked = read.filter(was);
    const d = { added: [], removed: [] };
    for (const x of tracked) { const e = diff(was(x), x.lines); d.added.push(...e.added); d.removed.push(...e.removed); }
    // A page the baseline has dates for, that could not be read this time.
    const lost = all.find((x) => !usable(x) && (was(x) || []).length);
    const state = d.added.length || d.removed.length ? "changed" : !tracked.length ? "new" : lost ? "unreadable" : "same";
    const known = tracked.reduce((n, x) => n + was(x).length, 0);
    return { state, page: state === "unreadable" ? lost : page, base, diff: d, lines,
      confirmed: state === "same" && !!base.verified && known > 0 };
  };
}

/* What a baseline keeps: the lines of the entry's page and of each extra page
   that could be read. null when nothing could be. */
function baselineOf(sweep, item, verified, prev = {}) {
  const { main, extra } = pagesFor(sweep, item);
  const ex = {};
  extra.filter(usable).forEach((x) => { ex[x.url] = x.lines; });
  if (gone(main) || (!usable(main) && !Object.keys(ex).length)) return null;
  const out = { verified: verified || prev.verified || null, seen: sweep.when.slice(0, 10), url: item.url, lines: usable(main) ? main.lines : null };
  if (Object.keys(ex).length) out.extra = ex;
  return out;
}

module.exports = { SNAP, latestSweep, loadSnapshots, saveSnapshots, makeState, pagesFor, baselineOf, gone, usable };
