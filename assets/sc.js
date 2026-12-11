/* Sunday Club – gemeinsame Logik: Skalierung, Kopfzeile, Team-Ansicht, Drawer */
(function () {
  const PAGES = [
    ["index.html", "Reise", "0"],
    ["map.html", "System-Map", "1"],
    ["anmeldung.html", "Anmeldung", "2"],
    ["wochenende.html", "Mateos Wochenende", "3"],
    ["whatsapp.html", "WhatsApp", "4"],
    ["instagram.html", "Instagram", "5"]
  ];
  /* Reise-Modus: Seite läuft eingebettet in index.html (Reise) */
  SC.embed = /(^|[?&])embed=1/.test(location.search);
  if (SC.embed) document.documentElement.classList.add("embed");
  SC.mark = '<img class="lg" src="assets/logo.png" alt="">';

  const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  SC.esc = esc;

  /* Bühne skalieren */
  function fit() {
    const st = document.getElementById("stage");
    if (!st) return;
    const s = Math.min(innerWidth / 1600, innerHeight / 900);
    st.style.transform = `scale(${s})`;
    st.style.left = (innerWidth - 1600 * s) / 2 + "px";
    st.style.top = (innerHeight - 900 * s) / 2 + "px";
  }
  addEventListener("resize", fit);

  /* Konzept-Sprechblasen an Elementen der Demos (nur bei eingeschaltetem Schalter „Kurskonzepte“) */
  SC.short = {hook:"Hook",fogg:"Fogg",choice:"Auswahlparadox",nudge:"Nudging",proof:"Social Proof",ikea:"IKEA-Effekt",moderation:"Moderation",commdesign:"Komm.-Design",graph:"Social Graph",soc:"Sense of Community",element:"Verb. Element",rules10:"10 Regeln",mass:"Krit. Masse",governance:"Governance",firstweek:"Erste Woche",roles:"Lifecycle",jansen:"Erste Antwort",storytelling:"Storytelling",defaults:"Opt-in",brand:"Community-Marketing",recip:"Reziprozität",lasswell:"Lasswell",matrix:"Matrix",ethics:"Ethik"};
  SC.ctag = function (keys, style, o) {
    o = o || {};
    if (!keys || !keys.length) return "";
    const c = SC.concepts && SC.concepts[keys[0]];
    const label = keys.map(k => SC.short[k] || k).join(" + ");
    const ref = keys.length === 1 && c && !o.noref ? `<small>${c.slide.split(" · ")[0]}</small>` : "";
    return `<span class="ctag${o.left ? " al" : ""}" aria-hidden="true"${style ? ` style="${style}"` : ""}>💡 ${label}${ref}</span>`;
  };

  /* Kopfzeile */
  SC.header = function (current) {
    const top = document.createElement("header");
    top.className = "top";
    top.innerHTML =
      `<a class="brand" href="map.html" aria-label="Zur System-Map">${SC.mark}<span><b>Sunday Club</b><small>WHEN THE SHOPS CLOSE, WE OPEN UP.</small></span></a>
       <nav class="tabs" aria-label="Präsentation">${PAGES.map(([h, t, n]) =>
        `<a href="${h}"${h === current ? ' aria-current="page"' : ""}><span class="n">${n}</span>${t}</a>`).join("")}</nav>
       <div class="right">
         <a class="linkbtn" href="kriterien.html"${current === "kriterien.html" ? ' aria-current="page"' : ""}>Kursfragen</a>
         <a class="linkbtn" href="quellen.html"${current === "quellen.html" ? ' aria-current="page"' : ""}>Quellen</a>
         <button class="linkbtn team-only" id="allc" style="color:#2F5FA8">Alle Konzepte</button>
         <button class="toggle" id="teamToggle" aria-pressed="false" title="Taste T"><span class="sw"></span>Kurskonzepte</button>
       </div>`;
    document.getElementById("stage").prepend(top);
    const btn = top.querySelector("#teamToggle");
    const set = on => {
      document.body.classList.toggle("team", on);
      btn.setAttribute("aria-pressed", on);
      try { localStorage.setItem("sc-team", on ? "1" : "0"); } catch (e) {}
      document.dispatchEvent(new CustomEvent("sc-team", { detail: on }));
    };
    let saved = false;
    if (!SC.embed) { try { saved = localStorage.getItem("sc-team") === "1"; } catch (e) {} }
    if (SC.embed) { document.body.classList.toggle("team", false); } else set(saved);
    SC.setTeam = set;
    btn.addEventListener("click", () => set(!document.body.classList.contains("team")));
    addEventListener("keydown", e => {
      if (e.target.closest("input,textarea,select") || SC.embed) return;
      if (e.key === "t" || e.key === "T") set(!document.body.classList.contains("team"));
      if (e.key === "Escape") SC.closeDrawer();
    });
    top.querySelector("#allc").addEventListener("click", SC.allConcepts);
    fit();
  };
  SC.allConcepts = function () {
    const where = {};
    for (const n of Object.values(SC.nodes)) n.concepts.forEach(c => (where[c] = where[c] || []).push("Map: " + n.label));
    for (const st of SC.steps) st.concepts.forEach(c => (where[c] = where[c] || []).push("Demo: " + st.title));
    SC.openDrawer(`<div class="kick">Für unser Team</div><h2>Kurskonzepte im Design</h2>
      <p class="what">Jedes Konzept erklärt an dem, was Sunday Club tut, mit Folie und Stelle im System.</p>` +
      Object.keys(SC.concepts).map(id => SC.conceptHTML(id).replace(/<\/div>$/,
        `<p class="src" style="color:#2F5FA8">Im System: ${esc([...new Set(where[id] || [])].join(" · ") || "–")}</p></div>`)).join(""));
  };

  /* Drawer */
  let drawer, scrim;
  function ensureDrawer() {
    if (drawer) return;
    const st = document.getElementById("stage");
    scrim = document.createElement("div"); scrim.className = "scrim";
    drawer = document.createElement("aside"); drawer.className = "drawer"; drawer.setAttribute("aria-hidden", "true"); drawer.inert = true;
    st.append(scrim, drawer);
    scrim.addEventListener("click", SC.closeDrawer);
  }
  SC.openDrawer = function (html) {
    ensureDrawer();
    drawer.innerHTML = `<button class="x" aria-label="Schliessen">×</button>` + html;
    drawer.querySelector(".x").addEventListener("click", SC.closeDrawer);
    drawer.classList.remove("wide");
    drawer.classList.add("on"); scrim.classList.add("on");
    drawer.setAttribute("aria-hidden", "false"); drawer.inert = false;
    drawer.scrollTop = 0;
    drawer.querySelector(".x").focus();
  };
  SC.drawerWide = on => drawer && drawer.classList.toggle("wide", on);
  SC.closeDrawer = function () {
    if (!drawer) return;
    drawer.classList.remove("on"); scrim.classList.remove("on");
    drawer.setAttribute("aria-hidden", "true"); drawer.inert = true;
    document.dispatchEvent(new Event("sc-drawer-closed"));
  };

  /* Bausteine */
  SC.rowsHTML = o => `<div class="rows">
      <div class="row m"><b>Mitglied</b><span>${esc(o.member)}</span></div>
      <div class="row o"><b>Andere</b><span>${esc(o.others)}</span></div>
      <div class="row t"><b>Unser Team</b><span>${esc(o.team)}</span></div></div>`;
  SC.conceptHTML = id => {
    const c = SC.concepts[id];
    return `<div class="concept"><div class="h"><strong>${esc(c.name)}</strong><span class="cchip">${esc(c.slide)}</span></div>
      <p>${esc((SC.conceptText || {})[id] || c.how)}</p><p class="src">Konzept: ${esc(c.src)}</p></div>`;
  };
  SC.conceptsHTML = ids => `<h3>Kurskonzepte bei uns · Folie</h3>` + ids.map(SC.conceptHTML).join("");
})();
