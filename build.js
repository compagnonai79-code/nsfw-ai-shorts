/* nsfw-ai-shorts.com — static site generator (EN at the root, /fr/, /de/).  node build.js  → public/ */
const fs = require("fs"), path = require("path");
const C = require("./site.config.js");
const LANGS = ["en", "fr", "de"];
const TX = Object.fromEntries(LANGS.map(l => [l, Object.assign(require(`./src/texts/${l}.js`), require(`./src/texts/${l}-more.js`))]));
const { checked, series: RAW, removed: GONE = [] } = require("./data/shorts.json"); /* GONE: series removed by Candy → closest live series */
const TR = fs.existsSync(path.join(__dirname, "data/tr.json")) ? require("./data/tr.json") : {}; /* official FR/DE titles + synopses (candyshorts.com), by Candy slug */
const TR_ALIAS = require("./tools/tr-alias.json"); /* old series: candy.ai slug → candyshorts.com slug (same poster number) */
const CAST = Object.fromEntries(require("./data/cast.json").map(p => [p.id, p]));
/* episode 1 video of each series (public on candy.ai, played from Candy's CDN as a short muted preview) */
const VID = fs.existsSync(path.join(__dirname, "data/videos.json")) ? require("./data/videos.json") : {};
/* episode stills (Candy CDN keys), by Candy slug */
const EPS = fs.existsSync(path.join(__dirname, "data/episodes.json")) ? require("./data/episodes.json") : {};
/* hand-written series guides (src/guides/<lang>.js), by Candy slug */
const GUIDES = Object.fromEntries(LANGS.map(l => [l, fs.existsSync(path.join(__dirname, `src/guides/${l}.js`)) ? require(`./src/guides/${l}.js`) : {}]));
/* batches: src/guides/batch-*.js export { slug: { en: [[h, [p…]]…], fr: …, de: … } } */
for (const f of fs.existsSync(path.join(__dirname, "src/guides")) ? fs.readdirSync(path.join(__dirname, "src/guides")).filter(f => /^batch-\d+\.js$/.test(f)).sort() : [])
  for (const [slug, g] of Object.entries(require(`./src/guides/${f}`))) for (const l of LANGS) if (g[l]) GUIDES[l][slug] = g[l];
/* extra.js: { slug: { lang: "paragraph" } } appended to the last section of a guide */
if (fs.existsSync(path.join(__dirname, "src/guides/extra.js")))
  for (const [slug, g] of Object.entries(require("./src/guides/extra.js"))) for (const l of LANGS) if (g[l] && GUIDES[l][slug]) {
    const secs = GUIDES[l][slug].map(([h, t]) => [h, [].concat(t)]); secs[secs.length - 1][1].push(g[l]); GUIDES[l][slug] = secs;
  }
const OUT = path.join(__dirname, "public");
const PARAMS = `via=${C.affiliate.via}&fp_sid=${C.affiliate.subid}`;

/* ---------- helpers ---------- */
const esc = s => String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const hash = s => { let h = 2166136261; for (const ch of String(s)) { h ^= ch.charCodeAt(0); h = Math.imul(h, 16777619); } return h >>> 0; };
const key = u => String(u || "").replace(/^https:\/\/cdn\.candy\.ai\/(cdn-cgi\/image\/[^/]+\/)?/, "");
const cdn = (u, w) => `https://cdn.candy.ai/cdn-cgi/image/width=${w},format=auto,quality=75/${key(u)}`;
const sum = a => a.reduce((x, y) => x + y, 0);
const write = (rel, html) => { const f = path.join(OUT, rel); fs.mkdirSync(path.dirname(f), { recursive: true }); fs.writeFileSync(f, html); };
fs.rmSync(OUT, { recursive: true, force: true });

/* ---------- data (language-independent) ---------- */
const S = RAW.map(s => {
  const free = s.costs.findIndex(c => c > 0) === -1 ? s.costs.length : s.costs.findIndex(c => c > 0);
  const cast = s.cast.filter(id => CAST[id]);
  const scope = cast.some(id => CAST[id].creator) ? "creators" : cast.length ? "candy" : "other";
  return { ...s, cast, n: s.costs.length, free, paid: Math.max(0, ...s.costs), total: sum(s.costs), scope, path: `/series/${s.slug}/` };
}).filter(s => s.n > 0);
const STARS = Object.values(CAST).map(p => ({ ...p, series: S.filter(s => s.cast.includes(p.id)), path: `/star/${p.id}/` }))
  .filter(p => p.series.length).sort((a, b) => b.series.length - a.series.length || a.name.localeCompare(b.name));
const STAR = Object.fromEntries(STARS.map(p => [p.id, p]));
const catSeries = k => S.filter(s => s.cats.includes(k));
const CATKEYS = Object.keys(TX.en.cats).filter(k => catSeries(k).length).sort((a, b) => catSeries(b).length - catSeries(a).length);
const catPath = k => `/category/${TX.en.cats[k].slug}/`;
const COSTS = [...new Set(S.flatMap(s => s.costs).filter(c => c > 0))].sort((a, b) => a - b);
const ORDER = (a, b) => (b.isNew - a.isNew) || (b.rank - a.rank) || 0;
const NEWEST = S.slice().sort(ORDER);
/* collections: matched on the English title + synopsis (language-independent) */
const COLL_RULES = {
  workplace: /\b(boss|office|cowork|colleague|shift|ceo|hr\b|performance review|director|billionaire|chief|captain|secretary|intern|job)/,
  getaways: /\b(vacation|holiday|trip|cabin|lodge|cabana|hotel|resort|spa\b|beach|lake|camp|campground|yacht|paris|euro|spring break|cruise|getaway|island|ski|airbnb|rental|staycation)/,
  inlaws: /(mother-in-law|in-law|wife's sister|wife's stepsister|wife's little|fianc[ée]e's (mom|mother|stepmom|sister|best)|girlfriend's (mom|mother|sister|little sister|big sister|stepmom|stepsister|twin|step-sister)|brother's wife|son's fianc|dad's bride|father's wife|father's new)/,
  neighbors: /\b(neighbou?rs?|roommates?|tenant|next door|flatmate|blinds)/,
  weddings: /\b(wedding|bride|bachelor|bachelorette|maid of honou?r|honeymoon|groom|engagement|vows)/,
  fitness: /\b(trainer|pilates|yoga|gym|coach|lifeguard|golf|holes|dance|fitness|cheerleader|workout)/,
  therapy: /\b(therapist|therapy|nurse|doctor|massage|spa\b|treatment)/,
  festive: /\b(christmas|thanksgiving|halloween|trick-or-treat|new year|birthday|slumber party|dinner party)/
};
const COLL = Object.fromEntries(Object.entries(COLL_RULES).map(([k, re]) => [k, S.filter(s => re.test((s.title + " " + s.desc).toLowerCase().replace(/[’‘]/g, "'")))]).filter(([k, l]) => l.length >= 6));
const COLLKEYS = Object.keys(COLL);
const collOf = s => COLLKEYS.filter(k => COLL[k].includes(s));
const mode = a => { const m = {}; a.forEach(x => m[x] = (m[x] || 0) + 1); return +Object.entries(m).sort((x, y) => y[1] - x[1])[0][0]; };
const TOTALS = S.filter(s => s.total).map(s => s.total);
const PRICE = { commonCost: mode(S.filter(s => s.paid).map(s => s.paid)), minTotal: Math.min(...TOTALS), maxTotal: Math.max(...TOTALS), commonTotal: mode(TOTALS) };
const TOP10 = S.filter(s => s.rank > 0).sort((a, b) => b.rank - a.rank).slice(0, 10);
/* footer: real-name creators first (most series first), then the most-cast Candy characters */
const FOOT_STARS = [...STARS.filter(p => p.creator).sort((a, b) => b.series.length - a.series.length || a.name.localeCompare(b.name)),
  ...STARS.filter(p => !p.creator && p.series.length).sort((a, b) => b.series.length - a.series.length).slice(0, 4)];
const START = { popular: S.filter(s => s.rank > 0 && s.free >= 2).sort((a, b) => b.rank - a.rank).slice(0, 6), free: S.filter(s => s.free === s.n).sort(ORDER).slice(0, 6) };
const LONGEST = S.filter(s => s.n > 5).sort((a, b) => b.n - a.n || b.total - a.total);
const NAV_ORDER = NEWEST.map(s => s.slug);
const BYSLUG = Object.fromEntries(S.map(s => [s.slug, s]));

/* ---------- assets ---------- */
const CSS = fs.readFileSync(path.join(__dirname, "src/style.css"), "utf8");
const JS = fs.readFileSync(path.join(__dirname, "src/app.js"), "utf8");
const VER = hash(CSS + JS).toString(36);
const LOGO = `<svg class="logo-i" viewBox="0 0 32 32" aria-hidden="true"><rect width="32" height="32" rx="9" fill="#7c3aed"/><path d="M12 9.5v13l11-6.5z" fill="#fff"/></svg>`;
const ext = `rel="sponsored nofollow noopener" target="_blank"`;
const go = s => `/go/s/${s.slug}`;
const goStar = p => `/go/c/${p.id}`;
const sitemap = [];

for (const lang of LANGS) {
  const T = TX[lang], U = T.ui;
  const L = p => (T.prefix + p) || "/";
  const tr = s => (TR[lang] && (TR[lang][s.candy] || TR[lang][TR_ALIAS[s.candy]])) || null;
  const title = s => lang === "en" ? s.title : ((tr(s) && tr(s).t) || s.title);
  const desc = s => lang === "en" ? s.desc : ((tr(s) && tr(s).d) || s.desc);
  const translated = s => lang === "en" || !!(tr(s) && tr(s).t && tr(s).d);
  const catName = k => T.cats[k].name;
  const AND = { en: " and ", fr: " et ", de: " und " }[lang], OR = { en: " or ", fr: " ou ", de: " oder " }[lang];
  const listJoin = a => a.length <= 1 ? (a[0] || "") : a.slice(0, -1).join(", ") + AND + a[a.length - 1];
  const fmtDate = d => new Date(d + "T12:00:00Z").toLocaleDateString(T.locale, { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
  const price = v => lang === "en" ? v : v.replace(".", ",");
  const G = { n: S.length, eps: sum(S.map(s => s.n)), checked: fmtDate(checked), tpm: C.premium.tokensPerMonth,
    costs: COSTS.length > 1 ? COSTS.slice(0, -1).join(", ") + OR + COSTS[COSTS.length - 1] : String(COSTS[0] || ""),
    allFree: S.filter(s => s.free === s.n).length, maxEps: Math.max(...S.map(s => s.n)),
    cur: C.premium.currency, yearly: price(C.premium.yearly), monthly: price(C.premium.monthly), ...PRICE, themes: CATKEYS.length, checkedPremium: fmtDate(C.premium.checked) };
  const M = T.more;

  /* ----- layout ----- */
  const alt = p => LANGS.map(l => `<link rel="alternate" hreflang="${l}" href="${C.domain}${(TX[l].prefix + p) || "/"}">`).join("") + `<link rel="alternate" hreflang="x-default" href="${C.domain}${p}">`;
  const page = o => `<!doctype html>
<html lang="${lang}">
<head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(o.title)}</title>
<meta name="description" content="${esc(o.desc)}">
<link rel="canonical" href="${C.domain}${L(o.path)}">
${o.noindex ? '<meta name="robots" content="noindex,follow">' : alt(o.path)}
<meta name="rating" content="adult">
<meta property="og:type" content="${o.ogType || "website"}"><meta property="og:site_name" content="${esc(C.name)}"><meta property="og:locale" content="${T.locale.replace("-", "_")}">
<meta property="og:title" content="${esc(o.ogTitle || o.title)}"><meta property="og:description" content="${esc(o.desc)}">
<meta property="og:url" content="${C.domain}${L(o.path)}">${o.img ? `<meta property="og:image" content="${esc(o.img)}">` : ""}
<meta name="theme-color" content="#0b0a10">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
${o.preload ? `<link rel="preload" as="image" href="${esc(o.preload)}" fetchpriority="high">\n` : ""}<link rel="stylesheet" href="/style.css?v=${VER}">
${(o.ld || []).map(j => `<script type="application/ld+json">${JSON.stringify(j).replace(/</g, "\\u003c")}</script>`).join("\n")}
</head>
<body class="${o.cls || ""}">
<a class="skip" href="#main">${U.skip}</a>
<header class="top"><div class="wrap top-in">
<a class="logo" href="${L("/")}">${LOGO}<span>NSFW AI <b>Shorts</b></span></a>
<nav class="nav">${T.nav.slice(0, 2).concat([["/top-10/", M.navTop]], T.nav.slice(2)).map(([h, l]) => `<a href="${L(h)}"${o.nav === h ? ' aria-current="page"' : ""}>${l}</a>`).join("")}</nav>
<nav class="langs" aria-label="${U.lang}">${LANGS.map(l => l === lang ? `<span aria-current="true">${l.toUpperCase()}</span>` : `<a href="${(TX[l].prefix + (o.path === "/404" ? "/" : o.path)) || "/"}" hreflang="${l}" lang="${l}">${l.toUpperCase()}</a>`).join("")}</nav>
</div></header>
<main id="main">
${o.crumbs ? `<nav class="crumbs wrap" aria-label="Breadcrumb">${o.crumbs.map(([h, l], i) => i < o.crumbs.length - 1 ? `<a href="${L(h)}">${esc(l)}</a><span>›</span>` : `<span aria-current="page">${esc(l)}</span>`).join("")}</nav>` : ""}
${o.body}
</main>
<footer class="foot"><div class="wrap">
<div class="foot-cols">
<div><a class="logo" href="${L("/")}">${LOGO}<span>NSFW AI <b>Shorts</b></span></a><p class="small">${esc(T.tagline)}.</p><a class="btn foot-cta" href="/go/start" ${ext}>▶ ${M.footerCta}</a></div>
<div><h2>${U.themes}</h2>${CATKEYS.map(k => `<a href="${L(catPath(k))}">${esc(catName(k))}</a>`).join("")}</div>
<div><h2>${M.footerCollections}</h2>${COLLKEYS.map(k => `<a href="${L(`/collection/${k}/`)}">${esc(T.collections[k].name)}</a>`).join("")}<a href="${L("/where-to-start/")}">${T.lists.start.name}</a><a href="${L("/longest-series/")}">${T.lists.longest.name}</a></div>
<div><h2>${M.footerQuestions}</h2>${T.qpages.map(q => `<a href="${L(`/${q.slug}/`)}">${esc(q.name)}</a>`).join("")}</div>
<div><h2>${M.footerTop}</h2>${TOP10.map(s => `<a href="${L(s.path)}">${esc(title(s))}</a>`).join("")}<a href="${L("/top-10/")}">${T.lists.top.name} →</a></div>
<div><h2>${M.footerStars}</h2>${FOOT_STARS.map(p => `<a href="${L(p.path)}">${esc(p.name)}</a>`).join("")}<a href="${L("/stars/")}">${T.home.starsMore} →</a></div>
<div><h2>${U.guide}</h2><a href="${L("/how-candy-shorts-work/")}">${U.guideLink}</a><a href="${L("/new/")}">${U.newLink}</a><a href="${L("/about/")}">${U.aboutLink}</a><a href="${L("/privacy/")}">${U.privacyLink}</a><a href="${L("/terms/")}">${U.termsLink}</a></div>
</div>
<p class="small">${esc(T.footer.note)}</p><p class="small">${esc(T.footer.aff)}</p>
<p class="small">18+ · © ${checked.slice(0, 4)} ${esc(C.name)}</p>
</div></footer>
<div id="agegate" hidden><div class="agebox" role="dialog" aria-modal="true" aria-labelledby="ag-t"><p class="ag-18">18+</p><h2 id="ag-t">${T.ageGate.title}</h2><p>${T.ageGate.text}</p>
<button type="button" class="btn" data-age="yes">${T.ageGate.yes}</button><a class="btn ghost" href="https://www.google.com/">${T.ageGate.no}</a></div></div>
<script src="/app.js?v=${VER}" defer></script>
</body>
</html>`;

  /* ----- blocks ----- */
  const card = (s, i = 99) => `<a class="card" href="${L(s.path)}" data-scope="${s.scope}" data-cats="${s.cats.map(c => c.toLowerCase()).join(" ")}"${s.isNew ? " data-new" : ""}${VID[s.candy] ? ` data-v="${esc(VID[s.candy])}"` : ""}>
<span class="poster"><img src="${cdn(s.poster, C.cardW)}" alt="" width="210" height="300"${i < C.eager ? (i === 0 ? ' fetchpriority="high"' : "") : ' loading="lazy" decoding="async"'}>${s.isNew ? `<span class="badge">${T.newBadge}</span>` : ""}${VID[s.candy] ? `<span class="pv-dot" aria-hidden="true">▶</span>` : ""}</span>
<span class="c-t">${esc(title(s))}</span><span class="c-m">${T.eps(s.n)} · ${T.freeShort(s.free)}</span></a>`;
  const grid = (list, eager = 0) => `<div class="grid">${list.map((s, i) => card(s, i < eager ? i : 99)).join("")}</div>`;
  const face = p => `<a class="face" href="${L(p.path)}"><img src="${cdn(p.img, C.faceW)}" alt="" width="120" height="160" loading="lazy" decoding="async"><span>${esc(p.name)}${p.creator ? " ★" : ""}</span><small>${p.series.length} ${p.series.length === 1 ? U.seriesWord[0] : U.seriesWord[1]}</small></a>`;
  const faq = (list, h) => `<section class="faq"><h2>${h || U.faq}</h2>${list.filter(q => q[1]).map(([q, a]) => `<details><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join("")}</section>`;
  const faqLd = list => ({ "@context": "https://schema.org", "@type": "FAQPage", inLanguage: lang, mainEntity: list.filter(q => q[1]).map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) });
  const crumbLd = crumbs => ({ "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: crumbs.map(([h, l], i) => ({ "@type": "ListItem", position: i + 1, name: l, item: C.domain + L(h) })) });
  const add = (p, o) => {
    const file = p === "/404" ? (lang === "en" ? "404.html" : `${lang}/404.html`) : L(p).replace(/^\//, "") + "index.html";
    write(file, page(o));
    if (!o.noindex && p !== "/404") sitemap.push(L(p));
  };

  /* ----- home ----- */
  {
    const chips = [["new", T.newChip], ...CATKEYS.map(k => [k.toLowerCase(), catName(k)])];
    const qa = T.home.faq(G);
    const o = { path: "/", nav: "/", title: T.home.title(G), desc: T.home.desc(G), img: cdn(NEWEST[0].poster, C.heroW), preload: cdn(NEWEST[0].poster, C.cardW),
      ld: [{ "@context": "https://schema.org", "@type": "WebSite", name: C.name, url: C.domain + L("/"), inLanguage: lang, publisher: { "@type": "Organization", name: C.name, url: C.domain + "/", logo: C.domain + "/favicon.svg" } }, faqLd(qa)] };
    o.body = `<section class="wrap hero"><h1>${T.home.h1}</h1><p class="lead">${T.home.lead(G)}</p></section>
<section class="wrap sect top-home"><div class="sect-h"><h2>${T.lists.top.h1}</h2><a href="${L("/top-10/")}">${T.lists.top.name} →</a></div><ol class="ranked strip">${TOP10.map((s, i) => `<li><span class="rk">${i + 1}</span>${card(s, i < 4 ? i : 99)}</li>`).join("")}</ol></section>
<section class="wrap catalog" id="catalog">
<div class="tabs" role="tablist">${T.scopes.map(([k, l], i) => `<button type="button" role="tab" data-scope="${k}" aria-selected="${i === 0}">${l}</button>`).join("")}</div>
<div class="chips"><button type="button" class="chip" data-cat="" aria-pressed="true">${U.allThemes}</button>${chips.map(([k, l]) => `<button type="button" class="chip" data-cat="${k}" aria-pressed="false">${esc(l)}</button>`).join("")}</div>
<p class="count" aria-live="polite" data-count data-one="${U.seriesWord[0]}" data-many="${U.seriesWord[1]}">${T.home.count(NEWEST.length)}</p>
${grid(NEWEST, C.eager)}
<p class="empty" hidden>${U.noMatch}</p>
</section>
<section class="wrap sect"><div class="sect-h"><h2>${T.home.starsTitle}</h2><a href="${L("/stars/")}">${T.home.starsMore} →</a></div><div class="faces">${STARS.slice(0, 12).map(face).join("")}</div></section>
<section class="wrap sect"><h2>${M.collectionsTitle}</h2><div class="chips static">${COLLKEYS.map(k => `<a class="chip" href="${L(`/collection/${k}/`)}">${esc(T.collections[k].name)} <small>${COLL[k].length}</small></a>`).join("")}<a class="chip" href="${L("/where-to-start/")}">${T.lists.start.name}</a><a class="chip" href="${L("/longest-series/")}">${T.lists.longest.name}</a></div></section>
<section class="wrap sect"><h2>${M.questionsTitle}</h2><div class="chips static">${T.qpages.map(q => `<a class="chip" href="${L(`/${q.slug}/`)}">${esc(q.name)}</a>`).join("")}</div></section>
<section class="wrap sect prose"><h2>${T.home.guideTitle}</h2>${T.home.guide(G).map(t => `<p>${esc(t)}</p>`).join("")}<p><a href="${L("/how-candy-shorts-work/")}">${U.fullGuide}</a></p></section>
<div class="wrap">${faq(qa)}</div>`;
    add("/", o);
  }

  /* ----- series ----- */
  const related = s => S.filter(x => x !== s).map(x => ({ x, sc: x.cast.filter(c => s.cast.includes(c)).length * 3 + x.cats.filter(c => s.cats.includes(c)).length + (x.isNew ? 0.5 : 0) + (hash(s.slug + x.slug) % 100) / 1000 }))
    .sort((a, b) => b.sc - a.sc).slice(0, 10).map(r => r.x);
  const facts = s => {
    const castP = s.cast.map(id => STAR[id]).filter(Boolean);
    const names = castP.map(p => p.name), shortNames = castP.map(p => p.short);
    const t = title(s);
    const cats = s.cats.filter(c => T.cats[c]);
    const mainCat = cats.slice().sort((a, b) => catSeries(a).length - catSeries(b).length)[0];
    return { ...s, title: t, tpm: G.tpm, v: k => hash(s.slug) % k,
      castList: listJoin(names), castNew: listJoin(names.filter(n => !t.toLowerCase().includes(n.split(" ")[0].toLowerCase()))),
      castLead: (names.find(n => !t.toLowerCase().includes(n.split(" ")[0].toLowerCase())) || ""), castShort: listJoin(shortNames.length > 3 ? shortNames.slice(0, 2).concat([U.more]) : shortNames),
      castLinks: listJoin(castP.map(p => `<a href="${L(p.path)}">${esc(p.name)}</a>`)),
      castInfo: castP.map(p => ({ link: `<a href="${L(p.path)}">${esc(p.short)}</a>`, k: p.series.length - 1 })),
      creators: castP.filter(p => p.creator).map(p => p.name),
      cats, catLinks: listJoin(cats.map(c => `<a href="${L(catPath(c))}">${esc(catName(c))}</a>`)),
      catRank: mainCat ? { n: catSeries(mainCat).length, link: `<a href="${L(catPath(mainCat))}">${esc(catName(mainCat))}</a>` } : null,
      catInfo: cats.map(c => ({ n: catSeries(c).length, link: `<a href="${L(catPath(c))}">${esc(catName(c))}</a>` })),
      collInfo: collOf(s).map(k => ({ link: `<a href="${L(`/collection/${k}/`)}">${esc(T.collections[k].name)}</a>` })),
      siblings: (mainCat ? catSeries(mainCat).filter(x => x !== s).sort((a, b) => (hash(s.slug + a.slug) % 997) - (hash(s.slug + b.slug) % 997)).slice(0, 3) : []).map(x => `<a href="${L(x.path)}">${esc(title(x))}</a>`),
      castFull: castP.map(p => { const others = p.series.filter(x => x !== s); return { p, info: { k: others.length, others: others.slice(0, 3).map(x => `<a href="${L(x.path)}">${esc(title(x))}</a>`), traits: [...new Set(p.tags.map(t => T.traits[t]).filter(Boolean))].slice(0, 3) } }; }) };
  };
  for (const s of S) {
    const F = facts(s), X = T.series, ok = translated(s);
    const crumbs = [["/", U.allSeries], ...(F.cats[0] ? [[catPath(F.cats[0]), T.cats[F.cats[0]].h1]] : []), [s.path, F.title]];
    const castP = s.cast.map(id => STAR[id]).filter(Boolean);
    const qa = X.faq(F).concat(T.s2.faq(F));
    const o = { path: s.path, title: X.title(F), ogTitle: F.title, desc: X.desc(F), img: cdn(s.poster, C.heroW), preload: cdn(s.poster, C.heroW), ogType: "video.tv_show", crumbs, cls: "series", noindex: !ok,
      ld: [{ "@context": "https://schema.org", "@type": "TVSeries", name: F.title, description: desc(s), image: cdn(s.poster, C.heroW), numberOfEpisodes: s.n, isFamilyFriendly: false, inLanguage: lang,
        ...(castP.length ? { actor: castP.map(p => ({ "@type": "Person", name: p.name, url: C.domain + L(p.path) })) } : {}), genre: F.cats.map(catName), url: C.domain + L(s.path) }, { "@context": "https://schema.org", "@type": "WebPage", url: C.domain + L(s.path), inLanguage: lang, dateModified: checked, isPartOf: { "@type": "WebSite", name: C.name, url: C.domain + "/" } }, crumbLd(crumbs), faqLd(qa)] };
    o.body = `<article class="wrap s-top">
<figure class="s-poster"><img src="${cdn(s.poster, C.heroW)}" alt="${esc(F.title)} – ${U.poster}" width="420" height="600" fetchpriority="high"></figure>
<div class="s-main">
<p class="kicker">${X.kicker(F)}</p>
<h1>${esc(F.title)}${F.castNew ? `<span class="h1-sub">${U.with} ${esc(F.castList)}</span>` : ""}</h1>
<div class="chips static">${F.cats.map(c => `<a class="chip" href="${L(catPath(c))}">${esc(catName(c))}</a>`).join("")}${collOf(s).map(k => `<a class="chip ghost" href="${L(`/collection/${k}/`)}">${esc(T.collections[k].name)}</a>`).join("")}</div>
<dl class="facts"><div><dt>${X.factEps}</dt><dd>${s.n}</dd></div><div><dt>${X.factFree}</dt><dd>${s.free}</dd></div><div><dt>${M.lenFact}</dt><dd>${M.minutes(s.n)}</dd></div>${s.paid ? `<div><dt>${X.factPaid}</dt><dd>${s.paid} ${X.tokens}</dd></div><div><dt>${X.factTotal}</dt><dd>${s.total} ${X.tokens}</dd></div>` : ""}</dl>
<div class="ctas"><a class="btn big" href="${go(s)}" ${ext}>${T.watchFree} ▸</a>${castP.slice(0, 1).map(p => `<a class="btn ghost" href="${goStar(p)}" ${ext}>${T.chatWith(p.short)}</a>`).join("")}</div>
<p class="small leave">${M.leaving} · ${M.checked(G.checked)}</p>
<section class="syn"><h2>${X.synTitle}</h2><blockquote${ok ? "" : ' lang="en"'}><p>${esc(desc(s))}</p></blockquote><p class="small">${ok ? X.synNote : U.untranslated}</p></section>
</div></article>
${(GUIDES[lang][s.candy] || []).map(([h, t]) => `<section class="wrap sect prose guide"><h2>${esc(h)}</h2>${[].concat(t).map(p => `<p>${esc(p)}</p>`).join("")}</section>`).join("\n")}
<section class="wrap sect prose"><h2>${X.takeTitle}</h2>${X.take(F).map(t => `<p>${t}</p>`).join("")}</section>
<section class="wrap sect prose"><h2>${esc(T.s2.howTitle(F))}</h2><ol class="steps">${T.s2.how(F).map(t => `<li>${esc(t)}</li>`).join("")}</ol></section>
<section class="wrap sect"><h2>${X.epTitle}</h2><p class="small">${T.eps(s.n)} · ${M.epLen}</p><ol class="epgrid">${s.costs.map((c, i) => { const k = (EPS[s.candy] || [])[i]; return `<li><a href="${go(s)}" ${ext}><span class="ep-img">${k ? `<img src="${cdn(k, 240)}" alt="${esc(M.epStillAlt(i + 1))}" width="120" height="213" loading="lazy" decoding="async">` : ""}<span class="ep-n">${i + 1}</span></span><span class="ep-t">${U.episode(i + 1)}</span><span class="ep-a ${c ? "paid" : "free"}">${c ? X.epPaid(c) : X.epFree(i + 1)}</span>${c ? `<span class="ep-run">${T.s2.running(sum(s.costs.slice(0, i + 1)))}</span>` : ""}</a></li>`; }).join("")}</ol></section>
${castP.length ? `<section class="wrap sect"><h2>${X.castTitle(F)}</h2><div class="cast">${castP.map(p => `<div class="cast-c"><a href="${L(p.path)}"><img src="${cdn(p.img, C.faceW)}" alt="${esc(p.name)}" width="120" height="160" loading="lazy" decoding="async"></a><div><a class="cast-n" href="${L(p.path)}">${esc(p.name)}${p.creator ? " ★" : ""}</a><p class="small">${X.castMore(p, p.series.length - 1)}</p><a class="link-ext" href="${goStar(p)}" ${ext}>${T.chatWith(p.short)} →</a></div></div>`).join("")}</div></section>` : ""}
<section class="wrap sect prose"><h2>${T.s2.castTitle}</h2>${F.castFull.length ? F.castFull.map(c => `<p>${T.s2.castLine(c.p, c.info)}</p>`).join("") : `<p>${esc(T.s2.noCast(F))}</p>`}</section>
<section class="wrap sect prose"><h2>${T.s2.placeTitle}</h2>${T.s2.place(F).map(t => `<p>${t}</p>`).join("")}</section>
${(() => { const i = NAV_ORDER.indexOf(s.slug), pv = BYSLUG[NAV_ORDER[(i - 1 + NAV_ORDER.length) % NAV_ORDER.length]], nx = BYSLUG[NAV_ORDER[(i + 1) % NAV_ORDER.length]]; return `<nav class="wrap sect pn"><a href="${L(pv.path)}"><small>← ${M.prev}</small>${esc(title(pv))}</a><a href="${L(nx.path)}"><small>${M.next} →</small>${esc(title(nx))}</a></nav>`; })()}
<section class="wrap sect"><h2>${X.relatedTitle}</h2>${grid(related(s))}</section>
<div class="wrap">${faq(qa, X.faqTitle)}</div>`;
    add(s.path, o);
  }

  /* ----- categories ----- */
  for (const k of CATKEYS) {
    const c = T.cats[k], list = catSeries(k).sort(ORDER), X = T.cat, p = catPath(k);
    const crumbs = [["/", U.allSeries], [p, c.h1]];
    const stars = STARS.filter(st => st.series.some(s => s.cats.includes(k))).slice(0, 12);
    const o = { path: p, nav: "/", title: X.title(c, list.length), desc: X.desc(c, list.length, listJoin(list.slice(0, 2).map(title))), crumbs, preload: cdn(list[0].poster, C.cardW),
      ld: [crumbLd(crumbs), { "@context": "https://schema.org", "@type": "ItemList", itemListElement: list.slice(0, 30).map((s, i) => ({ "@type": "ListItem", position: i + 1, url: C.domain + L(s.path), name: title(s) })) }] };
    o.body = `<section class="wrap hero"><h1>${esc(c.h1)}</h1><p class="lead">${esc(c.intro)} ${X.lead(list.length, list.filter(s => s.free).length)}</p></section>
<section class="wrap">${grid(list, C.eager)}</section>
${stars.length ? `<section class="wrap sect"><h2>${X.starsTitle}</h2><div class="faces">${stars.map(face).join("")}</div></section>` : ""}
<section class="wrap sect"><h2>${U.otherThemes}</h2><div class="chips static">${CATKEYS.filter(x => x !== k).map(x => `<a class="chip" href="${L(catPath(x))}">${esc(catName(x))} <small>${catSeries(x).length}</small></a>`).join("")}</div></section>`;
    add(p, o);
  }

  /* ----- new ----- */
  {
    const list = S.filter(s => s.isNew), X = T.newPage, crumbs = [["/", U.allSeries], ["/new/", X.h1]];
    const o = { path: "/new/", nav: "/new/", title: X.title(list.length), desc: X.desc(list.length), crumbs, preload: list[0] && cdn(list[0].poster, C.cardW), ld: [crumbLd(crumbs)] };
    o.body = `<section class="wrap hero"><h1>${X.h1}</h1><p class="lead">${X.lead(list.length, G.checked)}</p></section><section class="wrap">${grid(list, C.eager)}</section>`;
    add("/new/", o);
  }

  /* ----- stars ----- */
  {
    const X = T.stars, crumbs = [["/", U.allSeries], ["/stars/", X.h1]];
    const o = { path: "/stars/", nav: "/stars/", title: X.title(STARS.length), desc: X.desc(STARS.length), crumbs, ld: [crumbLd(crumbs)] };
    o.body = `<section class="wrap hero"><h1>${X.h1}</h1><p class="lead">${X.lead(STARS.length)}</p></section>
<section class="wrap sect"><h2>${X.creatorsTitle}</h2><div class="faces">${STARS.filter(p => p.creator).map(face).join("")}</div></section>
<section class="wrap sect"><h2>${X.othersTitle}</h2><div class="faces">${STARS.filter(p => !p.creator).map(face).join("")}</div></section>`;
    add("/stars/", o);
  }
  for (const p of STARS) {
    const X = T.star, list = p.series.slice().sort(ORDER), crumbs = [["/", U.allSeries], ["/stars/", U.stars], [p.path, p.name]];
    const o = { path: p.path, nav: "/stars/", title: X.title(p, list.length), desc: X.desc(p, list.length, listJoin(list.slice(0, 3).map(title))), crumbs, noindex: list.length < C.starIndexMin, img: cdn(p.img, C.heroW),
      ld: [crumbLd(crumbs), { "@context": "https://schema.org", "@type": "Person", name: p.name, url: C.domain + L(p.path), image: cdn(p.img, C.heroW) }] };
    o.body = `<article class="wrap s-top star">
<figure class="s-poster"><img src="${cdn(p.img, C.heroW)}" alt="${esc(p.name)}" width="420" height="560" fetchpriority="high"></figure>
<div class="s-main"><p class="kicker">${p.creator ? X.creator : X.character}</p><h1>${esc(X.h1(p))}</h1><p class="lead">${esc(X.lead(p, list.length))}</p>
<dl class="facts">${p.age ? `<div><dt>${X.age}</dt><dd>${p.age}</dd></div>` : ""}<div><dt>${U.factSeries}</dt><dd>${list.length}</dd></div><div><dt>${U.factEps}</dt><dd>${sum(list.map(s => s.n))}</dd></div><div><dt>${U.factFree}</dt><dd>${sum(list.map(s => s.free))}</dd></div></dl>
<div class="ctas"><a class="btn big" href="${goStar(p)}" ${ext}>${T.chatWith(p.short)} ▸</a></div>
${p.bio ? `<section class="syn"><h2>${esc(X.bioTitle(p))}</h2><blockquote lang="en"><p>${esc(p.bio)}</p></blockquote></section>` : ""}
</div></article>
<section class="wrap sect"><h2>${esc(X.seriesTitle(p))}</h2>${grid(list)}</section>${(() => {
  const gone = GONE.filter(r => r.title && (r.cast || []).includes(p.id) && BYSLUG[r.to]);
  return gone.length ? `<section class="wrap sect prose"><h2>${esc(X.goneTitle(p))}</h2><p>${esc(X.goneIntro(p, gone.length))}</p><ul>${gone.map(r => `<li><b>${esc(r.title)}</b> → ${X.goneTo(`<a href="${L(BYSLUG[r.to].path)}">${esc(title(BYSLUG[r.to]))}</a>`)}</li>`).join("")}</ul></section>` : ""; })()}`;
    add(p.path, o);
  }

  /* ----- collections ----- */
  for (const k of COLLKEYS) {
    const c = T.collections[k], list = COLL[k].slice().sort(ORDER), p = `/collection/${k}/`, crumbs = [["/", U.allSeries], [p, c.h1]];
    const o = { path: p, nav: "/", title: T.coll.title(c, list.length), desc: T.coll.desc(c, list.length, listJoin(list.slice(0, 2).map(title))), crumbs, preload: cdn(list[0].poster, C.cardW),
      ld: [crumbLd(crumbs), { "@context": "https://schema.org", "@type": "ItemList", itemListElement: list.slice(0, 30).map((s, i) => ({ "@type": "ListItem", position: i + 1, url: C.domain + L(s.path), name: title(s) })) }] };
    o.body = `<section class="wrap hero"><h1>${esc(c.h1)}</h1><p class="lead">${esc(c.intro)} ${T.coll.lead(list.length)}</p></section><section class="wrap">${grid(list, C.eager)}</section>
<section class="wrap sect"><h2>${M.collectionsTitle}</h2><div class="chips static">${COLLKEYS.filter(x => x !== k).map(x => `<a class="chip" href="${L(`/collection/${x}/`)}">${esc(T.collections[x].name)} <small>${COLL[x].length}</small></a>`).join("")}</div></section>`;
    add(p, o);
  }

  /* ----- lists ----- */
  const ranked = list => `<ol class="ranked">${list.map((s, i) => `<li><span class="rk">${i + 1}</span>${card(s, i < C.eager ? i : 99)}</li>`).join("")}</ol>`;
  {
    const X = T.lists.top, crumbs = [["/", U.allSeries], ["/top-10/", X.h1]];
    const o = { path: "/top-10/", nav: "/top-10/", title: X.title, desc: X.desc, crumbs, preload: cdn(TOP10[0].poster, C.cardW),
      ld: [crumbLd(crumbs), { "@context": "https://schema.org", "@type": "ItemList", itemListOrder: "https://schema.org/ItemListOrderDescending", itemListElement: TOP10.map((s, i) => ({ "@type": "ListItem", position: i + 1, url: C.domain + L(s.path), name: title(s) })) }] };
    o.body = `<section class="wrap hero"><h1>${X.h1}</h1><p class="lead">${X.lead(G.checked)}</p></section><section class="wrap">${ranked(TOP10)}</section>`;
    add("/top-10/", o);
  }
  {
    const X = T.lists.start, crumbs = [["/", U.allSeries], ["/where-to-start/", X.h1]];
    const o = { path: "/where-to-start/", title: X.title, desc: X.desc, crumbs, ld: [crumbLd(crumbs)] };
    o.body = `<section class="wrap hero"><h1>${X.h1}</h1><p class="lead">${X.lead}</p></section><section class="wrap sect"><h2>${X.popular}</h2>${grid(START.popular, C.eager)}</section><section class="wrap sect"><h2>${X.free}</h2>${grid(START.free)}</section>`;
    add("/where-to-start/", o);
  }
  {
    const X = T.lists.longest, crumbs = [["/", U.allSeries], ["/longest-series/", X.h1]];
    const o = { path: "/longest-series/", title: X.title, desc: X.desc, crumbs, ld: [crumbLd(crumbs)] };
    o.body = `<section class="wrap hero"><h1>${X.h1}</h1><p class="lead">${X.lead(LONGEST.length, G.maxEps)}</p></section><section class="wrap">${grid(LONGEST, C.eager)}</section>`;
    add("/longest-series/", o);
  }

  /* ----- question pages ----- */
  for (const q of T.qpages) {
    const p = `/${q.slug}/`, body = q.body(G), crumbs = [["/", U.allSeries], [p, q.h1]];
    const extra = q.list === "free" ? `<section class="wrap sect">${grid(S.filter(s => s.free === s.n).sort(ORDER))}</section>`
      : q.list === "price" ? `<section class="wrap sect">${grid(S.filter(s => s.total).sort((a, b) => a.total - b.total || ORDER(a, b)).slice(0, 10))}</section><section class="wrap sect">${grid(S.filter(s => s.total).sort((a, b) => b.total - a.total || ORDER(a, b)).slice(0, 10))}</section>` : "";
    const o = { path: p, title: typeof q.title === "function" ? q.title(G) : q.title, desc: typeof q.desc === "function" ? q.desc(G) : q.desc, crumbs, ld: [crumbLd(crumbs), faqLd(body)] };
    o.body = `<section class="wrap hero"><h1>${esc(q.h1)}</h1></section><section class="wrap prose narrow">${body.map(([h, t]) => `<h2>${esc(h)}</h2><p>${esc(t)}</p>`).join("")}</section>${extra}
<section class="wrap sect"><h2>${M.questionsTitle}</h2><div class="chips static">${T.qpages.filter(x => x !== q).map(x => `<a class="chip" href="${L(`/${x.slug}/`)}">${esc(x.name)}</a>`).join("")}</div></section>`;
    add(p, o);
  }

  /* ----- guide, about, legal, 404 ----- */
  const prose = (p, o, sections) => { o.body = `<section class="wrap hero"><h1>${esc(o.h1)}</h1></section><section class="wrap prose narrow">${sections.map(([h, t]) => `${h ? `<h2>${esc(h)}</h2>` : ""}<p>${esc(t)}</p>`).join("")}</section>`; add(p, o); };
  const gBody = T.guidePage.body({ ...G, checked: fmtDate(C.premium.checked) });
  prose("/how-candy-shorts-work/", { path: "/how-candy-shorts-work/", nav: "/how-candy-shorts-work/", title: T.guidePage.title, desc: T.guidePage.desc, h1: T.guidePage.h1,
    crumbs: [["/", U.allSeries], ["/how-candy-shorts-work/", T.guidePage.h1]], ld: [faqLd(gBody)] }, gBody);
  prose("/about/", { path: "/about/", title: T.about.title, desc: T.about.desc, h1: T.about.h1 }, T.about.body(G));
  for (const [k, v] of Object.entries(T.legal)) prose(`/${k}/`, { path: `/${k}/`, title: `${v.title} | ${C.name}`, desc: `${v.title} – ${C.name}.`, h1: v.title, noindex: true }, v.body.map(t => ["", t]));
  const nf = { path: "/404", title: T.notFound.title, desc: T.notFound.text, noindex: true };
  nf.body = `<section class="wrap hero"><h1>${T.notFound.title}</h1><p class="lead">${T.notFound.text}</p><p><a class="btn" href="${L("/")}">${T.notFound.back}</a></p></section><section class="wrap">${grid(S.filter(s => s.isNew).slice(0, 10))}</section>`;
  add("/404", nf);

  console.log(`${lang}: ${S.filter(translated).length}/${S.length} series translated`);
}

/* ---------- static files ---------- (Cloudflare Pages serves the nearest 404.html: /fr/404.html, /de/404.html) */
write("style.css", CSS);
write("app.js", JS);
write("favicon.svg", `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><rect width="32" height="32" rx="9" fill="#7c3aed"/><path d="M12 9.5v13l11-6.5z" fill="#fff"/></svg>`);
write("robots.txt", `User-agent: *\nDisallow: /go/\n\nSitemap: ${C.domain}/sitemap.xml\n`);
write("sitemap.xml", `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${sitemap.map(p => `<url><loc>${C.domain}${p}</loc><lastmod>${checked}</lastmod></url>`).join("\n")}\n</urlset>\n`);
write("_redirects", [
  ...S.map(s => `/go/s/${s.slug} https://candy.ai/candy-shorts/series/${s.candy}?${PARAMS} 302`),
  ...STARS.map(p => `/go/c/${p.id} ${p.candy}?${PARAMS} 302`),
  ...GONE.flatMap(r => [...LANGS.flatMap(l => [`${TX[l].prefix}/series/${r.slug}/ ${TX[l].prefix}/series/${r.to}/ 301`, `${TX[l].prefix}/series/${r.slug} ${TX[l].prefix}/series/${r.to}/ 301`]), `/go/s/${r.slug} /go/s/${r.to} 301`]),
  `/go/* ${C.affiliate.link} 302`
].join("\n") + "\n");
write("_headers", `/*\n  X-Content-Type-Options: nosniff\n  Referrer-Policy: strict-origin-when-cross-origin\n  X-Frame-Options: SAMEORIGIN\n/style.css\n  Cache-Control: public, max-age=31536000, immutable\n/app.js\n  Cache-Control: public, max-age=31536000, immutable\n/favicon.svg\n  Cache-Control: public, max-age=604800\n`);
console.log(`${C.name}: ${S.length} series, ${STARS.length} stars, ${CATKEYS.length} themes, ${sitemap.length} URLs in sitemap → public/`);
