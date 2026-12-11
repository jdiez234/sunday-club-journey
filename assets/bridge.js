/* Brücke zur Reise (index.html): nimmt Befehle per postMessage entgegen und leitet Tasten weiter.
   Nur aktiv, wenn die Seite mit ?embed=1 in der Reise eingebettet ist. */
(function () {
  if (!SC.embed || parent === window) return;
  const eng = () => (typeof E !== "undefined" && E) ? E : null;
  addEventListener("message", ev => {
    const m = ev.data || {}, e = eng();
    if (!m.cmd || !e) return;
    if (m.cmd === "go") {
      const k = e.ids.indexOf(m.id);
      if (k >= 0) e.go(k).then(() => { if (m.done && e.hasHint(k)) e.actNow(); });
    }
    if (m.cmd === "act") e.act();
    if (m.cmd === "actNow") e.actNow();
    if (m.cmd === "info" && typeof S !== "undefined" && typeof render === "function") { S.info = m.id || null; S.prof = null; render(); }
  });
  /* Navigationstasten (Klicker) immer an die Reise weiterleiten – auch wenn ein Formularfeld den Fokus hat */
  const NAV = ["PageDown", "PageUp", "ArrowRight", "ArrowLeft", "Escape"];
  addEventListener("keydown", ev => {
    const inField = ev.target.closest && ev.target.closest("input,textarea,select");
    if (inField && !NAV.includes(ev.key)) return;
    if (inField) { ev.preventDefault(); document.activeElement.blur(); if (ev.key === "Escape") return; }
    parent.postMessage({ sc: "key", key: ev.key }, "*");
    if (["ArrowRight", "ArrowLeft", "PageDown", "PageUp", " "].includes(ev.key)) ev.preventDefault();
  });
})();
