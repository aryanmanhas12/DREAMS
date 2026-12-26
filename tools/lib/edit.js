/* Editing the data files as text, one field at a time.

   The data files are hand-readable JavaScript with their own line breaks and
   groupings, so they are edited in place rather than rewritten from the loaded
   objects. fieldSpans() walks one object literal and reports where each of its
   own fields starts, where its value starts and where that ends; strings,
   template literals, comments and nested brackets are skipped properly, so a
   brace or a comma inside a sentence never confuses it. */

/* The index just past whatever starts at `i`: a string, a comment, a bracketed
   group, or a run of plain characters. */
function skip(t, i) {
  const c = t[i];
  if (c === '"' || c === "'" || c === "`") {
    for (let j = i + 1; j < t.length; j++) {
      if (t[j] === "\\") { j++; continue; }
      if (t[j] === c) return j + 1;
    }
    throw new Error("a string that never closes");
  }
  if (c === "/" && t[i + 1] === "/") { const n = t.indexOf("\n", i); return n === -1 ? t.length : n; }
  if (c === "/" && t[i + 1] === "*") { const n = t.indexOf("*/", i + 2); return n === -1 ? t.length : n + 2; }
  if (c === "{" || c === "[" || c === "(") return matching(t, i) + 1;
  return i + 1;
}

/* The index of the bracket that closes the one at `i`. */
function matching(t, i) {
  const close = { "{": "}", "[": "]", "(": ")" }[t[i]];
  if (!close) throw new Error(`no bracket at ${i}`);
  let j = i + 1;
  while (j < t.length) {
    if (t[j] === close) return j;
    j = skip(t, j);
  }
  throw new Error("a bracket that never closes");
}

/* The fields of the object literal that opens at `open`. */
function fieldSpans(t, open) {
  const close = matching(t, open);
  const fields = [];
  let i = open + 1;
  while (i < close) {
    if (/[\s,]/.test(t[i])) { i++; continue; }
    if (t[i] === "/" && (t[i + 1] === "/" || t[i + 1] === "*")) { i = skip(t, i); continue; }
    const start = i;
    let key;
    if (t[i] === '"' || t[i] === "'") { const e = skip(t, i); key = t.slice(i + 1, e - 1); i = e; }
    else { const m = /^[\w$]+/.exec(t.slice(i, i + 80)); if (!m) throw new Error(`not a field name at "${t.slice(i, i + 40)}"`); key = m[0]; i += key.length; }
    while (/\s/.test(t[i])) i++;
    if (t[i] !== ":") throw new Error(`no colon after "${key}"`);
    i++;
    while (/\s/.test(t[i])) i++;
    const value = i;
    while (i < close && t[i] !== ",") i = skip(t, i);
    let end = i;
    while (/\s/.test(t[end - 1])) end--;
    fields.push({ key, start, value, end });
  }
  return { open, close, fields };
}

/* A value as these files write it: JSON strings, short lists on one line, and
   lists of sentences one to a line, indented two deeper than the field. */
function render(v, indent = "", inline = false) {
  if (Array.isArray(v)) {
    const one = `[${v.map((x) => JSON.stringify(x)).join(", ")}]`;
    if (inline || !v.some((x) => typeof x === "string") || one.length <= 90 && v.every((x) => String(x).length < 22)) return one;
    return `[\n${v.map((x) => `${indent}  ${JSON.stringify(x)}`).join(",\n")}\n${indent}]`;
  }
  return JSON.stringify(v);
}

module.exports = { fieldSpans, matching, render, skip };
