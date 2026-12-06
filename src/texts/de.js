/* Deutsche Texte von nsfw-ai-shorts.com. Gleiche Struktur wie en.js. */
const pl = (n, one, many) => n === 1 ? one : many;

module.exports = {
  lang: "de", locale: "de-DE", prefix: "/de", langName: "Deutsch",
  ui: { skip: "Zum Inhalt", allSeries: "Alle Serien", stars: "Darstellerinnen", themes: "Themen", popularStars: "Beliebte Darstellerinnen", guide: "Ratgeber",
    guideLink: "So funktionieren Candy Shorts", newLink: "Neue Serien", aboutLink: "Über uns", privacyLink: "Datenschutz", termsLink: "Nutzungsbedingungen",
    allThemes: "Alle Themen", noMatch: "Keine Serie passt zu diesen Filtern.", seriesWord: ["Serie", "Serien"], episode: n => `Folge ${n}`,
    with: "mit", poster: "Poster", otherThemes: "Weitere Themen", faq: "Häufige Fragen", fullGuide: "Der ganze Ratgeber: kostenlose Folgen, Tokens und Premium →",
    factSeries: "Serien", factEps: "Folgen", factFree: "Kostenlose Folgen", untranslated: "Inhaltsangabe nur auf Englisch verfügbar.", lang: "Sprache", preview: "Vorschau", more: "weiteren" },
  tagline: "Der unabhängige Ratgeber zu Candy Shorts",
  nav: [["/", "Alle Serien"], ["/new/", "Neu"], ["/stars/", "Darstellerinnen"], ["/how-candy-shorts-work/", "So geht's"]],
  scopes: [["all", "Alle"], ["creators", "Candy Creators"], ["candy", "Candy-Charaktere"], ["other", "Andere"]],
  newChip: "Neu",
  watch: "Auf Candy ansehen",
  watchFree: "Folge 1 kostenlos ansehen",
  chatWith: n => `Mit ${n} chatten`,
  eps: n => `${n} ${pl(n, "Folge", "Folgen")}`,
  freeShort: f => f ? `${f} gratis` : "kostenpflichtig",
  newBadge: "Neu",
  ageGate: { title: "Nur für Erwachsene", text: "Dieser Ratgeber zeigt KI-generierte Serien für Erwachsene. Bestätige, dass du mindestens 18 Jahre alt bist.", yes: "Ich bin 18 oder älter", no: "Verlassen" },
  footer: {
    note: "NSFW AI Shorts ist ein unabhängiger Ratgeber. Er wird nicht von Candy AI oder EverAI betrieben, unterstützt oder ist mit ihnen verbunden. Serien, Namen und Poster gehören ihren Inhabern. Alle Figuren sind fiktiv, volljährig und KI-generiert.",
    aff: "Einige Links sind Affiliate-Links: Wenn du nach einem Klick ein Abo bei Candy abschließt, erhalten wir eventuell eine Provision. Für dich ändert sich am Preis nichts."
  },

  home: {
    title: c => `Candy Shorts Ratgeber: alle ${c.n} Serien, Besetzung und kostenlose Folgen | NSFW AI Shorts`,
    desc: c => `Alle Candy Shorts an einem Ort: ${c.n} Serien und ${c.eps} Folgen, wer jeweils mitspielt, welche Folgen kostenlos sind und wie viele Tokens der Rest kostet.`,
    h1: "Alle Candy Shorts mit Besetzung und Preis",
    lead: c => `${c.n} Serien und ${c.eps} Folgen, nach Themen sortiert. Wähle ein Poster, um zu sehen, wer mitspielt, wie viele Folgen kostenlos sind und wie viele Tokens der Rest kostet.`,
    count: n => `${n} ${pl(n, "Serie", "Serien")}`,
    starsTitle: "Darstellerinnen mit den meisten Serien",
    starsMore: "Alle Darstellerinnen",
    guideTitle: "So funktionieren Candy Shorts",
    guide: c => [
      `Candy Shorts sind kurze, KI-generierte Videoserien auf Candy AI. Jede Serie erzählt eine Geschichte in wenigen Folgen, meistens fünf, jeweils etwa eine Minute lang.`,
      `Folge 1 läuft ohne Konto. Für Folge 2 braucht man meist ein kostenloses Candy-Konto. Ab Folge 3 sind die Folgen Premium-Mitgliedern vorbehalten und kosten Tokens: ${c.costs} Tokens pro Folge, je nach Serie. Premium enthält ${c.tpm} Tokens im Monat.`,
      `Viele Serien zeigen Frauen, mit denen du auf Candy auch chatten kannst, darunter die KI-Zwillinge echter Darstellerinnen (die Candy Creators). Ihre Seite hier listet alle Serien, in denen sie mitspielen.`
    ],
    faq: c => [
      ["Sind Candy Shorts kostenlos?", `Teilweise. ${c.allFree} der ${c.n} Serien sind komplett kostenlos; bei den anderen sind die ersten ein oder zwei Folgen gratis, die weiteren kosten Tokens.`],
      ["Wie viele Candy Shorts gibt es?", `${c.n} Serien und ${c.eps} Folgen, Stand ${c.checked}. Fast jede Woche kommen neue Serien dazu; sie tragen hier das Abzeichen „Neu“.`],
      ["Ist das die offizielle Candy-Shorts-Seite?", "Nein. Das ist ein unabhängiger Ratgeber. Die Folgen schaust du auf Candy AI, wo sie veröffentlicht werden."]
    ]
  },

  cats: {
    MILF: { name: "MILF", slug: "milf", h1: "MILF-Serien", intro: "Ältere, selbstbewusste Frauen, die genau wissen, was sie wollen: Mütter von Freunden und Freundinnen, Chefinnen, Nachbarinnen und Therapeutinnen. Das größte Thema im Katalog." },
    Wife: { name: "Ehefrau", slug: "wife", h1: "Ehefrauen-Serien", intro: "Verheiratete Frauen, offene Ehen und Ehemänner, die wegschauen, oder eben nicht. Viele dieser Geschichten spielen auf Reisen, auf Partys oder nebenan." },
    Stepsister: { name: "Stiefschwester", slug: "stepsister", h1: "Stiefschwester-Serien", intro: "Stiefgeschwister, die durch eine neue Ehe, einen Urlaub oder eine gemeinsame Wohnung zusammenkommen. Alle Figuren in diesen Serien sind volljährig." },
    Stepmom: { name: "Stiefmutter", slug: "stepmom", h1: "Stiefmutter-Serien", intro: "Junge Stiefmütter, neue Frauen des Vaters und Stiefmütter, die übers Wochenende allein sind. Nur erwachsene, fiktive Figuren." },
    Taboo: { name: "Tabu", slug: "taboo", h1: "Tabu-Serien", intro: "Geschichten über eine Grenze, die man nicht überschreiten sollte: angeheiratete Familie, Verwandte des Partners, Menschen mit Autorität. Fiktion unter Erwachsenen." },
    Nympho: { name: "Nympho", slug: "nympho", h1: "Nympho-Serien", intro: "Unersättliche Figuren, die ab der ersten Folge das Tempo vorgeben: Junggesellinnenabschiede, Urlaube und Mitbewohnerinnen mit nur einem Gedanken." },
    Cuckold: { name: "Cuckold", slug: "cuckold", h1: "Cuckold-Serien", intro: "Partner, die zuschauen, teilen oder erwischt werden: Hotelbars, Chefs mit Regeln und Nachbarn, die die Jalousien nicht mehr schließen." },
    Teacher: { name: "Lehrerin & Coach", slug: "teacher", h1: "Lehrerin- und Coach-Serien", intro: "Trainerinnen, Coaches, Professorinnen und Therapeutinnen, die Privatstunden geben. Alle Schüler in diesen Serien sind volljährig." },
    Fantasy: { name: "Fantasy", slug: "fantasy", h1: "Fantasy-Serien", intro: "Drachenköniginnen, Hexen, Götter und Königshöfe: die Serien, die die echte Welt hinter sich lassen." },
    Maid: { name: "Dienstmädchen", slug: "maid", h1: "Dienstmädchen-Serien", intro: "Haushälterinnen, Zimmermädchen und Zimmerservice: das Personal, das zum Haus, zum Hotel oder zum Schloss gehört." }
  },
  cat: {
    title: (c, n) => `${c.h1} bei Candy Shorts: ${n} ${pl(n, "Serie", "Serien")} | NSFW AI Shorts`,
    desc: (c, n, ex) => `${n} ${c.h1} von Candy Shorts, darunter ${ex}. Besetzung, kostenlose Folgen und Token-Preis für jede Serie.`,
    lead: (n, f) => `${n} ${pl(n, "Serie", "Serien")} in diesem Thema, ${f} davon kostenlos zum Einstieg.`,
    starsTitle: "Wer in diesen Serien mitspielt"
  },

  newPage: {
    title: n => `Neue Candy Shorts: ${n} aktuelle Serien | NSFW AI Shorts`,
    desc: n => `Die ${n} neuesten Candy Shorts und Serien mit neuen Folgen, mit Besetzung und kostenlosen Folgen.`,
    h1: "Neue Candy Shorts",
    lead: (n, d) => `${n} Serien, die neu sind oder kürzlich neue Folgen bekommen haben. Liste geprüft am ${d}.`
  },

  stars: {
    title: n => `Candy-Shorts-Darstellerinnen: ${n} Frauen und ihre Serien | NSFW AI Shorts`,
    desc: n => `Die ${n} Frauen, die in Candy Shorts mitspielen, von Candy Creators bis zu Candy-Charakteren, mit allen Serien jeder Einzelnen.`,
    h1: "Die Darstellerinnen der Candy Shorts",
    lead: n => `${n} Frauen spielen in mindestens einer Serie mit. Die mit ★ sind Candy Creators, KI-Zwillinge echter Darstellerinnen.`,
    creatorsTitle: "Candy Creators",
    othersTitle: "Candy-Charaktere"
  },

  star: {
    title: (p, n) => `${p.name} bei Candy Shorts: ${n} ${pl(n, "Serie", "Serien")} | NSFW AI Shorts`,
    desc: (p, n, ex) => `Alle Candy Shorts mit ${p.name}: ${ex}. Kostenlose Folgen, Token-Preise und wo du mit ihr chatten kannst.`,
    h1: p => `Die Candy Shorts von ${p.name}`,
    lead: (p, n) => `${p.name} spielt in ${n} ${pl(n, "Serie", "Serien")} mit${p.creator ? ". Sie ist eine Candy Creator: der KI-Zwilling einer echten Darstellerin, mit ihrer Zustimmung erstellt" : ""}.`,
    facts: "Profil",
    age: "Alter", type: "Typ", creator: "Candy Creator", character: "Candy-Charakter",
    bioTitle: p => `${p.short} in Candys Worten`,
    seriesTitle: p => `Serien mit ${p.short}`,
    goneTitle: p => `Von Candy entfernte Serien mit ${p.name}`,
    goneIntro: (p, n) => `Candy hat ${n === 1 ? "diese Serie" : "diese Serien"} mit ${p.short} aus Candy Shorts entfernt, ${n === 1 ? "sie ist" : "sie sind"} nicht mehr abrufbar. Hier jeweils die ähnlichste Serie, die noch verfügbar ist.`,
    goneTo: a => `ähnlichste Serie, die noch online ist: ${a}`
  },

  series: {
    title: S => `${S.castLead ? S.castLead + ": " : ""}${S.title} (Candy Shorts): ${S.n} Folgen${S.free ? ", " + S.free + " gratis" : ""}`,
    desc: S => `${S.title}: eine Candy-Shorts-Serie mit ${S.n} Folgen${S.cast.length ? " und " + S.castList : ""}. ${S.free === S.n ? "Alle Folgen sind kostenlos" : S.free + " gratis, danach " + S.paid + " Tokens pro Folge"}. Besetzung, Folgenliste und wo du sie ansehen kannst.`,
    kicker: S => `Candy Shorts · ${S.n} Folgen${S.isNew ? " · Neu" : ""}`,
    factEps: "Folgen", factFree: "Gratis", factPaid: "Bezahlfolge", factTotal: "Ganze Serie", tokens: "Tokens",
    synTitle: "Inhalt", synNote: "Offizielle Inhaltsangabe von Candy.",
    takeTitle: "Unser Ratgeber zur Serie",
    epTitle: "Folgen",
    epFree: n => n === 1 ? "Gratis, ohne Konto" : "Gratis mit Candy-Konto",
    epPaid: c => `${c} Tokens · Premium`,
    castTitle: S => pl(S.cast.length, "Die Darstellerin", "Die Besetzung"),
    castMore: (p, k) => k ? `auch in ${k} ${pl(k, "weiteren Serie", "weiteren Serien")}` : "ihre erste Serie",
    relatedTitle: "Wenn dir diese gefallen hat",
    faqTitle: "Fragen",
    take: S => {
      const out = [];
      const lead = S.cast.length ? S.castLinks : "";
      out.push([
        `${S.title} erzählt seine Geschichte in ${S.n} kurzen Folgen${lead ? ", mit " + lead + " in der Hauptrolle" : ""}.`,
        `${lead ? lead + (S.cast.length > 1 ? " tragen" : " trägt") + " die " + S.n + " Folgen von " + S.title : S.title + " läuft über " + S.n + " Folgen"}${S.catLinks ? ", eine Serie aus unserer Rubrik " + S.catLinks : ""}.`,
        `In ${S.n} Folgen von je etwa einer Minute ${lead ? "stellt " + S.title + " " + lead + " in den Mittelpunkt" : "erzählt " + S.title + " seine ganze Geschichte"}.`
      ][S.v(3)]);
      if (S.free === S.n) out.push(`Alle Folgen sind kostenlos, du kannst die Serie also bis zum Ende ansehen, ohne etwas zu bezahlen.`);
      else out.push(`${S.free === 1 ? "Nur die erste Folge ist" : "Die ersten " + S.free + " Folgen sind"} kostenlos. Die ${S.n - S.free} folgenden kosten je ${S.paid} Tokens, ${S.total} Tokens für die ganze Serie: ${S.total <= S.tpm ? "das passt in die " + S.tpm + " Tokens, die ein Monat Premium enthält." : "mehr als die " + S.tpm + " Tokens, die ein Monat Premium enthält."}`);
      if (S.cast.length) {
        const others = S.castInfo.filter(c => c.k > 0);
        if (others.length) out.push(others.map(c => `${c.link} spielt auch in ${c.k} ${pl(c.k, "weiteren Serie", "weiteren Serien")} mit`).join("; ") + ".");
        else out.push(`${S.cast.length > 1 ? "Keine der Darstellerinnen spielt" : S.castShort + " spielt"} bisher in keiner anderen Serie mit.`);
        if (S.creators.length) out.push(`${S.creators.join(" und ")} ${S.creators.length > 1 ? "sind Candy Creators, KI-Zwillinge echter Darstellerinnen" : "ist eine Candy Creator, der KI-Zwilling einer echten Darstellerin"}.`);
      } else out.push(`Candy hat der Besetzung dieser Serie kein Chat-Profil zugeordnet.`);
      if (S.catRank) out.push(`Sie ist eine von ${S.catRank.n} Serien im Thema ${S.catRank.link}.`);
      out.push(S.free === S.n ? [`Kurz genug, um sie am Stück anzusehen.`, `Gut geeignet, um Candy Shorts auszuprobieren, ohne etwas auszugeben.`][S.v(2)] : S.free >= 2 ? [`Fang mit den Folgen 1 und 2 an: Beide sind kostenlos und reichen, um zu wissen, ob dir die Geschichte gefällt.`, `Die Folgen 1 und 2 kosten nichts, so siehst du, wohin die Geschichte geht, bevor du Tokens ausgibst.`][S.v(2)] : `Folge 1 ist kostenlos und läuft ohne Konto: Schau sie an, bevor du über den Rest entscheidest.`);
      return out;
    },
    faq: S => [
      [`Ist ${S.title} kostenlos?`, S.free === S.n ? `Ja, alle ${S.n} Folgen sind auf Candy kostenlos.` : `${S.free === 1 ? "Die erste Folge ist" : "Die ersten " + S.free + " Folgen sind"} kostenlos. Die Folgen ${S.free + 1} bis ${S.n} kosten je ${S.paid} Tokens mit Candy Premium.`],
      [`Wer spielt in ${S.title} mit?`, S.cast.length ? `${S.castList}.` : `Candy nennt die Besetzung dieser Serie nicht.`],
      [`Wo kann ich ${S.title} ansehen?`, `Auf Candy AI, im Bereich Candy Shorts. Die Serie ist fiktiv, mit KI gemacht und nur für Erwachsene.`]
    ]
  },

  guidePage: {
    title: "So funktionieren Candy Shorts: kostenlose Folgen, Tokens und Premium | NSFW AI Shorts",
    desc: "Was Candy Shorts sind, welche Folgen kostenlos sind, was Tokens und Premium kosten und wie du eine Serie nach Thema oder Darstellerin findest.",
    h1: "So funktionieren Candy Shorts",
    body: c => [
      ["Was Candy Shorts sind", `Candy Shorts sind kurze, mit KI erzeugte Videoserien, die Candy AI veröffentlicht. Derzeit gibt es ${c.n} Serien mit insgesamt ${c.eps} Folgen. Eine Serie hat meist fünf Folgen von je etwa einer Minute; die längste hat ${c.maxEps}.`],
      ["Welche Folgen kostenlos sind", `Folge 1 jeder Serie läuft ohne Konto. Für Folge 2 braucht man meist ein kostenloses Candy-Konto. ${c.allFree} Serien sind von Anfang bis Ende kostenlos.`],
      ["Tokens und Premium", `Die übrigen Folgen sind Candy-Premium-Mitgliedern vorbehalten und kosten Tokens: ${c.costs} Tokens pro Folge, je nach Serie. Premium enthält jeden Monat ${c.tpm} Tokens. Am ${c.checked} kostete Premium ${c.yearly} ${c.cur} im Monat im Jahresabo oder ${c.monthly} ${c.cur} monatlich (Candys eigene Preise, die sich mit Aktionen ändern).`],
      ["Untertitel", "Die Folgen haben Untertitel auf Englisch, Französisch, Deutsch, Spanisch, Italienisch, Portugiesisch und Japanisch."],
      ["Eine Serie finden", "Filtere hier nach Thema (MILF, Stiefschwester, Ehefrau, Fantasy …), nach Art der Besetzung (Candy Creators, Candy-Charaktere, andere) oder öffne die Seite einer Darstellerin, um alle ihre Serien zu sehen."],
      ["Mit der Besetzung chatten", "Die meisten Serien zeigen Frauen, die auch ein Chat-Profil auf Candy haben. Ihre Seite hier verlinkt darauf, so kannst du nach der letzten Folge weiter mit ihnen schreiben."]
    ]
  },

  about: {
    title: "Über NSFW AI Shorts",
    desc: "Wer NSFW AI Shorts betreibt, woher die Daten stammen und wie sich dieser unabhängige Candy-Shorts-Ratgeber finanziert.",
    h1: "Über diesen Ratgeber",
    body: c => [
      ["Was das ist", "NSFW AI Shorts ist ein unabhängiger Fan-Ratgeber zum Candy-Shorts-Katalog. Wir sind weder Candy AI noch EverAI noch arbeiten wir für sie."],
      ["Woher die Daten stammen", `Serien, Folgen, Token-Preise und Besetzung stammen von den öffentlichen Seiten von Candy und werden von Hand geprüft. Letzte Prüfung: ${c.checked}. Deutsche Titel und Inhaltsangaben sind die von Candy veröffentlichten; alles andere auf den Seiten ist für diesen Ratgeber geschrieben.`],
      ["Wie wir Geld verdienen", "Links zu Candy sind Affiliate-Links. Wenn du nach einem Klick ein Abo abschließt, kann Candy uns eine Provision zahlen. Das ändert weder deinen Preis noch das, was wir schreiben."],
      ["Nur für Erwachsene", "Alle Figuren in diesen Serien sind fiktiv, volljährig und KI-generiert. Serien, deren offizielle Beschreibung auf eine minderjährige Person hindeutet, sind in diesem Ratgeber nicht enthalten."]
    ]
  },

  legal: {
    privacy: { title: "Datenschutz", body: [
      "Diese Seite verwendet keine Konten, keine Formulare, keine Werbe-Cookies und keine Tracker.",
      "Wir nutzen Cloudflare Web Analytics, das Besuche ohne Cookies und ohne Identifizierung zählt.",
      "Deine Antwort auf die Altersfrage wird in deinem eigenen Browser (lokaler Speicher) gespeichert, damit wir nicht auf jeder Seite fragen. Wenn du deine Browserdaten löschst, ist sie weg.",
      "Wenn du einem Link zu Candy AI folgst, gilt dort die Datenschutzerklärung von Candy."
    ] },
    terms: { title: "Nutzungsbedingungen", body: [
      "Dieser Ratgeber wird ohne Gewähr und nur für Erwachsene bereitgestellt. Angaben zu Serien, Folgen und Preisen stammen von den öffentlichen Seiten von Candy und können sich jederzeit ändern; prüfe sie auf Candy, bevor du bezahlst.",
      "Candy Shorts, Serientitel, Poster und Namen der Figuren gehören ihren Inhabern und werden hier gezeigt, um die besprochenen Serien zu benennen.",
      "Rechteinhaber können uns bitten, Inhalte zu korrigieren oder zu entfernen."
    ] }
  },

  notFound: { title: "Seite nicht gefunden", text: "Diese Seite gibt es nicht, oder die Serie wurde von Candy entfernt.", back: "Alle Serien ansehen" }
};
