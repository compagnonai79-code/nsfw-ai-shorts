/* nsfw-ai-shorts.com — static site generator.  node build.js  → public/ */
const fs = require("fs"), path = require("path");
const C = require("./site.config.js"), T = require("./src/texts.js");
const { checked, series: RAW } = require("./data/shorts.json");
const CAST = Object.fromEntries(require("./data/cast.json").map(p => [p.id, p]));
const OUT = path.join(__dirname, "public");
const PARAMS = `via=${C.affiliate.via}&fp_sid=${C.affiliate.subid}`;

/* ---------- helpers ---------- */
const esc = s => String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const hash = s => { let h = 2166136261; for (const ch of String(s)) { h ^= ch.charCodeAt(0); h = Math.imul(h, 16777619); } return h >>> 0; };
const key = u => String(u || "").replace(/^https:\/\/cdn\.candy\.ai\/(cdn-cgi\/image\/[^/]+\/)?/, "");
const cdn = (u, w) => `https://cdn.candy.ai/cdn-cgi/image/width=${w},format=auto,quality=75/${key(u)}`;
const listJoin = a => a.length <= 1 ? (a[0] || "") : a.slice(0, -1).join(", ") + " and " + a[a.length - 1];
const fmtDate = d => new Date(d + "T12:00:00Z").toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });
const write = (rel, html) => { const f = path.join(OUT, rel); fs.mkdirSync(path.dirname(f), { recursive: true }); fs.writeFileSync(f, html); };
const sum = a => a.reduce((x, y) => x + y, 0);

/* ---------- data ---------- */
const S = RAW.map(s => {
  const free = s.costs.findIndex(c => c > 0) === -1 ? s.costs.length : s.costs.findIndex(c => c > 0);
  const cast = s.cast.filter(id => CAST[id]);
  const scope = cast.some(id => CAST[id].creator) ? "creators" : cast.length ? "candy" : "other";
  return { ...s, cast, n: s.costs.length, free, paid: Math.max(0, ...s.costs), total: sum(s.costs), scope, url: `/series/${s.slug}/` };
}).filter(s => s.n > 0);
const BY = Object.fromEntries(S.map(s => [s.slug, s]));
const STARS = Object.values(CAST).map(p => ({ ...p, series: S.filter(s => s.cast.includes(p.id)), url: `/star/${p.id}/` }))
  .filter(p => p.series.length).sort((a, b) => b.series.length - a.series.length || a.name.localeCompare(b.name));
const STAR = Object.fromEntries(STARS.map(p => [p.id, p]));
const CATS = Object.entries(T.cats).map(([label, c]) => ({ label, ...c, url: `/category/${c.slug}/`, series: S.filter(s => s.cats.includes(label)) }))
  .filter(c => c.series.length).sort((a, b) => b.series.length - a.series.length);
const CAT = Object.fromEntries(CATS.map(c => [c.label, c]));
const COSTS = [...new Set(S.flatMap(s => s.costs).filter(c => c > 0))].sort((a, b) => a - b);
const G = { n: S.length, eps: sum(S.map(s => s.n)), checked: fmtDate(checked), tpm: C.premium.tokensPerMonth,
  costs: COSTS.length > 1 ? COSTS.slice(0, -1).join(", ") + " or " + COSTS[COSTS.length - 1] : String(COSTS[0] || ""),
  allFree: S.filter(s => s.free === s.n).length, maxEps: Math.max(...S.map(s => s.n)),
  cur: C.premium.currency, yearly: C.premium.yearly, monthly: C.premium.monthly };
G.checkedPremium = fmtDate(C.premium.checked);

/* ---------- assets ---------- */
const CSS = fs.readFileSync(path.join(__dirname, "src/style.css"), "utf8");
const JS = fs.readFileSync(path.join(__dirname, "src/app.js"), "utf8");
const VER = hash(CSS + JS).toString(36);

/* ---------- layout ---------- */
const LOGO = `<svg class="logo-i" viewBox="0 0 32 32" aria-hidden="true"><rect width="32" height="32" rx="9" fill="#7c3aed"/><path d="M12 9.5v13l11-6.5z" fill="#fff"/></svg>`;
const page = o => `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(o.title)}</title>
<meta name="description" content="${esc(o.desc)}">
<link rel="canonical" href="${C.domain}${o.path}">
${o.noindex ? '<meta name="robots" content="noindex,follow">\n' : ""}<meta name="rating" content="adult">
<meta property="og:type" content="${o.ogType || "website"}"><meta property="og:site_name" content="${esc(C.name)}">
<meta property="og:title" content="${esc(o.ogTitle || o.title)}"><meta property="og:description" content="${esc(o.desc)}">
<meta property="og:url" content="${C.domain}${o.path}">${o.img ? `<meta property="og:image" content="${esc(o.img)}">` : ""}
<meta name="theme-color" content="#0b0a10">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
${o.preload ? `<link rel="preload" as="image" href="${esc(o.preload)}" fetchpriority="high">\n` : ""}<link rel="stylesheet" href="/style.css?v=${VER}">
${(o.ld || []).map(j => `<script type="application/ld+json">${JSON.stringify(j).replace(/</g, "\\u003c")}</script>`).join("\n")}
</head>
<body class="${o.cls || ""}">
<a class="skip" href="#main">Skip to content</a>
<header class="top"><div class="wrap top-in">
<a class="logo" href="/">${LOGO}<span>NSFW AI <b>Shorts</b></span></a>
<nav class="nav">${T.nav.map(([h, l]) => `<a href="${h}"${o.nav === h ? ' aria-current="page"' : ""}>${l}</a>`).join("")}</nav>
</div></header>
<main id="main">
${o.crumbs ? `<nav class="crumbs wrap" aria-label="Breadcrumb">${o.crumbs.map(([h, l], i) => i < o.crumbs.length - 1 ? `<a href="${h}">${esc(l)}</a><span>›</span>` : `<span aria-current="page">${esc(l)}</span>`).join("")}</nav>` : ""}
${o.body}
</main>
<footer class="foot"><div class="wrap">
<div class="foot-cols">
<div><a class="logo" href="/">${LOGO}<span>NSFW AI <b>Shorts</b></span></a><p class="small">${esc(T.tagline)}.</p></div>
<div><h2>Themes</h2>${CATS.map(c => `<a href="${c.url}">${esc(c.h1.replace(/ series$/, ""))}</a>`).join("")}</div>
<div><h2>Popular stars</h2>${STARS.slice(0, 8).map(p => `<a href="${p.url}">${esc(p.name)}</a>`).join("")}</div>
<div><h2>Guide</h2><a href="/how-candy-shorts-work/">How Candy Shorts work</a><a href="/new/">New series</a><a href="/about/">About</a><a href="/privacy/">Privacy</a><a href="/terms/">Terms</a></div>
</div>
<p class="small">${esc(T.footer.note)}</p><p class="small">${esc(T.footer.aff)}</p>
<p class="small">18+ · © ${new Date(checked).getFullYear()} ${esc(C.name)}</p>
</div></footer>
<div id="agegate" hidden><div class="agebox" role="dialog" aria-modal="true" aria-labelledby="ag-t"><p class="ag-18">18+</p><h2 id="ag-t">${T.ageGate.title}</h2><p>${T.ageGate.text}</p>
<button type="button" class="btn" data-age="yes">${T.ageGate.yes}</button><a class="btn ghost" href="https://www.google.com/">${T.ageGate.no}</a></div></div>
<script src="/app.js?v=${VER}" defer></script>
</body>
</html>`;

const go = s => `/go/s/${s.slug}`;
const goStar = p => `/go/c/${p.id}`;
const ext = `rel="sponsored nofollow noopener" target="_blank"`;
const card = (s, i = 99) => `<a class="card" href="${s.url}" data-scope="${s.scope}" data-cats="${s.cats.map(c => c.toLowerCase()).join(" ")}"${s.isNew ? " data-new" : ""}>
<span class="poster"><img src="${cdn(s.poster, C.cardW)}" alt="" width="210" height="300"${i < C.eager ? (i === 0 ? ' fetchpriority="high"' : "") : ' loading="lazy" decoding="async"'}>${s.isNew ? `<span class="badge">${T.newBadge}</span>` : ""}</span>
<span class="c-t">${esc(s.title)}</span><span class="c-m">${T.eps(s.n)} · ${T.freeShort(s.free)}</span></a>`;
const grid = (list, eager = 0) => `<div class="grid">${list.map((s, i) => card(s, i < eager ? i : 99)).join("")}</div>`;
const face = p => `<a class="face" href="${p.url}"><img src="${cdn(p.img, C.faceW)}" alt="" width="120" height="160" loading="lazy" decoding="async"><span>${esc(p.name)}${p.creator ? " ★" : ""}</span><small>${p.series.length} series</small></a>`;
const faq = (list, title) => `<section class="faq"><h2>${title || "FAQ"}</h2>${list.filter(q => q[1]).map(([q, a]) => `<details><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join("")}</section>`;
const faqLd = list => ({ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: list.filter(q => q[1]).map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) });
const crumbLd = crumbs => ({ "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: crumbs.map(([h, l], i) => ({ "@type": "ListItem", position: i + 1, name: l, item: C.domain + h })) });
const ORDER = (a, b) => (b.isNew - a.isNew) || (b.rank - a.rank) || 0;

/* ---------- pages ---------- */
const pages = []; /* sitemap entries */
const add = (p, o, html) => { write(p === "/404" ? "404.html" : p.replace(/^\//, "") + "index.html", html); if (!o.noindex && p !== "/404") pages.push(p); };

/* home */
{
  const list = S.slice().sort(ORDER);
  const chips = [["new", T.newChip], ...CATS.map(c => [c.label.toLowerCase(), c.label === "MILF" ? "MILF" : c.label])];
  const o = { path: "/", nav: "/", title: T.home.title(G), desc: T.home.desc(G), img: cdn(list[0].poster, C.heroW), preload: cdn(list[0].poster, C.cardW),
    ld: [{ "@context": "https://schema.org", "@type": "WebSite", name: C.name, url: C.domain + "/" }, faqLd(T.home.faq(G))] };
  o.body = `<section class="wrap hero"><h1>${T.home.h1}</h1><p class="lead">${T.home.lead(G)}</p></section>
<section class="wrap catalog" id="catalog">
<div class="tabs" role="tablist">${T.scopes.map(([k, l], i) => `<button type="button" role="tab" data-scope="${k}" aria-selected="${i === 0}">${l}</button>`).join("")}</div>
<div class="chips"><button type="button" class="chip" data-cat="" aria-pressed="true">All themes</button>${chips.map(([k, l]) => `<button type="button" class="chip" data-cat="${k}" aria-pressed="false">${esc(l)}</button>`).join("")}</div>
<p class="count" aria-live="polite" data-count>${T.home.count(list.length)}</p>
${grid(list, C.eager)}
<p class="empty" hidden>No series match these filters.</p>
</section>
<section class="wrap sect"><div class="sect-h"><h2>${T.home.starsTitle}</h2><a href="/stars/">${T.home.starsMore} →</a></div><div class="faces">${STARS.slice(0, 12).map(face).join("")}</div></section>
<section class="wrap sect prose"><h2>${T.home.guideTitle}</h2>${T.home.guide(G).map(t => `<p>${esc(t)}</p>`).join("")}<p><a href="/how-candy-shorts-work/">Full guide: free episodes, tokens and Premium →</a></p></section>
<div class="wrap">${faq(T.home.faq(G))}</div>`;
  add("/", o, page(o));
}

/* series pages */
const related = s => S.filter(x => x !== s).map(x => ({ x, sc: x.cast.filter(c => s.cast.includes(c)).length * 3 + x.cats.filter(c => s.cats.includes(c)).length + (x.isNew ? 0.5 : 0) + (hash(s.slug + x.slug) % 100) / 1000 }))
  .sort((a, b) => b.sc - a.sc).slice(0, 10).map(r => r.x);
const facts = s => {
  const castP = s.cast.map(id => STAR[id]).filter(Boolean);
  const names = s.cast.map((id, i) => (CAST[id] && CAST[id].name) || s.castNames[i]);
  const shortNames = s.cast.map(id => CAST[id].short);
  const cats = s.cats.filter(c => CAT[c]);
  const mainCat = cats.slice().sort((a, b) => CAT[a].series.length - CAT[b].series.length)[0];
  return { ...s, tpm: G.tpm, v: k => hash(s.slug) % k,
    castList: listJoin(names), castNew: listJoin(names.filter(n => !s.title.toLowerCase().includes(n.split(" ")[0].toLowerCase()))), castShort: listJoin(shortNames.length > 3 ? shortNames.slice(0, 2).concat(["more"]) : shortNames),
    castLinks: listJoin(castP.map(p => `<a href="${p.url}">${esc(p.name)}</a>`)),
    castInfo: castP.map(p => ({ link: `<a href="${p.url}">${esc(p.short)}</a>`, k: p.series.length - 1 })),
    creators: castP.filter(p => p.creator).map(p => p.name),
    cats, catLinks: listJoin(cats.map(c => `<a href="${CAT[c].url}">${esc(c)}</a>`)),
    catRank: mainCat ? { n: CAT[mainCat].series.length, link: `<a href="${CAT[mainCat].url}">${esc(mainCat)}</a>` } : null };
};
for (const s of S) {
  const F = facts(s), X = T.series;
  const crumbs = [["/", "All series"], ...(F.cats[0] ? [[CAT[F.cats[0]].url, CAT[F.cats[0]].h1]] : []), [s.url, s.title]];
  const castP = s.cast.map(id => STAR[id]).filter(Boolean);
  const rel = related(s);
  const qa = X.faq(F);
  const o = { path: s.url, title: X.title(F), ogTitle: s.title, desc: X.desc(F), img: cdn(s.poster, C.heroW), preload: cdn(s.poster, C.heroW), ogType: "video.tv_show", crumbs, cls: "series",
    ld: [{ "@context": "https://schema.org", "@type": "TVSeries", name: s.title, description: s.desc, image: cdn(s.poster, C.heroW), numberOfEpisodes: s.n, isFamilyFriendly: false,
      ...(castP.length ? { actor: castP.map(p => ({ "@type": "Person", name: p.name, url: C.domain + p.url })) } : {}), genre: F.cats, url: C.domain + s.url }, crumbLd(crumbs), faqLd(qa)] };
  o.body = `<article class="wrap s-top">
<figure class="s-poster"><img src="${cdn(s.poster, C.heroW)}" alt="${esc(s.title)} poster" width="420" height="600" fetchpriority="high"></figure>
<div class="s-main">
<p class="kicker">${X.kicker(F)}</p>
<h1>${esc(s.title)}${F.castNew ? `<span class="h1-sub">with ${esc(F.castList)}</span>` : ""}</h1>
<div class="chips static">${F.cats.map(c => `<a class="chip" href="${CAT[c].url}">${esc(c)}</a>`).join("")}</div>
<dl class="facts"><div><dt>${X.factEps}</dt><dd>${s.n}</dd></div><div><dt>${X.factFree}</dt><dd>${s.free}</dd></div>${s.paid ? `<div><dt>${X.factPaid}</dt><dd>${s.paid} ${X.tokens}</dd></div><div><dt>${X.factTotal}</dt><dd>${s.total} ${X.tokens}</dd></div>` : ""}</dl>
<div class="ctas"><a class="btn big" href="${go(s)}" ${ext}>${T.watchFree} ▸</a>${castP.slice(0, 1).map(p => `<a class="btn ghost" href="${goStar(p)}" ${ext}>${T.chatWith(p.short)}</a>`).join("")}</div>
<section class="syn"><h2>${X.synTitle}</h2><blockquote><p>${esc(s.desc)}</p></blockquote><p class="small">${X.synNote}</p></section>
</div></article>
<section class="wrap sect prose"><h2>${X.takeTitle}</h2>${X.take(F).map(t => `<p>${t}</p>`).join("")}</section>
<section class="wrap sect"><h2>${X.epTitle}</h2><ol class="eps">${s.costs.map((c, i) => `<li><a href="${go(s)}" ${ext}><span class="ep-n">${i + 1}</span><span class="ep-t">Episode ${i + 1}</span><span class="ep-a ${c ? "paid" : "free"}">${c ? X.epPaid(c) : X.epFree(i + 1)}</span></a></li>`).join("")}</ol></section>
${castP.length ? `<section class="wrap sect"><h2>${X.castTitle(F)}</h2><div class="cast">${castP.map(p => `<div class="cast-c"><a href="${p.url}"><img src="${cdn(p.img, C.faceW)}" alt="${esc(p.name)}" width="120" height="160" loading="lazy" decoding="async"></a><div><a class="cast-n" href="${p.url}">${esc(p.name)}${p.creator ? " ★" : ""}</a><p class="small">${X.castMore(p, p.series.length - 1)}</p><a class="link-ext" href="${goStar(p)}" ${ext}>${T.chatWith(p.short)} →</a></div></div>`).join("")}</div></section>` : ""}
<section class="wrap sect"><h2>${X.relatedTitle}</h2>${grid(rel)}</section>
<div class="wrap">${faq(qa, X.faqTitle)}</div>`;
  add(s.url, o, page(o));
}

/* category pages */
for (const c of CATS) {
  const list = c.series.slice().sort(ORDER), X = T.cat;
  const crumbs = [["/", "All series"], [c.url, c.h1]];
  const stars = STARS.filter(p => p.series.some(s => s.cats.includes(c.label))).slice(0, 12);
  const o = { path: c.url, nav: "/", title: X.title(c, list.length), desc: X.desc(c, list.length, listJoin(list.slice(0, 2).map(s => s.title))), crumbs, preload: cdn(list[0].poster, C.cardW),
    ld: [crumbLd(crumbs), { "@context": "https://schema.org", "@type": "ItemList", itemListElement: list.slice(0, 30).map((s, i) => ({ "@type": "ListItem", position: i + 1, url: C.domain + s.url, name: s.title })) }] };
  o.body = `<section class="wrap hero"><h1>${esc(c.h1)}</h1><p class="lead">${esc(c.intro)} ${X.lead(list.length, list.filter(s => s.free).length)}</p></section>
<section class="wrap">${grid(list, C.eager)}</section>
${stars.length ? `<section class="wrap sect"><h2>${X.starsTitle}</h2><div class="faces">${stars.map(face).join("")}</div></section>` : ""}
<section class="wrap sect"><h2>Other themes</h2><div class="chips static">${CATS.filter(x => x !== c).map(x => `<a class="chip" href="${x.url}">${esc(x.label)} <small>${x.series.length}</small></a>`).join("")}</div></section>`;
  add(c.url, o, page(o));
}

/* new */
{
  const list = S.filter(s => s.isNew), X = T.newPage, crumbs = [["/", "All series"], ["/new/", X.h1]];
  const o = { path: "/new/", nav: "/new/", title: X.title(list.length), desc: X.desc(list.length), crumbs, preload: list[0] && cdn(list[0].poster, C.cardW), ld: [crumbLd(crumbs)] };
  o.body = `<section class="wrap hero"><h1>${X.h1}</h1><p class="lead">${X.lead(list.length, G.checked)}</p></section><section class="wrap">${grid(list, C.eager)}</section>`;
  add("/new/", o, page(o));
}

/* stars */
{
  const X = T.stars, crumbs = [["/", "All series"], ["/stars/", X.h1]];
  const o = { path: "/stars/", nav: "/stars/", title: X.title(STARS.length), desc: X.desc(STARS.length), crumbs, ld: [crumbLd(crumbs)] };
  o.body = `<section class="wrap hero"><h1>${X.h1}</h1><p class="lead">${X.lead(STARS.length)}</p></section>
<section class="wrap sect"><h2>${X.creatorsTitle}</h2><div class="faces">${STARS.filter(p => p.creator).map(face).join("")}</div></section>
<section class="wrap sect"><h2>${X.othersTitle}</h2><div class="faces">${STARS.filter(p => !p.creator).map(face).join("")}</div></section>`;
  add("/stars/", o, page(o));
}
for (const p of STARS) {
  const X = T.star, list = p.series.slice().sort(ORDER), crumbs = [["/", "All series"], ["/stars/", "Stars"], [p.url, p.name]];
  const noindex = list.length < C.starIndexMin;
  const o = { path: p.url, nav: "/stars/", title: X.title(p, list.length), desc: X.desc(p, list.length, listJoin(list.slice(0, 3).map(s => s.title))), crumbs, noindex, img: cdn(p.img, C.heroW),
    ld: [crumbLd(crumbs), { "@context": "https://schema.org", "@type": "Person", name: p.name, url: C.domain + p.url, image: cdn(p.img, C.heroW) }] };
  const type = p.creator ? X.creator : X.character;
  o.body = `<article class="wrap s-top star">
<figure class="s-poster"><img src="${cdn(p.img, C.heroW)}" alt="${esc(p.name)}" width="420" height="560" fetchpriority="high"></figure>
<div class="s-main"><p class="kicker">${type}</p><h1>${esc(X.h1(p))}</h1><p class="lead">${esc(X.lead(p, list.length))}</p>
<dl class="facts">${p.age ? `<div><dt>${X.age}</dt><dd>${p.age}</dd></div>` : ""}<div><dt>Series</dt><dd>${list.length}</dd></div><div><dt>Episodes</dt><dd>${sum(list.map(s => s.n))}</dd></div><div><dt>Free episodes</dt><dd>${sum(list.map(s => s.free))}</dd></div></dl>
<div class="ctas"><a class="btn big" href="${goStar(p)}" ${ext}>${T.chatWith(p.short)} ▸</a></div>
${p.bio ? `<section class="syn"><h2>${esc(X.bioTitle(p))}</h2><blockquote><p>${esc(p.bio)}</p></blockquote></section>` : ""}
</div></article>
<section class="wrap sect"><h2>${esc(X.seriesTitle(p))}</h2>${grid(list)}</section>`;
  add(p.url, o, page(o));
}

/* guide, about, legal, 404 */
const prosePage = (p, o, sections) => { o.body = `<section class="wrap hero"><h1>${esc(o.h1)}</h1></section><section class="wrap prose narrow">${sections.map(([h, t]) => `${h ? `<h2>${esc(h)}</h2>` : ""}<p>${esc(t)}</p>`).join("")}</section>`; add(p, o, page(o)); };
{
  const X = T.guidePage, g = { ...G, checked: G.checkedPremium };
  const body = X.body(g);
  prosePage("/how-candy-shorts-work/", { path: "/how-candy-shorts-work/", nav: "/how-candy-shorts-work/", title: X.title, desc: X.desc, h1: X.h1, crumbs: [["/", "All series"], ["/how-candy-shorts-work/", X.h1]],
    ld: [faqLd(body)] }, body);
  prosePage("/about/", { path: "/about/", title: T.about.title, desc: T.about.desc, h1: T.about.h1 }, T.about.body(G));
  for (const [k, v] of Object.entries(T.legal)) prosePage(`/${k}/`, { path: `/${k}/`, title: `${v.title} | ${C.name}`, desc: `${v.title} of ${C.name}.`, h1: v.title, noindex: true }, v.body.map(t => ["", t]));
  const nf = { path: "/404", title: T.notFound.title, desc: T.notFound.text, noindex: true };
  nf.body = `<section class="wrap hero"><h1>${T.notFound.title}</h1><p class="lead">${T.notFound.text}</p><p><a class="btn" href="/">${T.notFound.back}</a></p></section><section class="wrap">${grid(S.filter(s => s.isNew).slice(0, 10))}</section>`;
  add("/404", nf, page(nf));
}

/* ---------- static files ---------- */
write("style.css", CSS);
write("app.js", JS);
write("favicon.svg", `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><rect width="32" height="32" rx="9" fill="#7c3aed"/><path d="M12 9.5v13l11-6.5z" fill="#fff"/></svg>`);
write("robots.txt", `User-agent: *\nDisallow: /go/\n\nSitemap: ${C.domain}/sitemap.xml\n`);
write("sitemap.xml", `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${pages.map(p => `<url><loc>${C.domain}${p}</loc><lastmod>${checked}</lastmod></url>`).join("\n")}\n</urlset>\n`);
write("_redirects", [
  ...S.map(s => `/go/s/${s.slug} https://candy.ai/candy-shorts/series/${s.candy}?${PARAMS} 302`),
  ...STARS.map(p => `/go/c/${p.id} ${p.candy}?${PARAMS} 302`),
  `/go/* https://candy.ai/candy-shorts?${PARAMS} 302`,
  `/index.html / 301`
].join("\n") + "\n");
write("_headers", `/*\n  X-Content-Type-Options: nosniff\n  Referrer-Policy: strict-origin-when-cross-origin\n  X-Frame-Options: SAMEORIGIN\n/style.css\n  Cache-Control: public, max-age=31536000, immutable\n/app.js\n  Cache-Control: public, max-age=31536000, immutable\n/favicon.svg\n  Cache-Control: public, max-age=604800\n`);
console.log(`${C.name}: ${S.length} series, ${STARS.length} stars (${STARS.filter(p => p.series.length >= C.starIndexMin).length} indexable), ${CATS.length} themes, ${pages.length} URLs in sitemap → public/`);
