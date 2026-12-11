/* Sunday Club – gemeinsames Datenmodell für Map, Mitgliederweg und Kanal-Demos.
   Jede Aussage trägt eine Fundstelle:
   Pitch = Sunday_Club_Pitch.pdf (Seite) · SA = Schriftliche Arbeit (Foliennummer)
   KP = Sunday_Club_Konzeptpapier.pdf (Seite) · VLxx Fyy = Kursfolien (Foliennummer)
   Entscheidung 06.12.2026 = ausdrückliche Entscheidung des Teams in der Fragerunde. */

window.SC = {};

/* ---------- Kurskonzepte ---------- */
SC.concepts = {
  element:    { name: "Verbindendes Element", slide: "VL01 Aufbau F5", core: "Die Community braucht ein „something special“ (Feverbee): Man erfindet das Interesse nicht, man baut die Plattform dafür.", how: "Der Sonntag ist das Ritual, auf das alle Funktionen zurückgehen. Die Locals lieben ihren Sonntag schon, wir bauen die Brücke.", src: "SA F11" },
  matrix:     { name: "Bedürfnis-Kommunikation-Information-Funktion-Matrix", slide: "VL02 F66–67", core: "Jedes Bedürfnis bekommt eine Kommunikationsform, eine Information und eine Funktion.", how: "Orientierung → Drop · Austausch → Sunday Plans · Zugehörigkeit → Big und Community Sunday · Inspiration → Instagram · Mitgestalten → eigene Tipps.", src: "SA F15" },
  commdesign: { name: "Kommunikationsdesign: Messenger als Mischform", slide: "VL02 F29–30", core: "Synchrone und asynchrone Kommunikation; Messenger verbinden beides.", how: "Announcements: one-to-many und asynchron. Sunday Plans und Q&A: many-to-many, spontan oder zeitversetzt.", src: "SA F18" },
  lasswell:   { name: "Lasswell-Modell", slide: "VL02 F34–35", core: "Who says what in which channel to whom with what effect.", how: "Jeder Prozess ist modelliert, inklusive Rückweg: Frage → Antwort, Einladung → Zusage.", src: "SA F16" },
  roles:      { name: "Rollen und Membership Life Cycle", slide: "VL02 F13–15", core: "Rollen entstehen informell oder durch Auftrag und verändern sich im Lauf der Mitgliedschaft.", how: "Visitor → Member → Local Host → Alumni. Dazu informelle Rollen wie Welcomer, Local Expert, Connector und Initiator.", src: "SA F19–20, F24" },
  firstweek:  { name: "Vier Entscheidungen für eine gute erste Woche", slide: "VL01 Aufbau F43", core: "Profil, Beziehungen, erster Beitrag, Rolle: Wer begrüsst, wer antwortet zuerst?", how: "Nur WhatsApp-Profil nötig; erste Aktivität ist eine Reaktion auf den Drop oder eine Frage im Q&A; ein Welcomer begrüsst, ein Local antwortet.", src: "SA F19–20, F24" },
  graph:      { name: "Social Graph: Audience vs. Freundschaft", slide: "VL01 Aufbau F40", core: "Einseitige Kontakte (folgen) und wechselseitige Kontakte (befreundet) erzeugen verschiedene Erlebnisse.", how: "Instagram = Audience-Graph (man folgt dem Club). Am Sonntag entsteht der Freundschaftsgraph zwischen Members.", src: "SA F19–20, F24" },
  mass:       { name: "Kritische Masse und Netzwerkeffekte", slide: "VL01 Aufbau F27–31", core: "Eine Community trägt sich erst ab genug Teilnehmenden; die Beteiligung ist ungleich verteilt.", how: "Start klein in St. Gallen mit Freunden des Teams als erste Locals (Pinguin-Effekt); Ziel: Sonntage ohne Anstoss des Teams.", src: "SA F5–7, F25" },
  hook:       { name: "Hook-Modell (Eyal)", slide: "VL03 F50, F53", core: "Trigger → Handlung → variable Belohnung → Investment. Das Investment liefert den nächsten Trigger.", how: "Trigger: Drop Sa 18:00 · Handlung: Klick in der Umfrage · Belohnung: jedes Mal neue Leute und Orte · Investment: Fotos, Tipps, eigene Sonntage.", src: "KP S. 16 · SA F11" },
  fogg:       { name: "Fogg Behavior Model", slide: "VL03 F47, F49", core: "Verhalten = Motivation × Fähigkeit × Trigger. Die Handlung muss direkt aus dem Trigger möglich sein.", how: "Motivation ist da. Wir senken Hürden: drei Tipps, Zusage mit einem Klick direkt im Drop, klare Zeit und klarer Ort.", src: "SA F11" },
  nudge:      { name: "Digital Nudging (Weinmann et al.)", slide: "VL03 F41–45 · VL04.1 F10", core: "Gestaltung der Oberfläche lenkt Entscheidungen, ohne Optionen zu nehmen. Entwickelt in Schritten: Ziel, Nutzer verstehen, Nudge wählen, umsetzen, testen.", how: "Ziel: mehr Zusagen pro Drop. Nudges: Umfrage im Drop, Zähler, Welcomer. Test: Drop einige Wochen mit und ohne Umfrage.", src: "SA F11" },
  proof:      { name: "Social Proof", slide: "VL04.1 F18–19", core: "Wir vertrauen dem, was andere tun.", how: "„Schon 8 dabei, darunter 3 Locals“, echte Fotos, verifizierte Local Hosts – immer mit echten Zahlen.", src: "SA F11, F13–14" },
  choice:     { name: "Auswahlparadox", slide: "VL04.1 F13", core: "Zu viel Auswahl lähmt die Entscheidung.", how: "Maximal drei Tipps pro Drop.", src: "SA F13–14" },
  ikea:       { name: "IKEA-Effekt und persönliches Investment", slide: "VL04.1 F14, F28", core: "Was man selbst mitgestaltet, ist einem mehr wert.", how: "Ein Tipp im Drop stammt von einem Mitglied, mit Namen. Members organisieren Community Sundays selbst.", src: "SA F11, F13–14" },
  recip:      { name: "Reziprozität und Social Exchange", slide: "VL04.1 F20–21", core: "Wer bekommt, gibt zurück; Beziehungen werden nach Nutzen und Kosten bewertet.", how: "Jede Rolle gibt etwas und bekommt etwas. Sichtbar gemacht im Instagram-Highlight „Give & Take“.", src: "SA F13–14" },
  soc:        { name: "Sense of Community", slide: "VL04.1 F23", core: "Ähnlichkeit, gegenseitige Abhängigkeit, Zugehörigkeit, füreinander von Bedeutung sein.", how: "„Sonntags ist alles zu“ verbindet; Newcomer und Locals brauchen einander; feste Rituale.", src: "SA F13–14" },
  rules10:    { name: "10 Regeln für Online-Communitys", slide: "VL04.1 F28–29", core: "U. a. Nische, Exklusivität, Symbole und Sprache, sicherer Raum, intrinsische Anreize, Mitbestimmung.", how: "Zugang zur WhatsApp-Community nur über den Big Sunday; Wort der Woche als Insider-Sprache; Sticker nur für Mitglieder. Regel 6 bewusst abgewandelt: Stufen (Member → Local Host → Alumni) statt öffentlicher Rangliste, weil die Beziehungen communal sind, keine Teilnahmelisten veröffentlicht werden und der Sonntag ohne Aktivitätsdruck bleiben soll.", src: "SA F8, F13–14, F16, F28–29" },
  moderation: { name: "Empowerment-Moderation", slide: "VL02 F18, F31–33", core: "Moderation als Strukturgeber, Vorbild und offenes Ohr – und bewusst Raum lassen, wenn es läuft.", how: "Offene Erstfrage → erfahrenes Mitglied einbeziehen. Treffen koordiniert sich selbst → nicht eingreifen.", src: "SA F27" },
  governance: { name: "Governance und Netiquette", slide: "VL02 F22–24 · VL04.1 F22", core: "Regeln, Befugnisse, Meldewege; online fehlen soziale Hinweisreize (Cues-Filtered-Out).", how: "Fünf Hausregeln, Englisch als gemeinsame Sprache, Fotos nur mit Einverständnis, Aufnahme erst nach persönlichem Kennenlernen.", src: "KP S. 15 · SA F28" },
  storytelling:{ name: "Storytelling: Push, Pull, Interaktion", slide: "VL02 F49–52, F65", core: "Inhalte erst senden, dann auffindbar machen, dann Beteiligung ermöglichen; Instagram eignet sich für Bilder, Stories und Highlights.", how: "Drop = Push · Highlights = Pull · Tipps und Sonntage der Members = Interaktion. Formate: Sunday in Pictures, Swiss Sunday Explained, My First Sunday.", src: "SA F29" },
  jansen:     { name: "Die erste Antwort entscheidet", slide: "Gastvortrag Jansen F8, F11", core: "Bekommt der erste Beitrag eine Antwort, posten 56 % wieder, sonst 44 %. Gemessen werden Antworten von Mensch zu Mensch.", how: "Erstfragen im Q&A werden beantwortet; Erfolgssignal: Anteil beantworteter Erstfragen innert 24 h.", src: "SA F31" },
  defaults:   { name: "Defaults: Opt-in und Opt-out", slide: "VL04.1 F9", core: "Voreinstellungen sind der stärkste Nudge; Zustimmung muss aktiv sein, wo es heikel ist.", how: "Fotos auf Instagram nur mit Zustimmung (Opt-in). Big-Sunday-Teilnahme ist nie voreingestellt: jedes Mal aktiv anmelden.", src: "SA F13–14" },
  ethics:     { name: "Ethik von Addictive Design", slide: "VL03 F55", core: "Dieselben Mechanismen können helfen oder abhängig machen.", how: "Höchstens ein Drop pro Woche, Zahlen immer echt, Erinnerungen abwählbar, Ziel: mehr echte Treffen statt mehr Zeit am Handy.", src: "SA F13" },
  brand:      { name: "Brand Community und Owned/Shared/Earned Media", slide: "VL03 F10, F16–17", core: "Gemeinsames Bewusstsein, Rituale und Verantwortung; Mitglieder werden Botschafter.", how: "Owned: Instagram, WhatsApp, Drop. Shared: Fotos und Empfehlungen der Members. Earned: SHSG-Buddy-System, International Office. Alumni empfehlen weiter.", src: "SA F29" }
};

/* Konzept-Karten: jedes Konzept nur über unsere Community erklärt (was wir tun + warum). core bleibt für die Quellenkarten. */
SC.conceptText = {
  element: "Der Sonntag ist unser Ritual, auf das alle Funktionen zurückgehen. Locals lieben ihren Sonntag schon, Newcomer stehen vor geschlossenen Läden: Wir erfinden kein Interesse, wir bauen die Brücke dazu.",
  matrix: "Jedes Bedürfnis bekommt bei uns einen Kanal, eine Information und eine Funktion: Orientierung → Drop, Austausch → Sunday Plans, Zugehörigkeit → Big und Community Sunday, Inspiration → Instagram, Mitgestalten → eigene Tipps.",
  commdesign: "Announcements sendet one-to-many und zeitversetzt; Sunday Plans und Q&A laufen many-to-many, spontan oder später. WhatsApp kann beides, darum genügt ein Messenger für Info und Austausch.",
  lasswell: "Jeder Ablauf ist durchdacht: wer was in welchem Kanal an wen sagt und mit welcher Wirkung, inklusive Rückweg: Frage → Antwort, Einladung → Zusage.",
  roles: "Mitglieder wachsen in Stufen: Visitor → Member → Local Host → Alumni. Dazu entstehen informelle Rollen wie Welcomer, Local Expert, Connector und Initiator, weil Verantwortung im Alltag gelebt wird.",
  firstweek: "Für die erste Woche reicht das WhatsApp-Profil; die erste Aktivität ist eine Reaktion auf den Drop oder eine Frage im Q&A. Ein Welcomer begrüsst, ein Local antwortet: So ist vorher klar, wer zuerst auf Neue zugeht.",
  graph: "Auf Instagram folgt man dem Club (einseitig). Am Sonntag entsteht der Freundschaftsgraph zwischen Members (wechselseitig) – genau diesen Wechsel wollen wir erreichen.",
  mass: "Wir starten klein in St. Gallen mit Freunden des Teams als ersten Locals, damit niemand als Erster ins Wasser springen muss (Pinguin-Effekt). Erst wenn Sonntage ohne Anstoss des Teams stattfinden, trägt sich die Community.",
  hook: "Der Drop am Samstag 18:00 ist der Trigger, der Klick in der Umfrage die Handlung, neue Leute und Orte die variable Belohnung. Fotos, Tipps und eigene Sonntage sind das Investment und liefern den nächsten Drop.",
  fogg: "Die Motivation ist da („Was mach ich am Sonntag?“). Der Drop am Samstag 18:00 ist der Trigger; zusagen ist ein Klick in der Umfrage, dazu drei Tipps mit klarer Zeit und klarem Ort – also eine kleine Hürde.",
  nudge: "Wir lenken sanft, ohne Optionen wegzunehmen: Umfrage im Drop, Zähler, Welcomer. Ziel sind mehr Zusagen pro Drop; ob es wirkt, testen wir mit einigen Wochen Drop mit und ohne Umfrage.",
  proof: "„Schon 8 dabei, darunter 3 Locals“, echte Fotos und verifizierte Local Hosts zeigen Neuen, dass andere schon hingehen – wer zögert, orientiert sich an anderen. Die Zahlen sind immer echt.",
  choice: "Der Drop enthält höchstens drei Tipps, weil zu viel Auswahl die Entscheidung lähmt.",
  ikea: "Ein Tipp im Drop stammt von einem Mitglied, mit Namen, und Members organisieren Community Sundays selbst. Was man mitgestaltet, ist einem mehr wert – so wächst die Bindung.",
  recip: "Jede Rolle gibt etwas und bekommt etwas; das Instagram-Highlight „Give & Take“ macht das sichtbar. Wer etwas bekommt, gibt gern zurück.",
  soc: "„Sonntags ist alles zu“ verbindet; Newcomer und Locals brauchen einander, und feste Rituale geben Zugehörigkeit. So entsteht ein Wir-Gefühl.",
  moderation: "Das Team gibt Struktur, ist Vorbild und offenes Ohr: Bleibt eine Erstfrage offen, zieht es ein erfahrenes Mitglied hinzu. Koordiniert sich ein Treffen selbst, greift es bewusst nicht ein.",
  governance: "Fünf Hausregeln, Englisch als gemeinsame Sprache, Fotos nur mit Einverständnis, Aufnahme erst nach persönlichem Kennenlernen. Weil im Chat Mimik und Tonfall fehlen, braucht es klare Regeln und Meldewege.",
  storytelling: "Der Drop sendet (Push), Instagram-Highlights machen auffindbar (Pull), Tipps und Sonntage der Members laden zum Mitmachen ein (Interaktion). Formate: Sunday in Pictures, Swiss Sunday Explained, My First Sunday.",
  jansen: "Jede Erstfrage im Q&A bekommt eine Antwort von einem Menschen, denn wer auf den ersten Beitrag eine Antwort bekommt, postet eher wieder (56 statt 44 %). Erfolgssignal: Anteil beantworteter Erstfragen innert 24 h.",
  defaults: "Fotos erscheinen auf Instagram nur mit aktiver Zustimmung (Opt-in), und die Big-Sunday-Teilnahme ist nie voreingestellt. Voreinstellungen lenken stark, darum entscheidet bei heiklen Fragen jede Person selbst.",
  ethics: "Höchstens ein Drop pro Woche, Zahlen immer echt, Erinnerungen abwählbar. Dieselben Mechanismen könnten abhängig machen – unser Ziel sind mehr echte Treffen, nicht mehr Zeit am Handy.",
  brand: "Owned: Instagram, WhatsApp, Drop. Shared: Fotos und Empfehlungen der Members. Earned: SHSG-Buddy-System, International Office. Gemeinsame Rituale machen Mitglieder zu Botschaftern; Alumni empfehlen weiter."
};

/* ---------- Map-Knoten ---------- */
/* lane: ig | wa | off  ·  team: true = Core Team trägt hier aktiv bei
   lenses: austausch | wieder | team */
SC.nodes = {
  ig: {
    lane: "ig", kicker: "FÜR ALLE", label: "Instagram entdecken", sub: "Drop, Wort der Woche, Big-Sunday-Termine",
    what: "Instagram ist das öffentliche Schaufenster. Hier sieht man den Drop, das Swiss-German-Wort der Woche und den nächsten Big Sunday. Wer nur mitliest, bleibt Follower.",
    member: "Folgt dem Club, liest mit, setzt Tipps auch allein um (Lurker wie Daniel).",
    others: "Fotos und Erfahrungen der Members machen Lust aufs Mitmachen.",
    team: "Postet Drop-Teaser, Formate wie „Swiss Sunday Explained“ und den Link zur Big-Sunday-Anmeldung.",
    concepts: ["graph", "storytelling", "brand"], src: "SA F5–7, F18, F28",
    lenses: ["team"], demo: "instagram.html#drop"
  },
  big: {
    lane: "off", kicker: "1× IM MONAT", label: "Big Sunday", sub: "einziger Eingang: QR-Code",
    what: "Ein grösseres Treffen, organisiert vom Core Team mit einem lokalen Partner. Zweimal im Jahr als Special Sunday an einem lokalen Grossanlass, z. B. an der OLMA. Wer neu ist, lernt das Team persönlich kennen und scannt vor Ort den QR-Code zur WhatsApp-Community.",
    member: "Meldet sich vorher an (Mailchimp-Formular, dann Eventfrog) und kommt zum ersten Treffen.",
    others: "Members und Locals sind schon da – man sieht, dass andere zuerst „ins Wasser gesprungen“ sind.",
    team: "Plant mit einem Partner, begrüsst Neue persönlich, gibt den QR-Code frei. Zum Semesterstart in der Welcome Week.",
    concepts: ["rules10", "mass", "governance"], src: "SA F3, F25, F28",
    lenses: ["team", "austausch"], demo: "anmeldung.html#ig"
  },
  welcome: {
    lane: "wa", kicker: "ERSTE WOCHE", label: "Willkommen", sub: "Welcomer begrüsst persönlich",
    what: "Nach dem QR-Code ist man Member der WhatsApp-Community mit drei Gruppen: Announcements, Sunday Plans und Q&A. Eine freiwillige Kurzvorstellung genügt.",
    member: "Stellt sich kurz vor (Herkunft, seit wann in der Schweiz, Lieblingssonntag) – freiwillig.",
    others: "Ein Welcomer begrüsst persönlich und bietet an, zum ersten Treffen gemeinsam hinzugehen. In Woche 2–4 nach dem Launch Sunday lädt ein Local Host jedes neue Mitglied persönlich zu einem Community Sunday ein.",
    team: "Willkommensnachricht mit Netiquette, angepinnte Regeln, feste Ansprechperson.",
    concepts: ["firstweek", "roles", "governance"], src: "SA F19–20, F24, F28–29",
    lenses: ["austausch", "team"]
  },
  qa: {
    lane: "wa", kicker: "JEDERZEIT", label: "Q&A", sub: "Members antworten",
    what: "Fragen zum Schweizer Alltag, beantwortet von Locals und erfahrenen Members. Gute Antworten können später in den Drop wandern.",
    member: "Stellt eine erste Frage – die niedrigste Hürde für stille Mitglieder wie Aiko.",
    others: "Ein Local wie Lena antwortet; andere ergänzen.",
    team: "Beobachtet. Bleibt eine Frage offen, zieht es gezielt einen Local Host oder erfahrenen Member hinzu.",
    concepts: ["jansen", "moderation", "commdesign"], src: "SA F17–20, F24, F27",
    lenses: ["austausch"], demo: "whatsapp.html#qa"
  },
  drop: {
    lane: "wa", kicker: "SA 18:00 · TEAM", label: "Sunday Drop", sub: "3 Tipps + Umfrage",
    what: "Jeden Samstag um 18:00: drei Tipps für morgen, offene Angebote, Wetterplan und das Swiss-German-Wort der Woche. Am Ende eine Umfrage, mit der man direkt zusagen kann.",
    member: "Liest den Drop und sagt mit einem Klick zu.",
    others: "Man sieht sofort, wer sonst noch kommt.",
    team: "Wählt aus Angeboten, Partner- und Member-Tipps aus und postet einmal pro Woche.",
    concepts: ["hook", "fogg", "choice", "nudge"], src: "SA F11, F17",
    lenses: ["wieder", "team"], demo: "whatsapp.html#drop"
  },
  plans: {
    lane: "wa", kicker: "SUNDAY PLANS", label: "„Wer kommt mit?“", sub: "Members verabreden sich",
    what: "In der Gruppe Sunday Plans schlagen Members selbst Sonntage vor, oft direkt aus dem Drop heraus. Members dürfen eine Begleitung mitnehmen (Bring a Buddy).",
    member: "Schlägt vor: „Freudenberg um 13:00 – wer kommt mit?“",
    others: "Andere sagen zu, stellen Rückfragen, bringen jemanden mit.",
    team: "Greift nicht ein, solange sich das Treffen selbst koordiniert.",
    concepts: ["ikea", "moderation", "commdesign"], src: "SA F3, F17, F27",
    lenses: ["austausch", "wieder"], demo: "whatsapp.html#plans"
  },
  sunday: {
    lane: "off", kicker: "JEDEN SONNTAG", label: "Community Sunday", sub: "von Members organisiert",
    what: "Das eigentliche Erlebnis findet offline statt: Zmorge, Wandern, See, Museum. Hier wird aus Folgen ein Kennen.",
    member: "Trifft Newcomer und Locals vor Ort.",
    others: "Locals zeigen ihren Sonntag; Newcomer bringen Neugier und Perspektiven.",
    team: "Muss nicht dabei sein. Ziel: Jeden Sonntag mindestens ein Treffen ohne das Core Team.",
    concepts: ["graph", "soc", "element"], src: "SA F19–20, F24",
    lenses: ["austausch", "wieder"], demo: "whatsapp.html#sunday"
  },
  recap: {
    lane: "wa", kicker: "SO ABEND", label: "Rückblick", sub: "Fotos, Tipps, Einverständnis",
    what: "Am Sonntagabend kommen zwei, drei Fotos in den Chat („12 Leute, 7 Länder, ein Zmorge“). Members teilen eigene Fotos und Tipps. Gute Tipps erscheinen mit Namen im nächsten Drop.",
    member: "Teilt ein Foto und einen Tipp und erlaubt, dass Fotos auf Instagram erscheinen.",
    others: "Reagieren, verabreden sich für den nächsten Sonntag.",
    team: "Postet den Rückblick, holt das Einverständnis ein, nimmt Member-Tipps in den Drop auf.",
    concepts: ["hook", "ikea", "proof"], src: "SA F11, F16–17",
    lenses: ["wieder", "austausch", "team"], demo: "whatsapp.html#recap"
  },
  pictures: {
    lane: "ig", kicker: "INSTAGRAM-STORY", label: "Sunday in Pictures", sub: "echte Sonntage, nur mit Zustimmung",
    what: "Bilder echter Begegnungen, veröffentlicht nur mit Zustimmung der Abgebildeten. Sie zeigen auch Lurkern und Nicht-Mitgliedern, wie ein Sunday-Club-Sonntag aussieht.",
    member: "Sieht sich selbst in der Story und reagiert.",
    others: "Follower ohne Mitgliedschaft sehen, wie ein Sonntag aussieht – und den Weg zum nächsten Big Sunday.",
    team: "Veröffentlicht nur Fotos mit Einverständnis.",
    concepts: ["storytelling", "proof", "defaults"], src: "SA F28–29",
    lenses: ["wieder", "team"], demo: "instagram.html#recap"
  },
  host: {
    lane: "off", kicker: "WEITERGEBEN", label: "Local Host werden", sub: "Verantwortung wächst",
    what: "Wer bleibt, kann Local Host werden: mindestens 3 Big Sundays, mindestens 1 selbst organisierter Community Sunday, respektvolles Verhalten und ein Gespräch mit dem Core Team.",
    member: "Organisiert mit, begrüsst Neue, vernetzt.",
    others: "Neue haben ein Vorbild, das ihnen ähnlich ist.",
    team: "Erkennt verlässliche Members, unterstützt mit Eventvorlage, führt in die Rolle ein. Nach dem ersten Community Sunday als Local Host: Sticker „Local Host“, vor allen überreicht am nächsten Big Sunday, und Vorstellung im Instagram-Highlight „Local Hosts“.",
    concepts: ["roles", "rules10"], src: "SA F19–20, F24",
    lenses: ["wieder", "team"]
  },
  alumni: {
    lane: "wa", kicker: "NACH DEM SEMESTER", label: "Alumni", sub: "empfehlen weiter",
    what: "Wer wegzieht, wird Alumni: bleibt in Announcements und empfiehlt den Club den nächsten Incomings der eigenen Heimuniversität. Jedes Semester kommt eine neue Kohorte.",
    member: "Bleibt in Announcements und empfiehlt den Club weiter.",
    others: "Die nächste Kohorte kommt, weil jemand persönlich einlädt.",
    team: "Fragt zum Semesterende nach, wer noch da ist; niemand wird wegen Inaktivität entfernt.",
    concepts: ["roles", "brand"], src: "SA F5–7, F19–20, F24, F29",
    lenses: ["wieder"]
  }
};

/* Linsen auf der Map */
SC.lenses = {
  austausch: {
    title: "Austausch unter Mitgliedern",
    lead: "Online wird verabredet und gefragt, die Beziehung entsteht am Sonntag.",
    items: [
      ["Sunday Plans: Members schlagen Sonntage vor und sagen einander zu", "SA F18"],
      ["Q&A: Locals und erfahrene Members beantworten Fragen", "SA F16, F18"],
      ["Welcomer begrüssen und gehen beim ersten Mal mit hin", "SA F19–20, F24, F29"],
      ["Bring a Buddy: eine Begleitung zum Community Sunday mitbringen", "SA F3, F28"],
      ["Am Big Sunday und an Community Sundays entsteht der Freundschaftsgraph", "SA F19–20, F24"]
    ]
  },
  wieder: {
    title: "Warum ich wiederkomme",
    lead: "Ein wöchentlicher Kreislauf, der aus Sonntagen eine Gewohnheit macht.",
    items: [
      ["Fester Trigger: jeden Samstag um 18:00 der Drop", "SA F11"],
      ["Zusage mit einem Klick, man sieht, wer kommt", "SA F11"],
      ["Variable Belohnung: jedes Mal neue Leute und Orte", "SA F11"],
      ["Investment: eigener Tipp erscheint mit Namen im nächsten Drop", "SA F11"],
      ["Die Rolle wächst mit: Member → Local Host → Alumni; Sticker statt Rangliste", "SA F19–20, F24, F29"],
      ["Nach langer Pause: persönliches „Wir vermissen dich“ vom Welcomer", "SA F11, F19–20, F24"]
    ]
  },
  team: {
    title: "Was unser Team beiträgt",
    lead: "Das Team stösst an und gibt Raum, sobald Members übernehmen.",
    items: [
      ["Ein Drop pro Woche und ein Big Sunday pro Monat mit Partner", "SA F11, F26"],
      ["Neue persönlich kennenlernen, QR-Code freigeben, begrüssen", "SA F27–28"],
      ["Moderieren nach Bedarf: helfen, wenn eine Frage offen bleibt", "SA F27"],
      ["Member-Tipps aufnehmen, Fotos nur mit Einverständnis teilen", "SA F11, F28"],
      ["Local Hosts erkennen, unterstützen und in die Rolle einführen", "SA F19–20, F24"],
      ["Moderation, Pflege und Koordination kosten zusätzlich Zeit", "SA F27"]
    ]
  }
};

/* Rollen (linke Spalte der Map) */
SC.roles = {
  newcomer: {
    name: "Newcomer", gives: "Neugier, Perspektiven, Fotos", gets: "Zugang, Orientierung, Zugehörigkeit",
    who: "Internationale Studierende und Young Professionals, neu in St. Gallen",
    personas: [
      ["Mateo, 21 · Madrid · harter Kern", "„Am ersten Sonntag stand ich vor geschlossenen Läden. Und jetzt?“", "SA F10"],
      ["Aiko, 22 · Tokio · kommt ab und zu", "Scheut grosse Gruppen; stellt Fragen im Q&A, nimmt an Umfragen teil.", "SA F10"],
      ["Daniel, 27 · Brasilien · Lurker", "Folgt auf Instagram, war noch an keinem Big Sunday, setzt Tipps privat um.", "SA F10"]
    ], src: "SA F10"
  },
  local: {
    name: "Locals", gives: "Insider-Tipps, begleitet Sonntage", gets: "internationale Kontakte, neuer Blick auf die Heimat; als Local Host den Sticker",
    who: "Lokale Studierende und junge Berufstätige",
    personas: [
      ["Lena, 23 · Appenzell · Local", "„Ich will meine Heimat zeigen und dabei selbst internationaler werden.“", "SA F10"]
    ], src: "SA F10"
  },
  partner: {
    name: "Partner", gives: "Ort, Rabatt oder Programm für den Big Sunday", gets: "neue Gäste, Sichtbarkeit",
    who: "Cafés, Museen, Bergbahnen, Vereine mit Sonntagsöffnung – Kooperationspartner, keine Mitglieder",
    personas: [
      ["Marco, 41 · Caféinhaber", "„Sonntags ist mein Café halbleer. Neue Gäste nehme ich gern.“", "Persona"]
    ], src: "SA F8"
  }
};

/* ---------- Mitgliederweg: ein Wochenende mit Drop #04 ---------- */
SC.steps = [
  { id: "drop", time: "Sa 18:00", ch: "wa", where: "WhatsApp · Announcements", title: "Der Sunday Drop kommt",
    member: "Mateo liest drei Tipps für morgen und das Wort der Woche.",
    others: "Alle Members bekommen denselben Drop. Auf Instagram sehen ihn auch Nicht-Mitglieder.",
    team: "Wählt die Tipps aus Angeboten, Partner- und Member-Tipps aus und postet einmal pro Woche.",
    concepts: ["hook", "choice", "matrix"], src: "SA F11, F17", tags: ["wieder"], demos: ["wa", "ig"] },
  { id: "poll", time: "Sa 18:05", ch: "wa", where: "WhatsApp · Announcements", title: "Zusage mit einem Klick",
    member: "Mateo stimmt in der Umfrage für „Zmorge“ und „Freudenberg“.",
    others: "Er sieht sofort, wer sonst kommt – darunter Lena, eine Local.",
    team: "Hat die Umfrage direkt in den Drop gesetzt: Die Handlung folgt unmittelbar auf den Trigger.",
    concepts: ["fogg", "nudge", "proof"], src: "SA F11 · VL03 F49", tags: ["wieder", "austausch"], demos: ["wa"] },
  { id: "profile", time: "Sa 18:10", ch: "ig", where: "Instagram · Profil", title: "Wofür steht der Club?",
    member: "Mateo öffnet das Profil und das Highlight „Give & Take“.",
    others: "Auch Follower ohne Mitgliedschaft lesen hier mit, ohne sich zu verpflichten.",
    team: "Pflegt Highlights zum Nachschlagen: was jede Seite gibt und bekommt, Swiss Sunday Explained.",
    concepts: ["recip", "storytelling", "graph"], src: "SA F13–14, F29", tags: [], demos: ["ig"] },
  { id: "plans", time: "Sa 18:20", ch: "wa", where: "WhatsApp · Sunday Plans", title: "„Wer kommt mit?“",
    member: "Mateo schlägt vor, um 13:00 gemeinsam auf den Freudenberg zu gehen.",
    others: "Lena sagt zu. Ein weiteres Mitglied fragt, ob es eine Begleitung mitbringen darf.",
    team: "Greift nicht ein – das Treffen koordiniert sich selbst.",
    concepts: ["ikea", "moderation", "lasswell"], src: "SA F3, F16–17, F27", tags: ["austausch"], demos: ["wa"] },
  { id: "qa", time: "Sa 19:05", ch: "wa", where: "WhatsApp · Q&A", title: "Aikos erste Frage",
    member: "Aiko fragt, wo man sonntags einkaufen kann. Mateo lädt sie zum Zmorge ein.",
    others: "Lena antwortet als Local. Aiko sagt zu und muss nicht allein hingehen.",
    team: "Beobachtet. Bliebe die Frage offen, würde es gezielt jemanden einbeziehen.",
    concepts: ["jansen", "firstweek", "roles"], src: "SA F16, F19–20, F24, F27", tags: ["austausch"], demos: ["wa"] },
  { id: "counter", time: "So 09:00", ch: "wa", where: "WhatsApp · Announcements", title: "„Schon 8 dabei“",
    member: "Mateo sieht: 8 Leute kommen zum Zmorge, darunter 3 Locals. Dazu eine Erinnerung.",
    others: "Wer noch zögert, liest: Spontan dazukommen geht.",
    team: "Schickt den Zähler mit echten Zahlen. Die Erinnerung geht nur an Zusagen und ist abwählbar.",
    concepts: ["proof", "fogg", "ethics"], src: "SA F11, F13", tags: ["wieder"], demos: ["wa"] },
  { id: "sunday", time: "So 10:00 + 13:00", ch: "off", where: "Vor Ort · St. Gallen", title: "Der Sonntag selbst",
    member: "Zmorge am Gallusplatz, danach mit Lena auf den Freudenberg.",
    others: "Newcomer und Locals lernen sich kennen – aus dem Chat wird ein Kennen.",
    team: "Muss nicht dabei sein: ein Community Sunday ohne das Core Team.",
    concepts: ["graph", "soc", "element"], src: "SA F19–20, F24", tags: ["austausch"], demos: ["wa"] },
  { id: "recap", time: "So 18:30", ch: "wa", where: "WhatsApp · Announcements → Instagram", title: "Rückblick und Einverständnis",
    member: "Mateo sieht die Fotos und erlaubt, dass sie auf Instagram erscheinen.",
    others: "„12 Leute, 7 Länder, ein Zmorge.“ Auf Instagram sehen auch Nicht-Mitglieder, wie ein Sonntag aussieht.",
    team: "Postet den Rückblick und teilt Fotos öffentlich erst nach Zustimmung.",
    concepts: ["hook", "defaults", "storytelling"], src: "SA F11, F13–14, F28–29", tags: ["wieder"], demos: ["wa", "ig"] },
  { id: "share", time: "So 19:00", ch: "wa", where: "WhatsApp · Sunday Plans", title: "Mateo gibt etwas zurück",
    member: "Mateo teilt ein Foto vom Freudenberg und einen Tipp.",
    others: "Lena und die anderen reagieren und verabreden sich für den nächsten Sonntag.",
    team: "Erkennt den Tipp und nimmt ihn mit Namen in den nächsten Drop auf.",
    concepts: ["ikea", "recip", "hook"], src: "SA F11, F16–17", tags: ["austausch", "wieder"], demos: ["wa"] },
  { id: "bigsunday", time: "Unter der Woche", ch: "ig", where: "Instagram → Anmeldung", title: "Nächster Big Sunday",
    member: "Mateo sieht den Special Sunday an der OLMA und meldet sich über den Link an.",
    others: "Für Follower ohne Mitgliedschaft wie Daniel ist das der Weg in die Community.",
    team: "Organisiert den Big Sunday mit einem Partner. Die Anmeldung ist nie voreingestellt.",
    concepts: ["defaults", "rules10", "mass"], src: "SA F3, F13–14, F28", tags: ["wieder"], demos: ["ig"] },
  { id: "drop2", time: "Sa 18:00 · eine Woche später", ch: "wa", where: "WhatsApp · Announcements", title: "Mateos Tipp im nächsten Drop",
    member: "Mateo findet seinen Tipp im Drop: „Tip from Mateo (Spain)“.",
    others: "Alle Members bekommen einen Tipp, der aus der Community kommt.",
    team: "Schliesst den Kreis: Das Investment von gestern wird der Trigger von morgen.",
    concepts: ["hook", "ikea"], src: "SA F11 · VL03 F53", tags: ["wieder"], demos: ["wa"] }
];
SC.step = id => SC.steps.find(s => s.id === id) || {};

/* ---------- Erfolg: Zielwerte (Entscheidung 06.12.2026: recherchierte Zielwerte, Pilot-Semester St. Gallen) ----------
   Art: Q = aus unseren Unterlagen · B = an externem Benchmark ausgerichtet · S = begründete Setzung */
SC.kpis = [
  ["Nordstern: Selbstorganisation", "Nach dem Pilot-Semester an jedem Sonntag ≥ 1 Community Sunday ohne Core Team", "KP S. 16: Das Team initiiert die ersten vier Wochen", "Zählung in Sunday Plans", "Q"],
  ["Mitglieder", "80–100 Members bis Ende des ersten Semesters", "20–25 % (Rogers 2003, zit. in Clement et al. 2019, S. 221) von rund 400 erreichbaren Interessierten: 350 Incomings × 62 % mit Mühe, lokale Freunde zu finden (InterNations 2024) ≈ 220 + rund 200 HSG-Buddys als Locals (Universität St. Gallen 2025) ≈ 420", "Mitglieder der WhatsApp-Community", "Q"],
  ["Harter Kern beim Start", "10 Locals aus dem Umfeld des Core Teams vor dem Launch; 18–23 aktive Members im Semester", "KP S. 16; bis zu 23 % Creatoren in Communitys unter 5’000 Mitgliedern (Higher Logic 2020)", "Local-Host-Liste, Aktivität in den Gruppen", "Q"],
  ["Erstfragen beantwortet", "≥ 90 % innert 24 h", "Beantwortete Erstbeiträge erhöhen Wiederkehr von 44 auf 56 % (Joyce & Kraut, Gastvortrag Jansen F8); FeverBee: Beteiligung sinkt deutlich, wenn die erste Antwort länger als ca. 18 h dauert", "Monatliche Stichprobe im Q&A", "B"],
  ["Antworten von Mensch zu Mensch", "≥ 70 % der Antworten im Q&A kommen von Members, nicht vom Core Team", "Circle nennt 60–80 % Member-Beiträge als Richtwert, ≥ 70 % ist unser Zielwert; Jansen F11: Antworten von Mensch zu Mensch messen", "Stichprobe im Q&A", "B"],
  ["Erscheinen nach Anmeldung", "≥ 75 % der Big-Sunday-Anmeldungen erscheinen", "Kleiner kostendeckender Beitrag je Event (z. B. 5 CHF); Median No-Show: 17 % bei bezahlten, 28 % bei Gratis-Events, ca. 37 % bei kleinen Gratis-Events mit 10–49 Personen (Malinsky/PheedLoop 2026, 1’070 Events)", "Eventfrog-Anmeldung vs. Anwesenheit", "B"],
  ["Wiederkehr", "≥ 40 % der Erstbesuchenden kommen im selben Semester zu einem weiteren Big Sunday", "Im Schnitt kehren nur rund 30 % des Event-Publikums zurück (Freeman, zit. in Hardcastle 2026, PCMA); als Community bewusst darüber", "Eventfrog-Anmeldungen", "B"],
  ["Aktive Members", "≥ 40 % der Members pro Monat mit mindestens einer Aktion (Umfrage, Reaktion, Nachricht)", "Richtwert 40–60 % für Gruppen mit 100–500 Mitgliedern (Community Manager Guide)", "WhatsApp-Umfragen und Gruppenverlauf", "B"],
  ["Neue Local Hosts", "≥ 2 neue Local Hosts aus den eigenen Reihen pro Semester", "Local-Host-Kriterien (3 Big Sundays + 1 eigener Sonntag) sind bei monatlichen Big Sundays im Semester erreichbar (SA F19–20, F24)", "Local-Host-Liste", "S"],
  ["Zugehörigkeit", "≥ 75 % Zustimmung in der freiwilligen Semesterumfrage („Ich habe durch den Sunday Club Anschluss gefunden“)", "Erfolgssignal aus SA F31; Zielwert gesetzt", "Mailchimp Survey oder WhatsApp Poll", "S"]
];
SC.kpiLinks = [
  ["FeverBee: 18-hour rule", "https://www.feverbee.com/?p=27148"],
  ["PheedLoop Event Data Lab #05 (No-Show-Raten)", "https://pheedloop.com/blog/event-data-lab-report-5"],
  ["PCMA: Retention Is the Real Growth Strategy", "https://www.pcma.org/retention-is-real-growth-strategy/"],
  ["Circle: Community analytics", "https://circle.so/blog/community-analytics"],
  ["Community Manager Guide: active member rate", "https://thecommunitymanagerguide.substack.com/p/the-numbers-that-actually-tell-your"]
];

/* ---------- Belege für Entscheidungen (Chips „Belege“, Details im Popover, Register in refs.js) ----------
   n: Map-Knoten · b: Bausteine · s: Demo-Schritte · r: Rollen. Kursfolien am PDF geprüft, Websites am 07.12.2026. */
SC.evidence = {
  "n:ig": "VL02 F65 · VL03 F10",
  "n:big": "VL04.1 F28 · Sunday Assembly · InterNations Ambassadors",
  "n:welcome": "Clement et al. 2019, S. 228 · VL01 Aufbau F43 · Sawir et al. 2008",
  "n:qa": "Joyce & Kraut 2006 · FeverBee 2020",
  "n:drop": "VL03 F49 · parkrun · Midnight Runners",
  "n:plans": "VL02 F29 · Couchsurfing Hangouts",
  "n:sunday": "Back et al. 2008 · Sandstrom & Dunn 2014 · Popp, Brand Communities",
  "n:recap": "VL04.1 F18 · Weinmann et al.",
  "n:pictures": "VL02 F52 · VL04.1 F9",
  "n:host": "VL04.2 F5 · Harley Owners Group · parkrun-Shirts",
  "n:alumni": "VL03 F17 · VL02 F15",
  "ring": "VL03 F50 · Hobson et al. 2018 · parkrun",
  "r:newcomer": "InterNations 2024 · Sawir et al. 2008 · BFS 2025",
  "r:local": "ESN 2017 · Sandstrom & Dunn 2014",
  "r:partner": "VL01 F43 · VL03 F10",
  "b:potenzial": "InterNations 2024 · BFS 2025 · Rogers 2003",
  "b:bestandteile": "VL01 Aufbau F5 · Harley Owners Group",
  "b:start": "Clement et al. 2019, S. 228 · Clement et al. 2019, S. 227 · Back et al. 2008",
  "b:technik": "VL02 F29 · VL02 F30 · VL01 Aufbau F6",
  "b:graph": "VL01 Aufbau F40 · Sandstrom & Dunn 2014",
  "b:regeln": "VL02 F24 · VL04.1 F22 · VL04.1 F28",
  "b:management": "VL02 F18 · Ziegele & Heinbach 2021 · VL04.2 F7",
  "b:finanzen": "VL01 F43 · VL04.1 F31 · Sunday Assembly",
  "b:erfolg": "Zerres 2020 · Joyce & Kraut 2006 · FeverBee 2020",
  "s:drop": "VL03 F49 · Midnight Runners",
  "s:poll": "VL03 F47 · VL04.1 F10",
  "s:qa": "Joyce & Kraut 2006 · FeverBee 2020",
  "s:counter": "VL04.1 F18",
  "s:sunday": "Back et al. 2008 · Sandstrom & Dunn 2014",
  "s:recap": "Weinmann et al. · VL04.1 F9",
  "s:bigsunday": "VL04.1 F28 · Sunday Assembly",
  "s:host": "VL04.2 F5 · Harley Owners Group",
  "s:still": "VL02 F15",
  "s:explained": "VL02 F52",
  "s:plans": "Couchsurfing Hangouts",
  "s:ig": "VL01 Aufbau F40 · VL03 F10",
  "s:form": "VL04.1 F28",
  "s:mail": "VL02 F30",
  "s:frog": "PheedLoop 2026 · Clement et al. 2019, S. 227",
  "s:qr": "VL04.1 F28 · InterNations Ambassadors",
  "s:wa": "VL01 Aufbau F43 · Joyce & Kraut 2006"
};
SC.ev = k => (SC.evHTML ? SC.evHTML(SC.evidence[k]) : "");
