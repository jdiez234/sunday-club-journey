/* Sunday Club – Ablauf der geführten Reise (index.html).
   Stationen und Schritte verweisen auf bestehende Demo-Seiten (page + Schritt-ID) oder auf eigene Szenen.
   act: true = der erste Druck auf „Weiter“ führt die Handlung im Telefon aus, der zweite geht weiter. */
window.J = {};

J.stations = [
  { id: "start", pill: null, kind: "scene" },
  { id: "A", pill: "A · Entdecken", kicker: "Station A · Entdecken", title: "Mateo entdeckt den Club" },
  { id: "B", pill: "B · Anmelden", kicker: "Station B · Anmelden", title: "In 5 Schritten zum Member" },
  { id: "C", pill: "C · Launch Sunday", kicker: "Station C · Start der Community", title: "Mateos erster Sonntag" },
  { id: "D", pill: "D · Erste Woche", kicker: "Station D · WhatsApp-Community", title: "Mateos erste Woche" },
  { id: "M", pill: "★ Moderation", backstage: true, kicker: "★ Backstage · Core Team", title: "So moderieren und messen wir" },
  { id: "E", pill: "E · Local Host", kicker: "Station E · Rollen", title: "Mateo wird Local Host" },
  { id: "S", pill: "★ Sponsoring & Ziele", backstage: true, kicker: "★ Backstage · Core Team", title: "Wie sich der Club trägt" },
  { id: "end", pill: null, kind: "scene" }
];

J.steps = [
  { st: "start", scene: "intro" },

  { st: "A", page: "instagram.html", id: "drop", act: true, cap: "Der Drop-Post – öffentlich, auch für Nicht-Mitglieder", tag: { c: "Owned & Shared Media", e: "Mateo kommt über eine persönliche Empfehlung (Word of Mouth) und sieht unser eigenes Instagram – ohne bezahlte Werbung." } },
  { st: "A", page: "instagram.html", id: "profile", act: true, cap: "Profil und Highlight «Give & Take»" },
  { st: "A", page: "instagram.html", id: "locals", act: true, link: true, cap: "Highlight «Meet the Locals»: Locals sind schon dabei", tag: { c: "Social Proof", e: "10 Locals sind schon dabei – das schafft Vertrauen, bevor ich hingehe." } },

  { st: "B", page: "anmeldung.html", id: "form", act: true, cap: "1 · Link in der Bio → kurzes Formular mit Altersprüfung", tag: { c: "Fogg-Verhaltensmodell", e: "Mateo ist motiviert – also machen wir es leicht: Link, wenige Felder, fertig." } },
  { st: "B", page: "anmeldung.html", id: "mail", cap: "2 · Die Einladung kommt per Newsletter" },
  { st: "B", page: "anmeldung.html", id: "frog", act: true, cap: "3 · Platz auf Eventfrog sichern – 5 CHF" },

  { st: "C", scene: "lock" },
  { st: "C", scene: "launch", n: 1, ref: { logo: "internations", name: "InterNations", them: "Freiwillige empfangen Gäste persönlich am Welcome Desk", us: "Empfang am Marktplatz mit Namensschild" }, tag: { c: "Pinguin-Effekt", e: "Niemand will der Erste sein – geplant: 10 Locals aus dem Umfeld des Core Teams sind vor dem Launch dabei.", s: "Clement et al. 2019, S. 227" } },
  { st: "C", scene: "launch", n: 4 },
  { st: "C", page: "anmeldung.html", id: "qr", act: true, cap: "4 · Im 3 Linden: QR-Code scannen" },
  { st: "C", page: "anmeldung.html", id: "wa", act: true, graph: true, cap: "5 · Der WhatsApp-Community beitreten – jetzt ist Mateo Member" },
  { st: "C", scene: "launch", n: 6, ref: { logo: "parkrun", name: "parkrun", them: "Jeden Samstag, meist 9:00, gratis 5 km – Woche für Woche derselbe Termin", us: "jeden Samstag der Drop, jeden Monat ein Big Sunday – so wird es Routine" } },


  { st: "D", page: "whatsapp.html", id: "drop", info: "ann", cap: "Drei Gruppen, klare Hausregeln" },
  { st: "D", page: "whatsapp.html", ref: { logo: "midnightrunners", name: "Midnight Runners", them: "Jede Woche ein Social Run, die Einladung kommt über Social Media", us: "der Sunday Drop – immer Samstag 18:00" }, id: "drop", act: true, cap: "Samstag 18:00: der Sunday Drop", tag: { c: "Hook-Modell · 1 Trigger", e: "Extern: der Drop am Samstag 18:00 · intern: das Gefühl, am Sonntag allein zu sein." } },
  { st: "D", page: "whatsapp.html", id: "poll", act: true, cap: "Zusagen mit einem Klick", tag: { c: "Hook-Modell · 2 Aktion", e: "Ein Klick genügt, um zuzusagen." } },
  { st: "D", page: "whatsapp.html", ref: { logo: "couchsurfing", name: "Couchsurfing Hangouts", them: "Mitglieder zeigen, dass sie frei sind, und treffen sich spontan", us: "Spontan in Sunday Plans – an öffentlichen Orten, in Gruppen" }, id: "plans", act: true, stay: true, cap: "Sunday Plans: Mateo schlägt selbst etwas vor" },
  { st: "D", page: "whatsapp.html", id: "counter", cap: "Sonntag: «8 in, including 3 Locals»", tag: { c: "Hook-Modell · 3 Belohnung", e: "Jedes Mal andere Leute und Orte – im Beispiel heute 8, davon 3 Locals." } },
  { st: "D", page: "whatsapp.html", id: "drop2", stay: true, cap: "Eine Woche später: Mateos Tipp im Drop", tag: { c: "Hook-Modell · 4 Investment", e: "Mateos eigener Tipp steht im nächsten Drop – er gestaltet mit." } },

  { st: "M", page: "whatsapp.html", id: "qa", act: true, scene: "mod", n: 1, cap: "Q&A: Members antworten einander", tag: { c: "Empowerment-Moderation", e: "Wir geben Struktur – die Antworten kommen von Members.", n: "56 % vs. 44 %", f: "posten wieder – mit vs. ohne Antwort auf den ersten Beitrag", s: "Joyce & Kraut 2006" } },
  { st: "M", page: "whatsapp.html", id: "qa", done: true, scene: "mod", n: 2, cap: "Wann eingreifen? Fünf Stufen" },
  { st: "M", page: "whatsapp.html", id: "qa", done: true, scene: "mod", n: 3, cap: "Zwei Zielwerte im Pilot-Semester" },
  { st: "M", page: "whatsapp.html", id: "qa", done: true, scene: "mod", n: 4, cap: "Feedback: zuhören, übersetzen, zurückmelden, prüfen" },

  { st: "E", page: "whatsapp.html", id: "host", act: true, ref: { logo: "midnightrunners", name: "Midnight Runners", them: "Rund 240 freiwillige Crew Captains tragen die Läufe", us: "Local Hosts tragen den Club mit" }, scene: "ladder", n: 1, cap: "Mitte November: persönliche Einladung" },
  { st: "E", page: "whatsapp.html", id: "host", done: true, scene: "ladder", n: 2, tag: { c: "Membership Life Cycle", e: "Vom Visitor zum Local Host: Verantwortung wandert vom Core Team zu den Members." }, cap: "Vom Visitor zum Local Host" },

  { st: "S", scene: "mkt" },
  { st: "S", scene: "money", n: 1 },
  { st: "S", scene: "money", n: 2 },
  { st: "S", scene: "money", n: 3 },

  { st: "end", scene: "outro" }
];

/* Inhalte der eigenen Szenen – alle aus Folieninhalt (Abschlusspräsentation F10, F11, F13, F14, F15),
   Gesamtdokument (§ 2.7, § 6.1, § 6.8) und data.js. */
J.launch = {
  stops: [
    { t: "13:30", h: "Marktplatz", b: "Namensschilder" },
    { t: "14:00", h: "Mühleggbahn", b: "hoch nach St. Georgen" },
    { t: "14:10", h: "Drei Weieren", b: "Spaziergang mit «Sunday Bingo»" },
    { t: "14:45", h: "Restaurant 3 Linden", b: "Kaffee offeriert, QR-Code, Gruppenfoto", qr: true },
    { t: "16:00", h: "Balthasar", b: "Drink bis 18 Uhr" }
  ],
  chips: ["5 CHF über Eventfrog"],
  after: "Erster Drop am Samstag · Woche 2–4: Local Host lädt persönlich ein · nach einem Monat: nächster Big Sunday"
};
J.mod = {
  core: ["Eliana · Pascale · Luc · Julia", "Aufnahme, Local-Host-Rollen, Sanktionen · feste Ansprechperson, Einspruch bei zweiter Person"],
  rows: [
    ["1 Frage bleibt offen", "unterstützen"],
    ["2 Kontroverse", "strukturieren"],
    ["3 Persönlicher Angriff", "Regel anwenden, erklären"],
    ["4 Wiederholt", "Verwarnung im Gespräch"],
    ["5 Keine Änderung", "Ausschluss"]
  ],
  feedback: [["Zuhören", "Polls und Rückmeldungen im Q&A, auch von stillen Members"], ["Übersetzen", "Core Team bündelt, prüft Gründe, bezieht Zuständige ein"], ["Zurückmelden", "In Announcements erklären, was sich ändert und warum – z. B. Eventübersicht testen"], ["Prüfen", "Hilft es den Members? Dann fest einführen"]],
  rhythm: "Samstag 18:00 Drop · Q&A laufend · einmal im Monat Big Sunday",
  kpis: [["≥ 90 %", "der Erstfragen innert 24 h beantwortet – mit Antwort posten 56 statt 44 % wieder (Joyce & Kraut 2006)"], ["≥ 70 %", "der Q&A-Antworten kommen von Members – Richtwert Member-Beiträge 60–80 % (Guido 2024)"]]
};
J.ladder = {
  steps: [
    ["Visitor", "folgt auf Instagram"],
    ["Member", "Novice ab QR-Code, dann Regular"],
    ["Local Host", "Leader: organisiert mit, später selbst"],
    ["Alumni", "Elder: weggezogen, liest mit"]
  ],
  path: ["3 Big Sundays besucht", "1 Community Sunday organisiert", "keine Verwarnung", "Gespräch mit Core Team", "Co-Host am Big Sunday", "danach eigenständig Local Host"]
};
J.money = {
  left: [
    ["Beitritt", "immer gratis"],
    ["Big Sunday", "kostendeckender Beitrag via Eventfrog"],
    ["Sponsoring", "Partner präsentieren den Big Sunday – immer als «Partner» gekennzeichnet · Basic, Plus, Premium (Kompromiss-Effekt, VL04.1 F13)"],
    ["Partner", "Cafés, Museen, Bergbahnen, Vereine: Ort, Rabatt oder Programm"],
    ["Nie", "unmarkierte Werbung im Chat"]
  ],
  north: ["≥ 1", "Treffen ohne Core Team – jeden Sonntag nach dem Pilot‑Semester", "Sunday Plans, wöchentlich"],
  members: ["80–100", "Members bis Pilot-Ende – 20–25 % von ~400 (Rogers 2003, zit. in Clement et al. 2019)", "WhatsApp-Community"],
  back: ["≥ 40 %", "Erstbesuchende kommen im Semester wieder – Events: jährlich ~30 % (Hardcastle 2026)", "Eventfrog"],
  next: "Nachfolge durch Zuzug: Jedes Semester kommen ~350 neue Incomings (HSG 2023) und ersetzen, wer geht · Locals, Full-Degree-Studierende und Young Professionals bleiben als stabiler Kern · Alumni empfehlen weiter",
  road: [["Pilot-Semester", "kritische Masse in St. Gallen"], ["Ab 2. Semester", "Local Hosts übernehmen"], ["Später", "weitere Städte, KI im Q&A"]]
};

J.mkt = {
  rows: [["Owned", "Instagram, Sunday Drop"], ["Shared", "Empfehlungen, Fotos und Verlinkungen von Members und Buddys"], ["Earned", "Erwähnungen im Newsletter von International Office und SHSG (Kooperation)"], ["Paid", "keine"]],
  flow: [["Unsere Kanäle", "Instagram, Sunday Drop"], ["Meinungsführer", "Local Hosts, Locals, Alumni – auch Zugezogene wie Mateo, sobald sie hosten"], ["Ihr Umfeld", "Newcomer, die sie persönlich einladen"]],
  steps: ["1 · Information", "2 · persönliche Empfehlung"]
};
