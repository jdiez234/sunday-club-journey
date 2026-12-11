/* Sunday Club – Ablauf der geführten Reise (index.html).
   Stationen und Schritte verweisen auf bestehende Demo-Seiten (page + Schritt-ID) oder auf eigene Szenen.
   act: true = der erste Druck auf „Weiter“ führt die Handlung im Telefon aus, der zweite geht weiter. */
window.J = {};

J.stations = [
  { id: "start", pill: null, kind: "scene" },
  { id: "A", pill: "A · Entdecken", kicker: "Station A · Entdecken", title: "Mateo entdeckt den Club",
    tag: { c: "Earned · Paid · Shared · Owned Media", a: "Lenz-Kesekamp 2026, VL03 F10",
      n: "83 %", f: "der befragten Newcomer möchten einen Schweizer Sonntag erleben", s: "Eigene Umfrage (n=40; Newcomer n=23)" } },
  { id: "B", pill: "B · Anmelden", kicker: "Station B · Anmelden", title: "In 5 Schritten zum Member",
    tag: { c: "Fogg Behavior Model · Digital Nudging", a: "Fogg 2009 · Weinmann et al. 2016",
      n: "17 % vs. 28 %", f: "No-Shows bei bezahlten vs. Gratis-Events (Median)", s: "Malinsky/PheedLoop 2026" } },
  { id: "C", pill: "C · Launch Sunday", kicker: "Station C · Start der Community", title: "Mateos erster Sonntag",
    tag: { c: "Cold Start · Pinguin-Effekt", a: "Clement et al. 2019, S. 227 · VL01 F55",
      n: "10 Locals", f: "aus dem Umfeld des Core Teams sind vor dem Launch dabei", s: "Konzeptpapier S. 16" } },
  { id: "D", pill: "D · Erste Woche", kicker: "Station D · WhatsApp-Community", title: "Mateos erste Woche",
    tag: { c: "Hook-Modell", a: "Eyal 2014 · VL03 F50",
      f: "Trigger Sa 18:00 → Klick → variable Belohnung → Investment (eigener Tipp)" } },
  { id: "M", pill: "★ Moderation", backstage: true, kicker: "★ Backstage · Core Team", title: "So moderieren und messen wir",
    tag: { c: "Empowerment-Moderation", a: "Ziegele & Heinbach 2021",
      n: "56 % vs. 44 %", f: "posten wieder – mit vs. ohne Antwort auf den ersten Beitrag", s: "Joyce & Kraut 2006, zit. Gastvortrag Jansen F8" } },
  { id: "E", pill: "E · Local Host", kicker: "Station E · Rollen", title: "Mateo wird Local Host",
    tag: { c: "Rollen im Lebenszyklus", a: "Lenz-Kesekamp 2026, VL02 F14–15",
      n: "bis 23 %", f: "Creatoren in Communitys unter 5’000 Mitgliedern", s: "McNair 2020, zit. in Vivian 2023" } },
  { id: "S", pill: "★ Sponsoring & Ziele", backstage: true, kicker: "★ Backstage · Core Team", title: "Wie sich der Club trägt",
    tag: { c: "SMART-Zielwerte", a: "Zerres 2020 (Kurslektüre)",
      n: "≈\u00a030\u00a0%", f: "des Event-Publikums kehrt zurück – unser Ziel: ≥\u00a040\u00a0%", s: "Freeman, zit. Hardcastle 2026 (PCMA)" } },
  { id: "end", pill: null, kind: "scene" }
];

J.steps = [
  { st: "start", scene: "intro" },

  { st: "A", page: "instagram.html", id: "drop", act: true, cap: "Der Drop-Post – öffentlich, auch für Nicht-Mitglieder" },
  { st: "A", page: "instagram.html", id: "profile", act: true, cap: "Profil und Highlight «Give & Take»" },

  { st: "B", page: "anmeldung.html", id: "form", act: true, cap: "1 · Link in der Bio → kurzes Formular mit Altersprüfung" },
  { st: "B", page: "anmeldung.html", id: "mail", cap: "2 · Die Einladung kommt per Newsletter" },
  { st: "B", page: "anmeldung.html", id: "frog", act: true, cap: "3 · Platz auf Eventfrog sichern – 5 CHF" },
  { st: "B", page: "anmeldung.html", id: "qr", act: true, cap: "4 · Am Launch Sunday im 3 Linden: QR-Code scannen" },
  { st: "B", page: "anmeldung.html", id: "wa", act: true, cap: "5 · Der WhatsApp-Community beitreten" },

  { st: "C", scene: "launch", n: 1 },
  { st: "C", scene: "launch", n: 4 },
  { st: "C", scene: "launch", n: 6 },

  { st: "D", page: "whatsapp.html", id: "drop", info: "ann", cap: "Drei Gruppen, klare Hausregeln" },
  { st: "D", page: "whatsapp.html", id: "drop", act: true, cap: "Samstag 18:00: der Sunday Drop" },
  { st: "D", page: "whatsapp.html", id: "poll", act: true, cap: "Zusagen mit einem Klick" },
  { st: "D", page: "whatsapp.html", id: "counter", cap: "Sonntag: «8 in, including 3 Locals»" },
  { st: "D", page: "whatsapp.html", id: "drop2", cap: "Eine Woche später: Mateos Tipp im Drop" },

  { st: "M", page: "whatsapp.html", id: "qa", act: true, scene: "mod", n: 1, cap: "Q&A: Members antworten einander" },
  { st: "M", page: "whatsapp.html", id: "qa", done: true, scene: "mod", n: 2, cap: "Zwei Zielwerte im Pilot-Semester" },

  { st: "E", page: "whatsapp.html", id: "host", act: true, scene: "ladder", n: 1, cap: "Mitte November: persönliche Einladung" },
  { st: "E", page: "whatsapp.html", id: "host", done: true, scene: "ladder", n: 2, cap: "Vom Visitor zum Local Host" },

  { st: "S", scene: "money", n: 1 },
  { st: "S", scene: "money", n: 2 },
  { st: "S", scene: "money", n: 3 },

  { st: "end", scene: "outro" }
];

/* Inhalte der eigenen Szenen – alle aus Folieninhalt (Abschlusspräsentation F10, F11, F13, F14, F15),
   Gesamtdokument (§ 2.7, § 6.1, § 6.8) und data.js. */
J.launch = {
  stops: [
    { t: "13:30", h: "Marktplatz", b: "Namensschilder mit Land" },
    { t: "14:00", h: "Mühleggbahn", b: "hoch nach St. Georgen" },
    { t: "14:10", h: "Drei Weieren", b: "Spaziergang mit «Sunday Bingo»" },
    { t: "14:45", h: "Restaurant 3 Linden", b: "Kaffee offeriert, QR-Code, Gruppenfoto", qr: true },
    { t: "16:00", h: "Balthasar", b: "Drink bis 18 Uhr" }
  ],
  chips: ["40 Plätze", "5 CHF über Eventfrog", "Kleingruppen mit 1–2 Locals"],
  after: "Erster Drop am Samstag · Woche 2–4: Local Host lädt persönlich ein · nach einem Monat: nächster Big Sunday"
};
J.mod = {
  rows: [
    ["Frage bleibt offen", "erfahrenen Member einbeziehen"],
    ["Treffen läuft von selbst", "nicht eingreifen"],
    ["Ton wird persönlich", "Regel erklären, Betroffene schützen"]
  ],
  kpis: [["≥ 90 %", "der Erstfragen innert 24 h beantwortet"], ["≥ 70 %", "der Q&A-Antworten kommen von Members"]]
};
J.ladder = {
  steps: [
    ["Visitor", "folgt auf Instagram"],
    ["Member", "ab dem QR-Code am Big Sunday"],
    ["Local Host", "organisiert mit, später selbst"],
    ["Alumni", "weggezogen, bleibt in Announcements"]
  ],
  path: ["3 Big Sundays", "1 eigener Community Sunday", "Gespräch mit Core Team", "einmal Co-Host"]
};
J.money = {
  left: [
    ["Beitritt", "immer gratis"],
    ["Big Sunday", "kostendeckender Beitrag via Eventfrog"],
    ["Sponsoring", "Basic · Plus · Premium"],
    ["Partner", "Cafés, Museen, Bergbahnen, Vereine: Ort, Rabatt oder Programm"],
    ["Nie", "Werbung im Chat"]
  ],
  north: ["≥ 1", "Treffen ohne Core Team – jeden Sonntag ab Woche 5"],
  members: ["80–100", "Members im Pilot-Semester"],
  road: [["Pilot-Semester", "kritische Masse in St. Gallen"], ["Ab 2. Semester", "Local Hosts übernehmen"], ["Später", "weitere Städte"]]
};
