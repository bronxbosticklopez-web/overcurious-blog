# Overcurious

Deep science in small doses. Short, sourced explainers on how the human body works, written by Remy Vega.

**Live site:** https://overcurious.net

## What's here
- 46 explainers in `src/content/posts/`, each a Markdown file with its sources listed at the top
- Search and sorting (most recent, oldest, A–Z)
- Light and dark themes
- RSS feed, sitemap, and a share image generated for every post
- Newsletter signup through a plain HTML form, with no cookies or trackers

## Built with
[Astro](https://astro.build), Markdown, and plain CSS. Hosted on Cloudflare Pages.

## Run it yourself
```bash
npm install
npm run dev       # http://localhost:4321
npm run build     # outputs the site to dist/
```

Site-wide settings (title, byline, links) live in `src/consts.ts`. To add a post, see [HOW-TO-PUBLISH.md](./HOW-TO-PUBLISH.md).

---
These are educational explainers, not medical advice. The posts were written with AI assistance.
