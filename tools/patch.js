#!/usr/bin/env node
/* Correct many entries, any field, in one checked batch.

     node tools/patch.js edits.js            apply, then prove it through the loader
     node tools/patch.js edits.js --dry      show what would change, write nothing
     node tools/patch.js edits.js --stamp    also run stamp.js on every id in the file

   edits.js exports { "<entry id>": { field: newValue, …, impact: { odds: "…" } } }.
   Any field of the entry can be set (window, deadlineMonths, reqs, steps, why,
   stages, funding…). null removes a field. `impact` patches the entry's line in
   window.DB.impact, wherever it lives, field by field. Keep the edits file in
   the scratchpad: the data files are the record, this is only the batch.

   set.js stays the tool for one date. This one exists because a recheck finds
   wrong money, wrong eligibility and wrong steps at least as often as wrong
   dates, and hand-editing forty entries is where typos come from.

   How it stays safe: only the value of the named field is rewritten, found by
   walking the source (strings, brackets and comments respected), never by a
   regular expression over the line. Then the whole index is reloaded through
   the real loader and compared with the index as it was: every requested value
   must have arrived, and nothing else in any entry may have moved. If either
   test fails, every file is put back as it was. It also refuses the one
   combination that says the opposite of what you mean, an empty month list
   without noOpenCall, which reads as "Rolling / always open". */

const fs = require("fs");
const path = require("path");
const { spawnSync } = require("child_process");
const { ROOT, load, urgencyFor, entrySpan } = require("./lib/data");
const { fieldSpans, render } = require("./lib/edit");

const args = process.argv.slice(2);
const file = args.find((a) => !a.startsWith("--"));
const dry = args.includes("--dry");
if (!file) { console.error("usage: node tools/patch.js edits.js [--dry] [--stamp]"); process.exit(1); }
const edits = require(path.resolve(file));

const files = new Map();                       // absolute path -> { original, text }
const read = (abs) => {
  if (!files.has(abs)) { const t = fs.readFileSync(abs, "utf8"); files.set(abs, { original: t, text: t }); }
  return files.get(abs);
};
const die = (msg) => { console.error("✗ " + msg); process.exit(1); };

const before = load();
const was = new Map(before.items.map((i) => [i.id, JSON.stringify(i)]));
const impactWas = JSON.stringify(before.DB.impact);
for (const id of Object.keys(edits)) if (!was.has(id)) die(`no programme with id "${id}"`);

/* Fields that sit on their own line right after another one, so a new line
   lands where a reader of the file expects it. */
const AFTER = { closes: ["deadlineMonths", "window"], noOpenCall: ["deadlineMonths", "window"], deadlineMonths: ["window"] };

function applyTo(text, open, key, value, indent) {
  const spans = fieldSpans(text, open);
  const hit = spans.fields.find((f) => f.key === key);
  if (value === null) {
    if (!hit) return text;
    let a = hit.start, b = hit.end;
    if (text[b] === ",") b++;
    const lineStart = text.lastIndexOf("\n", a - 1) + 1, lineEnd = text.indexOf("\n", b);
    if (!text.slice(lineStart, a).trim() && !text.slice(b, lineEnd).trim()) return text.slice(0, lineStart) + text.slice(lineEnd + 1);
    while (text[b] === " ") b++;
    return text.slice(0, a) + text.slice(b);
  }
  const rendered = render(value, indent);
  if (hit) return text.slice(0, hit.value) + rendered + text.slice(hit.end);
  const anchor = (AFTER[key] || []).map((k) => spans.fields.find((f) => f.key === k)).find(Boolean) || spans.fields[spans.fields.length - 1];
  const at = text[anchor.end] === "," ? anchor.end + 1 : anchor.end;
  return text.slice(0, at) + (text[anchor.end] === "," ? "" : ",") + `\n${indent}${key}: ${rendered}` + (text[anchor.end] === "," ? "," : "") + text.slice(at);
}

/* The object that holds an id's impact line: `"id": {` or `id: {` at the start
   of a line, in whichever data file assigns window.DB.impact. */
function impactSpot(id) {
  for (const f of before.files) {
    const abs = path.join(ROOT, "assets", f);
    const { text } = read(abs);
    if (!/window\.DB\.impact/.test(text)) continue;
    const m = new RegExp(`^[ \\t]*(?:"${id}"|'${id}'|${/^[a-z_$][\w$]*$/i.test(id) ? id : "(?!)"})\\s*:\\s*\\{`, "m").exec(text);
    if (m) return { abs, open: m.index + m[0].length - 1 };
  }
  return null;
}

for (const [id, change] of Object.entries(edits)) {
  for (const [key, value] of Object.entries(change)) {
    if (key === "impact") {
      for (const [k, v] of Object.entries(value)) {
        const spot = impactSpot(id);
        if (!spot) die(`${id} has no impact line to patch`);
        const f = read(spot.abs);
        const hit = fieldSpans(f.text, spot.open).fields.find((x) => x.key === k);
        if (!hit) die(`${id}'s impact line has no "${k}"`);
        f.text = f.text.slice(0, hit.value) + render(v, "", true) + f.text.slice(hit.end);
      }
      continue;
    }
    if (key === "id" || key === "checked") die(`${id}: "${key}" is not patched here (stamp.js writes checked)`);
    const span = entrySpan(id);                 // where the entry was, before any edit
    const f = read(span.abs);
    const at = new RegExp(`^[ \\t]*id:\\s*"${id}"`, "m").exec(f.text);
    const open = f.text.lastIndexOf("{", at.index);
    f.text = applyTo(f.text, open, key, value, span.indent);
  }
}

const touched = [...files].filter(([, f]) => f.text !== f.original);
if (!touched.length) { console.log("nothing to change: every value is already as asked"); process.exit(0); }
const restore = () => touched.forEach(([abs, f]) => fs.writeFileSync(abs, f.original));
touched.forEach(([abs, f]) => fs.writeFileSync(abs, f.text));

let after, problem = "";
try { after = load(); } catch (e) { problem = `the data no longer loads: ${e.message}`; }
if (after) {
  const now = new Map(after.items.map((i) => [i.id, i]));
  if (now.size !== was.size) problem = "the number of entries changed";
  const want = JSON.parse(impactWas);
  for (const [id, s] of was) {
    if (problem) break;
    const expected = JSON.parse(s), got = now.get(id);
    for (const [k, v] of Object.entries(edits[id] || {})) {
      if (k === "impact") Object.assign(want[id], v);
      else if (v === null) delete expected[k];
      else expected[k] = v;
    }
    const sorted = (o) => JSON.stringify(Object.keys(o).sort().map((k) => [k, o[k]]));
    if (sorted(expected) !== sorted(got)) problem = `${id} does not read back as asked`;
    const months = got.deadlineMonths || [];
    if (edits[id] && !months.length && !got.noOpenCall && (before.items.find((i) => i.id === id).deadlineMonths || []).length)
      problem = `${id}: an empty month list without noOpenCall reads as "Rolling / always open"`;
  }
  if (!problem && JSON.stringify(after.DB.impact) !== JSON.stringify(want)) problem = "an impact line does not read back as asked";
}
if (problem) { restore(); die(`${problem}. Every file was put back.`); }

const LABEL = { open: "open now", soon: "opens soon", closed: "next cycle", always: "rolling / always open", none: "no call open" };
const urgency = urgencyFor();
const short = (v) => { const s = JSON.stringify(v === undefined ? null : v); return s.length > 150 ? s.slice(0, 149) + "…" : s; };
for (const [id, change] of Object.entries(edits)) {
  const b = JSON.parse(was.get(id)), a = after.items.find((i) => i.id === id);
  console.log(`\n${id}   ${LABEL[urgency(b)]}${urgency(b) === urgency(a) ? "" : ` → ${LABEL[urgency(a)]}`}`);
  for (const [k, v] of Object.entries(change)) {
    if (k === "impact") for (const [x, y] of Object.entries(v)) console.log(`    impact.${x}: ${short(before.DB.impact[id][x])}\n      → ${short(y)}`);
    else if (JSON.stringify(b[k]) !== JSON.stringify(a[k])) console.log(`    ${k}: ${short(b[k])}\n      → ${short(a[k])}`);
  }
}
if (dry) { restore(); console.log(`\n--dry: nothing was written (${touched.length} file(s) would change)`); process.exit(0); }
console.log(`\n✓ ${Object.keys(edits).length} entries, ${touched.length} file(s): ${touched.map(([a]) => path.relative(ROOT, a)).join(", ")}`);
if (args.includes("--stamp")) {
  const r = spawnSync(process.execPath, [path.join(__dirname, "stamp.js"), ...Object.keys(edits)], { encoding: "utf8" });
  process.stdout.write(r.stdout || ""); process.stderr.write(r.stderr || "");
  process.exitCode = r.status;
}
