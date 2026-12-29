<p align="center">
  <img src="public/overcurious-avatar-512.png" width="110" alt="Overcurious logo: a glowing magnifying glass with an eye inside">
</p>

<h1 align="center">Overcurious</h1>

<p align="center">
  Deep science in small doses.<br>
  Short, sourced explainers on how your body actually works.
</p>

<p align="center">
  <a href="https://overcurious.net"><strong>Read it at overcurious.net</strong></a>
</p>

![The Overcurious home page in dark mode, with a search box above a grid of explainers](docs/screenshots/home-dark.png)

## What is Overcurious?

Overcurious is a blog that answers questions like *why does brain freeze hurt your forehead?* and *why can't you tickle yourself?* It started as 60-second TikToks. The blog is where each idea gets enough room to make sense.

Every explainer has the same four parts, so you always know what you're getting:

1. **The Hook:** the question, and why it's stranger than it sounds
2. **The Science:** how it works, in plain language
3. **Three Wild Facts:** the parts you'll want to tell someone
4. **Why It Matters:** the bigger point

**Who it's for:** anyone curious about the human body, students thinking about medicine, and people who watched the TikTok and wanted the rest of the story. You don't need a science background.

## Features

- **46 explainers**, each with its sources listed at the end
- **Instant search** across titles, summaries and topics
- **Sorting** by most recent, oldest, or A–Z
- **Dark and light themes** that remember your choice
- **Links to the matching TikTok** on posts that have one
- **Newsletter signup** using a plain HTML form
- **RSS feed, sitemap, and a share image** generated for every post
- **Works without JavaScript:** you can still read everything, just without search and sorting

## Screenshots

| Search | Light theme |
|---|---|
| ![Searching for "sleep" narrows the list to three explainers](docs/screenshots/search.png) | ![The home page in the light theme](docs/screenshots/home-light.png) |

<table>
  <tr><th>An explainer</th><th>On a phone</th></tr>
  <tr>
    <td width="74%"><img src="docs/screenshots/article.png" width="100%" alt="The brain freeze explainer on a computer"></td>
    <td width="26%"><img src="docs/screenshots/mobile.png" width="100%" alt="The brain freeze explainer on a phone"></td>
  </tr>
</table>

## Built with

| Tool | What it does here |
|---|---|
| [Astro](https://astro.build) | Turns the Markdown posts into a fast static site |
| Markdown | Every post is one text file |
| Plain CSS and JavaScript | Styling, themes, search and sorting, with no UI framework |
| [astro-og-canvas](https://github.com/delucis/astro-og-canvas) | Makes the share image for each post |
| [Buttondown](https://buttondown.com) | Newsletter |
| [Cloudflare Pages](https://pages.cloudflare.com) | Hosting |

Fonts are Newsreader and Source Serif 4. Icons are from [Lucide](https://lucide.dev).

## Run it on your computer

You need [Node.js](https://nodejs.org) 22 or newer, and [Git](https://git-scm.com).

1. Click the green **Code** button at the top of this page and copy the link.
2. Download the project, pasting that link in place of `<link>`:

   ```bash
   git clone <link> overcurious
   cd overcurious
   ```

3. Install and start it:

   ```bash
   npm install
   npm run dev
   ```

4. Open **http://localhost:4321**. Press `Ctrl+C` in the terminal to stop.

To build the finished site, run `npm run build`. The result goes in `dist/`, and `npm run preview` lets you check it.

### Where things are

```
src/content/posts/   the explainers, one Markdown file each
src/pages/           home, about, RSS and share images
src/components/      navigation, post cards, signup, theme switch
src/styles/          colors and fonts (theme.css) and layout (global.css)
src/consts.ts        site name, byline and links
```

## Contributing

Corrections are the most useful thing you can send, especially if some science is wrong or out of date.

**Found a mistake or have a topic idea?** Open an issue. For a science correction, include the post, the sentence, and a link to a reliable source such as a journal article or the NIH.

**Want to change something yourself?**

1. Fork this repo and create a branch.
2. Make your change. Post format is explained in [HOW-TO-PUBLISH.md](HOW-TO-PUBLISH.md).
3. Run `npm run build` to check that it still works.
4. Open a pull request saying what you changed and why.

New health claims need a source. This repo is a copy of the live site's code, so accepted changes reach overcurious.net separately and may take a little while to appear.

## Reusing this project

**The code is free to use.** It's under the [MIT License](LICENSE), so you can copy it, change it and build your own blog with it, as long as you keep the license notice.

**The articles, the Overcurious name and the logo are [not included](CONTENT-LICENSE.md).** Please link to them instead of reposting. If you'd like to use one, open an issue and ask.

To make it your own:

1. Replace the posts in `src/content/posts/` with yours.
2. Change the name, byline, web address, TikTok and newsletter username in `src/consts.ts`. If you skip the newsletter username, your signups will go to Overcurious.
3. Change the web address in `astro.config.mjs` and `public/robots.txt`.
4. Rewrite `src/pages/about.astro`, and swap the logo files in `public/`.
5. Pick your colors and fonts in `src/styles/theme.css`.

---

Written by Remy Vega, with AI assistance. These explainers are educational and are not medical advice.
