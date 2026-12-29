# How to publish a post — Overcurious

You don't need to code. Publishing is: **make one text file, then tell an agent to
publish it.** That's the whole job.

---

## The 30-second version

1. Copy the template below into a new file.
2. Put it in the folder **`src/content/posts/`**.
3. Name the file after your post, all-lowercase, dashes for spaces — e.g.
   `why-fevers.md`. **This name becomes the web address**, so keep it short.
4. Fill in the blanks, write your post under the `---` line.
5. Tell your agent this exact sentence:

   > **"Publish this: src/content/posts/why-fevers.md"**

   (swap in your file name)

The post goes live at `overcurious.net/premed/why-fevers/`.

---

## The template — copy this

Everything between the two `---` lines is the "frontmatter" (the settings).
Everything after is your writing, in plain Markdown. **Keep the four `##` headers.**

```markdown
---
title: "Why do we get fevers?"
hook: "One line promising what the reader will understand — shown on cards + Google."
section: premed          # always premed (this is a body-science blog)
publishDate: 2026-08-01  # the day you publish, YYYY-MM-DD
foundational: false      # set true on ONE post = its "Start here"
# updatedDate: 2026-09-01   # optional, only if you revise it later
# topic: "The medical subject"   # helps Google (e.g. "Fever / thermoregulation")
tiktokUrl: "https://www.tiktok.com/@thebitesofmedicine/video/PASTE-ID"
sources:                 # REQUIRED — cite where each claim comes from
  - title: "Source name (e.g. NIH / a textbook / a paper)"
    url: https://example.com/source
draft: false             # true = hidden. Set false when ready to publish.
---

## The Hook

Restate the title and promise the payoff in a sentence or two.

## The Science

Explain how it actually works, in plain language. Short sentences. Define any word
the first time you use it. Don't assert anything you can't cite in `sources`.

## Three Wild Facts

- A short, surprising, true fact.
- Another one.
- A third.

## Why It Matters

Land the "so what" — why the reader should care.
```

---

## The rules that matter (the site enforces the shape; you bring the words)

- **Every post = the same four headers**: The Hook → The Science → Three Wild Facts → Why It
  Matters. The site automatically adds your sources, the TikTok link, the signup, and the
  "Start here" links. You only write those four sections.
- **Every post MUST have real sources.** Empty `sources` shows a visible "TODO: add
  sources" warning plus *"This is an educational explainer, not medical advice."* Fill
  them before publishing.
- **Your name** is set once in `src/consts.ts` (`PEN_NAME`) — every post uses it. You don't
  put a byline in each file.
- **The look is automatic**: teal accent + Newsreader headings, dark by default with a
  light/dark toggle in the nav. You don't set any of this — it's the same on every post.
- To **un-publish**, set `draft: true` and re-publish. To **edit**, change the file and say
  the publish sentence again.

## Sentence to give the agent, every time

> **"Publish this: src/content/posts/YOUR-FILE-NAME.md"**

To preview before it's live: **"Show me a preview of the site."**

