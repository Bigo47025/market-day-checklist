(() => {
  "use strict";
  const T = window.MDC_TEMPLATES, W = window.MDC_WEATHER;
  const PHASES = [["pack", "Pack", "night before"], ["setup", "Set up", "at the booth"], ["teardown", "Teardown", "end of day"]];
  const $ = s => document.querySelector(s);
  const esc = s => String(s == null ? "" : s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const uid = () => Math.random().toString(36).slice(2, 10);
  const load = (k, d) => { try { const v = localStorage.getItem("mdc." + k); return v ? JSON.parse(v) : d; } catch { return d; } };
  const save = (k, v) => { try { localStorage.setItem("mdc." + k, JSON.stringify(v)); } catch {} };

  let lists = load("lists", []);
  let currentId = null, phase = "pack";
  const persist = () => save("lists", lists);
  const cur = () => lists.find(l => l.id === currentId);
  const toast = m => { const t = $("#toast"); t.textContent = m; t.classList.add("show"); clearTimeout(toast.h); toast.h = setTimeout(() => t.classList.remove("show"), 1600); };

  function itemsFromTemplate(key) {
    const t = T[key], out = [];
    for (const [ph] of PHASES) for (const [cat, arr] of Object.entries(t[ph] || {})) for (const text of arr) out.push({ id: uid(), text, cat, phase: ph, done: false });
    return out;
  }
  function createList({ name, date, time, place, template }) {
    const l = { id: uid(), name: name || T[template].name, date, time, place, template, weather: {}, notes: "", items: itemsFromTemplate(template), created: Date.now() };
    lists.unshift(l); persist(); return l;
  }
  const progress = (l, ph) => { const it = l.items.filter(i => !ph || i.phase === ph); const d = it.filter(i => i.done).length; return { done: d, total: it.length, pct: it.length ? Math.round(d / it.length * 100) : 0 }; };
  function prettyDate(l) {
    if (!l.date) return "No date set";
    const d = new Date(l.date + "T12:00:00");
    let s = d.toLocaleDateString(undefined, { weekday: "short", month: "short", day: "numeric" });
    if (l.time) { const [h, m] = l.time.split(":"); const dt = new Date(); dt.setHours(+h, +m); s += " · setup " + dt.toLocaleTimeString(undefined, { hour: "numeric", minute: "2-digit" }); }
    return s;
  }

  // ---- home ----
  function renderHome() {
    currentId = null;
    $("#title").textContent = "Market Day Checklist"; $("#subtitle").textContent = "Pack it, set it up, sell, pack it back.";
    $("#homeBtn").hidden = true; $("#printBtn").hidden = true;
    const sorted = [...lists].sort((a, b) => (a.date || "9999").localeCompare(b.date || "9999"));
    $("#view").innerHTML = (lists.length ? `<ul class="events">${sorted.map(l => { const p = progress(l); return `<li data-open="${l.id}">
        <span class="ico">${T[l.template] ? T[l.template].icon : "📋"}</span>
        <div class="meta"><b>${esc(l.name)}</b><span>${esc(prettyDate(l))}${l.place ? " · " + esc(l.place) : ""}</span><div class="mini-bar"><i style="width:${p.pct}%"></i></div></div>
        <span class="pct">${p.pct}%</span></li>`; }).join("")}</ul>`
      : `<div class="empty"><div class="big">⛺</div><p><b>No market days yet.</b></p><p>Start one from a template and check things off as you pack, set up and tear down.</p></div>`)
      + `<button class="btn primary block" id="newBtn">+ New market day</button>
      <div class="card" style="margin-top:14px"><h3>How it works</h3><ul class="hint" style="margin:0;padding-left:18px">
        <li>Pick a template: outdoor market, craft fair, holiday market, food booth or pop-up.</li>
        <li>Check items off in three phases: pack, set up and teardown.</li>
        <li>Flag rain, wind, heat or cold to add the right extras.</li>
        <li>Add your own items, reset for next week, or print it.</li></ul>
        <p class="hint">Everything is saved in this browser on this device.</p></div>`;
  }

  // ---- checklist ----
  function renderList() {
    const l = cur(); if (!l) return renderHome();
    $("#title").textContent = l.name; $("#subtitle").textContent = prettyDate(l) + (l.place ? " · " + l.place : "");
    $("#homeBtn").hidden = false; $("#printBtn").hidden = false;
    const all = progress(l), pp = progress(l, phase);
    const cats = [...new Set(l.items.filter(i => i.phase === phase).map(i => i.cat))];
    const allCats = [...new Set(l.items.map(i => i.cat).concat(["Booth and shelter", "Display", "Product", "Sales and payments", "Comfort", "Cleanup"]))];
    $("#view").innerHTML = `
      <div class="card summary"><div class="ring" style="--p:${all.pct}"><span>${all.pct}%</span></div>
        <div class="meta"><b>${all.done} of ${all.total} done</b>${PHASES.map(([k, n]) => { const p = progress(l, k); return `${n}: ${p.done}/${p.total}`; }).join(" · ")}</div></div>
      <div class="seg" role="tablist">${PHASES.map(([k, n, s]) => `<button data-phase="${k}" class="${k === phase ? "on" : ""}">${n}<small>${s}</small></button>`).join("")}</div>
      ${cats.map(c => { const it = l.items.filter(i => i.phase === phase && i.cat === c); const d = it.filter(i => i.done).length;
        return `<div class="cat"><h4><span>${esc(c)}</span><span>${d}/${it.length}</span></h4><ul class="items">${it.map(i => `
          <li class="${i.done ? "done" : ""}"><label><input type="checkbox" data-check="${i.id}" ${i.done ? "checked" : ""}><span>${esc(i.text)}${i.custom ? '<em class="tag">mine</em>' : ""}${i.wx ? `<em class="tag">${W[i.wx].icon} ${W[i.wx].label}</em>` : ""}</span></label>
          <button class="rm" data-rm="${i.id}" aria-label="Remove ${esc(i.text)}">×</button></li>`).join("")}</ul></div>`; }).join("")
        || `<div class="empty">Nothing in this phase yet. Add an item below.</div>`}
      <div class="card"><h3>Add your own item</h3>
        <form class="add-row" id="addForm"><input id="addText" placeholder="e.g. Extra price stickers" autocomplete="off" aria-label="New item">
        <select id="addCat" aria-label="Category">${allCats.map(c => `<option${c === (cats[0] || "Product") ? " selected" : ""}>${esc(c)}</option>`).join("")}</select>
        <button class="btn primary" type="submit">Add</button></form>
        <p class="hint">Adds to the ${PHASES.find(p => p[0] === phase)[1]} list.</p></div>
      <div class="card"><h3>Weather</h3>
        <div class="wx">${Object.entries(W).map(([k, w]) => `<button data-wx="${k}" class="${l.weather[k] ? "on" : ""}" aria-pressed="${!!l.weather[k]}"><span>${w.icon}</span>${w.label}</button>`).join("")}</div>
        <label class="f">Forecast notes<textarea id="notes" placeholder="High 54°F, wind 15 mph after noon. Bring the side walls.">${esc(l.notes)}</textarea></label>
        <p class="hint">Tap a forecast to add matching items. Tap again to remove them.</p></div>
      <div class="card"><h3>This market day</h3>
        <div class="row2"><label class="f">Date<input type="date" id="eDate" value="${esc(l.date || "")}"></label><label class="f">Setup time<input type="time" id="eTime" value="${esc(l.time || "")}"></label></div>
        <label class="f">Name<input id="eName" value="${esc(l.name)}"></label>
        <label class="f">Where<input id="ePlace" value="${esc(l.place || "")}"></label>
        <div class="actions"><button class="btn ghost" id="resetBtn">Reset checks</button><button class="btn ghost" id="dupBtn">Copy for next market</button><button class="btn ghost" id="printBtn2">Print</button><button class="btn danger" id="delBtn">Delete</button></div></div>`;
  }

  function open(id) { currentId = id; phase = "pack"; renderList(); window.scrollTo(0, 0); }

  function toggleWeather(l, k) {
    if (l.weather[k]) { l.items = l.items.filter(i => i.wx !== k); delete l.weather[k]; toast(`${W[k].label} items removed`); }
    else { l.weather[k] = true; for (const [ph, cat, text] of W[k].items) l.items.push({ id: uid(), text, cat, phase: ph, done: false, wx: k }); toast(`${W[k].items.length} ${W[k].label.toLowerCase()} items added`); }
    persist(); renderList();
  }

  function printList() {
    const l = cur(); if (!l) return;
    $("#printArea").innerHTML = `<h1>${esc(l.name)}</h1><p class="sub">${esc(prettyDate(l))}${l.place ? " · " + esc(l.place) : ""}</p>`
      + PHASES.map(([k, n, s]) => { const cats = [...new Set(l.items.filter(i => i.phase === k).map(i => i.cat))]; if (!cats.length) return "";
        return `<h2>${n} (${s})</h2>` + cats.map(c => `<h3>${esc(c)}</h3><ul>${l.items.filter(i => i.phase === k && i.cat === c).map(i => `<li class="${i.done ? "done" : ""}">${esc(i.text)}</li>`).join("")}</ul>`).join(""); }).join("")
      + (l.notes ? `<div class="notes"><b>Weather notes:</b> ${esc(l.notes)}</div>` : "");
    window.print();
  }

  // ---- new dialog ----
  function openNew() {
    $("#tplPick").innerHTML = Object.entries(T).map(([k, t], i) => { const n = itemsFromTemplate(k).length;
      return `<label><input type="radio" name="tpl" value="${k}" ${i === 0 ? "checked" : ""}><span class="ti">${t.icon}</span><span>${esc(t.name)}<small>${n} items</small></span></label>`; }).join("");
    $("#newForm").reset();
    const d = new Date(); d.setDate(d.getDate() + ((6 - d.getDay() + 7) % 7 || 7));
    $("#nDate").value = new Date(d - d.getTimezoneOffset() * 6e4).toISOString().slice(0, 10);
    $("#nTime").value = "07:00";
    $("#tplPick input").checked = true;
    if ($("#newDlg").showModal) $("#newDlg").showModal(); else $("#newDlg").setAttribute("open", "");
    setTimeout(() => $("#nName").focus(), 50);
  }
  $("#newDlg").addEventListener("close", () => {
    if ($("#newDlg").returnValue !== "ok") return;
    const template = (document.querySelector('#tplPick input:checked') || {}).value || "outdoor";
    const l = createList({ name: $("#nName").value.trim(), date: $("#nDate").value, time: $("#nTime").value, place: $("#nPlace").value.trim(), template });
    open(l.id); toast("Checklist ready");
  });

  // ---- events ----
  document.addEventListener("click", e => {
    const t = e.target.closest("button, [data-open]"); if (!t) return;
    const l = cur();
    if (t.id === "homeBtn") return renderHome();
    if (t.id === "newBtn") return openNew();
    if (t.dataset.open) return open(t.dataset.open);
    if (t.id === "printBtn" || t.id === "printBtn2") return printList();
    if (!l) return;
    if (t.dataset.phase) { phase = t.dataset.phase; return renderList(); }
    if (t.dataset.rm) { l.items = l.items.filter(i => i.id !== t.dataset.rm); persist(); return renderList(); }
    if (t.dataset.wx) return toggleWeather(l, t.dataset.wx);
    if (t.id === "resetBtn") { if (!confirm("Uncheck every item? Your items stay.")) return; l.items.forEach(i => i.done = false); persist(); renderList(); return toast("All checks cleared"); }
    if (t.id === "dupBtn") {
      const c = JSON.parse(JSON.stringify(l)); c.id = uid(); c.name = l.name + " (next)"; c.items.forEach(i => { i.done = false; i.id = uid(); });
      if (l.date) { const d = new Date(l.date + "T12:00:00"); d.setDate(d.getDate() + 7); c.date = d.toISOString().slice(0, 10); }
      lists.unshift(c); persist(); open(c.id); return toast("Copied with all checks cleared");
    }
    if (t.id === "delBtn") { if (!confirm(`Delete "${l.name}"?`)) return; lists = lists.filter(x => x.id !== l.id); persist(); renderHome(); return toast("Deleted"); }
  });
  document.addEventListener("change", e => {
    const l = cur(); if (!l) return;
    if (e.target.dataset.check) {
      const it = l.items.find(i => i.id === e.target.dataset.check); it.done = e.target.checked; persist();
      const before = progress(l, phase); renderList();
      if (before.done === before.total && before.total) toast(`${PHASES.find(p => p[0] === phase)[1]} list done! 🎉`);
    }
  });
  document.addEventListener("input", e => {
    const l = cur(); if (!l) return;
    const map = { notes: "notes", eDate: "date", eTime: "time", eName: "name", ePlace: "place" };
    if (map[e.target.id]) { l[map[e.target.id]] = e.target.value; persist();
      if (e.target.id !== "notes") { $("#title").textContent = l.name; $("#subtitle").textContent = prettyDate(l) + (l.place ? " · " + l.place : ""); } }
  });
  document.addEventListener("submit", e => {
    if (e.target.id !== "addForm") return;
    e.preventDefault(); const l = cur(); const text = $("#addText").value.trim(); if (!text) return $("#addText").focus();
    l.items.push({ id: uid(), text, cat: $("#addCat").value, phase, done: false, custom: true }); persist(); renderList(); toast("Added");
    $("#addText").focus();
  });

  renderHome();
  window.MDC = { get lists() { return lists; } };
})();
