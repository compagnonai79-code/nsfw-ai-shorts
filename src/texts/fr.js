/* Textes français de nsfw-ai-shorts.com. Même structure que en.js. */
const pl = (n, one, many) => n <= 1 ? one : many;

module.exports = {
  lang: "fr", locale: "fr-FR", prefix: "/fr", langName: "Français",
  ui: { skip: "Aller au contenu", allSeries: "Toutes les séries", stars: "Actrices", themes: "Thèmes", popularStars: "Actrices populaires", guide: "Guide",
    guideLink: "Comment marchent les Candy Shorts", newLink: "Nouvelles séries", aboutLink: "À propos", privacyLink: "Confidentialité", termsLink: "Conditions",
    allThemes: "Tous les thèmes", noMatch: "Aucune série ne correspond à ces filtres.", seriesWord: ["série", "séries"], episode: n => `Épisode ${n}`,
    with: "avec", poster: "affiche", otherThemes: "Autres thèmes", faq: "Questions fréquentes", fullGuide: "Le guide complet : épisodes gratuits, tokens et Premium →",
    factSeries: "Séries", factEps: "Épisodes", factFree: "Épisodes gratuits", untranslated: "Résumé disponible en anglais seulement.", lang: "Langue", preview: "Aperçu", more: "d'autres" },
  tagline: "Le guide indépendant des Candy Shorts",
  nav: [["/", "Toutes les séries"], ["/new/", "Nouveautés"], ["/stars/", "Actrices"], ["/how-candy-shorts-work/", "Mode d'emploi"]],
  scopes: [["all", "Tous"], ["creators", "Candy Creators"], ["candy", "Personnages Candy"], ["other", "Autres"]],
  newChip: "Nouveau",
  watch: "Regarder sur Candy",
  watchFree: "Regarder l'épisode 1 gratuit",
  chatWith: n => `Discuter avec ${n}`,
  eps: n => `${n} ${pl(n, "épisode", "épisodes")}`,
  freeShort: f => f ? `${f} ${pl(f, "gratuit", "gratuits")}` : "payant",
  newBadge: "Nouveau",
  ageGate: { title: "Réservé aux adultes", text: "Ce guide présente des séries pour adultes générées par IA. Confirmez que vous avez 18 ans ou plus pour continuer.", yes: "J'ai 18 ans ou plus", no: "Quitter" },
  footer: {
    note: "NSFW AI Shorts est un guide indépendant. Il n'est ni édité, ni approuvé, ni affilié à Candy AI ou EverAI. Les séries, les noms et les affiches appartiennent à leurs propriétaires. Tous les personnages sont fictifs, majeurs et générés par IA.",
    aff: "Certains liens sont des liens d'affiliation : si vous vous abonnez sur Candy après avoir cliqué, nous pouvons toucher une commission, sans surcoût pour vous."
  },

  home: {
    title: c => `Guide Candy Shorts : les ${c.n} séries, leur casting et les épisodes gratuits | NSFW AI Shorts`,
    desc: c => `Toutes les séries Candy Shorts au même endroit : ${c.n} séries et ${c.eps} épisodes, qui joue dans chacune, quels épisodes sont gratuits et combien de tokens coûtent les autres.`,
    h1: "Toutes les séries Candy Shorts, avec leur casting et leur prix",
    lead: c => `${c.n} séries et ${c.eps} épisodes, classés par thème. Choisissez une affiche pour voir qui joue dedans, combien d'épisodes sont gratuits et ce que coûtent les autres en tokens.`,
    count: n => `${n} ${pl(n, "série", "séries")}`,
    starsTitle: "Les actrices qui ont le plus de séries",
    starsMore: "Toutes les actrices",
    guideTitle: "Comment marchent les Candy Shorts",
    guide: c => [
      `Les Candy Shorts sont de courtes séries vidéo générées par IA et publiées sur Candy AI. Chaque série raconte une histoire en quelques épisodes, cinq le plus souvent, d'environ une minute chacun.`,
      `L'épisode 1 se regarde sans compte. L'épisode 2 demande en général un compte Candy gratuit. À partir de l'épisode 3, les épisodes sont réservés aux membres Premium et coûtent des tokens : ${c.costs} tokens par épisode selon la série. Premium inclut ${c.tpm} tokens par mois.`,
      `Beaucoup de séries mettent en scène des filles avec qui vous pouvez aussi discuter sur Candy, dont les jumelles IA de vraies actrices (les Candy Creators). Leur page sur ce guide liste toutes les séries où elles apparaissent.`
    ],
    faq: c => [
      ["Les Candy Shorts sont-ils gratuits ?", `En partie. ${c.allFree} des ${c.n} séries sont entièrement gratuites ; dans les autres, le premier ou les deux premiers épisodes sont gratuits et les suivants coûtent des tokens.`],
      ["Combien y a-t-il de Candy Shorts ?", `${c.n} séries et ${c.eps} épisodes au ${c.checked}. De nouvelles séries sortent presque chaque semaine ; elles portent ici un badge « Nouveau ».`],
      ["Est-ce le site officiel des Candy Shorts ?", "Non. C'est un guide indépendant. Pour regarder les épisodes, on va sur Candy AI, qui les publie."]
    ]
  },

  cats: {
    MILF: { name: "MILF", slug: "milf", h1: "Séries MILF", intro: "Des femmes plus âgées, sûres d'elles, qui savent exactement ce qu'elles veulent : mères d'amis ou de copines, patronnes, voisines, thérapeutes. Le thème le plus fourni du catalogue." },
    Wife: { name: "Femmes mariées", slug: "wife", h1: "Séries femmes mariées", intro: "Des femmes mariées, des couples libres et des maris qui ferment les yeux, ou pas. Beaucoup de ces histoires se passent en voyage, en soirée ou chez les voisins." },
    Stepsister: { name: "Demi-sœur", slug: "stepsister", h1: "Séries demi-sœur", intro: "Des demi-frères et demi-sœurs réunis par un remariage, des vacances ou une colocation. Tous les personnages de ces séries sont majeurs." },
    Stepmom: { name: "Belle-mère", slug: "stepmom", h1: "Séries belle-mère", intro: "Jeunes belles-mères, nouvelles épouses du père, belles-mères seules pour le week-end. Uniquement des personnages adultes et fictifs." },
    Taboo: { name: "Tabou", slug: "taboo", h1: "Séries tabou", intro: "Des histoires construites sur une limite à ne pas franchir : la belle-famille, les proches du ou de la partenaire, les gens en position d'autorité. De la fiction entre adultes." },
    Nympho: { name: "Nympho", slug: "nympho", h1: "Séries nympho", intro: "Des personnages insatiables qui donnent le rythme dès le premier épisode : enterrements de vie de jeune fille, vacances, colocataires qui n'ont qu'une idée en tête." },
    Cuckold: { name: "Cuckold", slug: "cuckold", h1: "Séries cuckold", intro: "Des partenaires qui regardent, partagent ou se font surprendre : bars d'hôtel, patrons qui fixent les règles, voisins qui ne ferment plus les stores." },
    Teacher: { name: "Profs et coachs", slug: "teacher", h1: "Séries profs et coachs", intro: "Instructrices, coachs, professeures et thérapeutes qui donnent des cours particuliers. Tous les élèves de ces séries sont majeurs." },
    Fantasy: { name: "Fantasy", slug: "fantasy", h1: "Séries fantasy", intro: "Reines dragons, sorcières, dieux et cours royales : les séries qui quittent le monde réel." },
    Maid: { name: "Soubrette", slug: "maid", h1: "Séries soubrette", intro: "Femmes de ménage, femmes de chambre, service d'étage : le personnel qui vient avec la maison, l'hôtel ou le château." }
  },
  cat: {
    title: (c, n) => `${c.h1} sur Candy Shorts : ${n} ${pl(n, "série", "séries")} | NSFW AI Shorts`,
    desc: (c, n, ex) => `${n} ${c.h1.toLowerCase()} Candy Shorts, dont ${ex}. Casting, épisodes gratuits et prix en tokens pour chacune.`,
    lead: (n, f) => `${n} ${pl(n, "série", "séries")} dans ce thème, dont ${f} gratuites au début.`,
    starsTitle: "Qui joue dans ces séries"
  },

  newPage: {
    title: n => `Nouveaux Candy Shorts : ${n} séries récentes | NSFW AI Shorts`,
    desc: n => `Les ${n} dernières séries Candy Shorts et les séries qui ont de nouveaux épisodes, avec leur casting et leurs épisodes gratuits.`,
    h1: "Nouveaux Candy Shorts",
    lead: (n, d) => `${n} séries nouvelles ou avec de nouveaux épisodes. Liste vérifiée le ${d}.`
  },

  stars: {
    title: n => `Actrices Candy Shorts : ${n} actrices et leurs séries | NSFW AI Shorts`,
    desc: n => `Les ${n} filles qui jouent dans les Candy Shorts, des Candy Creators aux personnages Candy, avec toutes les séries de chacune.`,
    h1: "Les actrices des Candy Shorts",
    lead: n => `${n} filles jouent dans au moins une série. Celles marquées d'une ★ sont des Candy Creators, les jumelles IA de vraies actrices.`,
    creatorsTitle: "Candy Creators",
    othersTitle: "Personnages Candy"
  },

  star: {
    title: (p, n) => `${p.name} dans les Candy Shorts : ${n} ${pl(n, "série", "séries")} | NSFW AI Shorts`,
    desc: (p, n, ex) => `Toutes les séries Candy Shorts avec ${p.name} : ${ex}. Épisodes gratuits, prix en tokens et où discuter avec elle.`,
    h1: p => `Les Candy Shorts de ${p.name}`,
    lead: (p, n) => `${p.name} joue dans ${n} ${pl(n, "série", "séries")}${p.creator ? ". C'est une Candy Creator : la jumelle IA d'une vraie actrice, créée avec son accord" : ""}.`,
    facts: "Profil",
    age: "Âge", type: "Type", creator: "Candy Creator", character: "Personnage Candy",
    bioTitle: p => `${p.short} vue par Candy`,
    seriesTitle: p => `Les séries avec ${p.short}`,
    goneTitle: p => `Séries de ${p.name} retirées de Candy`,
    goneIntro: (p, n) => `Candy a retiré ${n === 1 ? "cette série" : "ces séries"} avec ${p.short} de Candy Shorts : ${n === 1 ? "elle n'est" : "elles ne sont"} plus visible${n === 1 ? "" : "s"}. Voici, pour chacune, la série la plus proche encore disponible.`,
    goneTo: a => `série la plus proche encore en ligne : ${a}`
  },

  series: {
    title: S => `${S.castLead ? S.castLead + " : " : ""}${S.title} (Candy Shorts) : ${S.n} épisodes${S.free ? ", " + S.free + " " + pl(S.free, "gratuit", "gratuits") : ""}`,
    desc: S => `${S.title} : une série Candy Shorts en ${S.n} épisodes${S.cast.length ? " avec " + S.castList : ""}. ${S.free === S.n ? "Tous les épisodes sont gratuits" : S.free + " " + pl(S.free, "gratuit", "gratuits") + ", puis " + S.paid + " tokens par épisode"}. Casting, liste des épisodes et où la regarder.`,
    kicker: S => `Candy Shorts · ${S.n} épisodes${S.isNew ? " · Nouveau" : ""}`,
    factEps: "Épisodes", factFree: "Gratuits", factPaid: "Épisode payant", factTotal: "Série entière", tokens: "tokens",
    synTitle: "Résumé", synNote: "Résumé officiel de Candy.",
    takeTitle: "Notre guide de la série",
    epTitle: "Épisodes",
    epFree: n => n === 1 ? "Gratuit, sans compte" : "Gratuit avec un compte Candy",
    epPaid: c => `${c} tokens · Premium`,
    castTitle: S => pl(S.cast.length, "L'actrice", "Le casting"),
    castMore: (p, k) => k ? `aussi dans ${k} autre${k > 1 ? "s" : ""} série${k > 1 ? "s" : ""}` : "sa première série",
    relatedTitle: "Si vous avez aimé celle-ci",
    faqTitle: "Questions",
    take: S => {
      const out = [];
      const lead = S.cast.length ? S.castLinks : "";
      out.push([
        `${S.title} raconte son histoire en ${S.n} courts épisodes${lead ? ", avec " + lead + " dans le rôle principal" : ""}.`,
        `${lead ? lead + (S.cast.length > 1 ? " se partagent" : " porte") + " les " + S.n + " épisodes de " + S.title : S.title + " se déroule sur " + S.n + " épisodes"}${S.catLinks ? ", une série de notre rubrique " + S.catLinks : ""}.`,
        `En ${S.n} épisodes d'environ une minute, ${S.title} ${lead ? "place " + lead + " au cœur de l'histoire" : "raconte toute son histoire"}.`
      ][S.v(3)]);
      if (S.free === S.n) out.push(`Tous les épisodes sont gratuits : on peut la regarder jusqu'au bout sans rien payer.`);
      else out.push(`${S.free === 1 ? "Seul le premier épisode est gratuit" : "Les " + S.free + " premiers épisodes sont gratuits"}. Les ${S.n - S.free} suivants coûtent ${S.paid} tokens chacun, soit ${S.total} tokens pour toute la série : ${S.total <= S.tpm ? "ça tient dans les " + S.tpm + " tokens inclus dans un mois de Premium." : "plus que les " + S.tpm + " tokens inclus dans un mois de Premium."}`);
      if (S.cast.length) {
        const others = S.castInfo.filter(c => c.k > 0);
        if (others.length) out.push(others.map(c => `${c.link} joue aussi dans ${c.k} autre${c.k > 1 ? "s" : ""} série${c.k > 1 ? "s" : ""}`).join(" ; ") + ".");
        else out.push(`${S.cast.length > 1 ? "Aucune actrice du casting n'apparaît" : S.castShort + " n'apparaît"} encore dans une autre série.`);
        if (S.creators.length) out.push(`${S.creators.join(" et ")} ${S.creators.length > 1 ? "sont des Candy Creators, les jumelles IA de vraies actrices" : "est une Candy Creator, la jumelle IA d'une vraie actrice"}.`);
      } else out.push(`Candy n'a relié aucun profil de discussion au casting de cette série.`);
      if (S.catRank) out.push(`Elle fait partie des ${S.catRank.n} séries du thème ${S.catRank.link}.`);
      out.push(S.free === S.n ? [`Assez courte pour être regardée d'une traite.`, `Une bonne série pour découvrir les Candy Shorts sans rien dépenser.`][S.v(2)] : S.free >= 2 ? [`Commencez par les épisodes 1 et 2 : ils sont gratuits et suffisent pour savoir si l'histoire vous plaît.`, `Les épisodes 1 et 2 ne coûtent rien : de quoi voir où va l'histoire avant de dépenser des tokens.`][S.v(2)] : `L'épisode 1 est gratuit et se regarde sans compte : regardez-le avant de décider pour la suite.`);
      return out;
    },
    faq: S => [
      [`${S.title} est-elle gratuite ?`, S.free === S.n ? `Oui, les ${S.n} épisodes sont gratuits sur Candy.` : `${S.free === 1 ? "Le premier épisode est gratuit" : "Les " + S.free + " premiers épisodes sont gratuits"}. Les épisodes ${S.free + 1} à ${S.n} coûtent ${S.paid} tokens chacun avec Candy Premium.`],
      [`Qui joue dans ${S.title} ?`, S.cast.length ? `${S.castList}.` : `Candy ne nomme pas le casting de cette série.`],
      [`Où regarder ${S.title} ?`, `Sur Candy AI, dans sa rubrique Candy Shorts. La série est fictive et faite avec l'IA, réservée aux adultes.`]
    ]
  },

  guidePage: {
    title: "Comment marchent les Candy Shorts : épisodes gratuits, tokens et Premium | NSFW AI Shorts",
    desc: "Ce que sont les Candy Shorts, quels épisodes sont gratuits, ce que coûtent les tokens et Premium, et comment trouver une série par thème ou par actrice.",
    h1: "Comment marchent les Candy Shorts",
    body: c => [
      ["Ce que sont les Candy Shorts", `Les Candy Shorts sont de courtes séries vidéo générées par IA et publiées par Candy AI. Il y en a ${c.n} en ce moment, ${c.eps} épisodes en tout. Une série compte en général cinq épisodes d'environ une minute ; la plus longue en a ${c.maxEps}.`],
      ["Quels épisodes sont gratuits", `L'épisode 1 de chaque série se regarde sans créer de compte. L'épisode 2 demande en général un compte Candy gratuit. ${c.allFree} séries sont gratuites du début à la fin.`],
      ["Tokens et Premium", `Les autres épisodes sont réservés aux membres Candy Premium et coûtent des tokens : ${c.costs} tokens par épisode selon la série. Premium inclut ${c.tpm} tokens chaque mois. Le ${c.checked}, Premium coûtait ${c.yearly} ${c.cur} par mois avec l'abonnement annuel, ou ${c.monthly} ${c.cur} au mois (prix de Candy, qui changent selon ses promotions).`],
      ["Sous-titres", "Les épisodes ont des sous-titres en anglais, français, allemand, espagnol, italien, portugais et japonais."],
      ["Trouver une série", "Sur ce guide, filtrez par thème (MILF, demi-sœur, femmes mariées, fantasy…), par type de casting (Candy Creators, personnages Candy, autres) ou ouvrez la page d'une actrice pour voir toutes ses séries."],
      ["Discuter avec le casting", "La plupart des séries mettent en scène des filles qui ont aussi un profil de discussion sur Candy. Leur page ici y renvoie : vous pouvez continuer à leur parler après le dernier épisode."]
    ]
  },

  about: {
    title: "À propos de NSFW AI Shorts",
    desc: "Qui édite NSFW AI Shorts, d'où viennent les données et comment ce guide indépendant des Candy Shorts gagne de l'argent.",
    h1: "À propos de ce guide",
    body: c => [
      ["Ce que c'est", "NSFW AI Shorts est un guide indépendant, fait par des fans, du catalogue Candy Shorts. Nous ne sommes ni Candy AI, ni EverAI, ni quelqu'un qui travaille pour eux."],
      ["D'où viennent les données", `Les séries, épisodes, prix en tokens et castings sont relevés sur les pages publiques de Candy et vérifiés à la main. Dernière vérification : ${c.checked}. Les titres et résumés français sont ceux que publie Candy ; tout le reste des pages est écrit pour ce guide.`],
      ["Comment nous gagnons de l'argent", "Les liens vers Candy sont des liens d'affiliation. Si vous vous abonnez après avoir cliqué, Candy peut nous verser une commission. Cela ne change ni votre prix ni ce que nous écrivons."],
      ["Réservé aux adultes", "Tous les personnages de ces séries sont fictifs, majeurs et générés par IA. Les séries dont la description officielle évoque une personne mineure sont exclues de ce guide."]
    ]
  },

  legal: {
    privacy: { title: "Confidentialité", body: [
      "Ce site n'utilise ni comptes, ni formulaires, ni cookies publicitaires, ni traceurs.",
      "Nous utilisons Cloudflare Web Analytics, qui compte les visites sans cookie et sans vous identifier.",
      "Votre réponse à la question de l'âge est enregistrée dans votre propre navigateur (stockage local) pour ne pas vous la reposer à chaque page. Effacer les données de votre navigateur la supprime.",
      "Quand vous suivez un lien vers Candy AI, c'est la politique de confidentialité de Candy qui s'applique."
    ] },
    terms: { title: "Conditions d'utilisation", body: [
      "Ce guide est fourni tel quel, pour adultes uniquement. Les informations sur les séries, épisodes et prix viennent des pages publiques de Candy et peuvent changer à tout moment ; vérifiez sur Candy avant de payer.",
      "Candy Shorts, les titres des séries, les affiches et les noms des personnages appartiennent à leurs propriétaires et sont montrés ici pour identifier les séries dont nous parlons.",
      "Les ayants droit peuvent nous demander de corriger ou de retirer un contenu."
    ] }
  },

  notFound: { title: "Page introuvable", text: "Cette page n'existe pas, ou la série a été retirée de Candy.", back: "Voir toutes les séries" }
};
