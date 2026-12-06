/* Deutsch: Fragen-Seiten, Sammlungen, Listen, zusätzliche Beschriftungen der Serienseiten. */
module.exports = {
  more: {
    navTop: "Top 10",
    epLen: "je ≈ 1 Min.",
    lenFact: "Dauer", minutes: n => `≈ ${n} Min.`,
    checked: d => `Geprüft am ${d}`,
    leaving: "Öffnet Candy AI (18+). Folge 1 läuft ohne Konto.",
    prev: "Vorherige Serie", next: "Nächste Serie",
    collectionsTitle: "Nach Situation", collectionsOn: "In unseren Sammlungen",
    questionsTitle: "Schnelle Antworten",
    listsTitle: "Listen",
    footerTop: "Top-Serien", footerStars: "Stars & Creatorinnen", footerCta: "Mit den Gratis-Folgen starten", footerCollections: "Sammlungen", footerQuestions: "Fragen",
    epStillAlt: n => `Bild aus Folge ${n}`
  },

  collections: {
    workplace: { name: "Bei der Arbeit", h1: "Candy Shorts am Arbeitsplatz", intro: "Chefs mit Regeln, Mitarbeitergespräche, Nachtschichten und Büropartys: die Serien, in denen der Job die Kulisse ist und die Hierarchie die Spannung." },
    getaways: { name: "Reisen & Ausflüge", h1: "Candy Shorts im Urlaub", intro: "Hütten, Cabanas, Spas, Campingplätze, Hotels und Städtetrips: Geschichten fern von zu Hause, oft in einem doppelt gebuchten Zimmer." },
    inlaws: { name: "Schwiegerfamilie", h1: "Candy Shorts mit der Schwiegerfamilie", intro: "Mütter der Freundin, Schwestern der Ehefrau, Stiefmütter der Verlobten: angeheiratete Familie und Grenzen, die alle übersehen wollen. Fiktion unter Erwachsenen." },
    neighbors: { name: "Nachbarn & Mitbewohner", h1: "Candy Shorts mit Nachbarn und Mitbewohnern", intro: "Die Nachbarin nebenan, der Mieter von oben, die Freundin des Mitbewohners: die Serien, in denen die Versuchung nur eine Wand entfernt wohnt." },
    weddings: { name: "Hochzeiten", h1: "Candy Shorts rund um eine Hochzeit", intro: "Junggesellenabschiede, Bräute, Trauzeuginnen und Flitterwochen: die Serien rund um eine Hochzeit und alles, was vor dem Ja-Wort passiert." },
    fitness: { name: "Sport & Fitness", h1: "Candy Shorts rund um Sport und Fitness", intro: "Personal Trainer, Pilateskurse, Rettungsschwimmer, Golf- und Tanzstunden: die Serien, in denen das Training der Vorwand ist." },
    therapy: { name: "Therapie & Pflege", h1: "Candy Shorts mit Therapeutinnen und Pflegerinnen", intro: "Paartherapeutinnen, Krankenschwestern, Massagen und Spa-Behandlungen: die Serien, in denen jemand dafür bezahlt wird, sich um dich zu kümmern, und weiter geht." },
    festive: { name: "Feiertage & Partys", h1: "Candy Shorts zu Weihnachten, Halloween und anderen Feiertagen", intro: "Weihnachten, Thanksgiving, Halloween und Geburtstage: die Serien rund um ein Familienfest oder einen Partyabend." }
  },
  coll: {
    title: (c, n) => `${c.h1}: ${n} Serien | NSFW AI Shorts`,
    desc: (c, n, ex) => `${n} Candy-Shorts-Serien in unserer Sammlung „${c.name}“, darunter ${ex}. Besetzung, kostenlose Folgen und Preis für jede.`,
    lead: n => `${n} Serien in dieser Sammlung.`
  },

  lists: {
    top: { name: "Top 10", h1: "Top 10 der Candy Shorts", title: "Top 10 der Candy Shorts: die meistgesuchten Serien | NSFW AI Shorts",
      desc: "Die zehn meistgesuchten Candy-Shorts-Serien mit Besetzung, kostenlosen Folgen und Preis.",
      lead: d => `Sortiert danach, wie oft jede Serie bei Google gesucht wird (US-Suchdaten, geprüft am ${d}). Die KI-Zwillinge echter Darstellerinnen liegen vorn.` },
    start: { name: "Wo anfangen", h1: "Womit du bei Candy Shorts anfangen solltest", title: "Womit bei Candy Shorts anfangen: 12 Serien zum Einstieg | NSFW AI Shorts",
      desc: "Zwölf Candy-Shorts-Serien für den Einstieg: die beliebtesten mit zwei kostenlosen Folgen und Serien, die bis zum Ende kostenlos sind.",
      lead: "Neu bei Candy Shorts? Mit diesen Serien gelingt der Einstieg am leichtesten: beliebte Geschichten mit zwei kostenlosen ersten Folgen und kurze Serien, die von Anfang bis Ende kostenlos sind.",
      popular: "Beliebt, mit kostenlosen Folgen zum Einstieg", free: "Von Anfang bis Ende kostenlos" },
    longest: { name: "Die längsten Serien", h1: "Die längsten Candy Shorts", title: "Die längsten Candy Shorts: Serien mit den meisten Folgen | NSFW AI Shorts",
      desc: "Candy-Shorts-Serien mit den meisten Folgen, für eine längere Geschichte, mit kostenlosen Folgen und Gesamtpreis in Tokens.",
      lead: (n, max) => `Die meisten Serien haben fünf Folgen. Diese ${n} gehen weiter, bis zu ${max} Folgen.` }
  },

  qpages: [
    { slug: "free-candy-shorts", name: "Was kostenlos ist",
      title: c => `Sind Candy Shorts kostenlos? ${c.allFree} Gratis-Serien und die kostenlosen Folgen | NSFW AI Shorts`,
      desc: c => `Welche Candy-Shorts-Folgen kostenlos sind: Folge 1 ohne Konto, Folge 2 mit kostenlosem Konto und ${c.allFree} Serien, die von Anfang bis Ende gratis sind.`,
      h1: "Sind Candy Shorts kostenlos?",
      body: c => [
        ["Die kurze Antwort", "Teilweise. Folge 1 jeder Serie läuft kostenlos und ohne Konto. Folge 2 ist meist auch gratis, sobald du ein kostenloses Candy-Konto angelegt hast. Ab Folge 3 sind die Folgen Premium-Mitgliedern vorbehalten und kosten Tokens."],
        ["Serien, die bis zum Ende kostenlos sind", `${c.allFree} der ${c.n} Serien haben keine einzige Bezahlfolge: Mit einem kostenlosen Konto kannst du sie bis zum Ende ansehen. Sie stehen unten.`],
        ["Was die Bezahlfolgen kosten", `Bezahlfolgen kosten je nach Serie ${c.costs} Tokens. Premium enthält ${c.tpm} Tokens im Monat, genug für die meisten Serien mit fünf Folgen.`],
        ["Gratis auf anderen Seiten?", "Vollständige Folgen erscheinen nur auf Candy AI. Uploads anderswo sind inoffizielle Kopien; siehe unsere Seite zu Sicherheit und Fake-Apps."]
      ], list: "free" },
    { slug: "candy-shorts-price", name: "Preise",
      title: "Candy Shorts Preis: Tokens pro Folge und Kosten einer ganzen Serie | NSFW AI Shorts",
      desc: "Was Candy Shorts kosten: Tokens pro Folge, Gesamtpreis jeder Serie, die günstigsten und teuersten Serien und was Premium enthält.",
      h1: "Was kosten Candy Shorts?",
      body: c => [
        ["Tokens pro Folge", `Nach den kostenlosen Folgen kostet jede Folge je nach Serie ${c.costs} Tokens. Die meisten Serien verlangen ${c.commonCost} Tokens pro Bezahlfolge.`],
        ["Der Preis einer ganzen Serie", `Eine Serie bis zum Ende zu sehen kostet zwischen ${c.minTotal} und ${c.maxTotal} Tokens; am häufigsten sind es ${c.commonTotal} Tokens. Jede Serienseite in diesem Ratgeber zeigt den genauen Gesamtpreis.`],
        ["Was Premium enthält", `Premium enthält jeden Monat ${c.tpm} Tokens. Am ${c.checkedPremium} verlangte Candy ${c.yearly} ${c.cur} im Monat im Jahresabo oder ${c.monthly} ${c.cur} monatlich. Die Preise ändern sich mit Candys Aktionen: Prüfe sie auf Candy, bevor du bezahlst.`],
        ["Am günstigsten und am teuersten", "Unten: die Serien, die am wenigsten kosten, dann die teuersten (meist die längsten)."]
      ], list: "price" },
    { slug: "everai-charge", name: "EverAI-Abbuchung",
      title: "EverAI auf dem Kontoauszug: Was die Abbuchung ist (Candy AI) | NSFW AI Shorts",
      desc: "Du siehst „EverAI“ auf deinem Kontoauszug? Das ist Candy AI, die Seite hinter Candy Shorts. Was die Abbuchung ist und wie du sie stoppst.",
      h1: "Was ist die EverAI-Abbuchung auf meinem Kontoauszug?",
      body: () => [
        ["Das ist Candy AI", "Candy AI, die Seite, die Candy Shorts veröffentlicht, wird von EverAI Limited betrieben, einem in Malta eingetragenen Unternehmen. Abos und Token-Käufe erscheinen auf Kontoauszügen als „EverAI“ (oder „Everai“), nicht als Candy."],
        ["Warum dieser Name", "Es ist der Firmenname, nicht der Produktname. Das hält den Kontoauszug diskret, macht es aber auch leicht zu vergessen, woher die Abbuchung kommt."],
        ["So stoppst du sie", "Melde dich auf candy.ai an, öffne die Einstellungen deines Profils und kündige das Abo. Der Zugang bleibt meist bis zum Ende des bezahlten Zeitraums aktiv, danach wird nichts mehr abgebucht."],
        ["Wenn du sie nicht kennst", "Hat sich in deinem Haushalt niemand angemeldet, wende dich wegen der Zahlung an deine Bank."]
      ] },
    { slug: "is-candy-shorts-safe", name: "Seriös oder Betrug?",
      title: "Ist Candy Shorts seriös? Offizielle Seite, Fake-Apps und Leaks | NSFW AI Shorts",
      desc: "Ist Candy Shorts seriös? Wer dahintersteht, wo es die einzigen offiziellen Folgen gibt, gefälschte „Candy AI“-Apps, Leaks und diskrete Abrechnung.",
      h1: "Ist Candy Shorts seriös?",
      body: () => [
        ["Wer dahintersteht", "Candy Shorts werden von Candy AI veröffentlicht, betrieben von EverAI Limited, einem in Malta eingetragenen Unternehmen, das sich in Candys Nutzungsbedingungen nennt."],
        ["Die einzigen offiziellen Quellen", "Die Folgen erscheinen auf candy.ai (und auf candyshorts.com, Candys eigener Shorts-Seite). Eine offizielle App im App Store oder bei Google Play gibt es nicht."],
        ["Fake-Apps", "Mehrere Store-Apps nutzen den Namen Candy, stammen aber von anderen Entwicklern. Finger weg: Das ist nicht Candy, und die Serien gibt es dort nicht."],
        ["Leaks und Re-Uploads", "Folgen auf anderen Videoseiten sind inoffizielle Kopien, oft gekürzt, in schlechter Qualität oder Köder für Schadsoftware und ungewollte Abos."],
        ["Abrechnung", "Zahlungen erscheinen als „EverAI“ auf dem Kontoauszug. Kündigen kannst du in den Einstellungen deines Candy-Kontos."]
      ] },
    { slug: "candy-shorts-app", name: "App & Handy",
      title: "Gibt es eine Candy-Shorts-App? So schaust du auf dem Handy | NSFW AI Shorts",
      desc: "Candy Shorts haben keine App im App Store oder bei Google Play. So schaust du sie im Browser auf dem Handy, und warum die Videos hochkant sind.",
      h1: "Gibt es eine Candy-Shorts-App?",
      body: () => [
        ["Keine Store-App", "Candy hat keine native App im App Store oder bei Google Play. Candy Shorts laufen im Browser, auf dem Handy wie am Computer."],
        ["Auf dem Handy", "Öffne candy.ai in Safari oder Chrome und geh zu Candy Shorts. Über das Teilen-Menü des Browsers kannst du die Seite zum Startbildschirm hinzufügen, dann öffnet sie sich wie eine App."],
        ["Fürs Handy gemacht", "Die Folgen sind Hochkant-Videos von je etwa einer Minute, im Story-Format, mit Untertiteln in sieben Sprachen."],
        ["Vorsicht vor Nachahmern", "Apps mit „Candy“ im Namen in den Stores stammen von anderen Entwicklern."]
      ] },
    { slug: "how-explicit-are-candy-shorts", name: "Wie explizit?",
      title: "Wie explizit sind Candy Shorts? Was dich erwartet | NSFW AI Shorts",
      desc: "Was Candy Shorts enthalten: KI-generierte Fiktion für Erwachsene ab 18, die Themen und wie du eine Serie vor dem Bezahlen kostenlos einschätzt.",
      h1: "Wie explizit sind Candy Shorts?",
      body: c => [
        ["Nur für Erwachsene", "Candy Shorts sind mit KI erzeugte Fiktion für Erwachsene ab 18. Alle Figuren sind fiktiv und volljährig; die Candy Creators sind KI-Zwillinge echter Darstellerinnen, mit ihrer Zustimmung erstellt."],
        ["Worum es geht", `Der Katalog baut auf Erwachsenenthemen: MILFs, angeheiratete Familie, Fremdgehen, Partnertausch, Chefs, Fantasy. Jede unserer ${c.themes} Themenseiten listet die passenden Serien.`],
        ["Kostenlos einschätzen", "Folge 1 jeder Serie ist kostenlos und läuft ohne Konto, Folge 2 verlangt meist nur ein kostenloses Konto. So siehst du ehrlich, wie weit eine Serie geht, bevor du Tokens ausgibst."],
        ["Unsere Beschreibungen", "Wir beschreiben die Ausgangslage und die Besetzung, nicht die Szenen der Bezahlfolgen."]
      ] }
  ]
};
/* zusätzliche Abschnitte auf allen Serienseiten, Deutsch */
Object.assign(module.exports, {
  traits: { Blonde: "blond", Brunette: "brünett", Redhead: "rothaarig", Slim: "schlank", Petite: "zierlich", Curvy: "kurvig", Chubby: "kurvig", Athletic: "sportlich", Muscle: "muskulös", Fit: "sportlich", Latina: "Latina", Asian: "asiatisch", European: "europäisch", British: "britisch", Japanese: "japanisch", Korean: "koreanisch", Playful: "verspielt", Flirty: "flirtend", Brat: "frech", Dominant: "dominant", Sweet: "süß", Shy: "schüchtern", Seductress: "verführerisch", Jealous: "eifersüchtig", Goth: "Goth", Mature: "reif", Cougar: "selbstbewusst" },
  s2: {
    howTitle: S => `So schaust du ${S.title}`,
    how: S => [
      `Öffne die Serie über den Button auf dieser Seite auf Candy AI; Folge 1 startet sofort, ohne Konto und ohne Bezahlung.`,
      S.free >= 2 ? `Für Folge 2 legst du ein kostenloses Candy-Konto an: Eine E-Mail-Adresse genügt, und die Folge bleibt kostenlos.` : `Folge 2 ist die erste Bezahlfolge dieser Serie, entscheide also nach Folge 1.`,
      S.paid ? `Ab Folge ${S.free + 1} brauchst du Candy Premium. Jede Folge kostet ${S.paid} Tokens; Premium enthält ${S.tpm} Tokens im Monat, und die ${S.n - S.free} Bezahlfolgen ergeben zusammen ${S.total} Tokens.` : `Es gibt keine Bezahlfolge: Mit Konto ist die ganze Serie kostenlos.`
    ],
    costTitle: "Folge für Folge",
    running: t => `bisher insgesamt: ${t} Tokens`,
    castTitle: "Die Besetzung",
    castLine: (p, info) => `${p.name}${p.creator ? " ist eine Candy Creator, der KI-Zwilling einer echten Darstellerin, mit ihrer Zustimmung erstellt" : " ist ein Candy-Charakter"}${p.age ? `, ${p.age} Jahre alt` : ""}${info.traits.length ? `, von Candy als ${info.traits.join(", ")} beschrieben` : ""}. ${info.others.length ? `Neben dieser Serie spielt sie in ${info.k} ${info.k > 1 ? "weiteren Serien" : "weiteren Serie"} mit, darunter ${info.others.join(", ")}.` : `Das ist bisher ihre einzige Serie.`} Du kannst auf Candy auch direkt mit ihr chatten.`,
    noCast: S => `Candy ordnet der Besetzung von ${S.title} kein Chat-Profil zu, die Figuren existieren also nur in der Serie. Die Inhaltsangabe ist der beste Hinweis darauf, wer sie sind.`,
    placeTitle: "Ihr Platz im Katalog",
    place: S => {
      const out = [];
      if (S.catInfo.length) out.push(`${S.title} gehört zum ${S.catInfo.map(c => `Thema ${c.link} (${c.n} Serien)`).join(" und zum ")}.`);
      if (S.collInfo.length) out.push(`Wir führen sie auch in ${S.collInfo.map(c => c.link).join(", ")}, ${S.collInfo.length > 1 ? "unseren Sammlungen" : "einer unserer Sammlungen"} rund um den Schauplatz jeder Geschichte.`);
      if (S.siblings.length) out.push(`Serien mit demselben Thema sind zum Beispiel ${S.siblings.join(", ")}.`);
      out.push(S.n > 5 ? `Mit ${S.n} Folgen ist sie länger als die meisten Serien, die in der Regel nach fünf enden.` : `Wie die meisten Serien im Katalog erzählt sie ihre Geschichte in ${S.n} Folgen.`);
      return out;
    },
    faq: S => [
      [`Wie lang ist ${S.title}?`, `${S.n} Folgen von je etwa einer Minute, also insgesamt rund ${S.n} Minuten.`],
      [`Was kostet ${S.title} komplett?`, S.total ? `${S.total} Tokens für die ${S.n - S.free} Bezahlfolgen (je ${S.paid} Tokens), zusätzlich zu den ${S.free} kostenlosen. Premium enthält ${S.tpm} Tokens im Monat.` : `Nichts: Alle Folgen sind mit einem Candy-Konto kostenlos.`],
      [`Kann ich ${S.title} auf dem Handy schauen?`, `Ja. Candy Shorts sind Hochkant-Videos, die im Handy-Browser auf candy.ai laufen; eine App ist nicht nötig.`],
      [`Hat ${S.title} Untertitel?`, `Candy-Shorts-Folgen haben Untertitel auf Englisch, Französisch, Deutsch, Spanisch, Italienisch, Portugiesisch und Japanisch.`]
    ]
  }
});
