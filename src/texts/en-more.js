/* English: question pages, collections, lists, extra series-page labels. Merged into en.js by build.js. */
module.exports = {
  more: {
    navTop: "Top 10",
    epLen: "≈ 1 min each",
    lenFact: "Length", minutes: n => `≈ ${n} min`,
    checked: d => `Checked on ${d}`,
    leaving: "Opens Candy AI (18+). Episode 1 plays without an account.",
    prev: "Previous series", next: "Next series",
    collectionsTitle: "Browse by situation", collectionsOn: "In our collections",
    questionsTitle: "Quick answers",
    listsTitle: "Lists",
    footerTop: "Top series", footerStars: "Stars & creators", footerCta: "Start with the free episodes", footerCollections: "Collections", footerQuestions: "Questions",
    epStillAlt: n => `Episode ${n} still`
  },

  collections: {
    workplace: { name: "At work", h1: "Candy Shorts set at work", intro: "Bosses with rules, performance reviews, night shifts and office parties: the series where the job is the setting and the hierarchy is the tension." },
    getaways: { name: "Trips & getaways", h1: "Candy Shorts on holiday", intro: "Cabins, cabanas, spas, campgrounds, hotels and city breaks: the stories that happen away from home, often in a room that was double-booked." },
    inlaws: { name: "In-laws", h1: "Candy Shorts with the in-laws", intro: "Girlfriends' mothers, wives' sisters, fiancées' stepmoms: family by marriage, and the lines everyone pretends not to see. Fiction between adults." },
    neighbors: { name: "Neighbours & roommates", h1: "Candy Shorts with neighbours and roommates", intro: "The woman next door, the tenant upstairs, the roommate's girlfriend: the series where the temptation lives a wall away." },
    weddings: { name: "Weddings", h1: "Wedding Candy Shorts", intro: "Bachelor and bachelorette parties, brides, maids of honour and honeymoons: the series built around a wedding and everything that happens before the vows." },
    fitness: { name: "Sport & fitness", h1: "Candy Shorts about sport and fitness", intro: "Personal trainers, pilates classes, lifeguards, golf and dance lessons: the series where a workout is the excuse." },
    therapy: { name: "Therapy & care", h1: "Candy Shorts with therapists and carers", intro: "Couples therapists, nurses, massages and spa treatments: the series where someone is paid to take care of you, and takes it further." },
    festive: { name: "Holidays & parties", h1: "Candy Shorts for Christmas, Halloween and other holidays", intro: "Christmas, Thanksgiving, Halloween and birthdays: the series built around a family holiday or a party night." }
  },
  coll: {
    title: (c, n) => `${c.h1}: ${n} Series | NSFW AI Shorts`,
    desc: (c, n, ex) => `${n} Candy Shorts series in our "${c.name}" collection, including ${ex}. Cast, free episodes and price for each.`,
    lead: n => `${n} series in this collection.`
  },

  lists: {
    top: { name: "Top 10", h1: "Top 10 Candy Shorts", title: "Top 10 Candy Shorts: the Most Searched Series | NSFW AI Shorts",
      desc: "The ten Candy Shorts series people search for the most, with their cast, free episodes and price.",
      lead: d => `Ranked by how often each series is searched for on Google (US search data, checked ${d}). Names of real performers' AI twins dominate.` },
    start: { name: "Where to start", h1: "Where to start with Candy Shorts", title: "Where to Start with Candy Shorts: 12 Series to Try First | NSFW AI Shorts",
      desc: "Twelve Candy Shorts series to start with: the most popular ones with two free episodes, and series you can watch to the end for free.",
      lead: "New to Candy Shorts? These series are the easiest way in: popular stories whose first two episodes are free, and short series that are free from start to finish.",
      popular: "Popular, with free episodes to start", free: "Free from start to finish" },
    longest: { name: "Longest series", h1: "The longest Candy Shorts", title: "The Longest Candy Shorts: Series with the Most Episodes | NSFW AI Shorts",
      desc: "Candy Shorts series with the most episodes, for a longer story, with the free episodes and the total token price of each.",
      lead: (n, max) => `Most series have five episodes. These ${n} go further, up to ${max} episodes.` }
  },

  /* question pages: same slug in every language */
  qpages: [
    { slug: "free-candy-shorts", name: "What's free",
      title: c => `Are Candy Shorts Free? ${c.allFree} Free Series and the Free Episodes | NSFW AI Shorts`,
      desc: c => `Which Candy Shorts episodes are free: episode 1 without an account, episode 2 with a free account, and ${c.allFree} series free from start to finish.`,
      h1: "Are Candy Shorts free?",
      body: c => [
        ["The short answer", `Partly. Episode 1 of every series plays for free without an account. Episode 2 is usually free too, once you create a free Candy account. From episode 3 on, episodes are for Premium members and cost tokens.`],
        ["Series that are free to the end", `${c.allFree} of the ${c.n} series have no paid episode at all: you can watch them to the end with a free account. They are listed below.`],
        ["What the paid episodes cost", `Paid episodes cost ${c.costs} tokens each, depending on the series. Premium includes ${c.tpm} tokens a month, which is enough to finish most five-episode series.`],
        ["Free on other sites?", "Full episodes are only published on Candy AI. Re-uploads elsewhere are unofficial copies; see our page on safety and fake apps."]
      ], list: "free" },
    { slug: "candy-shorts-price", name: "Prices",
      title: "Candy Shorts Price: Tokens per Episode and Cost of a Full Series | NSFW AI Shorts",
      desc: "How much Candy Shorts cost: tokens per episode, the total price of each series, the cheapest and most expensive series, and what Premium includes.",
      h1: "How much do Candy Shorts cost?",
      body: c => [
        ["Tokens per episode", `After the free episodes, each episode costs ${c.costs} tokens, depending on the series. Most series charge ${c.commonCost} tokens per paid episode.`],
        ["The price of a whole series", `Finishing a series costs between ${c.minTotal} and ${c.maxTotal} tokens; the most common total is ${c.commonTotal} tokens. Every series page on this guide shows its exact total.`],
        ["What Premium includes", `Premium includes ${c.tpm} tokens every month. On ${c.checkedPremium}, Candy charged ${c.cur}${c.yearly} a month on the yearly plan or ${c.cur}${c.monthly} month to month. Prices change with Candy's promotions: check on Candy before paying.`],
        ["Cheapest and most expensive", "Below: the series that cost the least to finish, then the ones that cost the most (usually the longest)."]
      ], list: "price" },
    { slug: "everai-charge", name: "EverAI charge",
      title: "EverAI Charge on Your Bank Statement: What It Is (Candy AI) | NSFW AI Shorts",
      desc: "Seeing \"EverAI\" on your card statement? It is Candy AI, the site that publishes Candy Shorts. What the charge is and how to stop it.",
      h1: "What is the EverAI charge on my statement?",
      body: () => [
        ["It is Candy AI", "Candy AI, the site that publishes Candy Shorts, is run by EverAI Limited, a company registered in Malta. Its subscriptions and token purchases appear on card statements as \"EverAI\" (or \"Everai\"), not as Candy."],
        ["Why that name", "It is the company's name rather than the product's. It keeps the statement discreet, which also means it is easy to forget where it comes from."],
        ["How to stop it", "Sign in on candy.ai, open your profile settings and cancel the subscription. Access usually stays active until the end of the period you paid for, and no new payment is taken after that."],
        ["If you don't recognise it", "If nobody in your household signed up, contact your bank about the payment."]
      ] },
    { slug: "is-candy-shorts-safe", name: "Safe or scam?",
      title: "Is Candy Shorts Safe? Official Site, Fake Apps and Leaks | NSFW AI Shorts",
      desc: "Is Candy Shorts legit? Who runs it, where the only official episodes are, fake \"Candy AI\" apps, leaks and re-uploads, and discreet billing.",
      h1: "Is Candy Shorts safe?",
      body: () => [
        ["Who runs it", "Candy Shorts are published by Candy AI, which is run by EverAI Limited, a company registered in Malta that names itself in Candy's terms of service."],
        ["The only official sources", "Episodes are published on candy.ai (and on candyshorts.com, Candy's own Shorts site). There is no official app to download from the App Store or Google Play."],
        ["Fake apps", "Several store apps use the Candy name but come from other developers. Avoid them: they are not Candy and do not have its series."],
        ["Leaks and re-uploads", "Episodes found on other video sites are unofficial copies. They are often cut, low quality or bait for malware and subscriptions you did not ask for."],
        ["Billing", "Payments appear as \"EverAI\" on your statement. You can cancel from your Candy account settings."]
      ] },
    { slug: "candy-shorts-app", name: "App & phone",
      title: "Is There a Candy Shorts App? How to Watch on Your Phone | NSFW AI Shorts",
      desc: "Candy Shorts have no app in the App Store or Google Play. How to watch them on your phone in the browser, and why the videos are vertical.",
      h1: "Is there a Candy Shorts app?",
      body: () => [
        ["No store app", "Candy has no native app on the App Store or Google Play. Candy Shorts play in the browser, on the phone as on a computer."],
        ["Watching on a phone", "Open candy.ai in Safari or Chrome and go to Candy Shorts. You can add the site to your home screen from the browser's share menu so it opens like an app."],
        ["Made for phones", "Episodes are vertical videos of about a minute each, the format of social media stories, with subtitles in seven languages."],
        ["Beware of look-alikes", "Apps with \"Candy\" in their name on the stores are made by other developers."]
      ] },
    { slug: "how-explicit-are-candy-shorts", name: "How explicit?",
      title: "How Explicit Are Candy Shorts? What to Expect | NSFW AI Shorts",
      desc: "What Candy Shorts contain: adult, AI-generated fiction for over-18s only, the themes, and how to judge a series for free before paying.",
      h1: "How explicit are Candy Shorts?",
      body: c => [
        ["Adults only", "Candy Shorts are adult fiction generated with AI and reserved for over-18s. Every character is fictional and an adult; the Candy Creators are AI twins of real performers, made with their agreement."],
        ["What the stories are about", `The catalogue is built on adult themes: MILFs, stepfamily by marriage, cheating, couples who swap, bosses, fantasy. Each of our ${c.themes} theme pages lists the series that belong to it.`],
        ["Judge it for free", "Episode 1 of every series is free and plays without an account, and episode 2 usually only asks for a free account. Watching them is the honest way to see how far a series goes before spending tokens."],
        ["Our descriptions", "We describe the premise and the cast, not the scenes of paid episodes."]
      ] }
  ]
};
/* extra series-page sections (all series), English */
Object.assign(module.exports, {
  traits: { Blonde: "blonde", Brunette: "brunette", Redhead: "redhead", Slim: "slim", Petite: "petite", Curvy: "curvy", Chubby: "curvy", Athletic: "athletic", Muscle: "muscular", Fit: "athletic", Latina: "Latina", Asian: "Asian", European: "European", British: "British", Japanese: "Japanese", Korean: "Korean", Playful: "playful", Flirty: "flirty", Brat: "bratty", Dominant: "dominant", Sweet: "sweet", Shy: "shy", Seductress: "seductive", Jealous: "jealous", Goth: "goth", Mature: "mature", Cougar: "confident" },
  s2: {
    howTitle: S => `How to watch ${S.title}`,
    how: S => [
      `Open the series on Candy AI with the button on this page; episode 1 starts right away, with no account and no payment.`,
      S.free >= 2 ? `For episode 2, create a free Candy account: an email address is enough, and the episode is still free.` : `Episode 2 is the first paid episode of this series, so decide after episode 1.`,
      S.paid ? `From episode ${S.free + 1}, you need Candy Premium. Each episode costs ${S.paid} tokens; Premium includes ${S.tpm} tokens a month, and the ${S.n - S.free} paid episodes add up to ${S.total} tokens.` : `There is no paid episode: the whole series is free once you have an account.`
    ],
    costTitle: "Episode by episode",
    running: t => `total so far: ${t} tokens`,
    castTitle: "About the cast",
    castLine: (p, info) => `${p.name}${p.creator ? " is a Candy Creator, the AI twin of a real performer made with her approval" : " is a Candy character"}${p.age ? `, ${p.age} years old` : ""}${info.traits.length ? `, described by Candy as ${info.traits.join(", ")}` : ""}. ${info.others.length ? `Besides this series, she plays in ${info.k} other ${info.k > 1 ? "series" : "series"}, including ${info.others.join(", ")}.` : `This is her only series so far.`} You can also chat with her directly on Candy.`,
    noCast: S => `Candy does not link a chat profile to the cast of ${S.title}, so the characters only exist inside the series. The synopsis is the best guide to who they are.`,
    placeTitle: "Where it sits in the catalogue",
    place: S => {
      const out = [];
      if (S.catInfo.length) out.push(`${S.title} belongs to ${S.catInfo.map(c => `the ${c.link} theme (${c.n} series)`).join(" and ")}.`);
      if (S.collInfo.length) out.push(`We also list it in ${S.collInfo.map(c => `${c.link}`).join(", ")}${S.collInfo.length > 1 ? ", our collections built around the setting of each story" : ", one of our collections built around the setting of each story"}.`);
      if (S.siblings.length) out.push(`Series that share its theme include ${S.siblings.join(", ")}.`);
      out.push(S.n > 5 ? `With ${S.n} episodes it is longer than most series, which usually stop at five.` : `Like most series in the catalogue, it tells its story in ${S.n} episodes.`);
      return out;
    },
    faq: S => [
      [`How long is ${S.title}?`, `${S.n} episodes of about a minute each, so roughly ${S.n} minutes in total.`],
      [`How much does it cost to finish ${S.title}?`, S.total ? `${S.total} tokens for the ${S.n - S.free} paid episodes (${S.paid} tokens each), on top of the ${S.free} free ones. Premium includes ${S.tpm} tokens a month.` : `Nothing: every episode is free with a Candy account.`],
      [`Can I watch ${S.title} on my phone?`, `Yes. Candy Shorts are vertical videos that play in the phone's browser on candy.ai; there is no app to install.`],
      [`Does ${S.title} have subtitles?`, `Candy Shorts episodes come with subtitles in English, French, German, Spanish, Italian, Portuguese and Japanese.`]
    ]
  }
});
