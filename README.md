# nsfw-ai-shorts.com

Independent guide to Candy Shorts in English (root), French (/fr/) and German (/de/). Static site, deployed by Cloudflare Pages from `public/`.

## Update
```
node tools/import.js ../best-ai-nsfw-bots   # series + cast from the main site (src/data-shorts.js, src/data-candy.js)
node build.js                               # → public/
```
New series are added on the main site first (tools/shorts-scrape.tsv → tools/shorts-data.js), then imported here.

## Cloudflare Pages
- Build command: none (or `node build.js`) · Output directory: `public`
- Affiliate links: `/go/s/<series>` and `/go/c/<star>` (public/_redirects), `via=ic3p7r&fp_sid=aishorts`.

## Files
- `site.config.js` settings · `src/texts.js` all wording · `src/style.css`, `src/app.js` (age gate + filters)
- Series and star pages are written for this site; only blocks marked "Official synopsis" / "in Candy's words" are Candy's text.
- Do not link this site to the other sites.

## Translations
- `src/texts/en.js`, `fr.js`, `de.js`: all wording, same structure.
- `data/tr.json`: official French/German titles and synopses from candyshorts.com (Candy's own site), keyed by series slug. `tools/tr-alias.json` maps old numbered series to their candyshorts.com slug.
- A series without an official translation keeps its English synopsis on /fr/ and /de/ and is noindex there.
- Refresh: on candyshorts.com/fr and /de read each card (`aria-label` = title) and each series page `<meta name="description">`, 1 request / 3 s.
