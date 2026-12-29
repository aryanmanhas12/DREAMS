/* Finding your way (October 2026): the Countries view, Deadlines for your
   year, the search box (suggestions, aliases, "did you mean", no stored searches,
   the / key), the home doors, and view addresses with a working Back button.

     node tools/test/navigate.js

   Every number on these views is computed from data, so each check computes
   the same number from window.DB in the page and compares. Harness rules
   from CLAUDE.md: dc-tour-seen and dc-intro seeded (except the one context
   that proves a #view address skips the opening), selectors scoped, the
   mobile nav opened before a navlink is clicked, re-query after re-render. */
const { launch, serve } = require("../lib/browser");

const fails = [];
const ok = (cond, msg) => { if (!cond) fails.push(msg); return cond; };

async function nav(pg, view) {
  const sel = `#topnav .navlink[data-goto="${view}"]`;
  if (!(await pg.locator(sel).isVisible())) await pg.click("#navToggle");
  await pg.click(sel);
  await pg.waitForTimeout(350);
}
const active = (pg) => pg.evaluate(() => (document.querySelector(".view.is-active") || {}).id);
const hscroll = (pg) => pg.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);

(async () => {
  const site = await serve();
  const b = await launch();

  /* ── functional checks on a phone ── */
  const ctx = await b.newContext({ viewport: { width: 390, height: 844 }, reducedMotion: "reduce" });
  await ctx.addInitScript(() => {
    try {
      localStorage.setItem("dc-tour-seen", "1");
      sessionStorage.setItem("dc-intro", "1");
      localStorage.setItem("dc-sound-told", "1");
    } catch (e) {}
  });
  const pg = await ctx.newPage();
  const errs = [];
  pg.on("console", (m) => { if (m.type() === "error") errs.push(m.text()); });
  pg.on("pageerror", (e) => errs.push(String(e)));
  await pg.goto(site.url + "/", { waitUntil: "load" });
  await pg.waitForTimeout(400);

  // The doors: counts from data, and the home search lands in Browse.
  const claimCountries = await pg.$eval("#claimCountries", (e) => Number(e.textContent.replace(/\D/g, "")));
  const doorText = await pg.$eval('[data-door-text="countries"]', (e) => e.textContent);
  ok(doorText.startsWith(String(claimCountries) + " countries"), `countries door says "${doorText.slice(0, 30)}", page claims ${claimCountries}`);
  const chip = pg.locator("#doorTry .try-chip").first();
  const chipQ = await chip.getAttribute("data-q");
  const chipN = Number((await chip.locator(".try-n").textContent()).replace(/\D/g, ""));
  await chip.click();
  await pg.waitForTimeout(400);
  ok((await active(pg)) === "view-browse", "a try chip on the home page did not open Browse");
  ok((await pg.inputValue("#browseSearch")) === chipQ, "the try chip's term is not in the search box");
  const cnt = await pg.$eval("#browseCount", (e) => e.textContent);
  ok(cnt.startsWith(String(chipN) + " programme"), `chip "${chipQ}" promised ${chipN}, Browse says "${cnt.slice(0, 50)}"`);
  ok((await pg.evaluate(() => location.hash)) === "#browse", "Browse did not get its #browse address");

  // Back returns to the home page.
  await pg.goBack();
  await pg.waitForTimeout(400);
  ok((await active(pg)) === "view-intro", "Back from Browse did not return to the home page");

  // Countries: one tile per place, summing to every programme.
  await nav(pg, "countries");
  ok((await active(pg)) === "view-countries", "the Countries navlink did not open Countries");
  const cx = await pg.evaluate(() => {
    const D = window.DB, items = [].concat(D.study || [], D.funding || [], D.research || [], D.residency || [], D.equity || []);
    const per = {};
    items.forEach((i) => { per[i.country] = (per[i.country] || 0) + 1; });
    const tiles = [...document.querySelectorAll("#cxGrid .cx-tile")].map((t) => ({
      c: t.dataset.cx, n: Number(t.querySelector(".cx-n").firstChild.textContent.replace(/\D/g, ""))
    }));
    return { per, tiles, total: items.length };
  });
  ok(cx.tiles.length === Object.keys(cx.per).length, `${cx.tiles.length} tiles for ${Object.keys(cx.per).length} distinct places`);
  ok(cx.tiles.every((t) => cx.per[t.c] === t.n), "a country tile's route count differs from the data");
  ok(cx.tiles.reduce((n, t) => n + t.n, 0) === cx.total, "the tiles do not add up to every programme");

  // A region chip narrows the tiles to that region.
  await pg.click('#cxRegions .cx-rbtn[data-r="europe"]');
  await pg.waitForTimeout(250);
  const eu = await pg.$$eval("#cxGrid .cx-tile", (els) => els.map((e) => e.dataset.cx));
  ok(eu.length > 3 && eu.indexOf("India") === -1 && eu.indexOf("Germany") !== -1, "the Europe chip did not narrow the tiles to Europe");

  // A tile opens the place, with its programmes as full cards; Back to all.
  await pg.click('#cxGrid .cx-tile[data-cx="Germany"]');
  await pg.waitForTimeout(400);
  // The globe zooms in on the place it was asked for (it eases there).
  await pg.waitForTimeout(400);
  const de = await pg.evaluate(() => ({
    shown: !document.getElementById("cxDetail").hidden,
    h: (document.getElementById("cxDetailH") || {}).textContent,
    focus: document.activeElement && document.activeElement.id,
    cards: document.querySelectorAll("#cxDetail .card").length,
    toolsHidden: getComputedStyle(document.querySelector(".cx-tools")).display === "none",
    inView: Math.round(document.getElementById("cxDetail").getBoundingClientRect().top),
    stageTop: Math.round(document.querySelector(".cx-stage").getBoundingClientRect().top),
    stageBottom: Math.round(document.getElementById("cxGlobe").getBoundingClientRect().bottom)
  }));
  const deN = cx.per.Germany;
  ok(de.shown && de.h === "Germany", "the Germany tile did not open Germany");
  ok(de.cards === deN, `Germany shows ${de.cards} cards, the data has ${deN}`);
  ok(de.focus === "cxDetailH", "focus did not move to the place's heading");
  ok(de.toolsHidden, "the region chips stayed on screen over an open place");
  // On a phone the screen goes to the globe, with the place's page right under it.
  // (Ooh's bubble above it can still be typing, and grows, so allow for it.)
  ok(de.stageTop >= 0 && de.stageBottom <= 844, `the zooming globe is not wholly on screen (${de.stageTop} to ${de.stageBottom}px)`);
  ok(de.inView > 0 && de.inView < 844, `the open place starts ${de.inView}px down the screen, off the first screen`);
  await pg.click("#cxBack");
  await pg.waitForTimeout(300);
  ok(await pg.evaluate(() => document.activeElement && document.activeElement.dataset.cx === "Germany"), "All countries did not return focus to the Germany tile");

  // Deadlines for your year: with nothing chosen it opens on 1st-2nd prof.
  await nav(pg, "calendar");
  ok((await pg.getAttribute('#dlStages .fbtn[data-st="pre"]', "aria-pressed")) === "true", "with no year chosen, Deadlines did not open on 1st-2nd prof");
  await pg.click('#dlStages .fbtn[data-st=""]');
  await pg.waitForTimeout(150);
  ok((await pg.evaluate(() => localStorage.getItem("dc-year"))) === "any", "choosing Any year was not kept");
  await pg.click('#dlStages .fbtn[data-st="pre"]');
  await pg.waitForTimeout(250);
  const dl = await pg.evaluate(() => {
    const D = window.DB, items = [].concat(D.study || [], D.funding || [], D.research || [], D.residency || [], D.equity || []);
    const m = new Date().getMonth() + 1, n1 = (m % 12) + 1, n2 = (n1 % 12) + 1;
    const urg = (i) => i.noOpenCall ? "none" : !i.deadlineMonths || !i.deadlineMonths.length || i.deadlineMonths.length >= 12 ? "always"
      : i.deadlineMonths.indexOf(m) !== -1 ? "open" : (i.deadlineMonths.indexOf(n1) !== -1 || i.deadlineMonths.indexOf(n2) !== -1) ? "soon" : "closed";
    const pre = items.filter((i) => !i.stages || i.stages.indexOf("pre") !== -1);
    const soon = pre.filter((i) => urg(i) === "open" || urg(i) === "soon").length;
    const ORDER = ["pre", "clin", "intern", "grad", "pg"];
    const last = items.filter((i) => i.stages && i.stages.indexOf("pre") !== -1 && !i.stages.some((s) => ORDER.indexOf(s) > 1)).length;
    return {
      soon, last,
      count: document.getElementById("dlCount").textContent,
      lastRows: document.querySelectorAll("#dlLast .dl-row").length,
      stored: localStorage.getItem("dc-year"),
      bars: document.querySelectorAll("#dlStrip .dl-bar").length
    };
  });
  ok(dl.count.startsWith(String(dl.soon) + " open now"), `closing-soon count "${dl.count.slice(0, 40)}", the data gives ${dl.soon} for 1st-2nd prof`);
  ok(dl.lastRows === dl.last, `last chance lists ${dl.lastRows}, the data gives ${dl.last} student-only entries`);
  ok(dl.stored === "pre", "the year picked was not kept");
  ok(dl.bars === 6, `the month strip has ${dl.bars} bars, not 6`);
  await pg.click("#dlStrip .dl-bar >> nth=2");
  await pg.waitForTimeout(200);
  ok(/with a window in/.test(await pg.$eval("#dlCount", (e) => e.textContent)), "a month bar did not narrow the list to that month");
  await pg.reload({ waitUntil: "load" });
  await pg.waitForTimeout(400);
  ok((await active(pg)) === "view-calendar", "reloading #calendar did not reopen Deadlines");
  ok((await pg.getAttribute('#dlStages .fbtn[data-st="pre"]', "aria-pressed")) === "true", "the kept year was not restored on reload");

  // Search: suggestions by keyboard, a country picked from them.
  await nav(pg, "browse");
  await pg.click("#browseSearch");
  await pg.keyboard.type("germ", { delay: 20 });
  await pg.waitForTimeout(200);
  const sg = await pg.$$eval("#searchSuggest .sg-opt", (els) => els.map((e) => e.textContent));
  ok(sg.length && /^Germany/.test(sg[0]), `typing "germ" suggested ${JSON.stringify(sg.slice(0, 2))}`);
  ok((await pg.getAttribute("#browseSearch", "aria-expanded")) === "true", "the search box did not say its suggestions are open");
  await pg.keyboard.press("ArrowDown");
  ok((await pg.getAttribute("#browseSearch", "aria-activedescendant")) === "sg-0", "ArrowDown did not move to the first suggestion");
  await pg.keyboard.press("Enter");
  await pg.waitForTimeout(300);
  ok(/Germany/.test(await pg.$eval("#activeCountry", (e) => e.textContent)), "picking the Germany suggestion did not filter to Germany");
  await pg.click("#livingThere");
  await pg.waitForTimeout(700);
  ok((await active(pg)) === "view-countries" && (await pg.$eval("#cxDetailH", (e) => e.textContent)) === "Germany", "Living in Germany did not open Germany's page");

  // Aliases, facts and "did you mean". The Germany filter is still on (a
  // filter stays until it is cleared, with its chip saying so); clear it.
  await nav(pg, "browse");
  if (await pg.$("#clearCountry")) { await pg.click("#clearCountry"); await pg.waitForTimeout(200); }
  const probe = async (q) => {
    await pg.fill("#browseSearch", q);
    await pg.press("#browseSearch", "Enter");
    await pg.waitForTimeout(250);
    return pg.$eval("#browseCount", (e) => e.textContent);
  };
  const freeN = await pg.evaluate(() => {
    const D = window.DB;
    return [].concat(D.study || [], D.funding || [], D.research || [], D.residency || [], D.equity || []).filter((i) => i.zeroCost || i.funding === "free").length;
  });
  ok((await probe("free")).startsWith(freeN + " programme"), `"free" did not return the ${freeN} entries that cost nothing`);
  ok(!/^0 /.test(await probe("uk scholarships")), `"uk scholarships" found nothing`);
  ok(!/^0 /.test(await probe("phd germany")), `"phd germany" found nothing`);
  // What a call accepts (December 2026): two chips drawn from the FILTERS
  // table, the same facts reachable by the words people type, and a line on
  // the card. Counts come from the data, like everything else here.
  await pg.fill("#browseSearch", "");
  await pg.waitForTimeout(300);
  for (const [f, what] of [["abstract", "abstract"], ["review", "review"]]) {
    await pg.click(`#filters .fbtn[data-f="${f}"]`);
    await pg.waitForTimeout(150);
    const want = await pg.evaluate((w) => ["study", "funding", "research", "residency", "equity"]
      .flatMap((k) => window.DB[k]).filter((x) => (x.takes || []).includes(w)).length, what);
    const got = await pg.$$eval("#browseCards .card", (c) => c.length);
    ok(want >= 5 && got === want, `the "${f}" filter shows ${got} cards, the data has ${want}`);
    ok(await pg.$$eval("#browseCards .card", (c) => c.every((x) => /What you send or do/.test(x.textContent))), `a card under "${f}" does not say what the call accepts`);
  }
  await pg.click('#filters .fbtn[data-f="all"]');
  await pg.fill("#browseSearch", "systematic reviews");
  await pg.waitForTimeout(300);
  const rev = await pg.evaluate(() => ({ top: document.querySelectorAll("#browseCards .card").length, says: document.querySelector("#browseCount").textContent }));
  ok(rev.top >= 5 && !/has every word/.test(rev.says), `searching "systematic reviews" found ${rev.top} (${rev.says.slice(0, 60)})`);
  const sug = await pg.$$eval("#searchSuggest .sg-opt", (l) => l.map((x) => x.textContent));
  ok(sug.some((x) => /Takes a systematic review/.test(x)), `typing "systematic reviews" did not suggest the filter: ${sug.slice(0, 4).join(" | ")}`);

  await probe("psychaitry");
  const dym = await pg.$("#browseCards [data-dym]");
  ok(!!dym && (await dym.getAttribute("data-dym")) === "psychiatry", `"psychaitry" did not offer "psychiatry"`);
  if (dym) {
    await dym.click();
    await pg.waitForTimeout(250);
    ok(!/^0 /.test(await pg.$eval("#browseCount", (e) => e.textContent)), "the did-you-mean search found nothing");
  }

  // Searches are never remembered (the owner's rule).
  await probe("ICMR");
  ok(await pg.evaluate(() => localStorage.getItem("dc-searches") === null), "a search was stored in this browser");

  // Suggestions answer first letters and the names people type.
  const suggest = async (q) => {
    await pg.fill("#browseSearch", "");
    await pg.click("#browseSearch");
    await pg.keyboard.type(q, { delay: 15 });
    await pg.waitForTimeout(150);
    return pg.$$eval("#searchSuggest .sg-opt .sg-label", (els) => els.map((e) => e.textContent));
  };
  const u = await suggest("u");
  ok(u.indexOf("United States") !== -1 && u.indexOf("United Kingdom") !== -1, `typing "u" suggested ${JSON.stringify(u)}`);
  ok((await suggest("ger"))[0] === "Germany", `typing "ger" did not put Germany first`);
  ok((await suggest("americ")).indexOf("United States") !== -1, `typing "americ" did not suggest the USA`);
  ok((await suggest("dubai")).indexOf("Gulf states") !== -1, `typing "dubai" did not suggest the Gulf`);
  ok((await suggest("brain")).indexOf("Neuroscience") !== -1, `typing "brain" did not suggest Neuroscience`);
  await pg.keyboard.press("Escape");

  // Back to top: hidden at the top, shown well down a long list, and it works.
  await pg.fill("#browseSearch", "");
  await pg.press("#browseSearch", "Enter");
  await pg.waitForTimeout(300);
  ok(await pg.evaluate(() => document.getElementById("toTop").hidden), "Back to top shows at the top of the page");
  await pg.evaluate(() => window.scrollTo(0, 4000));
  await pg.waitForTimeout(250);
  ok(!(await pg.evaluate(() => document.getElementById("toTop").hidden)), "Back to top did not appear far down the list");
  await pg.click("#toTop");
  await pg.waitForTimeout(400);
  ok((await pg.evaluate(() => window.scrollY)) < 5, "Back to top did not return to the top");

  // The Countries globe zooms with its buttons and answers a tap.
  await nav(pg, "countries");
  await pg.waitForTimeout(300);
  const g0 = await pg.evaluate(() => document.getElementById("cxGlobe").toDataURL().length);
  await pg.click("#cxZoomIn");
  await pg.waitForTimeout(700);
  const g1 = await pg.evaluate(() => document.getElementById("cxGlobe").toDataURL().length);
  ok(g0 !== g1, "Zoom in did not change the Countries globe");
  await pg.click("#cxZoomWorld");
  await pg.waitForTimeout(300);

  // The / key, from the home page.
  await pg.click("#brandHome");
  await pg.waitForTimeout(400);
  await pg.keyboard.press("/");
  await pg.waitForTimeout(500);
  ok((await active(pg)) === "view-browse" && (await pg.evaluate(() => document.activeElement.id)) === "browseSearch", "/ did not jump to the search box");

  ok(!errs.length, "console errors: " + errs.slice(0, 3).join(" | "));
  await ctx.close();

  /* ── a #view address skips the opening and lands on its view ── */
  const fresh = await b.newContext({ viewport: { width: 390, height: 844 } });
  await fresh.addInitScript(() => { try { localStorage.setItem("dc-tour-seen", "1"); localStorage.setItem("dc-sound", "off"); } catch (e) {} });
  const fp = await fresh.newPage();
  await fp.goto(site.url + "/#countries", { waitUntil: "load" });
  await fp.waitForTimeout(600);
  ok(!(await fp.evaluate(() => document.documentElement.classList.contains("intro-on"))), "a #countries address still played the opening");
  ok((await active(fp)) === "view-countries", "a #countries address did not open Countries");
  await fresh.close();

  /* ── FLIP: a re-sorted list glides, then rests; reduced motion just changes ── */
  for (const rm of ["no-preference", "reduce"]) {
    const c = await b.newContext({ viewport: { width: 1280, height: 900 }, reducedMotion: rm });
    await c.addInitScript(() => { try { localStorage.setItem("dc-tour-seen", "1"); sessionStorage.setItem("dc-intro", "1"); localStorage.setItem("dc-sound-told", "1"); } catch (e) {} });
    const p = await c.newPage();
    await p.goto(site.url + "/#countries", { waitUntil: "load" });
    await p.waitForTimeout(1500);   // the first entrance has played
    await p.click('#cxRegions .cx-rbtn[data-r="europe"]');
    const moving = await p.evaluate(() => document.getAnimations().filter((a) => a.effect && a.effect.target && a.effect.target.classList && a.effect.target.classList.contains("cx-tile")).length);
    await p.waitForTimeout(700);
    const left = await p.evaluate(() => document.getAnimations().filter((a) => a.playState === "running" && a.effect && a.effect.target && a.effect.target.closest && a.effect.target.closest("#cxGrid")).length);
    if (rm === "no-preference") {
      ok(moving > 0, "changing region did not glide the country tiles");
      ok(left === 0, `${left} tile animations still running 700ms after the change`);
    } else ok(moving === 0, "tiles animated under reduced motion");
    await c.close();
  }

  /* ── the calendar file (December 2026). Nothing tested it, and every round
     open on the day of export got "Window opens" on the 1st of the current
     month: a date already past, with its alarm a week before that. Now a
     round open today must get a closing reminder (on its `closes` day when it
     has one), everything else the start of its next window, no reminder may
     fall before today, and every line keeps RFC 5545's 75-octet limit. ── */
  {
    const { load, urgencyFor } = require("../lib/data");
    const { items } = load();
    const u = urgencyFor();
    const dated = items.filter((i) => !i.noOpenCall && i.deadlineMonths && i.deadlineMonths.length && i.deadlineMonths.length < 12);
    const open = dated.filter((i) => u(i) === "open");
    const pick = [...open.filter((i) => i.closes).slice(0, 2), ...open.filter((i) => !i.closes).slice(0, 2),
      ...dated.filter((i) => u(i) !== "open").slice(0, 2)];
    const c = await b.newContext({ viewport: { width: 390, height: 844 }, reducedMotion: "reduce", acceptDownloads: true });
    await c.addInitScript((ids) => { try {
      localStorage.setItem("dc-tour-seen", "1"); sessionStorage.setItem("dc-intro", "1"); localStorage.setItem("dc-sound-told", "1");
      localStorage.setItem("dc-shortlist", JSON.stringify(ids));
    } catch (e) {} }, pick.map((i) => i.id));
    const p = await c.newPage();
    await p.goto(site.url + "/#shortlist", { waitUntil: "load" });
    await p.waitForTimeout(500);
    const [dl] = await Promise.all([p.waitForEvent("download"), p.click("#icsBtn")]);
    const raw = require("fs").readFileSync(await dl.path(), "utf8");
    const long = raw.split("\r\n").filter((l) => Buffer.byteLength(l, "utf8") > 75);
    ok(!long.length, `${long.length} calendar lines run past 75 octets`);
    const lines = raw.replace(/\r\n /g, "").split("\r\n");
    const now = new Date();
    const today = Number(`${now.getFullYear()}${String(now.getMonth() + 1).padStart(2, "0")}${String(now.getDate()).padStart(2, "0")}`);
    const events = [];
    let ev = null;
    for (const l of lines) {
      if (l === "BEGIN:VEVENT") ev = {};
      else if (l === "END:VEVENT") { events.push(ev); ev = null; }
      else if (ev) {
        const k = l.slice(0, l.indexOf(":")), v = l.slice(l.indexOf(":") + 1);
        if (k === "UID") ev.uid = v; else if (k === "DTSTART;VALUE=DATE") ev.start = Number(v);
        else if (k === "SUMMARY") ev.summary = v; else if (k === "TRIGGER") ev.lead = Number((v.match(/(\d+)D/) || [0, 0])[1]);
      }
    }
    ok(events.length === pick.length, `the calendar holds ${events.length} events for ${pick.length} saved dated programmes`);
    for (const e of events) {
      ok(e.start >= today, `"${e.summary}" is dated ${e.start}, before today`);
      if (e.lead) {
        const s = String(e.start), alarm = new Date(+s.slice(0, 4), +s.slice(4, 6) - 1, +s.slice(6, 8) - e.lead);
        ok(alarm >= new Date(now.getFullYear(), now.getMonth(), now.getDate()), `"${e.summary}" has a reminder ${e.lead} days ahead, which falls before today`);
      }
    }
    for (const i of pick) {
      const e = events.find((x) => x.uid && x.uid.startsWith(i.id + "-"));
      if (!ok(!!e, `no calendar event for ${i.id}`)) continue;
      if (u(i) === "open") {
        ok(/^Closes/.test(e.summary), `${i.id} is open today but its reminder says "${e.summary}"`);
        if (i.closes) ok(e.start === Number(i.closes.replace(/-/g, "")), `${i.id} closes ${i.closes} but its reminder is dated ${e.start}`);
      } else ok(/^Window opens/.test(e.summary), `${i.id} is not open but its reminder says "${e.summary}"`);
    }
    await c.close();
  }

  /* ── no sideways scroll on the new views, both themes, three widths ── */
  for (const w of [320, 768, 1280]) {
    for (const theme of ["dark", "light"]) {
      const c = await b.newContext({ viewport: { width: w, height: 800 }, reducedMotion: "reduce" });
      await c.addInitScript((t) => { try {
        localStorage.setItem("dc-tour-seen", "1"); sessionStorage.setItem("dc-intro", "1");
        localStorage.setItem("dc-theme", t); localStorage.setItem("dc-sound-told", "1");
      } catch (e) {} }, theme);
      const p = await c.newPage();
      await p.goto(site.url + "/", { waitUntil: "load" });
      await p.waitForTimeout(300);
      ok((await hscroll(p)) <= 0, `${w}/${theme} home (doors) scrolls sideways`);
      await nav(p, "countries");
      ok((await hscroll(p)) <= 0, `${w}/${theme} countries scrolls sideways`);
      await p.click('#cxGrid .cx-tile[data-cx="India"]');
      await p.waitForTimeout(300);
      ok((await hscroll(p)) <= 0, `${w}/${theme} an open country scrolls sideways`);
      await nav(p, "calendar");
      await p.click('#dlStages .fbtn[data-st="clin"]');
      ok((await hscroll(p)) <= 0, `${w}/${theme} deadlines scrolls sideways`);
      await nav(p, "browse");
      await p.click("#browseSearch");
      await p.keyboard.type("public health", { delay: 10 });
      await p.waitForTimeout(250);
      ok((await hscroll(p)) <= 0, `${w}/${theme} browse with suggestions open scrolls sideways`);
      await c.close();
    }
  }

  await b.close();
  site.close();
  fails.forEach((f) => console.log("  ✗ " + f));
  console.log(fails.length ? `${fails.length} FAILED: finding-your-way checks` : "PASS: countries, deadlines for your year, search, doors and view addresses");
  process.exitCode = fails.length ? 1 : 0;
})();
