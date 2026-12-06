/* All wording of nsfw-ai-shorts.com (English). Functions get a facts object S (see build.js → facts()). */
const plural = (n, one, many) => n === 1 ? one : many;

module.exports = {
  lang: "en", locale: "en-GB", prefix: "", langName: "English",
  ui: { skip: "Skip to content", allSeries: "All series", stars: "Stars", themes: "Themes", popularStars: "Popular stars", guide: "Guide",
    guideLink: "How Candy Shorts work", newLink: "New series", aboutLink: "About", privacyLink: "Privacy", termsLink: "Terms",
    allThemes: "All themes", noMatch: "No series match these filters.", seriesWord: ["series", "series"], episode: n => `Episode ${n}`,
    with: "with", poster: "poster", otherThemes: "Other themes", faq: "FAQ", fullGuide: "Full guide: free episodes, tokens and Premium →",
    factSeries: "Series", factEps: "Episodes", factFree: "Free episodes", untranslated: "Synopsis available in English only.", lang: "Language", preview: "Preview", more: "more" },
  tagline: "The independent guide to Candy Shorts",
  nav: [["/", "All series"], ["/new/", "New"], ["/stars/", "Stars"], ["/how-candy-shorts-work/", "How it works"]],
  scopes: [["all", "All"], ["creators", "Candy Creators"], ["candy", "Candy characters"], ["other", "Others"]],
  newChip: "New",
  watch: "Watch on Candy",
  watchFree: "Watch episode 1 free",
  chatWith: n => `Chat with ${n}`,
  eps: n => `${n} ${plural(n, "episode", "episodes")}`,
  freeShort: f => f ? `${f} free` : "paid",
  newBadge: "New",
  ageGate: { title: "Adults only", text: "This guide covers adult, AI-generated series. Confirm you are 18 or older to continue.", yes: "I am 18 or older", no: "Leave" },
  footer: {
    note: "NSFW AI Shorts is an independent guide. It is not run by, endorsed by or affiliated with Candy AI or EverAI. Series, names and posters belong to their owners. Every character is fictional, adult and AI-generated.",
    aff: "Some links are affiliate links: if you subscribe on Candy after clicking, we may earn a commission at no extra cost to you."
  },

  home: {
    title: c => `Candy Shorts Guide: All ${c.n} Series, Cast & Free Episodes | NSFW AI Shorts`,
    desc: c => `Every Candy Shorts series in one place: ${c.n} series and ${c.eps} episodes, who stars in each, which episodes are free and what the rest cost in tokens.`,
    h1: "Every Candy Shorts series, with its cast and its price",
    lead: c => `${c.n} series and ${c.eps} episodes, sorted by theme. Pick a poster to see who plays in it, how many episodes are free and how many tokens the rest cost.`,
    count: n => `${n} series`,
    starsTitle: "Stars with the most series",
    starsMore: "All stars",
    guideTitle: "How Candy Shorts work",
    guide: c => [
      `Candy Shorts are short, AI-generated video series published on Candy AI. Each series tells one story in a handful of episodes, usually five, about a minute each.`,
      `Episode 1 plays without an account. Episode 2 usually asks for a free Candy account. From episode 3 on, episodes are for Premium members and cost tokens: ${c.costs} tokens per episode depending on the series. Premium includes ${c.tpm} tokens a month.`,
      `Many series star girls you can also chat with on Candy, including the AI twins of real performers (the Candy Creators). Their pages here list all the series they appear in.`
    ],
    faq: c => [
      ["Are Candy Shorts free?", `Partly. ${c.allFree} of the ${c.n} series are entirely free; in the others the first one or two episodes are free and the following ones cost tokens.`],
      ["How many Candy Shorts are there?", `${c.n} series and ${c.eps} episodes as of ${c.checked}. New series appear almost every week; they carry a "New" badge here.`],
      ["Is this the official Candy Shorts site?", "No. This is an independent guide. To watch the episodes you go to Candy AI, which publishes them."]
    ]
  },

  /* category pages: Candy's theme labels → our own intro (written for this site) */
  cats: {
    MILF: { name: "MILF", slug: "milf", h1: "MILF series", intro: "Older, confident women who know exactly what they want: mothers of friends and girlfriends, bosses, neighbours and therapists. The biggest theme in the catalogue." },
    Wife: { name: "Wife", slug: "wife", h1: "Wife series", intro: "Married women, open marriages and husbands who look the other way, or don't. Many of these stories play out on trips, at parties or next door." },
    Stepsister: { name: "Stepsister", slug: "stepsister", h1: "Stepsister series", intro: "Step-siblings thrown together by a remarriage, a holiday or a shared flat. Every character in these series is an adult." },
    Stepmom: { name: "Stepmom", slug: "stepmom", h1: "Stepmom series", intro: "Young stepmothers, new wives of fathers and stepmoms left alone for the weekend. Adult characters only, all fictional." },
    Taboo: { name: "Taboo", slug: "taboo", h1: "Taboo series", intro: "Stories built on a line that should not be crossed: family by marriage, partners' relatives, people in charge. Fiction between adults." },
    Nympho: { name: "Nympho", slug: "nympho", h1: "Nympho series", intro: "Insatiable characters who set the pace from the first episode: bachelorette parties, holidays and roommates with one thing on their mind." },
    Cuckold: { name: "Cuckold", slug: "cuckold", h1: "Cuckold series", intro: "Partners who watch, share or get caught: hotel bars, bosses with rules and neighbours who stopped closing the blinds." },
    Teacher: { name: "Teacher", slug: "teacher", h1: "Teacher & coach series", intro: "Instructors, coaches, professors and therapists who give private lessons. Every student in these series is an adult." },
    Fantasy: { name: "Fantasy", slug: "fantasy", h1: "Fantasy series", intro: "Dragon queens, witches, gods and royal courts: the series that leave the real world behind." },
    Maid: { name: "Maid", slug: "maid", h1: "Maid series", intro: "Maids, chambermaids and room service: the staff who come with the house, the hotel or the castle." }
  },
  cat: {
    title: (c, n) => `${c.h1} on Candy Shorts: ${n} Series | NSFW AI Shorts`,
    desc: (c, n, ex) => `${n} Candy Shorts ${c.h1.toLowerCase()}, including ${ex}. Cast, free episodes and token price for each.`,
    lead: (n, f) => `${n} series in this theme, ${f} of them free to start.`,
    starsTitle: "Who plays in these series"
  },

  newPage: {
    title: n => `New Candy Shorts: ${n} Recent Series | NSFW AI Shorts`,
    desc: n => `The ${n} latest Candy Shorts series and series with new episodes, with their cast and free episodes.`,
    h1: "New Candy Shorts",
    lead: (n, d) => `${n} series that are new or got new episodes recently. List checked on ${d}.`
  },

  stars: {
    title: n => `Candy Shorts Stars: ${n} Actresses and Their Series | NSFW AI Shorts`,
    desc: n => `The ${n} girls who star in Candy Shorts, from Candy Creators to Candy characters, with every series each one appears in.`,
    h1: "Candy Shorts stars",
    lead: n => `${n} girls appear in at least one series. The ones with a ★ are Candy Creators, AI twins of real performers.`,
    creatorsTitle: "Candy Creators",
    othersTitle: "Candy characters"
  },

  star: {
    title: (p, n) => `${p.name} on Candy Shorts: ${n} ${plural(n, "Series", "Series")} | NSFW AI Shorts`,
    desc: (p, n, ex) => `Every Candy Shorts series with ${p.name}: ${ex}. Free episodes, token prices and where to chat with her.`,
    h1: p => `${p.name}'s Candy Shorts`,
    lead: (p, n) => `${p.name} stars in ${n} ${plural(n, "series", "series")}${p.creator ? ". She is a Candy Creator: the AI twin of a real performer, made with her approval" : ""}.`,
    facts: "Profile",
    age: "Age", type: "Type", creator: "Candy Creator", character: "Candy character",
    bioTitle: p => `About ${p.short}, in Candy's words`,
    seriesTitle: p => `Series with ${p.short}`,
    goneTitle: p => `${p.name} series removed from Candy`,
    goneIntro: (p, n) => `Candy has taken ${n === 1 ? "this series" : "these series"} with ${p.short} off Candy Shorts: ${n === 1 ? "it can" : "they can"} no longer be watched. Here is the closest series still available for each one.`,
    goneTo: a => `closest series still online: ${a}`
  },

  series: {
    title: S => `${S.castLead ? S.castLead + ": " : ""}${S.title} (Candy Shorts): ${S.n} Episodes, ${S.free ? S.free + " Free" : "Cast & Price"}`,
    desc: S => `${S.title}: a ${S.n}-episode Candy Shorts series${S.cast.length ? " starring " + S.castList : ""}. ${S.free === S.n ? "All episodes are free" : S.free + " free, then " + S.paid + " tokens per episode"}. Cast, episode list and where to watch.`,
    kicker: S => `Candy Shorts · ${S.n} episodes${S.isNew ? " · New" : ""}`,
    factEps: "Episodes", factFree: "Free", factPaid: "Paid episode", factTotal: "Whole series", tokens: "tokens",
    synTitle: "Synopsis", synNote: "Official synopsis from Candy.",
    takeTitle: "Our guide to this series",
    epTitle: "Episodes",
    epFree: n => n === 1 ? "Free, no account" : "Free with a Candy account",
    epPaid: c => `${c} tokens · Premium`,
    castTitle: S => plural(S.cast.length, "The star", "The cast"),
    castMore: (p, k) => k ? `also in ${k} other ${plural(k, "series", "series")}` : "her first series",
    relatedTitle: "If you liked this one",
    faqTitle: "Questions",
    take: S => {
      const out = [];
      const lead = S.cast.length ? S.castLinks : "";
      out.push([
        `${S.title} tells its story in ${S.n} short episodes${lead ? ", with " + lead + " in the lead" : ""}.`,
        `${lead ? lead + (S.cast.length > 1 ? " share" : " carries") + " the " + S.n + " episodes of " + S.title : S.title + " runs over " + S.n + " episodes"}${S.catLinks ? ", a series from our " + S.catLinks + " " + plural(S.cats.length, "theme", "themes") : ""}.`,
        `In ${S.n} episodes of about a minute each, ${S.title} ${lead ? "puts " + lead + " at the centre of the story" : "plays out its whole story"}.`
      ][S.v(3)]);
      if (S.free === S.n) out.push(`Every episode is free, so it costs nothing to watch it to the end.`);
      else out.push(`${S.free === 1 ? "Only the first episode is" : "The first " + S.free + " episodes are"} free. The ${S.n - S.free} that follow cost ${S.paid} tokens each, ${S.total} tokens for the whole series: ${S.total <= S.tpm ? "that fits in the " + S.tpm + " tokens a month of Premium includes." : "more than the " + S.tpm + " tokens included in one month of Premium."}`);
      if (S.cast.length) {
        const others = S.castInfo.filter(c => c.k > 0);
        if (others.length) out.push(others.map(c => `${c.link} also appears in ${c.k} other ${plural(c.k, "series", "series")}`).join("; ") + ".");
        else out.push(`${S.cast.length > 1 ? "None of the cast appears" : S.castShort + " does not appear"} in another series yet.`);
        if (S.creators.length) out.push(`${S.creators.join(" and ")} ${S.creators.length > 1 ? "are Candy Creators, AI twins of real performers" : "is a Candy Creator, the AI twin of a real performer"}.`);
      } else out.push(`Candy has not linked a chat profile to the cast of this series.`);
      if (S.catRank) out.push(`It is one of ${S.catRank.n} series in the ${S.catRank.link} theme.`);
      out.push(S.free === S.n ? [`Short enough to watch in one go.`, `A good one to try Candy Shorts without spending anything.`][S.v(2)] : S.free >= 2 ? [`Start with episodes 1 and 2: both are free and enough to know if the story is for you.`, `Episodes 1 and 2 cost nothing, so you can see where the story goes before spending tokens.`][S.v(2)] : `Episode 1 is free and plays without an account: watch it before deciding on the rest.`);
      return out;
    },
    faq: S => [
      [`Is ${S.title} free?`, S.free === S.n ? `Yes, all ${S.n} episodes are free on Candy.` : `The first ${S.free === 1 ? "episode is" : S.free + " episodes are"} free. Episodes ${S.free + 1} to ${S.n} cost ${S.paid} tokens each with Candy Premium.`],
      [`Who stars in ${S.title}?`, S.cast.length ? `${S.castList}.` : `Candy does not name the cast of this series.`],
      [`Where can I watch ${S.title}?`, `On Candy AI, in its Candy Shorts section. The series is fictional and made with AI, for adults only.`]
    ]
  },

  guidePage: {
    title: "How Candy Shorts Work: Free Episodes, Tokens & Premium | NSFW AI Shorts",
    desc: "What Candy Shorts are, which episodes are free, what tokens and Premium cost, and how to find a series by theme or by actress.",
    h1: "How Candy Shorts work",
    body: c => [
      ["What Candy Shorts are", `Candy Shorts are short video series generated with AI and published by Candy AI. There are ${c.n} series right now, ${c.eps} episodes in total. A series usually has five episodes of about a minute each; the longest has ${c.maxEps}.`],
      ["Which episodes are free", `Episode 1 of every series plays without creating an account. Episode 2 usually needs a free Candy account. ${c.allFree} series are free from start to finish.`],
      ["Tokens and Premium", `The other episodes are for Candy Premium members and cost tokens: ${c.costs} tokens per episode, depending on the series. Premium includes ${c.tpm} tokens every month. On ${c.checked}, Premium cost ${c.cur}${c.yearly} a month on the yearly plan, or ${c.cur}${c.monthly} month to month (Candy's own prices, which change with its promotions).`],
      ["Subtitles", "Episodes come with subtitles in English, French, German, Spanish, Italian, Portuguese and Japanese."],
      ["Finding a series", "On this guide, filter by theme (MILF, stepsister, wife, fantasy…), by type of cast (Candy Creators, Candy characters, others) or open a star's page to see every series she plays in."],
      ["Chatting with the cast", "Most series star girls who also have a chat profile on Candy. Their page here links to it, so you can keep talking with them after the last episode."]
    ]
  },

  about: {
    title: "About NSFW AI Shorts",
    desc: "Who runs NSFW AI Shorts, where the data comes from and how this independent Candy Shorts guide makes money.",
    h1: "About this guide",
    body: c => [
      ["What this is", "NSFW AI Shorts is an independent, fan-made guide to the Candy Shorts catalogue. We are not Candy AI, EverAI or anyone working for them."],
      ["Where the data comes from", `Series, episodes, token prices and cast are read from Candy's public pages and checked by hand. Last check: ${c.checked}. Synopses marked "Official synopsis" are Candy's own text; everything else on the pages is written for this guide.`],
      ["How we make money", "Links to Candy are affiliate links. If you subscribe after clicking one, Candy may pay us a commission. It does not change the price you pay or what we write."],
      ["Adults only", "Every character in these series is fictional, adult and generated by AI. Series whose official description points to a minor are left out of this guide."]
    ]
  },

  legal: {
    privacy: { title: "Privacy", body: [
      "This site does not use accounts, forms, advertising cookies or trackers.",
      "We use Cloudflare Web Analytics, which counts visits without cookies and without identifying you.",
      "Your answer to the age question is stored in your own browser (local storage) so you are not asked on every page. Clearing your browser data removes it.",
      "When you follow a link to Candy AI, Candy's own privacy policy applies there."
    ] },
    terms: { title: "Terms of use", body: [
      "This guide is provided as is, for adults only. Information about series, episodes and prices comes from Candy's public pages and can change at any time; check on Candy before paying.",
      "Candy Shorts, series titles, posters and character names belong to their owners and are shown here to identify the series we write about.",
      "Rights holders can ask us to correct or remove content."
    ] }
  },

  notFound: { title: "Page not found", text: "This page does not exist, or the series was removed from Candy.", back: "See all series" }
};
