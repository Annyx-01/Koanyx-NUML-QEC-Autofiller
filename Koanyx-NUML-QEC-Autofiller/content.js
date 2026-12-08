(() => {
  "use strict";

  /* ---------- 1. Strict page detection (exact origin + exact paths only) ---------- */
  if (window.top !== window) return;                              // never run inside iframes
  if (location.origin !== "https://v2portals.numl.edu.pk") return;
  const path = location.pathname.toLowerCase().replace(/\/+$/, "");
  const IS_SURVEY = path === "/studentportal/surveyview";         // the form itself
  const IS_LIST   = /^\/studentportal\/survey\/\d+$/.test(path);  // .../survey/1 list page
  if (!IS_SURVEY && !IS_LIST) return;

  /* ---------- 2. Settings ---------- */
  const BEST = ["strongly agree", "excellent", "very good", "always", "very satisfied", "outstanding"];
  const DEFAULT_COMMENTS = [
    "Excellent teacher. The course was well organized and the concepts were explained very clearly.",
    "Very cooperative and punctual. The teaching style helped me understand the subject deeply.",
    "Great course delivery with practical examples. I learned a lot and would recommend this teacher.",
    "Outstanding teaching and always ready to help students. Keep up the great work.",
    "The lectures were engaging, well prepared and easy to follow. Thank you for your guidance."
  ];
  const LOGO = "data:image/png;base64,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";
  const MAX_SURVEYS = 30, RUN_TTL = 30 * 60 * 1000;

  /* ---------- 3. Validated storage (never trust stored data) ---------- */
  const store = {
    async get(k) { try { return (await chrome.storage.local.get(k))[k]; } catch { return undefined; } },
    async set(o) { try { await chrome.storage.local.set(o); } catch {} }
  };
  const cleanState = s => {
    s = s && typeof s === "object" ? s : {};
    const started = Number(s.startedAt) || 0;
    return {
      active: s.active === true && Date.now() - started < RUN_TTL,
      autoSubmit: s.autoSubmit === true,
      includeSubmitted: s.includeSubmitted === true,
      processed: Array.isArray(s.processed) ? s.processed.filter(x => typeof x === "string").slice(0, 100) : [],
      count: Number.isInteger(s.count) ? Math.min(Math.max(s.count, 0), MAX_SURVEYS) : 0,
      startedAt: started
    };
  };
  const cleanComments = c =>
    (Array.isArray(c) ? c : []).filter(x => typeof x === "string").map(x => x.trim().slice(0, 500)).filter(Boolean).slice(0, 20);

  /* ---------- 4. Helpers ---------- */
  const sleep = ms => new Promise(r => setTimeout(r, ms));
  const visible = el => !!(el && (el.offsetWidth || el.offsetHeight || el.getClientRects().length));
  const pick = a => a[Math.floor(Math.random() * a.length)];
  async function waitFor(fn, timeout = 8000) {
    const end = Date.now() + timeout;
    while (Date.now() < end) { const v = fn(); if (v) return v; await sleep(250); }
    return null;
  }
  let host; // our UI host element (excluded from all page scanning)
  const mine = el => host && host.contains(el);

  /* ---------- 5. Form filling ---------- */
  const labelOf = r =>
    (r.parentElement?.querySelector(".text")?.textContent || r.nextElementSibling?.textContent || r.value || "")
      .trim().toLowerCase();

  function setText(el, value) {
    const proto = el.tagName === "TEXTAREA" ? HTMLTextAreaElement.prototype : HTMLInputElement.prototype;
    Object.getOwnPropertyDescriptor(proto, "value").set.call(el, value);
    el.dispatchEvent(new Event("input", { bubbles: true }));
    el.dispatchEvent(new Event("change", { bubbles: true }));
  }

  function fillForm(comments) {
    const res = { questions: 0, answered: 0, comments: 0, dropdowns: 0 };

    const groups = new Map();
    document.querySelectorAll('input[type="radio"]').forEach(r => {
      if (mine(r)) return;
      if (!groups.has(r.name)) groups.set(r.name, []);
      groups.get(r.name).push(r);
    });
    groups.forEach(list => {
      res.questions++;
      const best = list.find(r => BEST.includes(labelOf(r))) || list[list.length - 1];
      if (!best.checked) best.click();
      if (best.checked) res.answered++;
    });

    document.querySelectorAll("select").forEach(sel => {
      if (mine(sel)) return;
      const opts = [...sel.options].filter(o => o.value && o.value !== "0" && o.value !== "-1");
      if (!opts.length) return;
      const best = opts.find(o => BEST.some(b => o.text.toLowerCase().includes(b))) || opts[opts.length - 1];
      sel.value = best.value;
      sel.dispatchEvent(new Event("change", { bubbles: true }));
      res.dropdowns++;
    });

    const pool = comments.length ? comments : DEFAULT_COMMENTS;
    document.querySelectorAll('textarea, input[type="text"]').forEach(el => {
      if (mine(el) || el.readOnly || el.disabled || !visible(el) || el.value.trim()) return;
      setText(el, pick(pool));
      res.comments++;
    });
    return res;
  }

  function unanswered() {
    const ids = (document.getElementById("ctl00_ContentPlaceHolder1_hdnquesIds")?.value || "").split(",").filter(Boolean);
    return ids.filter(id => {
      const td = document.getElementById("ques" + id);
      if (!td) return false;
      return !(td.querySelector("input:checked") ||
        [...td.querySelectorAll("textarea")].some(t => t.value.trim()) ||
        [...td.querySelectorAll("select")].some(x => Number(x.value) > 0));
    });
  }

  async function submitFlow() {
    const submit = document.getElementById("btnSubmit");
    if (!submit) throw new Error("Submit button not found");
    submit.click();
    const confirmBtn = await waitFor(() => { const b = document.getElementById("btnCfConfirm"); return visible(b) ? b : null; }, 8000);
    if (!confirmBtn) throw new Error("Some questions are unanswered, so the portal blocked the submit");
    confirmBtn.click();
    const back = await waitFor(() => { const b = document.getElementById("btnbackToPortal"); return visible(b) ? b : null; }, 25000);
    if (!back) throw new Error("No success message from the portal");
    await sleep(600);
    back.click(); // portal navigates back to Survey/1
  }

  /* ---------- 6. Survey-list detection (survey/1 table: Feedback|Session|Course|Faculty|From|To|Status|Form) ---------- */
  const CLICKABLE = 'a, button, input[type="button"], input[type="submit"], input[type="image"], [onclick], img, i';
  function findPending(state) {
    const out = [], seen = new Set();
    const add = (el, key, label) => {
      if (!el || seen.has(key) || state.processed.includes(key)) return;
      seen.add(key); out.push({ el, key: key.slice(0, 160), label: label.slice(0, 70) });
    };

    // A) exact: read the table by its headers
    document.querySelectorAll("table").forEach(tbl => {
      if (mine(tbl)) return;
      const rows = [...tbl.querySelectorAll("tr")];
      const head = rows.find(tr => { const t = tr.innerText.toLowerCase(); return t.includes("status") && t.includes("form") && t.includes("course"); });
      if (!head) return;
      const names = [...head.children].map(c => c.innerText.trim().toLowerCase());
      const idx = re => names.findIndex(n => re.test(n));
      const iStatus = idx(/status/), iForm = idx(/^form$/), iCourse = idx(/course/), iFac = idx(/faculty/), iFeed = idx(/feedback/);
      if (iStatus < 0) return;
      rows.forEach(tr => {
        if (tr === head) return;
        const cells = [...tr.children];
        if (cells.length <= iStatus) return;
        const status = cells[iStatus].innerText.trim().toLowerCase();
        if (!status || (!state.includeSubmitted && /submitted|completed|done/.test(status))) return;   // only NOT-submitted rows (unless asked)
        const scope = iForm >= 0 && cells[iForm] ? cells[iForm] : tr;
        // the Form column holds an icon (clipboard-check): prefer real links/buttons, then svg/img/icon, then the cell itself
        const el = [...scope.querySelectorAll('a, button, input, [onclick], [role="button"]')].find(visible)
          || [...scope.querySelectorAll("svg, img, i, span")].find(visible)
          || (scope !== tr && (scope.children.length || scope.innerText.trim()) ? scope : null);
        if (!el) return;
        const txt = i => (i >= 0 && cells[i] ? cells[i].innerText.trim() : "");
        const label = [txt(iFeed), txt(iCourse), txt(iFac)].filter(Boolean).join(" – ") + (state.includeSubmitted ? " [" + status + "]" : "");
        add(el, [txt(iFeed), txt(iCourse), txt(iFac)].join(" | "), label || status);
      });
    });
    if (out.length) return out;

    // B) fallback heuristic if the table layout is different
    document.querySelectorAll('a[href], button, input[type="button"], input[type="submit"]').forEach(el => {
      if (mine(el) || !visible(el)) return;
      if (el.closest("nav, header, footer, .sidebar, .navbar, .nav, .dropdown-menu, #side-menu")) return;
      const label = (el.value || el.innerText || el.title || "").replace(/\s+/g, " ").trim();
      if (!label || label.length > 60) return;
      const href = (el.getAttribute("href") || "").toLowerCase();
      if (!(/\b(fill|start|take|attempt|evaluat|feedback|give|open)\b/i.test(label) || /surveyview/.test(href))) return;
      if (/dashboard|log ?out|sign ?out|home|profile|back|menu|help|print/i.test(label)) return;
      const row = el.closest("tr, li, .panel, .card, .list-group-item") || el.parentElement;
      const rowText = (row?.innerText || label).replace(/\s+/g, " ").trim();
      if (/\b(completed|submitted|done|already)\b/i.test(rowText)) return;
      add(el, rowText, rowText);
    });
    return out;
  }

  /* ---------- 7. UI (closed Shadow DOM: page scripts cannot read or click it) ---------- */
  const h = (tag, props = {}, ...kids) => {
    const e = document.createElement(tag);
    Object.entries(props).forEach(([k, v]) => (k === "class" ? (e.className = v) : (e[k] = v)));
    kids.forEach(k => e.append(k));
    return e;
  };
  const CSS = `
    :host{all:initial}
    .box{position:fixed;right:16px;bottom:16px;width:290px;z-index:2147483647;background:#2b100b;color:#f6e9e1;
      border:1px solid #7a2d18;border-radius:12px;font:13px/1.4 Segoe UI,Arial,sans-serif;box-shadow:0 8px 28px #0008}
    .hd{display:flex;justify-content:space-between;align-items:center;padding:10px 12px;border-bottom:1px solid #4a1a10;font-weight:700;gap:8px}
    .hd .t{display:flex;align-items:center;gap:8px;color:#f0a37e;font-size:13px}.hd img{width:26px;height:26px;border-radius:6px;border:1px solid #7a2d18}.hd button{all:unset;cursor:pointer;color:#bbb;padding:0 4px}
    .bd{padding:12px;display:flex;flex-direction:column;gap:8px}
    button.b{all:unset;box-sizing:border-box;text-align:center;cursor:pointer;padding:10px;border-radius:8px;font-weight:700;background:#8a2f16;color:#fff}
    button.b.o{background:#c04000}button.b.g{background:#4a1a10;color:#e8d3c8}button.b.r{background:#7f1d1d}
    button.b:hover{filter:brightness(1.12)}
    label{display:flex;gap:6px;align-items:center;cursor:pointer}
    textarea{width:100%;box-sizing:border-box;height:90px;background:#170705;color:#f1e3da;border:1px solid #7a2d18;border-radius:6px;padding:6px;font:12px Segoe UI}
    .log{background:#170705;border-radius:6px;padding:8px;min-height:34px;color:#d9bfb1;font-size:12px;white-space:pre-wrap}
    .tiny{font-size:11px;color:#a98a7b}.hide{display:none}
    .rv{max-height:220px;overflow:auto;background:#170705;border-radius:6px;padding:4px;font-size:11.5px}
    .rv .hh{padding:4px 6px;color:#f0a37e;font-weight:700}
    .rv .it{padding:5px 6px;border-bottom:1px solid #3a150d;cursor:pointer}.rv .it:hover{background:#2b100b}
    .rv .it b{color:#f0a37e}.rv .it.bad b{color:#ff7b7b}.rv .it span{display:block;color:#d9bfb1}
    .foot{border-top:1px solid #4a1a10;padding:8px 12px;font-size:11px;color:#a98a7b;text-align:center}
    .foot a{color:#f0a37e;text-decoration:none;font-weight:700}.foot a:hover{text-decoration:underline}
  `;
  let logEl;
  const log = m => { if (logEl) logEl.textContent = m; };
  const trusted = fn => e => { if (e.isTrusted) fn(e); };   // ignore synthetic clicks from page scripts

  let reviewEl;
  const ansText = r => (r.parentElement?.querySelector(".text")?.textContent || r.value || "").trim();
  function reviewItems() {
    const ids = (document.getElementById("ctl00_ContentPlaceHolder1_hdnquesIds")?.value || "").split(",").filter(Boolean);
    return ids.map(id => {
      const q = (document.querySelector("#quesHead" + id + " i")?.textContent || "").trim();
      const td = document.getElementById("ques" + id);
      const parts = [];
      if (td) {
        td.querySelectorAll("input:checked").forEach(r => parts.push(ansText(r)));
        td.querySelectorAll("textarea").forEach(t => { if (t.value.trim()) parts.push("“" + t.value.trim() + "”"); });
        td.querySelectorAll("select").forEach(x => { if (Number(x.value) > 0) parts.push(x.options[x.selectedIndex].text); });
      }
      return { id, q, a: parts.join(", ") };
    });
  }
  function renderReview() {
    if (!reviewEl) return;
    const items = reviewItems();
    reviewEl.textContent = "";
    const bad = items.filter(i => !i.a).length;
    reviewEl.append(h("div", { class: "hh", textContent: `Review: ${items.length - bad}/${items.length} answered` + (bad ? ` – ${bad} missing` : " ✔") }));
    items.forEach(i => {
      const row = h("div", { class: "it" + (i.a ? "" : " bad") }, h("b", { textContent: `${i.id}. ` }), document.createTextNode(i.q), h("span", { textContent: i.a || "⚠ not answered" }));
      row.addEventListener("click", () => document.getElementById("quesHead" + i.id)?.scrollIntoView({ behavior: "smooth", block: "center" }));
      reviewEl.append(row);
    });
    reviewEl.classList.remove("hide");
  }
  const GITHUB = "https://github.com/Annyx-01";

  function buildPanel(state, settings) {
    host = document.createElement("div");
    const root = host.attachShadow({ mode: "closed" });
    const body = h("div", { class: "bd" });
    logEl = h("div", { class: "log", textContent: "Ready." });
    const toggle = h("button", { textContent: "–", title: "Minimise" });
    toggle.addEventListener("click", trusted(() => { body.classList.toggle("hide"); toggle.textContent = body.classList.contains("hide") ? "+" : "–"; }));
    root.append(h("style", { textContent: CSS }),
      h("div", { class: "box" },
        h("div", { class: "hd" }, h("span", { class: "t" }, h("img", { src: LOGO, alt: "" }), document.createTextNode("Koanyx NUML QEC Autofiller")), toggle), body));

    // comments editor (shared)
    const commentsBox = h("textarea", { value: (settings.comments.length ? settings.comments : DEFAULT_COMMENTS).join("\n") });
    const saveC = h("button", { class: "b g", textContent: "Save comments" });
    saveC.addEventListener("click", trusted(async () => {
      const list = cleanComments(commentsBox.value.split("\n"));
      settings.comments = list; await store.set({ settings: { comments: list } });
      log(`Saved ${list.length} comment(s).`);
    }));
    const det = h("details", {}, h("summary", { textContent: "Comments (one per line)", style: "cursor:pointer" }), commentsBox, saveC);

    reviewEl = h("div", { class: "rv hide" });
    if (IS_SURVEY) {
      const fill = h("button", { class: "b o", textContent: "Fill this survey" });
      const review = h("button", { class: "b g", textContent: "👁 Review answers" });
      const fillSub = h("button", { class: "b", textContent: "Fill + Submit" });
      fill.addEventListener("click", trusted(() => { const r = fillForm(settings.comments); renderReview(); log(summary(r) + "\nReview below, then press Submit."); }));
      review.addEventListener("click", trusted(() => { renderReview(); log("Click an item to jump to that question."); }));
      fillSub.addEventListener("click", trusted(async () => {
        if (!confirm("Fill and SUBMIT this survey now? Responses cannot be changed afterwards.")) return;
        const r = fillForm(settings.comments);
        const miss = unanswered();
        if (miss.length) { renderReview(); return log("Not submitted: question(s) " + miss.join(", ") + " need an answer."); }
        log(summary(r) + "\nSubmitting…");
        try { await submitFlow(); } catch (e) { log("Stopped: " + e.message); }
      }));
      body.append(fill, review, fillSub, reviewEl, det, logEl,
        h("div", { class: "tiny", textContent: "Runs only on the NUML portal. Sends nothing anywhere." }));
    } else {
      const info = h("div", { textContent: "Scanning…", style: "white-space:pre-wrap" });
      const incl = h("input", { type: "checkbox", checked: false });
      const fillRev = h("button", { class: "b o", textContent: "👁 Fill ALL – Review first" });
      const fillSub = h("button", { class: "b", textContent: "⚡ Fill + Submit ALL" });
      const stop = h("button", { class: "b r", textContent: "Stop" });
      const refresh = () => {
        const p = findPending({ processed: [], includeSubmitted: incl.checked });
        info.textContent = p.length ? `Detected ${p.length} survey(s):\n• ` + p.slice(0, 6).map(x => x.label).join("\n• ") + (p.length > 6 ? "\n…" : "") : "No pending surveys detected.";
      };
      setTimeout(refresh, 800);
      incl.addEventListener("change", trusted(refresh));
      const start = async wantSubmit => {
        const st = { active: true, autoSubmit: wantSubmit, includeSubmitted: incl.checked, processed: [], count: 0, startedAt: Date.now() };
        const p = findPending(st);
        if (!p.length) return log("Nothing to fill. Tick 'Also open Submitted rows' to re-open finished ones.");
        if (incl.checked && !confirm("You chose to re-open already-SUBMITTED surveys. The portal may reject or overwrite them. Continue?")) return;
        if (wantSubmit && !confirm(`This will fill AND SUBMIT up to ${p.length} survey(s). Submitted responses cannot be changed. Continue?`)) return;
        await store.set({ runState: st });
        location.reload();
      };
      fillRev.addEventListener("click", trusted(() => start(false)));
      fillSub.addEventListener("click", trusted(() => start(true)));
      stop.addEventListener("click", trusted(async () => { await store.set({ runState: { active: false } }); log("Stopped."); }));
      body.append(info, h("label", {}, incl, document.createTextNode("Also open Submitted rows")),
        fillRev, fillSub, stop, det, logEl,
        h("div", { class: "tiny", textContent: "Review mode fills each survey and waits for you to check & press Submit." }));
    }
    root.querySelector(".box").append(h("div", { class: "foot" }, document.createTextNode("Made by "),
      h("a", { href: GITHUB, target: "_blank", rel: "noopener noreferrer", textContent: "Annyx-01" }),
      document.createTextNode(" · github.com/Annyx-01")));
    document.documentElement.appendChild(host);
  }
  const summary = r => `Answered ${r.answered}/${r.questions}` + (r.comments ? `, ${r.comments} comment(s)` : "") + (r.dropdowns ? `, ${r.dropdowns} dropdown(s)` : "") + ".";

  /* ---------- 8. Automatic "fill all" run ---------- */
  async function autoSurvey(state, settings) {
    await waitFor(() => document.querySelector('input[type="radio"]'), 10000);
    await sleep(500);
    const r = fillForm(settings.comments);
    const miss = unanswered();
    if (miss.length) { await store.set({ runState: { active: false } }); return log("Stopped: question(s) " + miss.join(", ") + " could not be answered automatically. Answer them, then Submit."); }
    renderReview();
    if (!state.autoSubmit) return log(summary(r) + "\nReview mode: check the list, press Submit, then 'Proceed to portal' to continue.");
    log(summary(r) + "\nSubmitting…");
    try { await submitFlow(); }
    catch (e) { await store.set({ runState: { active: false } }); log("Stopped: " + e.message); }
  }

  async function autoList(state) {
    await sleep(1500);
    if (state.count >= MAX_SURVEYS) { await store.set({ runState: { active: false } }); return log("Stopped: safety limit reached."); }
    const pending = findPending(state);
    if (!pending.length) { await store.set({ runState: { active: false } }); return log(`✅ Done. ${state.count} survey(s) processed.`); }
    const next = pending[0];
    state.processed.push(next.key); state.count++;
    await store.set({ runState: state });
    log(`Opening survey ${state.count}: ${next.label}`);
    next.el.click();
    await sleep(8000);                                    // still here => click did not navigate
    await store.set({ runState: { active: false } });
    log("Stopped: the survey did not open. Send me the page HTML so I can fix detection.");
  }

  /* ---------- 9. Start ---------- */
  (async () => {
    const state = cleanState(await store.get("runState"));
    const saved = await store.get("settings");
    const settings = { comments: cleanComments(saved && saved.comments) };
    buildPanel(state, settings);
    if (state.active && IS_SURVEY) await autoSurvey(state, settings);
    else if (state.active && IS_LIST) await autoList(state);
  })();
})();
