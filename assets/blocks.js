/* Konzept-Bausteine: beantworten die zentralen Kursfragen (VL04.3 F15–20, VL01 Einführung F48).
   Jeder Inhalt mit Fundstelle; nichts darüber hinaus. */
(function () {
  const esc = SC.esc;
  const tbl = (head, rows) => `<table class="bt"><thead><tr>${head.map(h => `<th>${esc(h)}</th>`).join("")}</tr></thead>
    <tbody>${rows.map(r => `<tr>${r.map((c, i) => `<td${i === 0 ? ' class="f"' : ""}>${esc(c)}</td>`).join("")}</tr>`).join("")}</tbody></table>`;
  const ul = items => `<ul class="bl">${items.map(([t, s]) => `<li>${esc(t)}${s ? ` <span class="src">${esc(s)}</span>` : ""}</li>`).join("")}</ul>`;

  const graph = `<svg viewBox="0 0 480 220" class="graph" role="img" aria-label="Mateos Social Graph vor und nach dem Wochenende">
    <text x="110" y="18" text-anchor="middle" class="gt">VORHER: AUDIENCE-GRAPH</text>
    <text x="360" y="18" text-anchor="middle" class="gt">NACHHER: FREUNDSCHAFTSGRAPH</text>
    <line x1="240" y1="30" x2="240" y2="210" stroke="#16213E" stroke-opacity=".2" stroke-dasharray="4 4"/>
    <defs><marker id="ga" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="#16213E"/></marker></defs>
    <line x1="110" y1="160" x2="110" y2="86" stroke="#16213E" stroke-width="2" stroke-dasharray="5 4" marker-end="url(#ga)"/>
    <circle cx="110" cy="66" r="22" fill="#16213E"/><text x="110" y="70" text-anchor="middle" fill="#FBF3E6" font-size="10" font-weight="700">Club</text>
    <circle cx="110" cy="176" r="18" fill="#BFD8EE" stroke="#16213E" stroke-width="2"/><text x="110" y="180" text-anchor="middle" font-size="11" font-weight="800">M</text>
    <text x="110" y="208" text-anchor="middle" font-size="10">folgt, kennt niemanden</text>
    <g stroke="#2E7A4C" stroke-width="2.5"><line x1="360" y1="120" x2="300" y2="62"/><line x1="360" y1="120" x2="420" y2="62"/><line x1="360" y1="120" x2="300" y2="180"/><line x1="360" y1="120" x2="420" y2="180"/><line x1="300" y1="62" x2="420" y2="62"/><line x1="300" y1="180" x2="420" y2="180" stroke-dasharray="4 4"/></g>
    <circle cx="360" cy="120" r="18" fill="#BFD8EE" stroke="#16213E" stroke-width="2"/><text x="360" y="124" text-anchor="middle" font-size="11" font-weight="800">M</text>
    ${[["300","62","L","Lena","#F2B230"],["420","62","A","Aiko","#FBD9D6"],["300","180","J","Jonas","#DDEFD9"],["420","180","+1","Buddy","#FBF3E6"]].map(([x,y,t,n,c]) =>
      `<circle cx="${x}" cy="${y}" r="16" fill="${c}" stroke="#16213E" stroke-width="2"/><text x="${x}" y="${+y+4}" text-anchor="middle" font-size="10" font-weight="800">${t}</text><text x="${x}" y="${+y+(+y<100?-22:30)}" text-anchor="middle" font-size="10">${n}</text>`).join("")}
  </svg>`;

  SC.blocks = {
    potenzial: {
      t: "Potenzial & kritische Masse", k: "Warum diese Zielgruppe trägt", q: "VL04.3 F15, F17 · VL01 F48",
      html: () => `<p class="what">Jeden Sonntag stellt sich dieselbe Frage neu, und jedes Semester kommt eine neue Kohorte an. Für den Start reicht eine kleine, dichte Community.</p>` +
        tbl(["Kennzahl", "Wert", "Quelle"], [
          ["Austauschstudierende HSG", "ca. 350 pro Semester (700 pro Jahr)", "SA F5 (Universität St. Gallen 2023)"],
          ["Zuzüge Stadt St. Gallen 2025", "8’688 Personen, netto +1’064 aus dem Ausland", "SA F5 (Stadt St. Gallen 2026)"],
          ["Erreichbare Interessierte (Herleitung)", "rund 400: 350 × 62 % ≈ 220 Newcomer (InterNations 2024) + rund 200 HSG-Buddys (Universität St. Gallen 2025)", "SA F5–7"],
          ["Kritische Masse (Rogers 20–25 %)", "80–100 Mitglieder", "SA F5–7"],
          ["Beteiligungsmodelle", "90-9-1 (Nielsen) · 70-20-10 · kleine Communitys: ca. 23 % Kern, 10 % gelegentlich, 67 % Lurker – also 18–23 Aktive (Higher Logic 2020, Communitys < 5’000)", "SA F5–7"],
          ["Start-Kern", "10 Locals aus dem Umfeld des Core Teams + 20 vorbereitete Tipps", "KP S. 16"]]) +
        `<h3 class="bh">Netzwerkeffekte</h3>` + ul([
          ["Direkt: mehr Members → mehr Leute für spontane Sonntage, schnellere Antworten im Q&A", "SA F5–7"],
          ["Indirekt: mehr Members → attraktiver für Partner und Local Hosts → mehr Angebote", "SA F5–7"],
          ["Viral: Mundpropaganda, Bring a Buddy, geteilte Fotos, Alumni empfehlen weiter", "SA F5–7 · KP S. 8"],
          ["Schwund: Exchange-Studierende gehen, jede neue Kohorte gleicht aus; Full-Degree und Locals bilden den stabilen Kern", "SA F5–7"]]),
      concepts: ["mass", "element"]
    },
    bestandteile: {
      t: "Purpose & 5 Bestandteile", k: "Mission bis Identifikation", q: "VL01 F48",
      html: () => tbl(["Bestandteil", "Sunday Club"], [
          ["Mission", "Den Schweizer Sonntag für Newcomer öffnen. Niemand soll am Sonntag allein sein, der es nicht will."],
          ["Motivation", "Newcomer: Zugehörigkeit und Orientierung. Locals: Kontakte und neue Perspektiven. Partner: neue Gäste."],
          ["Kommunikation", "Sunday Drop (1 an alle), Sunday Plans und Q&A (alle mit allen), Big Sunday (offline), Instagram (öffentlich)."],
          ["Instrumente", "WhatsApp-Community, Instagram, monatlicher Big Sunday. Phase 2: App mit Drop, Sundays, People und Tipps."],
          ["Identifikation", "Name, Slogan, Logo, Swiss-German-Wort der Woche, gemeinsames Ritual, Sticker."]]) +
        `<p class="src" style="margin-top:8px">Quelle: KP S. 9 · Kommunikation präzisiert nach SA F18</p>
        <h3 class="bh">Verbindendes Element</h3><p class="what" style="font-size:15px">Der Sonntag als Ritual. „We don't change the Swiss Sunday. We change how newcomers experience it.“</p>`,
      concepts: ["element", "soc"]
    },
    matrix: {
      t: "Bedürfnis-Matrix", k: "Kommunikation · Information · Funktion", q: "VL04.3 F15, F18 · VL02 F66–67",
      html: () => tbl(["Bedürfnis", "Kommunikation", "Information", "Funktion"], [
          ["Orientierung: „Was mache ich am Sonntag?“", "Sunday Drop, Sa 18:00 (one-to-many)", "Für Mitglieder: Tipps, Orte, Wetter, Öffnungszeiten, Wort der Woche", "Jede Woche Orientierung und ein fester Anlass"],
          ["Austausch mit Gleichgesinnten", "Sunday Plans und Q&A (many-to-many)", "Von Mitgliedern: Fragen, spontane Vorschläge („Wer kommt mit?“)", "Spontane Verabredungen zwischen Mitgliedern"],
          ["Zugehörigkeit", "Big Sunday 1× im Monat, Community Sundays (face-to-face)", "Über Mitglieder: wer mitkommt, Local Hosts stellen sich vor", "Persönliche Beziehungen Newcomer ↔ Locals"],
          ["Inspiration und Aktualität", "Instagram-Posts und Stories", "Von Mitgliedern: Fotos und Erfahrungen vom letzten Sonntag", "Macht die Community sichtbar, weckt Lust"],
          ["Mitgestalten und anderen helfen", "Eigene Tipps teilen, Sonntage selbst organisieren", "Von Mitgliedern: Insider-Tipps der Local Hosts", "Inhalte entstehen durch Mitglieder; Aktive werden Local Hosts"]]) +
        `<p class="src" style="margin-top:8px">Quelle: Gruppennamen nach SA F18 · Informationsarten über / von / für Mitglieder: SA F17 (VL02 F46–47)</p>`,
      concepts: ["matrix", "commdesign", "lasswell"]
    },
    start: {
      t: "Start & Cold Start", k: "So kommt die Community in Gang", q: "VL04.3 F15, F19",
      html: () => tbl(["Phase", "Was passiert", "Quelle"], [
          ["1 · Awareness (Pre-Launch)", "10 Locals aus dem Umfeld des Core Teams gewinnen, 20 Tipps vorproduzieren, Instagram aufbauen, Treffpunkt und Route festlegen, SHSG-Buddy-System und International Office als Multiplikatoren", "KP S. 16 · SA F25"],
          ["2 · Connect (Launch Sunday = erster Big Sunday)", "In der Welcome Week, 10:30–14:00: Treffpunkt unter der Uhr am Bahnhof, Spaziergang in Kleingruppen zu den Drei Weieren, Zmorge-Picknick mit Zopf, Vorstellung und QR-Code → WhatsApp-Community, Gruppenfoto. 40 Plätze über Eventfrog, 5 CHF für Welcome Drink und Snacks; noch ohne Partner, kostendeckend", "SA F25"],
          ["3 · Activate (erste Wochen)", "Erster Drop am folgenden Samstag; das Core Team stösst in den ersten vier Wochen die Sonntage selbst an, bis Members übernehmen. In Woche 2–4 lädt ein Local Host jedes neue Mitglied persönlich zu einem Community Sunday ein, damit niemand nach dem ersten Treffen wieder abspringt. Nach einem Monat der nächste Big Sunday", "KP S. 16 · SA F25 · Clement et al. 2019, S. 228"],
          ["Ziel", "Jeden Sonntag mindestens ein Treffen ohne das Core Team", "SA F30–31"]]) +
        `<p class="what" style="font-size:15px;margin-top:12px">Gegen den Pinguin-Effekt (niemand springt zuerst) sind beim Launch Freunde und Bekannte des Teams als erste Locals dabei. <span class="src">SA F25 · Clement 2019</span></p>
        <p class="src">Jeder Big Sunday hat einen kleinen, kostendeckenden Beitrag je nach Programm – am Launch Sunday 5 CHF für Welcome Drink und Snacks (SA F25). Der Beitritt zur Community bleibt gratis.</p>`,
      concepts: ["mass", "proof"]
    },
    technik: {
      t: "Plattform & Werkzeuge", k: "Umwandlung in Technik", q: "VL04.3 F14, F15, F18, F20",
      html: () => `<p class="what">Community first, platform second: Phase 1 läuft gratis auf Plattformen, die alle schon nutzen.</p>` +
        tbl(["Werkzeug", "Aufgabe", "Quelle"], [
          ["Instagram (öffentlich)", "Schaufenster: Drop-Teaser, Wort der Woche, Rückblicke mit Zustimmung, Big-Sunday-Link", "SA F18"],
          ["WhatsApp-Community (privat)", "Announcements (one-to-many), Sunday Plans und Q&A (many-to-many)", "SA F18"],
          ["WhatsApp Events und Polls", "Zusagen, Interessenabfragen, Erinnerungen", "SA F18"],
          ["Mailchimp", "Formular beim Beitritt, Kontaktverwaltung, Segmentierung nach Rolle, Umfragen (gratis bis 250 Kontakte)", "SA F17–18"],
          ["Eventfrog", "Anmeldung und Bezahlung je Big Sunday, Teilnehmerübersicht", "SA F17–18"],
          ["Phase 2: eigene App", "Drop, Sundays, People, Tipps; dazu Profile, Rollen und lokale Chapters – erst, wenn die Community sie braucht", "Ausblick"]]) +
        `<h3 class="bh">Digitale Brückenelemente</h3><p class="what" style="font-size:15px">Newsletter → Sunday Drop · Forum → Q&A · Chat → Sunday Plans <span class="src">SA F3</span></p>`,
      concepts: ["commdesign", "graph"]
    },
    graph: {
      t: "Profile & Social Graph", k: "Wer ist wer, wer kennt wen", q: "VL04.3 F18, F20 · VL01 F54",
      html: () => tbl(["Profil-Ebene", "Sunday Club"], [
          ["Persönlich", "Name und Bild aus WhatsApp, freiwillige Kurzvorstellung: Herkunft, seit wann in der Schweiz, Lieblings-Sonntagsaktivität"],
          ["Öffentlich", "Name, Bild und eigene Nachrichten; Telefonnummer vor der Community verborgen"],
          ["System", "Mailchimp-Formular (u. a. Jahrgang, Akteursgruppe), Eventfrog-Anmeldungen; nur Core Team; keine Teilnahmelisten, keine Rankings"]]) +
        `<p class="src" style="margin:6px 0 12px">Quelle: SA F19–20, F24, F28</p>` + graph +
        `<p class="src" style="margin-top:6px">Mateos Graph nach seinem Wochenende (Demo-Szenario). Audience-Graph: Instagram und Announcements. Freundschaftsgraph: entsteht an Big und Community Sundays (SA F19–20, F24).</p>` +
        `<h3 class="bh">Beziehungen</h3>` + tbl(["Beziehung", "Typ"], [
          ["Newcomer ↔ Newcomer · Newcomer ↔ Local · Erfahrene → Neue", "communal: geben ohne direkte Gegenleistung"],
          ["Member → Core Team", "einseitig (Audience)"],
          ["Sunday Club ↔ Partner", "exchange: Gäste und Sichtbarkeit gegen Ort oder Rabatt"]]) + `<p class="src" style="margin-top:6px">Quelle: SA F8</p>`,
      concepts: ["graph", "roles", "recip"]
    },
    regeln: {
      t: "Regeln & Sicherheit", k: "Governance", q: "VL04.3 F18 · VL02 F22–24",
      html: () => `<h3 class="bh" style="margin-top:0">Fünf Hausregeln (angepinnt in jeder Gruppe)</h3>` + ul([
          ["Respekt – keine Diskriminierung, keine persönlichen Angriffe", ""], ["Englisch als gemeinsame Sprache", ""],
          ["Keine Werbung", ""], ["Fotos nur mit Einverständnis", ""], ["Probleme direkt ans Team", "KP S. 15 · SA F28"]]) +
        tbl(["Baustein", "Regelung"], [
          ["Zugang", "Nur über den Big Sunday: persönliches Kennenlernen, dann QR-Code. Kein öffentlicher Link."],
          ["Befugnisse", "Core Team nimmt auf, vergibt Local-Host-Rollen, entscheidet über Sanktionen. Local Hosts koordinieren Events ohne Moderationsrechte."],
          ["Meldung & Einspruch", "Vertraulich an feste Ansprechperson; Einspruch prüft ein anderes Teammitglied."],
          ["Interventionslogik", "Offene Fragen unterstützen, Kontroversen strukturieren, Angriffe stoppen; erst Verwarnung, dann gemeinsamer Entscheid."],
          ["Privacy", "Nur nötige Daten; Zugriff nur fürs zuständige Team; keine Weitergabe an Partner; Löschung, wenn nicht mehr nötig."],
          ["Treffen", "Big Sundays an öffentlichen Orten; Community Sundays in eigener Verantwortung; Alter 18–35."]]) +
        `<p class="src" style="margin-top:6px">Quelle: SA F28 · Alter: SA F8–9</p>`,
      concepts: ["governance", "moderation"]
    },
    management: {
      t: "Community Management", k: "Wie das Team arbeitet", q: "VL04.3 F15, F19 · VL02 F16–18",
      html: () => tbl(["Aufgabenfeld", "Umsetzung"], [
          ["Betrieb organisieren", "Beitritt, QR-Code, Mailchimp, Eventfrog; jedes offizielle Event hat einen zuständigen Local Host"],
          ["Social & Technical Design", "Drop, Eventvorlage, Kanalstruktur; Anpassung an die tatsächliche Nutzung"],
          ["Mitglieder unterstützen", "Neue begrüssen, hilfreiche Beiträge erkennen, Initiatoren und Local Hosts begleiten"],
          ["Austausch moderieren", "Fragen beobachten, Konstruktives fördern, Meldungen vertraulich bearbeiten"]]) +
        `<h3 class="bh">Feedback-Kreislauf</h3>` + ul([
          ["Zuhören → Übersetzen → innert 24 h zurückmelden → Wirkung prüfen", "SA F27 · VL02 F17"],
          ["Empowerment: Strukturgeber, Vorbild, offenes Ohr – und Raum geben, wenn es läuft", "SA F27"],
          ["Aufwand: ein Drop pro Woche, ein Big Sunday pro Monat, dazu Moderation und Koordination", "SA F27"],
          ["Langfristig gehen Aufgaben vom Core Team auf Local Hosts über", "SA F32"]]),
      concepts: ["moderation", "roles"]
    },
    finanzen: {
      t: "Marketing & Finanzierung", k: "Kommerzialisierung", q: "VL04.3 F15, F19",
      html: () => `<p class="what">Sunday Club ist non-profit: Der Beitritt bleibt gratis, Big Sundays haben einen kleinen, kostendeckenden Beitrag je Event (z. B. 5 CHF), und es gibt nie Werbung im Chat.</p>` +
        tbl(["Weg", "Sunday Club", "Eignung"], [
          ["Veranstaltungen", "Kleiner, kostendeckender Beitrag je Big Sunday über Eventfrog, abhängig vom Programm (z. B. Launch Sunday: 40 × 5 CHF = 200 CHF für Zopf, Getränke, Snacks). Der Beitrag senkt No-Shows: Median 17 % bei bezahlten, 28 % bei Gratis-Events (Malinsky/PheedLoop 2026)", "passt"],
          ["Sponsoring", "Lokale Partner tragen Sachleistungen bei: Ort, Rabatt oder Programm für einen Big Sunday", "ergänzend"],
          ["Eigene Produkte, Lizenz", "Sticker und Tote Bag zum Selbstkostenpreis; das Format für weitere Schweizer Städte", "am Rand"],
          ["Mitgliedschaft", "Bewusst kein Mitgliederbeitrag", "nicht vorgesehen"],
          ["Affiliate, Crowdfunding, Werbung", "Zu wenig Volumen, schadet dem Vertrauen", "nicht vorgesehen"]]) +
        `<p class="src" style="margin:6px 0 0">Quelle: SA F29</p><h3 class="bh">Marketing</h3>` + ul([
          ["Owned: Instagram, WhatsApp, Drop · Shared: Fotos und Empfehlungen der Members · Earned: SHSG-Buddy-System, International Office · Paid: bewusst keine", "SA F29"],
          ["Local Hosts, Locals und Alumni als glaubwürdige Meinungsführer (Two-Step-Flow)", "SA F29"],
          ["Partnerangebote werden gekennzeichnet", "SA F13"]]),
      concepts: ["brand", "recip"]
    },
    erfolg: {
      t: "Erfolg & Zielwerte", k: "Dauerhafter Erfolg, messbar", q: "VL04.3 F15, F19 · VL01 F48",
      html: () => `<p class="what">Gemessen wird das Miteinander, nicht die Zahl der Posts. Zielwerte für das Pilot-Semester in St. Gallen:</p>` +
        `<table class="bt kpi"><thead><tr><th>Kennzahl</th><th>Zielwert</th><th>Herleitung</th><th>Messung</th></tr></thead><tbody>${SC.kpis.map(([n, z, h, m, a]) =>
          `<tr><td class="f">${esc(n)} <span class="art art-${a}">${a === "Q" ? "Unterlagen" : a === "B" ? "Benchmark" : "Setzung"}</span></td><td><b>${esc(z)}</b></td><td>${esc(h)}</td><td>${esc(m)}</td></tr>`).join("")}</tbody></table>
        <p class="src" style="margin-top:6px">Zielwerte recherchiert und gesetzt; prüfen nach dem ersten Semester (SMART, Zerres 2020; Nudge-Kreislauf SA F11). Benchmarks: ${SC.kpiLinks.map(([t, u]) => `<a href="${u}" target="_blank" rel="noopener">${esc(t)}</a>`).join(" · ")}</p>
        <h3 class="bh">Wenn Members eigene Gruppen bilden</h3>
        <p class="what" style="font-size:15px">Das ist das Ziel, kein Verlust: Treffen ohne Core Team sind der Nordstern. Verbunden mit dem Club bleiben sie über bestehende Hebel: monatlicher Big Sunday, Bring a Buddy, Einladung zur Local-Host-Rolle, persönliches „Wir vermissen dich“. <span class="src">SA F11, F19–20, F24, F28–29</span></p>
        <h3 class="bh">Dauerhaft tragen drei Dinge</h3>` + ul([
          ["Jedes Semester eine neue Kohorte internationaler Studierender", "SA F32"],
          ["Verantwortung geht vom Core Team auf Local Hosts über", "SA F32"],
          ["Das bewährte Format geht in weitere Schweizer Städte", "SA F32 · KP S. 17"]]),
      concepts: ["jansen", "hook", "ethics"]
    }
  };
  SC.blockOrder = ["potenzial", "bestandteile", "matrix", "start", "technik", "graph", "regeln", "management", "finanzen", "erfolg"];

  SC.openBlock = function (id) {
    const b = SC.blocks[id];
    SC.openDrawer(`<div class="kick">Baustein · ${esc(b.k)}</div><h2>${esc(b.t)}</h2>${b.html()}
      ${SC.ev("b:" + id)}<p class="src" style="margin-top:14px;color:#2F5FA8">Beantwortet Kursfrage: ${esc(b.q)}</p>${SC.conceptsHTML(b.concepts)}`);
    SC.drawerWide(true);
  };
})();
