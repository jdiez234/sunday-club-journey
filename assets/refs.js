/* Sunday Club – Quellenregister und Quellen-Popover.
   Quellenangaben im Text („SA F11 · VL03 F49“, „InterNations 2024“ …) werden automatisch
   in kleine Chips umgewandelt. Hover oder Klick öffnet eine Blase mit Zitat, Befund und Link.
   Kursfolien: Titel und Befund am PDF geprüft (Abruf 07.12.2026). */
(function () {
  const esc = SC.esc;

  /* ---------- Kursfolien: Vorlesung → Folientitel ---------- */
  SC.lectures = {
    "VL01E": { name: "VL01 · Einführung", cite: "Lenz-Kesekamp, V. (2026). Community Management – Einführung (VL01). HSG, HS 2026.", t: {
      12: "Ursprüngliche Definition von Communitys in der Soziologie", 37: "Von Offline über Online und wieder zurück", 43: "Wie können Communitys monetarisiert werden",
      46: "Aufgabenstellung", 47: "Entwicklung einer eigenen Community", 48: "Vorgehen: Zielgruppe, Personas, Erwartungen, Bestandteile, Rituale",
      49: "Prüfungsanforderung", 50: "Termine und Prüfungsleistungen", 51: "Inhalt des Community-Pitch", 52: "Abschlusspräsentation",
      53: "Struktur der schriftlichen Gruppenarbeit I", 54: "Struktur der schriftlichen Gruppenarbeit II", 55: "Struktur III: Visuelles Design, Community Management", 56: "Vorgehen zu den Mock-ups" } },
    "VL01A": { name: "VL01 · Aufbau Teil 1 und Zielgruppen", cite: "Lenz-Kesekamp, V. (2026). Community Management – Aufbau Teil 1 und Zielgruppen (VL01). HSG, HS 2026.", t: {
      5: "Das verbindende Element („something special“)", 6: "Digitale Brückenelemente: Chat, Forum, Newsletter", 27: "Kritische Masse – Definition", 28: "Wer macht tatsächlich mit?",
      29: "Die 1-9-90-Regel nach Nielsen", 30: "Oder doch eher 70-20-10?", 31: "Es kommt darauf an!",
      40: "Der Social Graph zeigt zwei Beziehungen: wechselseitig oder einseitig", 43: "Vier Entscheidungen für eine gute erste Woche" } },
    "VL02": { name: "VL02 · Aufbau Teil 2 und Funktionen", cite: "Lenz-Kesekamp, V. (2026). Community Management – Aufbau Teil 2 und Funktionen (VL02). HSG, HS 2026.", t: {
      13: "Rollen entstehen informell oder durch Auftrag", 14: "Rollenentwicklung zeigt sich im Alltag", 15: "Rollen im Lauf der Mitgliedschaft",
      16: "Vier Aufgabenfelder im Community Management", 17: "Verbindung zwischen Community und Organisation: Rückmeldungen → Entscheidungen", 18: "Wann eingreifen, wann Raum geben?",
      22: "Gemeinsame Regeln machen Beteiligung möglich", 23: "Ein Angriff betrifft die ganze Gruppe", 24: "Governance verbindet Regeln mit Zuständigkeiten",
      29: "Kommunikationsdesign: Messenger als Mischform (synchron/asynchron)", 30: "Elemente des Kommunikationsdesigns: News, Newsletter, Kalender, Messenger, Chat",
      31: "Umgang mit Kommunikation im Community Management", 32: "Empowerment in der Moderation (Ziegele & Heinbach 2021)", 33: "Idealfall einer Moderationsentscheidung",
      34: "Modellierung des Kommunikationsdesigns nach Lasswell", 35: "Beispiele zum Lasswell-Modell", 46: "Informationsdesign – Was soll abgedeckt werden?", 47: "Informationsdesign – Welche Informationen gibt es?",
      49: "Storytelling als zentraler Bestandteil", 50: "Bei Communitys geht es vor allem um Geschichten", 51: "Storytelling als Designgrundlage", 52: "Wirkung von Storytelling in Social-Media-Communitys",
      65: "Technisches Design: Instagram – Funktionen, Nutzerverhalten, Engagement", 66: "Matrix Bedürfnis-Kommunikation-Information", 67: "Beispiel einer Matrix" } },
    "VL03": { name: "VL03 · Marketing und Addictive Design", cite: "Lenz-Kesekamp, V. (2026). Community Management – Marketing, Addictive Design (VL03). HSG, HS 2026.", t: {
      10: "Earned – Paid – Shared – Owned", 14: "Weshalb Communitys für das Marketing so relevant sind", 16: "Definition Brand und Brand Communitys: Bewusstsein, Rituale, Verantwortung", 17: "In Brand Communitys liegt grosses Potenzial",
      41: "Definition von Digital Nudging", 42: "Liberaler Paternalismus vs. Homo Oeconomicus", 43: "Digital Nudging – digitale Beispiele", 44: "Persuasive Technology – Definition", 45: "Vergleich Nudging und Persuasive Technology",
      47: "Einsatz von Triggern (Fogg 2009)", 49: "Trigger durch Push-Nachrichten holen Nutzer zurück", 50: "Hook-Modell nach Nir Eyal (2014)", 53: "Investments", 55: "Und die Moral der Geschichte…" } },
    "VL04.1": { name: "VL04.1 · Psychologische Grundlagen", cite: "Lenz-Kesekamp, V. (2026). Psychologische Grundlagen für Online-Communitys (VL04.1). HSG, HS 2026.", t: {
      9: "Beispiele für Nudges (Pfanner et al. 2020)", 10: "Entwicklung digitaler Nudges nach Weinmann et al. (2015)", 13: "Weitere Effekte I: Endowment, Auswahl", 14: "Weitere Effekte II: IKEA-Effekt",
      18: "Social Proof: Wir vertrauen den Erfahrungen anderer", 19: "Social Proof – Beispiele", 20: "Verlustaversion und Reziprozität (Cialdini)", 21: "Social Exchange Theory",
      22: "Cues-Filtered-Out-Theorie", 23: "Sense of Community", 28: "10 Regeln I: Nische, Exklusivität, Symbole, Invest …", 29: "10 Regeln II: intrinsische Anreize, Mitbestimmung …", 31: "Monetarisierung: Anzeigen, Abos, Veranstaltungen …" } },
    "VL04.2": { name: "VL04.2 · Best Practices", cite: "Lenz-Kesekamp, V. (2026). Community Management – Best Practices und Monetarisierung (VL04.2). HSG, HS 2026.", t: {
      4: "Bereiten Sie sich auf schwierige Fragen vor", 5: "Finden und belohnen Sie Ihre Superfans", 6: "Seien Sie proaktiv und zeigen Sie Engagement", 7: "Kümmern Sie sich um Ihre Feedbackschleife", 8: "Nutzen Sie die richtigen Management-Tools" } },
    "VL04.3": { name: "VL04.3 · Zusammenfassung", cite: "Lenz-Kesekamp, V. (2026). Community Management – Zusammenfassung (VL04.3). HSG, HS 2026.", t: {
      13: "Prüfungsanforderung", 14: "Abschlusspräsentation (30 %): Konzept, Technik, Mock-up", 15: "Zentrale Fragen der Abschlusspräsentation", 16: "Abschlusspräsentation: Form",
      17: "Struktur der schriftlichen Gruppenarbeit I", 18: "Struktur der schriftlichen Gruppenarbeit II", 19: "Struktur III: Design, Community Management, Erfolg", 20: "Vorgehen zu den Mock-ups" } },
    "Jansen": { name: "Gastvortrag Jansen", cite: "Jansen, K. (2026). Brücke oder Ersatz? Gastvortrag, Community Management, HSG.", t: {
      8: "Was die Forschung zeigt: 44 → 56 % posten wieder, wenn der erste Beitrag beantwortet wird", 11: "Ein guter Community-Bot ist ein Gerüst: Antworten von Mensch zu Mensch messen" } }
  };

  /* ---------- Register: Unterlagen, Studien, Referenz-Communitys ---------- */
  /* type: own | study | lit | community | data */
  SC.refs = {
    SA: { type: "own", cite: "Team 9 (2026). Sunday Club – Schriftliche Arbeit (kommentierte Folien, Abschlusspräsentation mit 39 Folien).", find: "Unsere schriftliche Begründung. Die Folie zeigt Entscheidung, Herleitung und Kursbezug im Notizfeld." },
    KP: { type: "own", cite: "Team 9 (2026). Sunday Club – Konzeptpapier.", find: "Unser Konzeptpapier mit Ablauf, Regeln und Startplan." },
    Pitch: { type: "own", cite: "Team 9 (2026). Sunday Club – Community-Pitch vom 13.11.2026.", find: "Pitch mit Name, Slogan und Ausrichtung der Community." },

    internations: { type: "study", short: "InterNations 2024", cite: "InterNations (2024). Expat Insider 2024: Switzerland.", find: "62 % der Expats in der Schweiz finden es schwer, lokale Freunde zu finden (weltweit 41 %); nur 42 % sind mit ihrem Sozialleben zufrieden.", url: "https://assets.in-cdn.net/expat-insider/2024/switzerland-40473" },
    bfs2025: { type: "study", short: "BFS 2025", cite: "Bundesamt für Statistik (2025). Studien- und Lebensbedingungen an den Schweizer Hochschulen – Hauptbericht 2024.", find: "22 % der Studierenden fühlen sich ziemlich oder sehr häufig einsam.", url: "https://dam-api.bfs.admin.ch/hub/api/dam/assets/36147160/master" },
    esn: { type: "study", short: "ESN 2017", cite: "Smith, B. (2017). Erasmus students struggle to make local friends – ESN survey. The PIE News.", find: "46 % der lokalen Studierenden haben keine internationalen Freunde – die Brücke zwischen Newcomern und Locals fehlt.", url: "https://thepienews.com/news/erasmus-students-local-friends-esn-survey/" },
    sawir: { type: "study", short: "Sawir et al. 2008", cite: "Sawir, E. et al. (2008). Loneliness and international students. Journal of Studies in International Education 12(2), 148–180.", find: "Rund zwei Drittel der internationalen Studierenden erleben Einsamkeit, vor allem in den ersten Monaten.", url: "https://doi.org/10.1177/1028315307299699" },
    hobson: { type: "study", short: "Hobson et al. 2018", cite: "Hobson, N. M. et al. (2018). The psychology of rituals. Personality and Social Psychology Review 22(3), 260–284.", find: "Rituale regulieren soziale Verbundenheit: Sie stiften Zugehörigkeit zu einer Gruppe." },
    back: { type: "study", short: "Back et al. 2008", cite: "Back, M. D., Schmukle, S. C. & Egloff, B. (2008). Becoming friends by chance. Psychological Science 19(5), 439–440.", find: "Wer beim ersten Treffen zufällig nebeneinander sitzt, ist ein Jahr später eher befreundet – Kleingruppen beim Start lohnen sich." },
    sandstrom: { type: "study", short: "Sandstrom & Dunn 2014", cite: "Sandstrom, G. M. & Dunn, E. W. (2014). Social interactions and well-being: The surprising power of weak ties. PSPB 40(7), 910–922.", find: "Auch lockere Kontakte (Weak Ties) gehen mit mehr Wohlbefinden und Zugehörigkeit einher." },
    joyce: { type: "study", short: "Joyce & Kraut 2006", cite: "Joyce, E. & Kraut, R. E. (2006). Predicting continued participation in newsgroups. JCMC 11(3), 723–747.", find: "Bekommt der erste Beitrag eine Antwort, steigt die Wahrscheinlichkeit, wieder zu posten, von 44 auf 56 %.", url: "https://doi.org/10.1111/j.1083-6101.2006.00033.x" },
    feverbee: { type: "data", short: "FeverBee 2020", cite: "Millington, R. (2020). Why Time To First Response Matters (the 18 hour rule). FeverBee.", find: "Nach rund 18 Stunden ohne Antwort sinkt die Wahrscheinlichkeit stark, dass ein Mitglied je wieder teilnimmt.", url: "https://www.feverbee.com/?p=27148" },
    higherlogic: { type: "data", short: "Higher Logic 2020", cite: "McNair, H. (2020). How We Know the 90-9-1 Rule … is Officially Outdated. Higher Logic.", find: "In Communitys unter 5’000 Mitgliedern sind bis zu 23 % Creatoren – deutlich mehr, als 90-9-1 annimmt.", url: "https://www.higherlogic.com/?p=3130" },
    nielsen: { type: "data", short: "Nielsen 2006", cite: "Nielsen, J. (2006). Participation Inequality: Encouraging More Users to Contribute. NN/g.", find: "90-9-1: Die meisten lesen nur mit, wenige tragen bei.", url: "https://www.nngroup.com/articles/participation-inequality/" },
    pheedloop: { type: "data", short: "PheedLoop 2026", cite: "Malinsky, M. (2026). Event Data Lab Report #05: One in Five Registered Attendees Won’t Show Up. PheedLoop.", find: "Median No-Show über 1’070 Events: 17 % bei bezahlten, 28 % bei Gratis-Events, ca. 37 % bei kleinen Gratis-Events.", url: "https://pheedloop.com/blog/event-data-lab-report-5" },
    pcma: { type: "data", short: "PCMA 2026", cite: "Hardcastle, K. (2026). Why Retention Is the Real Growth Strategy. Convene/PCMA.", find: "Im Schnitt kehren nur rund 30 % des Event-Publikums zurück (Freeman-Daten).", url: "https://www.pcma.org/retention-is-real-growth-strategy/" },
    circle: { type: "data", short: "Circle 2024", cite: "Guido, M. (2024, akt. 2025). Community analytics. Circle.", find: "Für den Anteil der Beiträge von Mitgliedern gilt rund 60–80 % als starker Richtwert.", url: "https://circle.so/blog/community-analytics" },
    cmguide: { type: "data", short: "Community Manager Guide 2025", cite: "Fadeko-O, K. W. (2025). The Numbers That Actually Tell Your Community’s Story. The Community Manager Guide.", find: "Richtwerte für aktive Mitglieder und Community Ownership je nach Grösse der Community.", url: "https://thecommunitymanagerguide.substack.com/p/the-numbers-that-actually-tell-your" },
    unisg2023: { type: "data", short: "HSG 2023", cite: "Universität St. Gallen (2023, 20. Januar). HSG-Studierende machen im Schweizer Vergleich am meisten internationale Erfahrungen.", find: "Pro Semester halten sich rund 350 Incomings in St. Gallen auf.", url: "https://www.unisg.ch/de/newsdetail/news/hsg-studierende-machen-im-schweizer-vergleich-am-meisten-internationale-erfahrungen/" },
    unisg2025: { type: "data", short: "HSG 2025", cite: "Universität St. Gallen (2025, 17. März). HSG students organise exchange trips with other universities. unisg.ch", find: "Rund 200 Studierende engagieren sich als Buddys für Incomings – potenzielle Locals." },
    stadtsg: { type: "data", short: "Stadt St. Gallen 2026", cite: "Stadt St. Gallen (2026, 23. Januar). Wohnbevölkerung der Stadt St. Gallen nimmt 2025 weiter zu.", find: "2025 zogen 8’688 Personen nach St. Gallen; Wanderungsgewinn gegenüber dem Ausland +1’064.", url: "https://www.stadt.sg.ch/news/stsg_medienmitteilungen/2026/01/wohnbevoelkerung-der-stadt-st-gallen-nimmt-2025-weiter-zu.html" },

    clement: { type: "lit", short: "Clement et al. 2019", cite: "Clement, R., Schreiber, D., Bossauer, P. & Pakusch, C. (2019). Internet-Ökonomie, Kap. 8: Kritische-Masse-Phänomen. Springer.", find: "Kritische Schwelle bei 20–25 % der potenziellen Adoptoren (S. 221). Pinguin-Effekt: Alle warten, bis jemand zuerst springt (S. 227). Frühe Nutzer melden sich wieder ab, wenn zu wenig los ist – die Adoption ist umkehrbar (S. 228).", url: "https://doi.org/10.1007/978-3-662-59829-0_8" },
    rogers: { type: "lit", short: "Rogers 2003", cite: "Rogers, E. M. (2003). Diffusion of Innovations (5. Aufl.). Free Press. Zit. in Clement et al. (2019), S. 221.", find: "Der Tipping-Point gilt bei 20–25 % der potenziellen Adoptoren als erreicht.", url: "https://doi.org/10.1007/978-3-662-59829-0_8" },
    popp: { type: "lit", short: "Popp, Brand Communities", cite: "Popp, B. Brand Communities: Grundidee, Konzept und empirische Befunde (Kurslektüre), Abschnitt 2.", find: "Gemeinsame Rituale und Traditionen sind ein Kernmerkmal von Communitys; Online-Gemeinschaften ergänzen sich durch physische Treffen." },
    ziegele: { type: "lit", short: "Ziegele & Heinbach 2021", cite: "Ziegele, M. & Heinbach, D. (2021). Hallo liebe Community. Empowerment in der Moderation (Kurslektüre).", find: "Interaktives Empowerment: Moderierende beteiligen sich mit bestärkenden Beiträgen, statt nur zu löschen." },
    weinmann: { type: "lit", short: "Weinmann et al.", cite: "Weinmann, M., Schneider, C. & vom Brocke, J. Digital Nudging. Business & Information Systems Engineering 58(6), 433–436 (Kurslektüre, 2016).", find: "Voreinstellungen wirken stark: Der Wechsel von Opt-in zu Opt-out verdoppelte fast die Zustimmung zur Organspende – darum aktive Zustimmung, wo es heikel ist." },
    zerres: { type: "lit", short: "Zerres 2020", cite: "Zerres, C. (2020). Social Media Marketing (Kurslektüre), Abschnitt 3: Planung.", find: "Ziele für Social Media sollen nach den SMART-Kriterien festgelegt werden, u. a. spezifisch und messbar." },

    sundayassembly: { type: "community", short: "Sunday Assembly", cite: "Sunday Assembly – Chapter-Seiten (u. a. Los Angeles, San Diego) und sundayassembly.org/about, Abruf 07.12.2026.", find: "Säkulare, gemeinnützige Gemeinschaft: Die Chapters treffen sich meist einmal im Monat am Sonntag, dazwischen gibt es kleinere Treffen wie Brunch oder Spieleabend – ein grosser Sonntag plus kleine Formate.", url: "https://www.meetup.com/Sunday-Assembly-Los-Angeles" },
    internations_amb: { type: "community", short: "InterNations Ambassadors", cite: "InterNations Magazine: The InterNations Consul and Ambassador Roles, Abruf 07.12.2026.", find: "Freiwillige Ambassadors organisieren die offiziellen Events vor Ort: Location, Partner, Welcome Desk, Begrüssung der Gäste. Die Events stehen auch Nicht-Mitgliedern offen – ein grosses Treffen als Einstieg.", url: "https://in-cdn.net/magazine/the-internations-consul-and-ambassador-roles-40143" },
    midnight: { type: "community", short: "Midnight Runners", cite: "Midnight Runners – offizielle Website, Abruf 07.12.2026.", find: "Ehrenamtlich getragene Lauf-Community: jede Woche Social Runs in 18 Städten, getragen von rund 240 Crew Captains – fester Wochentermin, lokale Freiwillige als Gastgeber.", url: "https://www.midnightrunners.com/" },
    parkrun: { type: "community", sec: true, short: "parkrun", cite: "MoneySavingExpert: parkrun (Sekundärquelle; parkrun.com war nicht abrufbar), Abruf 07.12.2026.", find: "Kostenlose 5-km-Läufe jede Woche, meist samstags um 9:00, in über 700 Parks, getragen von Freiwilligen: fester Tag und feste Uhrzeit machen das Treffen zur Gewohnheit.", url: "https://www.moneysavingexpert.com/deals/parkrun/" },
    parkrunvol: { type: "community", sec: true, short: "parkrun-Shirts", cite: "Sekundärquellen zu parkrun (parkrun.com war nicht abrufbar), Abruf 07.12.2026.", find: "parkrun vergibt Meilenstein-T-Shirts auch für Einsätze als Freiwillige (25, 50, 100 …): sichtbare Anerkennung für die, die das Treffen möglich machen." },
    couchsurfing: { type: "community", short: "Couchsurfing Hangouts", cite: "Explore.com: Meet new people while traveling – Couchsurfing Hangout feature, Abruf 07.12.2026.", find: "Mit Hangouts zeigen Mitglieder, dass sie gerade frei sind, und schliessen sich Plänen anderer in der Nähe an. Die Funktion wurde teils als Dating-Tool kritisiert (Sekundärquelle) – darum bei uns: öffentliche Orte und Gruppenformat.", url: "https://explore.com/1353457/meet-new-people-while-traveling-couchsurfing-hangout-feature" },
    hog: { type: "community", short: "Harley Owners Group", cite: "Harley-Davidson: Rewards for riding your Harley (H.O.G.), Abruf 07.12.2026 · Popp, Brand Communities (Kurslektüre), S. 2–4.", find: "Lokale Chapters, gemeinsame Rituale und sichtbare Symbole: H.O.G. vergibt Pins, Patches und Medaillons für gefahrene Meilen. Die Kurslektüre nennt H.O.G. als Referenzfall einer Brand Community.", url: "https://hogstories.harley-davidson.com/rewards-for-riding-your-harley/" }
  };
  const TYPE = { own: "Unsere Unterlagen", lecture: "Kursfolie", study: "Studie", data: "Daten / Benchmark", lit: "Kursliteratur", community: "Referenz-Community" };

  /* Textmuster → Register */
  const ALIAS = [
    ["Rogers 2003, zit\\. in Clement et al\\. 2019, S\\. 221", "rogers"], ["Rogers \\(?2003\\)?", "rogers"],
    ["Clement(?: et al\\.)? \\(?2019\\)?(?:, S\\. \\d+)?", "clement"], ["InterNations \\(?2024\\)?", "internations"], ["Higher Logic \\(?2020\\)?", "higherlogic"],
    ["Universität St\\. Gallen \\(?2023\\)?", "unisg2023"], ["Universität St\\. Gallen \\(?2025\\)?", "unisg2025"], ["Stadt St\\. Gallen \\(?2026\\)?", "stadtsg"],
    ["(?:Malinsky/)?PheedLoop(?: 2026)?", "pheedloop"], ["(?:Hardcastle 2026, )?PCMA", "pcma"], ["FeverBee(?: 2020)?", "feverbee"], ["Circle(?= nennt| 2024)(?: 2024)?", "circle"],
    ["Community Manager Guide(?: 2025)?", "cmguide"], ["Joyce & Kraut(?: 2006)?", "joyce"], ["Nielsen(?: 2006)?(?=\\))", "nielsen"], ["Zerres \\(?2020\\)?", "zerres"],
    ["BFS 2025", "bfs2025"], ["ESN 2017", "esn"], ["Sawir et al\\. 2008", "sawir"], ["Hobson et al\\. 2018", "hobson"], ["Back et al\\. 2008", "back"],
    ["Sandstrom & Dunn 2014", "sandstrom"], ["Popp, Brand Communities", "popp"], ["Ziegele & Heinbach 2021", "ziegele"], ["Weinmann et al\\.(?= \\(Defaults\\)|$| ·)", "weinmann"],
    ["Sunday Assembly", "sundayassembly"], ["InterNations Ambassadors", "internations_amb"], ["Midnight Runners", "midnight"], ["parkrun-Shirts", "parkrunvol"], ["parkrun", "parkrun"], ["Couchsurfing Hangouts", "couchsurfing"], ["Harley Owners Group", "hog"]
  ];
  const PAGES = "F\\d+(?:–\\d+)?(?:, F\\d+(?:–\\d+)?)*";
  const RX = new RegExp(
    `(\\b(?:SA|KP|Pitch) (?:F|S\\. ?)\\d+(?:–\\d+)?(?:, (?:F|S\\. ?)?\\d+(?:–\\d+)?)*)` +                       // 1 eigene Unterlagen
    `|(\\bVL0[1-4](?:\\.[1-3])?(?: (?:Aufbau|Einführung))? ${PAGES})` +                                            // 2 Vorlesung
    `|(\\b(?:Gastvortrag )?Jansen ${PAGES})` +                                                                      // 3 Gastvortrag
    `|(${ALIAS.map(a => a[0]).join("|")})` +                                                                        // 4 Register
    `|((?<![\\w.])${PAGES})`, "g");                                                                                 // 5 nackte Folie (nur mit Kontext)
  const ALIAS_RX = ALIAS.map(([p, k]) => [new RegExp("^(?:" + p + ")$"), k]);

  function parsePages(s) {
    const out = [];
    (s.match(/\d+(?:–\d+)?/g) || []).forEach(p => { const [a, b] = p.split("–").map(Number); for (let i = a; i <= (b || a) && i - a < 12; i++) out.push(i); });
    return out;
  }
  function lectureKey(s) {
    const m = s.match(/^(VL0[1-4](?:\.[1-3])?)(?: (Aufbau|Einführung))?/);
    if (!m) return null;
    if (m[1] === "VL01") return m[2] === "Aufbau" ? "VL01A" : "VL01E";
    return m[1];
  }
  /* Token → data-Attribute */
  function tokenAttrs(tok, groups, ctx) {
    if (groups[1]) return { k: tok.split(" ")[0], loc: tok.replace(/^\S+ /, "") };
    if (groups[2]) { const k = lectureKey(tok); return SC.lectures[k] ? { k: "L:" + k, loc: tok.match(new RegExp(PAGES))[0] } : null; }
    if (groups[3]) return { k: "L:Jansen", loc: tok.match(new RegExp(PAGES))[0] };
    if (groups[4]) { const a = ALIAS_RX.find(([r]) => r.test(tok)); return a ? { k: a[1] } : null; }
    if (groups[5] && ctx && SC.lectures[ctx]) return { k: "L:" + ctx, loc: tok };
    return null;
  }
  SC.refChip = (label, k, loc, cls) => `<button type="button" class="ref${cls ? " " + cls : ""}" data-ref="${esc(k)}"${loc ? ` data-loc="${esc(loc)}"` : ""} aria-haspopup="dialog" aria-expanded="false">${esc(label)}</button>`;
  /* Text (roh) → HTML mit Chips */
  SC.srcHTML = function (str, ctx, cls) {
    str = String(str == null ? "" : str);
    let out = "", last = 0, m;
    RX.lastIndex = 0;
    while ((m = RX.exec(str))) {
      const a = tokenAttrs(m[0], m, ctx);
      if (!a) continue;
      out += esc(str.slice(last, m.index)) + SC.refChip(m[0], a.k, a.loc, cls);
      last = m.index + m[0].length;
    }
    return out + esc(str.slice(last));
  };
  /* Belege-Zeile: „Belegt durch“ + Chips */
  SC.evHTML = function (str) {
    if (!str) return "";
    return `<div class="ev"><span class="evl">Belege</span>${str.split(" · ").map(s => SC.srcHTML(s, null, "evc")).join("")}</div>`;
  };

  /* ---------- Automatische Umwandlung im DOM ---------- */
  const TARGET = ".src, table.bt td, .cchip, [data-refs], .ev-auto";
  function refifyEl(el) {
    if (el.dataset.rf || el.closest("button, a, .ctag, .refpop")) return;
    el.dataset.rf = "1";
    const ctxEl = el.closest("[data-refctx]"), ctx = ctxEl && ctxEl.dataset.refctx;
    const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT, { acceptNode: n => n.parentElement.closest("button, a, script, style") ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT });
    const nodes = []; while (walker.nextNode()) nodes.push(walker.currentNode);
    nodes.forEach(n => {
      const html = SC.srcHTML(n.nodeValue, ctx);
      if (html === esc(n.nodeValue)) return;
      const tpl = document.createElement("template"); tpl.innerHTML = html;
      n.replaceWith(tpl.content);
    });
  }
  SC.refify = function (root) {
    root = root || document.getElementById("stage");
    if (!root || root.nodeType !== 1) return;
    if (root.matches(TARGET)) refifyEl(root);
    root.querySelectorAll(TARGET).forEach(refifyEl);
  };

  /* ---------- Popover ---------- */
  let pop, anchor = null, pinned = false, tOpen, tClose;
  const stage = () => document.getElementById("stage");
  function ensurePop() {
    if (pop) return pop;
    pop = document.createElement("div");
    pop.className = "refpop"; pop.id = "refpop"; pop.setAttribute("role", "dialog"); pop.setAttribute("aria-label", "Quelle"); pop.hidden = true;
    stage().append(pop);
    pop.addEventListener("mouseenter", () => clearTimeout(tClose));
    pop.addEventListener("mouseleave", () => { if (!pinned) tClose = setTimeout(close, 220); });
    pop.addEventListener("keydown", e => { if (e.key === "Tab") { e.preventDefault(); const a = anchor; close(); a && a.focus(); } });
    return pop;
  }
  function content(btn) {
    const k = btn.dataset.ref, loc = btn.dataset.loc || "";
    let kind, title, lines = "", find = "", cite = "", url = "";
    if (k.startsWith("L:")) {
      const L = SC.lectures[k.slice(2)], ps = parsePages(loc);
      kind = TYPE.lecture; title = L.name; cite = L.cite;
      lines = ps.slice(0, 5).map(p => `<li><b>F${p}</b>${L.t[p] ? esc(L.t[p]) : "Folie im Foliensatz"}</li>`).join("") + (ps.length > 5 ? `<li><b>…</b>weitere Folien bis F${ps[ps.length - 1]}</li>` : "");
      /* Befund: Kurskonzept, das genau diese Folien nutzt */
      const code = k.slice(2) === "VL01A" ? "VL01 Aufbau" : k.slice(2) === "VL01E" ? "VL01" : k.slice(2) === "Jansen" ? "Gastvortrag Jansen" : k.slice(2);
      let hit = null, best = 0;
      Object.values(SC.concepts || {}).forEach(c => c.slide.split(" · ").forEach(s => {
        if (!s.startsWith(code + " F")) return;
        const cp = parsePages(s.slice(code.length)), ov = cp.filter(p => ps.includes(p)).length;
        const score = ov ? ov * 10 + (cp[0] === ps[0] ? 5 : 0) : 0;
        if (score > best) { best = score; hit = c; }
      }));
      if (hit) find = `<b>${esc(hit.name)}:</b> ${esc(hit.core)}`;
    } else {
      const r = SC.refs[k]; if (!r) return "";
      kind = TYPE[r.type] + (r.sec ? " · Sekundärquelle" : ""); cite = r.cite; find = esc(r.find); url = r.url || "";
      title = r.type === "own" ? ({ SA: "Schriftliche Arbeit", KP: "Konzeptpapier", Pitch: "Pitch" })[k] + (loc ? " · " + loc.replace(/^F/, "Folie ").replace(/, F/g, ", ") : "") : r.short;
    }
    return `<div class="rk">${esc(kind)}</div><div class="rt">${esc(title)}</div>${lines ? `<ul class="rl">${lines}</ul>` : ""}
      ${find ? `<p class="rf">${find}</p>` : ""}<p class="rc">${esc(cite)}</p>
      ${url ? `<a class="ru" href="${esc(url)}" target="_blank" rel="noopener">Quelle öffnen ↗</a>` : ""}`;
  }
  function place(btn) {
    const st = stage(), sr = st.getBoundingClientRect(), s = sr.width / 1600 || 1, br = btn.getBoundingClientRect();
    const x = (br.left - sr.left) / s, y = (br.top - sr.top) / s, w = br.width / s, h = br.height / s;
    const pw = pop.offsetWidth, ph = pop.offsetHeight;
    let left = Math.max(10, Math.min(1600 - pw - 10, x + w / 2 - pw / 2));
    let top = y + h + 8;
    if (top + ph > 890) top = y - ph - 8;
    top = Math.max(10, Math.min(890 - ph, top));
    pop.style.left = left + "px"; pop.style.top = top + "px";
  }
  function open(btn, pin) {
    clearTimeout(tClose); clearTimeout(tOpen);
    const html = content(btn); if (!html) return;
    ensurePop();
    if (anchor && anchor !== btn) anchor.setAttribute("aria-expanded", "false");
    anchor = btn; pinned = !!pin;
    pop.innerHTML = html; pop.hidden = false;
    btn.setAttribute("aria-expanded", "true"); btn.setAttribute("aria-controls", "refpop");
    place(btn);
  }
  function close() {
    clearTimeout(tOpen); clearTimeout(tClose);
    if (!pop || pop.hidden) return;
    pop.hidden = true; pinned = false;
    if (anchor) anchor.setAttribute("aria-expanded", "false");
    anchor = null;
  }
  SC.closeRef = close;
  const isOpen = () => pop && !pop.hidden;

  document.addEventListener("mouseover", e => {
    const b = e.target.closest && e.target.closest("button.ref");
    if (!b || pinned) return;
    clearTimeout(tClose); clearTimeout(tOpen);
    tOpen = setTimeout(() => open(b, false), 140);
  });
  document.addEventListener("mouseout", e => {
    const b = e.target.closest && e.target.closest("button.ref");
    if (!b) return;
    clearTimeout(tOpen);
    if (!pinned) tClose = setTimeout(close, 220);
  });
  document.addEventListener("click", e => {
    const b = e.target.closest("button.ref");
    if (b) { e.preventDefault(); e.stopPropagation(); if (anchor === b && pinned) close(); else open(b, true); return; }
    if (isOpen() && !e.target.closest(".refpop")) close();
  }, true);
  addEventListener("keydown", e => {
    if (!isOpen()) return;
    if (e.key === "Escape") { e.stopImmediatePropagation(); e.preventDefault(); const a = anchor; close(); a && a.isConnected && a.focus(); return; }
    if (e.key === "Tab" && document.activeElement === anchor && !e.shiftKey) {
      const l = pop.querySelector("a"); if (l) { e.preventDefault(); l.focus(); } else close();
    }
  }, true);
  document.addEventListener("scroll", e => { if (isOpen() && !(e.target.closest && e.target.closest(".refpop"))) close(); }, true);
  addEventListener("resize", close);
  document.addEventListener("sc-team", close);

  /* Beobachter: neue Inhalte (Drawer, Erklärspalte, Linsen) automatisch umwandeln */
  function start() {
    const st = stage(); if (!st) return;
    SC.refify(st);
    new MutationObserver(ms => {
      if (anchor && !anchor.isConnected) close();
      ms.forEach(m => m.addedNodes.forEach(n => { if (n.nodeType === 1 && !n.classList.contains("ref")) SC.refify(n); }));
    }).observe(st, { childList: true, subtree: true });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start); else start();
})();
