/* Français : pages questions, collections, listes, libellés en plus des pages série. */
module.exports = {
  more: {
    navTop: "Top 10",
    epLen: "≈ 1 min chacun",
    lenFact: "Durée", minutes: n => `≈ ${n} min`,
    checked: d => `Vérifié le ${d}`,
    leaving: "Ouvre Candy AI (18+). L'épisode 1 se regarde sans compte.",
    prev: "Série précédente", next: "Série suivante",
    collectionsTitle: "Par situation", collectionsOn: "Dans nos collections",
    questionsTitle: "Réponses rapides",
    listsTitle: "Listes",
    footerTop: "Top séries", footerStars: "Stars & créatrices", footerCta: "Commencer par les épisodes gratuits", footerCollections: "Collections", footerQuestions: "Questions",
    epStillAlt: n => `Image de l'épisode ${n}`
  },

  collections: {
    workplace: { name: "Au travail", h1: "Les Candy Shorts au travail", intro: "Patrons qui fixent les règles, entretiens annuels, gardes de nuit et fêtes de bureau : les séries où le boulot sert de décor et la hiérarchie de tension." },
    getaways: { name: "Voyages et escapades", h1: "Les Candy Shorts en vacances", intro: "Chalets, cabanas, spas, campings, hôtels et week-ends en ville : les histoires qui se passent loin de chez soi, souvent dans une chambre réservée deux fois." },
    inlaws: { name: "Belle-famille", h1: "Les Candy Shorts avec la belle-famille", intro: "Mères de copines, sœurs d'épouses, belles-mères de fiancées : la famille par alliance et les limites que tout le monde fait semblant de ne pas voir. De la fiction entre adultes." },
    neighbors: { name: "Voisins et colocs", h1: "Les Candy Shorts avec voisins et colocataires", intro: "La voisine d'à côté, le locataire du dessus, la copine du colocataire : les séries où la tentation vit à un mur de distance." },
    weddings: { name: "Mariages", h1: "Les Candy Shorts autour d'un mariage", intro: "Enterrements de vie de garçon et de jeune fille, mariées, demoiselles d'honneur et lunes de miel : les séries construites autour d'un mariage et de tout ce qui se passe avant le oui." },
    fitness: { name: "Sport", h1: "Les Candy Shorts autour du sport", intro: "Coachs personnels, cours de pilates, maîtres-nageurs, golf et danse : les séries où la séance de sport sert de prétexte." },
    therapy: { name: "Thérapie et soins", h1: "Les Candy Shorts avec thérapeutes et soignantes", intro: "Thérapeutes de couple, infirmières, massages et soins au spa : les séries où quelqu'un est payé pour prendre soin de vous, et va plus loin." },
    festive: { name: "Fêtes", h1: "Les Candy Shorts de Noël, Halloween et autres fêtes", intro: "Noël, Thanksgiving, Halloween et anniversaires : les séries construites autour d'une fête de famille ou d'une soirée." }
  },
  coll: {
    title: (c, n) => `${c.h1} : ${n} séries | NSFW AI Shorts`,
    desc: (c, n, ex) => `${n} séries Candy Shorts dans notre collection « ${c.name} », dont ${ex}. Casting, épisodes gratuits et prix pour chacune.`,
    lead: n => `${n} séries dans cette collection.`
  },

  lists: {
    top: { name: "Top 10", h1: "Top 10 des Candy Shorts", title: "Top 10 des Candy Shorts : les séries les plus recherchées | NSFW AI Shorts",
      desc: "Les dix séries Candy Shorts les plus recherchées, avec leur casting, leurs épisodes gratuits et leur prix.",
      lead: d => `Classées selon le nombre de recherches sur Google pour chaque série (données de recherche américaines, vérifiées le ${d}). Les jumelles IA de vraies actrices dominent.` },
    start: { name: "Par où commencer", h1: "Par où commencer avec les Candy Shorts", title: "Par où commencer avec les Candy Shorts : 12 séries à essayer | NSFW AI Shorts",
      desc: "Douze séries Candy Shorts pour commencer : les plus populaires avec deux épisodes gratuits, et des séries gratuites jusqu'au bout.",
      lead: "Vous découvrez les Candy Shorts ? Ces séries sont la porte d'entrée la plus simple : des histoires populaires dont les deux premiers épisodes sont gratuits, et des séries courtes gratuites du début à la fin.",
      popular: "Populaires, avec des épisodes gratuits pour commencer", free: "Gratuites du début à la fin" },
    longest: { name: "Les plus longues", h1: "Les Candy Shorts les plus longues", title: "Les Candy Shorts les plus longues : les séries avec le plus d'épisodes | NSFW AI Shorts",
      desc: "Les séries Candy Shorts qui ont le plus d'épisodes, pour une histoire plus longue, avec leurs épisodes gratuits et leur prix total en tokens.",
      lead: (n, max) => `La plupart des séries ont cinq épisodes. Ces ${n} vont plus loin, jusqu'à ${max} épisodes.` }
  },

  qpages: [
    { slug: "free-candy-shorts", name: "Ce qui est gratuit",
      title: c => `Les Candy Shorts sont-ils gratuits ? ${c.allFree} séries gratuites et les épisodes offerts | NSFW AI Shorts`,
      desc: c => `Quels épisodes Candy Shorts sont gratuits : l'épisode 1 sans compte, l'épisode 2 avec un compte gratuit, et ${c.allFree} séries gratuites du début à la fin.`,
      h1: "Les Candy Shorts sont-ils gratuits ?",
      body: c => [
        ["La réponse courte", "En partie. L'épisode 1 de chaque série se regarde gratuitement sans compte. L'épisode 2 est en général gratuit aussi, une fois un compte Candy gratuit créé. À partir de l'épisode 3, les épisodes sont réservés aux membres Premium et coûtent des tokens."],
        ["Les séries gratuites jusqu'au bout", `${c.allFree} des ${c.n} séries n'ont aucun épisode payant : on peut les regarder jusqu'au bout avec un compte gratuit. Elles sont listées ci-dessous.`],
        ["Ce que coûtent les épisodes payants", `Les épisodes payants coûtent ${c.costs} tokens chacun selon la série. Premium inclut ${c.tpm} tokens par mois, de quoi finir la plupart des séries de cinq épisodes.`],
        ["Gratuit sur d'autres sites ?", "Les épisodes complets ne sont publiés que sur Candy AI. Les copies ailleurs sont non officielles ; voir notre page sur la sécurité et les fausses applis."]
      ], list: "free" },
    { slug: "candy-shorts-price", name: "Prix",
      title: "Prix des Candy Shorts : tokens par épisode et coût d'une série complète | NSFW AI Shorts",
      desc: "Combien coûtent les Candy Shorts : tokens par épisode, prix total de chaque série, les séries les moins chères et les plus chères, ce qu'inclut Premium.",
      h1: "Combien coûtent les Candy Shorts ?",
      body: c => [
        ["Tokens par épisode", `Après les épisodes gratuits, chaque épisode coûte ${c.costs} tokens selon la série. La plupart des séries demandent ${c.commonCost} tokens par épisode payant.`],
        ["Le prix d'une série entière", `Finir une série coûte entre ${c.minTotal} et ${c.maxTotal} tokens ; le total le plus courant est de ${c.commonTotal} tokens. Chaque page série de ce guide indique son total exact.`],
        ["Ce qu'inclut Premium", `Premium inclut ${c.tpm} tokens chaque mois. Le ${c.checkedPremium}, Candy facturait ${c.yearly} ${c.cur} par mois avec l'abonnement annuel ou ${c.monthly} ${c.cur} au mois. Les prix changent avec les promotions de Candy : vérifiez sur Candy avant de payer.`],
        ["Les moins chères et les plus chères", "Ci-dessous : les séries qui coûtent le moins à finir, puis celles qui coûtent le plus (souvent les plus longues)."]
      ], list: "price" },
    { slug: "everai-charge", name: "Prélèvement EverAI",
      title: "Prélèvement EverAI sur votre relevé bancaire : ce que c'est (Candy AI) | NSFW AI Shorts",
      desc: "Vous voyez « EverAI » sur votre relevé ? C'est Candy AI, le site qui publie les Candy Shorts. Ce que c'est et comment l'arrêter.",
      h1: "C'est quoi le prélèvement EverAI sur mon relevé ?",
      body: () => [
        ["C'est Candy AI", "Candy AI, le site qui publie les Candy Shorts, est exploité par EverAI Limited, une société immatriculée à Malte. Ses abonnements et achats de tokens apparaissent sur les relevés sous le nom « EverAI » (ou « Everai »), pas « Candy »."],
        ["Pourquoi ce nom", "C'est le nom de la société et non celui du produit. Le relevé reste discret, ce qui veut aussi dire qu'on oublie facilement d'où vient le prélèvement."],
        ["Comment l'arrêter", "Connectez-vous sur candy.ai, ouvrez les réglages de votre profil et résiliez l'abonnement. L'accès reste en général actif jusqu'à la fin de la période payée, et aucun nouveau paiement n'est pris ensuite."],
        ["Si vous ne le reconnaissez pas", "Si personne chez vous ne s'est inscrit, contactez votre banque au sujet de ce paiement."]
      ] },
    { slug: "is-candy-shorts-safe", name: "Fiable ou arnaque ?",
      title: "Les Candy Shorts sont-ils fiables ? Site officiel, fausses applis et fuites | NSFW AI Shorts",
      desc: "Candy Shorts est-il fiable ? Qui l'exploite, où trouver les seuls épisodes officiels, les fausses applis « Candy AI », les fuites et la facturation discrète.",
      h1: "Les Candy Shorts sont-ils fiables ?",
      body: () => [
        ["Qui l'exploite", "Les Candy Shorts sont publiés par Candy AI, exploité par EverAI Limited, une société immatriculée à Malte qui se nomme dans les conditions d'utilisation de Candy."],
        ["Les seules sources officielles", "Les épisodes sont publiés sur candy.ai (et sur candyshorts.com, le site Shorts de Candy). Il n'existe pas d'application officielle à télécharger sur l'App Store ou Google Play."],
        ["Les fausses applis", "Plusieurs applis des stores utilisent le nom Candy mais viennent d'autres développeurs. À éviter : ce n'est pas Candy et elles n'ont pas ses séries."],
        ["Fuites et copies", "Les épisodes trouvés sur d'autres sites vidéo sont des copies non officielles, souvent coupées, de mauvaise qualité, ou servant d'appât pour des logiciels malveillants et des abonnements non voulus."],
        ["La facturation", "Les paiements apparaissent sous le nom « EverAI » sur le relevé. On peut résilier depuis les réglages de son compte Candy."]
      ] },
    { slug: "candy-shorts-app", name: "Appli et mobile",
      title: "Existe-t-il une appli Candy Shorts ? Regarder sur son téléphone | NSFW AI Shorts",
      desc: "Les Candy Shorts n'ont pas d'appli sur l'App Store ni Google Play. Comment les regarder sur téléphone dans le navigateur, et pourquoi les vidéos sont verticales.",
      h1: "Existe-t-il une appli Candy Shorts ?",
      body: () => [
        ["Pas d'appli sur les stores", "Candy n'a pas d'application native sur l'App Store ni Google Play. Les Candy Shorts se regardent dans le navigateur, sur téléphone comme sur ordinateur."],
        ["Sur un téléphone", "Ouvrez candy.ai dans Safari ou Chrome et allez dans Candy Shorts. Vous pouvez ajouter le site à l'écran d'accueil depuis le menu de partage du navigateur pour l'ouvrir comme une appli."],
        ["Pensé pour le téléphone", "Les épisodes sont des vidéos verticales d'environ une minute chacune, au format des stories, avec des sous-titres en sept langues."],
        ["Attention aux imitations", "Les applis qui ont « Candy » dans leur nom sur les stores sont faites par d'autres développeurs."]
      ] },
    { slug: "how-explicit-are-candy-shorts", name: "Contenu explicite ?",
      title: "Les Candy Shorts sont-ils explicites ? À quoi s'attendre | NSFW AI Shorts",
      desc: "Ce que contiennent les Candy Shorts : de la fiction pour adultes générée par IA, réservée aux plus de 18 ans, les thèmes, et comment juger une série gratuitement avant de payer.",
      h1: "Les Candy Shorts sont-ils explicites ?",
      body: c => [
        ["Réservé aux adultes", "Les Candy Shorts sont de la fiction pour adultes générée par IA, réservée aux plus de 18 ans. Tous les personnages sont fictifs et majeurs ; les Candy Creators sont les jumelles IA de vraies actrices, créées avec leur accord."],
        ["De quoi parlent les histoires", `Le catalogue repose sur des thèmes adultes : MILF, belle-famille, infidélité, échangisme, patrons, fantasy. Chacune de nos ${c.themes} pages thème liste les séries qui en font partie.`],
        ["Jugez gratuitement", "L'épisode 1 de chaque série est gratuit et se regarde sans compte, et l'épisode 2 ne demande en général qu'un compte gratuit. Les regarder est la façon honnête de voir jusqu'où va une série avant de dépenser des tokens."],
        ["Nos descriptions", "Nous décrivons le point de départ et le casting, pas les scènes des épisodes payants."]
      ] }
  ]
};
/* sections en plus sur toutes les pages série, français */
Object.assign(module.exports, {
  traits: { Blonde: "blonde", Brunette: "brune", Redhead: "rousse", Slim: "mince", Petite: "menue", Curvy: "pulpeuse", Chubby: "pulpeuse", Athletic: "sportive", Muscle: "musclée", Fit: "sportive", Latina: "latina", Asian: "asiatique", European: "européenne", British: "britannique", Japanese: "japonaise", Korean: "coréenne", Playful: "joueuse", Flirty: "charmeuse", Brat: "insolente", Dominant: "dominante", Sweet: "douce", Shy: "timide", Seductress: "séductrice", Jealous: "jalouse", Goth: "gothique", Mature: "mûre", Cougar: "sûre d'elle" },
  s2: {
    howTitle: S => `Comment regarder ${S.title}`,
    how: S => [
      `Ouvrez la série sur Candy AI avec le bouton de cette page ; l'épisode 1 démarre tout de suite, sans compte et sans paiement.`,
      S.free >= 2 ? `Pour l'épisode 2, créez un compte Candy gratuit : une adresse e-mail suffit, et l'épisode reste gratuit.` : `L'épisode 2 est le premier épisode payant de cette série : décidez après l'épisode 1.`,
      S.paid ? `À partir de l'épisode ${S.free + 1}, il faut Candy Premium. Chaque épisode coûte ${S.paid} tokens ; Premium inclut ${S.tpm} tokens par mois, et les ${S.n - S.free} épisodes payants font ${S.total} tokens au total.` : `Il n'y a aucun épisode payant : toute la série est gratuite une fois le compte créé.`
    ],
    costTitle: "Épisode par épisode",
    running: t => `total cumulé : ${t} tokens`,
    castTitle: "Le casting",
    castLine: (p, info) => `${p.name}${p.creator ? " est une Candy Creator, la jumelle IA d'une vraie actrice, créée avec son accord" : " est un personnage Candy"}${p.age ? `, ${p.age} ans` : ""}${info.traits.length ? `, décrite par Candy comme ${info.traits.join(", ")}` : ""}. ${info.others.length ? `En plus de cette série, elle joue dans ${info.k} autre${info.k > 1 ? "s" : ""} série${info.k > 1 ? "s" : ""}, dont ${info.others.join(", ")}.` : `C'est sa seule série pour l'instant.`} Vous pouvez aussi discuter directement avec elle sur Candy.`,
    noCast: S => `Candy ne relie aucun profil de discussion au casting de ${S.title} : les personnages n'existent que dans la série. Le résumé reste le meilleur guide pour savoir qui ils sont.`,
    placeTitle: "Sa place dans le catalogue",
    place: S => {
      const out = [];
      if (S.catInfo.length) out.push(`${S.title} fait partie ${S.catInfo.map(c => `du thème ${c.link} (${c.n} séries)`).join(" et ")}.`);
      if (S.collInfo.length) out.push(`Nous la rangeons aussi dans ${S.collInfo.map(c => c.link).join(", ")}, ${S.collInfo.length > 1 ? "nos collections construites" : "l'une de nos collections construites"} autour du décor de chaque histoire.`);
      if (S.siblings.length) out.push(`Parmi les séries du même thème : ${S.siblings.join(", ")}.`);
      out.push(S.n > 5 ? `Avec ${S.n} épisodes, elle est plus longue que la plupart des séries, qui s'arrêtent en général à cinq.` : `Comme la plupart des séries du catalogue, elle raconte son histoire en ${S.n} épisodes.`);
      return out;
    },
    faq: S => [
      [`Combien de temps dure ${S.title} ?`, `${S.n} épisodes d'environ une minute chacun, soit à peu près ${S.n} minutes au total.`],
      [`Combien coûte ${S.title} en entier ?`, S.total ? `${S.total} tokens pour les ${S.n - S.free} épisodes payants (${S.paid} tokens chacun), en plus des ${S.free} gratuits. Premium inclut ${S.tpm} tokens par mois.` : `Rien : tous les épisodes sont gratuits avec un compte Candy.`],
      [`Peut-on regarder ${S.title} sur téléphone ?`, `Oui. Les Candy Shorts sont des vidéos verticales qui se lisent dans le navigateur du téléphone sur candy.ai ; aucune appli à installer.`],
      [`${S.title} a-t-elle des sous-titres ?`, `Les épisodes Candy Shorts ont des sous-titres en anglais, français, allemand, espagnol, italien, portugais et japonais.`]
    ]
  }
});
