/* Read one official page and keep only the lines that matter to an entry.

   A monthly recheck used to mean reading 190 pages by eye. Most of them had
   not changed. This module turns a page into a short list of "signal" lines
   (anything that states a deadline, an amount or who may apply), so that a
   later sweep can say "this page is the same as when you verified the entry"
   and only the pages that moved need a human.

   fetchPage(url)  → { status, final, src, blocked, chars, title, text, links, error }
   viaChrome(url)  → the same page after its scripts have run, in this machine's own Chrome
   viaPdf(url)     → a PDF's text, through pdftotext
   viaReader(url)  → through the r.jina.ai reader, with the status it answered
   isGone(title, text) → true when the page itself says it is not there
   signals(text)   → the signal lines, in page order
   diff(a, b)      → { added, removed } between two signal lists

   Plain Node 18+, no dependencies: it runs on a GitHub Actions runner, where
   the internet is open, and anywhere else that can reach the sites. */

const fs = require("fs");
const os = require("os");
const path = require("path");
const { execFile, execFileSync } = require("child_process");

const UA = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/129.0 Safari/537.36";
const BLOCK = /Just a moment|Attention Required|Access Denied|Client Challenge|Request unsuccessful|Incapsula|enable JavaScript and cookies|Human Verification|Security Check|Vercel Security Checkpoint|RateLimitTriggeredError|Incompatible browser extension or network configuration|challenges\.cloudflare\.com|Verify(?:ing)? (?:that )?you are (?:a )?human|Checking your browser before/i;

const ENT = { amp: "&", lt: "<", gt: ">", quot: '"', apos: "'", nbsp: " ", ndash: "–", mdash: "—", rsquo: "’", lsquo: "‘",
  rdquo: "”", ldquo: "“", hellip: "…", eacute: "é", egrave: "è", uuml: "ü", ouml: "ö", auml: "ä", euro: "€", pound: "£",
  rupee: "₹", middot: "·", bull: "•", copy: "©", reg: "®", deg: "°", times: "×", shy: "" };
function decode(s) {
  return s.replace(/&(#x[0-9a-f]+|#\d+|[a-z]+);/gi, (m, e) => {
    if (e[0] === "#") { const n = e[1] === "x" || e[1] === "X" ? parseInt(e.slice(2), 16) : parseInt(e.slice(1), 10); return n ? String.fromCodePoint(n) : ""; }
    return ENT[e.toLowerCase()] !== undefined ? ENT[e.toLowerCase()] : m;
  });
}

function htmlToText(html) {
  let t = html.replace(/<(script|style|noscript|svg|template|head)\b[\s\S]*?<\/\1>/gi, " ");
  t = t.replace(/<(br|p|li|h[1-6]|div|tr|td|th|dt|dd|section|article|option|header|footer|table|ul|ol|blockquote)\b[^>]*>/gi, "\n");
  return decode(t.replace(/<[^>]+>/g, " "));
}

/* Every link on the page as [label, absolute url], so that a reader of the
   saved text can see where a hub page's "Admissions" or "Funding" goes. */
function linksOf(html, base) {
  const out = [], seen = new Set();
  for (const m of html.matchAll(/<a\b[^>]*?\bhref\s*=\s*["']([^"'#][^"']*)["'][^>]*>([\s\S]*?)<\/a>/gi)) {
    let href;
    try { href = new URL(decode(m[1]).trim(), base).href; } catch (e) { continue; }
    if (!/^https?:/i.test(href) || seen.has(href)) continue;
    seen.add(href);
    out.push([decode(m[2].replace(/<[^>]+>/g, " ")).replace(/\s+/g, " ").trim().slice(0, 120), href]);
    if (out.length >= 400) break;
  }
  return out;
}

/* A page that says it is not there. Many sites serve their own "not found"
   page with status 200, or behind a bot wall that answers 403, so judging by
   status alone reported "0 dead" in December 2026 while four official links
   (JHU, AAMC, icddr,b, OIST) opened a page saying "not found". A long line
   counts only on a short page, because a real page may mention a broken link
   somewhere; a line that is nothing but the phrase counts on any page. */
const GONE = /\bpage (?:not (?:found|available)|(?:is |was |has been |you[^.]{0,60} (?:is |has been |was )?)(?:not available|no longer|removed|not found|deleted)|(?:is |was )?no longer (?:available|exists?))|\bpage you[^.]{0,60}(?:can(?:'|’)?t be found|cannot be found|could not be found|does(?: not|n(?:'|’)t) exist|has been removed|is no longer|no longer exists)|\brequested page (?:can(?:'|’)?t|cannot|could not) be found|\b404\s*[-–—:]?\s*(?:error|not found|page not found|file or directory not found)|\berror\s*404\b|\bseite (?:wurde )?nicht gefunden|\bpage introuvable/i;
function isGone(title, text) {
  if (GONE.test(title || "") || /^\s*404\b|\bnot found\b/i.test(title || "")) return true;
  const t = String(text || ""), size = t.replace(/\s+/g, " ").length;
  return t.split("\n").map((l) => l.replace(/\s+/g, " ").trim())
    .some((l) => l && GONE.test(l) && (l.length <= 60 || (l.length <= 320 && size < 4000)));
}

async function get(url, headers, ms) {
  const res = await fetch(url, { headers, redirect: "follow", signal: AbortSignal.timeout(ms) });
  const type = res.headers.get("content-type") || "";
  const body = /pdf|octet-stream|image\//i.test(type) ? "" : await res.text();
  return { status: res.status, final: res.url, type, body };
}

/* Through r.jina.ai, which renders JavaScript pages and reads PDFs. It limits
   requests per IP, so callers pace it (see tools/sweep.js). The status comes
   back with the text: a reader that refuses everything is a fact about the
   reader, and hiding it made 64 pages look unreadable in December 2026. */
async function viaReader(url, ms = 40000) {
  const r = await get("https://r.jina.ai/" + url, { "X-Return-Format": "text", "X-Timeout": "30" }, ms);
  if (r.status === 429 || /RateLimitTriggeredError/.test(r.body.slice(0, 400))) return { limited: true, status: 429, text: "" };
  return { limited: false, status: r.status, text: r.status === 200 && !BLOCK.test(r.body.slice(0, 3000)) ? r.body : "" };
}

/* Chrome is already installed on GitHub's runners, and a page that only
   exists once its script has run needs nothing more than that: no third
   party, no rate limit. "" when there is no Chrome, or it met a bot wall. */
let CHROME;
function chromeBin() {
  if (CHROME !== undefined) return CHROME;
  CHROME = [process.env.CHROME_PATH, "google-chrome", "google-chrome-stable", "chromium", "chromium-browser"].filter(Boolean).find((b) => {
    try { execFileSync(b, ["--version"], { stdio: "ignore", timeout: 15000 }); return true; } catch (e) { return false; }
  }) || null;
  return CHROME;
}
function viaChrome(url, ms = 45000) {
  const none = { text: "", title: "", links: [] };
  if (!chromeBin()) return Promise.resolve(none);
  const profile = fs.mkdtempSync(path.join(os.tmpdir(), "sweep-chrome-"));
  return new Promise((done) => {
    execFile(chromeBin(), ["--headless=new", "--no-sandbox", "--disable-gpu", "--disable-dev-shm-usage", "--mute-audio",
      `--user-data-dir=${profile}`, `--user-agent=${UA}`, "--lang=en-GB", "--virtual-time-budget=15000", "--dump-dom", url],
    { timeout: ms, killSignal: "SIGKILL", maxBuffer: 40 * 1024 * 1024 }, (err, stdout) => {
      try { fs.rmSync(profile, { recursive: true, force: true }); } catch (e) { /* the runner is thrown away */ }
      const html = String(stdout || "");
      if (!html || BLOCK.test(html.slice(0, 8000))) return done(none);
      const m = html.match(/<title[^>]*>([\s\S]*?)<\/title>/i);
      done({ text: htmlToText(html), title: m ? decode(m[1]).replace(/\s+/g, " ").trim().slice(0, 100) : "", links: linksOf(html, url) });
    });
  });
}

/* A PDF's text through pdftotext (poppler-utils). "" when it is not installed. */
async function viaPdf(url, ms = 40000) {
  const res = await fetch(url, { headers: { "user-agent": UA }, redirect: "follow", signal: AbortSignal.timeout(ms) });
  if (!res.ok) return "";
  const buf = Buffer.from(await res.arrayBuffer());
  if (buf.slice(0, 5).toString() !== "%PDF-") return "";
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "sweep-pdf-")), file = path.join(dir, "p.pdf");
  try {
    fs.writeFileSync(file, buf);
    return execFileSync("pdftotext", ["-layout", "-enc", "UTF-8", file, "-"], { encoding: "utf8", timeout: ms, maxBuffer: 40 * 1024 * 1024, stdio: ["ignore", "pipe", "ignore"] });
  } catch (e) { return ""; } finally { fs.rmSync(dir, { recursive: true, force: true }); }
}

async function fetchPage(url, { reader = false } = {}) {
  const out = { status: 0, final: url, src: "html", blocked: false, chars: 0, title: "", text: "", links: [], error: "" };
  try {
    const r = await get(url, { "user-agent": UA, "accept-language": "en-GB,en;q=0.9", accept: "text/html,application/xhtml+xml,*/*" }, 20000);
    out.status = r.status; out.final = r.final;
    const m = r.body.match(/<title[^>]*>([\s\S]*?)<\/title>/i);
    if (m) out.title = decode(m[1]).replace(/\s+/g, " ").trim().slice(0, 100);
    out.blocked = BLOCK.test(r.body.slice(0, 8000)) || ((r.status === 403 || r.status === 429 || r.status === 503) && r.body.length < 20000);
    if (!out.blocked && r.body) { out.text = htmlToText(r.body); out.links = linksOf(r.body, r.final); }
    if (/pdf/i.test(r.type) || /\.pdf($|\?)/i.test(url)) out.src = "pdf";
  } catch (e) { out.error = e.name === "TimeoutError" ? "timeout" : (e.cause && e.cause.code) || e.message; }
  out.chars = out.text.replace(/\s+/g, " ").length;
  out.needsReader = out.src === "pdf" || out.blocked || out.chars < 1500;
  if (reader && out.needsReader) {
    try {
      const j = await viaReader(url);
      out.limited = j.limited;
      if (j.text.length > out.text.length) { out.text = j.text; out.src = "reader"; out.chars = j.text.replace(/\s+/g, " ").length; }
    } catch (e) { /* keep what the direct read gave */ }
  }
  return out;
}

/* ── which lines are signal ──
   A line counts if it states a date together with application language
   ("closes 15 January 2027"), names a deadline outright, states an amount,
   or says who may apply. News headlines with a year in them ("INSA fellows
   2026") carry no application language and stay out, which keeps busy
   homepages from looking changed every month. */
const MON = "(?:jan(?:uary)?|feb(?:ruary)?|mar(?:ch)?|apr(?:il)?|may|june?|july?|aug(?:ust)?|sept?(?:ember)?|oct(?:ober)?|nov(?:ember)?|dec(?:ember)?)";
const DATE = new RegExp(`\\b20[2-3]\\d\\b|\\b\\d{1,2}(?:st|nd|rd|th)?\\s+${MON}\\b|\\b${MON}\\.?\\s+\\d{1,2}\\b|\\b\\d{1,2}[./-]\\d{1,2}[./-]20\\d{2}\\b`, "i");
const APP = /deadline|clos(?:e|es|ed|ing)\b|last date|apply|applica|admission|intake|registr|submi|call for|nominat|\bopens?\b|\bopened\b|round|cycle|starts?\b|start date|interview|selection|results?\b|exam(?:ination)?s?\b|due\b|until\b|cohort|session/i;
const HARD = /deadline|last date|closing date|applications? (?:are |is )?(?:now )?(?:open|closed)|call (?:is )?(?:open|closed)/i;
const MONEY = /(?:stipend|allowance|salary|tuition|fees?\b|waiver|per month|a month|monthly|per year|a year|annual|grant of|loan|scholarship (?:of|worth|amount))/i;
const AMOUNT = /(?:€|£|\$|₹|¥|EUR|USD|GBP|CHF|AUD|NZD|CAD|SGD|HK\$|NT\$|INR|Rs\.?|lakh|crore)\s?\d|\d[\d,.]*\s?(?:€|EUR|USD|GBP|CHF|AUD|lakh|crore)/i;
const ELIG = /MBBS|M\.B\.B\.S|MBChB|medical (?:degree|graduates?|students?|doctors?)|bachelor of medicine|eligib|who can apply|nationals? of|citizens? of|age limit|years of age|years old|under (?:the age of )?\d\d|not (?:be )?eligible/i;
// Citations ("et al.", a doi link) carry a year and words like "cycle" or
// "session" from their titles, so a lab homepage's publication list used to
// read as deadlines and churned every month (NCBS, November 2026).
const NOISE = /©|copyright|all rights reserved|cookie|privacy (?:policy|notice)|last (?:updated|modified)|page updated|visitors?\s*:|skip to (?:main )?content|subscribe to|sign up for (?:our )?newsletter|\bet al\b|doi\.org\//i;

function signals(text, max = 40) {
  const seen = new Set(), out = [];
  for (const raw of String(text || "").split("\n")) {
    const l = raw.replace(/\s+/g, " ").trim();
    if (l.length < 15 || l.length > 420 || NOISE.test(l)) continue;
    const keep = (DATE.test(l) && APP.test(l)) || HARD.test(l) || (MONEY.test(l) && AMOUNT.test(l)) || ELIG.test(l);
    if (!keep) continue;
    const k = norm(l);
    if (seen.has(k)) continue;
    seen.add(k); out.push(l.slice(0, 300));
    if (out.length >= max) break;
  }
  return out;
}

/* Two lines are the same line if they differ only in spacing, quote or dash
   style, or a trailing "More …" teaser. A site that reflows its HTML or swaps
   straight quotes for curly ones has not moved a deadline, and each such diff
   used to cost a human a look (NCBS's citations, DAAD's teasers). */
const norm = (l) => l.toLowerCase()
  .replace(/[‘’`´]/g, "'").replace(/[“”„]/g, '"').replace(/[–—−]/g, "-")
  .replace(/\s+/g, " ")
  .replace(/\s+([,.;:!?)\]"'])/g, "$1").replace(/([(\["])\s+/g, "$1")
  .replace(/\s*(?:\b(?:read|learn|find out|see|view)\s+more\b\s*(?:…|\.\.\.|»|›|>)?|\bmore\s*(?:…|\.\.\.|»|›|>))\s*$/, "")
  .replace(/[.,;:!·•…\s]+$/, "").trim();
const hasDates = (lines) => lines.some((l) => DATE.test(l) && (APP.test(l) || HARD.test(l)));

/* Lines NOISE rejects are dropped from both sides first, so a baseline saved
   before a NOISE rule existed does not report them as removed. */
function diff(before, after) {
  const keep = (arr) => (arr || []).filter((l) => !NOISE.test(l));
  const B = keep(before), A = keep(after);
  const a = new Set(B.map(norm)), b = new Set(A.map(norm));
  return {
    added: A.filter((l) => !a.has(norm(l))),
    removed: B.filter((l) => !b.has(norm(l)))
  };
}

module.exports = { fetchPage, viaReader, viaChrome, viaPdf, chromeBin, isGone, signals, diff, norm, hasDates, htmlToText, linksOf };
