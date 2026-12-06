/* Copies Candy Shorts data and the cast's profiles from the main site.
   Usage: node tools/import.js ../best-ai-nsfw-bots   then   node build.js */
const fs = require("fs"), vm = require("vm"), path = require("path");
const main = path.resolve(process.argv[2] || "../best-ai-nsfw-bots");
const { checked, series, removed = [] } = require(path.join(main, "src/data-shorts.js"));
const ctx = { PROFILES: [] }; vm.createContext(ctx);
vm.runInContext(fs.readFileSync(path.join(main, "src/data-candy.js"), "utf8").replace(/^const /gm, "var "), ctx);
const C = Object.fromEntries(ctx.CANDY_PROFILES.map(p => [p.id, p]));
const out = series.map(s => ({ slug: s.slug, candy: s.candy, title: s.title, desc: s.desc, cats: s.cats || [], isNew: !!s.isNew,
  costs: s.costs || [], poster: s.poster, cast: (s.cast || []).filter(id => C[id]), castNames: s.castNames || [], rank: s.rank || 0 }));
/* title + cast of removed series, from the main repo's scrape (for the "removed from Candy" lists on star pages) */
const SCR = {}; const scrF = path.join(main, "tools/shorts-scrape.tsv");
if (fs.existsSync(scrF)) for (const l of fs.readFileSync(scrF, "utf8").split("\n").filter(Boolean)) {
  const [candy, t, , , cast] = l.split("\t"); SCR[candy] = { title: t.replace(/^TR:/, "").trim(), cast: cast ? cast.split(",") : [] }; }
const ids = new Set(out.flatMap(s => s.cast));
const cast = [...ids].map(id => { const p = C[id]; return { id, name: p.name, short: p.short || p.name.split(" ")[0], img: p.img, creator: !!p.creator,
  age: p.age || null, tags: p.tags || [], bio: (p.bio && p.bio.en) || "", candy: p.url.replace("://candy.ai/fr/", "://candy.ai/") }; });
fs.writeFileSync(path.join(__dirname, "../data/shorts.json"), JSON.stringify({ checked, removed: removed.map(r => ({ slug: r.slug, to: r.to, candy: r.candy, ...(SCR[r.candy] || {}) })), series: out }));
fs.writeFileSync(path.join(__dirname, "../data/cast.json"), JSON.stringify(cast));
console.log(out.length + " series, " + cast.length + " cast members imported (" + checked + ").");
