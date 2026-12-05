# nsfw-ai-shorts.com

Independent guide to Candy Shorts (English). Static site, deployed by Cloudflare Pages from `public/`.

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
