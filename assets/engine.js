/* Schritt-Engine für die Kanal-Demos.
   Jede Seite liefert: reset(), render(), steps[] mit {id, hint, enter(), complete(live) → Promise}.
   Die Inhalte der Erklärspalte kommen aus SC.steps (data.js), damit Map, Wochenende und Demos identisch sind. */
SC.engine = function (cfg) {
  const esc = SC.esc;
  const E = { i: 0, done: false, busy: false, token: 0 };
  const list = document.getElementById("steplist"), ex = document.getElementById("explain");
  E.sleep = ms => new Promise(r => setTimeout(r, ms));

  function panel() {
    const st = cfg.steps[E.i], d = SC.step(st.id), last = E.i === cfg.steps.length - 1;
    list.innerHTML = cfg.steps.map((s, k) => {
      const dd = SC.step(s.id);
      const sep = s.extra && !(cfg.steps[k - 1] || {}).extra ? `<li class="sep">${esc(cfg.extraLabel || "Später")}</li>` : "";
      return sep + `<li class="${k === E.i ? "cur" : k > E.i ? "later" : ""}"><button data-k="${k}">
        <span class="t">${esc(s.time || dd.time)}</span><span class="n">${esc(s.title || dd.title)}</span>
        <span class="ok">${k < E.i || (k === E.i && E.done) ? "✓" : ""}</span></button></li>`;
    }).join("");
    list.querySelectorAll("button[data-k]").forEach(b => b.addEventListener("click", () => go(+b.dataset.k)));
    const hint = st.hint ? `<div class="todo${E.done ? " done" : ""}"><span class="pulse"></span><span>${E.done ? esc(st.doneText || "Erledigt – weiter zum nächsten Schritt.") : "Im Telefon: " + esc(st.hint)}</span></div>` : "";
    ex.innerHTML = `<div class="where">${esc(st.time || d.time)} · ${esc(st.where || d.where)}</div>
      <h2>${esc(st.title || d.title)}</h2>
      <div>${(d.tags || []).map(t => `<span class="tag ${t}">${t === "austausch" ? "AUSTAUSCH UNTER MITGLIEDERN" : "WIEDERKOMMEN"}</span>`).join("")}</div>
      <div class="rows" style="margin-top:12px">
        <div class="row m"><b>${esc(cfg.who || "Mateo")} tut</b><span>${esc(st.member || d.member)}</span></div>
        <div class="row o"><b>Andere reagieren</b><span>${esc(st.others || d.others)}</span></div>
        <div class="row t"><b>Unser Team</b><span>${esc(st.team || d.team)}</span></div></div>
      ${hint}
      ${cfg.extra ? cfg.extra() : ""}
      ${last && E.done && cfg.finale ? `<div class="fin">${cfg.finale}</div>` : ""}
      <div class="tconcepts team-only flex">${(st.concepts || d.concepts).map(SC.conceptHTML).join("")}</div>
      ${SC.ev("s:" + st.id)}
      <div class="nav">
        <button class="prev" ${E.i === 0 ? "disabled" : ""}>‹ Zurück</button>
        ${last && E.done ? cfg.lastLinks : `<button class="next">${E.done || !st.hint ? "Weiter ›" : "Für mich tippen ▸"}</button>`}
        <span class="src">Quelle: ${esc(st.src || d.src)}</span></div>`;
    ex.querySelector(".prev").addEventListener("click", () => go(E.i - 1));
    const nx = ex.querySelector(".next");
    if (nx) nx.addEventListener("click", () => (E.done || !st.hint) ? go(E.i + 1) : act());
  }

  async function go(k) {
    if (k < 0 || k >= cfg.steps.length) return;
    const tok = ++E.token;
    E.busy = true;
    cfg.reset();
    for (let j = 0; j < k; j++) { cfg.steps[j].enter(); await cfg.steps[j].complete(false); }
    if (tok !== E.token) return;
    E.i = k; E.done = false;
    cfg.steps[k].enter();
    if (!cfg.steps[k].hint) E.done = true;
    E.busy = false;
    cfg.render(true);
    panel();
    try { history.replaceState(null, "", "#" + cfg.steps[k].id); } catch (err) {}
    if (SC.embed && parent !== window) parent.postMessage({ sc: "ready", id: cfg.steps[k].id, done: E.done }, "*");
  }
  /* vom Telefon aufgerufen, wenn die Handlung des Schritts ausgeführt wird */
  async function act(sub) {
    if (E.busy || E.done) return;
    E.busy = true;
    const tok = E.token;
    await cfg.steps[E.i].complete(true, sub);
    if (tok !== E.token) return;
    E.busy = false; E.done = true;
    cfg.render(); panel();
    if (SC.embed && parent !== window) parent.postMessage({ sc: "acted", id: cfg.steps[E.i].id }, "*");
  }
  /* Reise rückwärts: Handlung sofort ohne Animation ausführen */
  async function actNow() {
    if (E.busy || E.done) return;
    E.busy = true;
    const tok = E.token;
    await cfg.steps[E.i].complete(false);
    if (tok !== E.token) return;
    E.busy = false; E.done = true;
    cfg.render(); panel();
    if (SC.embed && parent !== window) parent.postMessage({ sc: "acted", id: cfg.steps[E.i].id, now: true }, "*");
  }
  E.go = go; E.act = act; E.actNow = actNow; E.panel = panel;
  E.ids = cfg.steps.map(s => s.id);
  E.hasHint = k => !!cfg.steps[k].hint;
  E.cur = () => cfg.steps[E.i];
  E.live = () => !E.busy || true;
  addEventListener("keydown", e => {
    if (SC.embed || e.target.closest("input,textarea,select")) return;
    if (e.key === "ArrowRight" || e.key === "PageDown") { e.preventDefault(); (E.done || !cfg.steps[E.i].hint) ? go(E.i + 1) : act(); }
    if (e.key === "ArrowLeft" || e.key === "PageUp") { e.preventDefault(); go(E.i - 1); }
  });
  document.addEventListener("sc-team", () => list && panel());
  const start = Math.max(0, cfg.steps.findIndex(s => "#" + s.id === location.hash));
  setTimeout(() => go(start), 0);
  return E;
};
