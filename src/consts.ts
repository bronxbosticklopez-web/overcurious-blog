// Single source of truth for site-wide text and integration handles.
// Everything you may want to change lives in this file.

// Byline used everywhere. Swap this ONE value to rename the author site-wide.
export const PEN_NAME = 'Remy Vega';

export const SITE = {
  title: 'Overcurious',
  description:
    'Overcurious — deep science in small doses, from the cell to the human body. Short, honest explainers on how your body actually works. No jargon, no fluff.',
  url: 'https://overcurious.net',
  lang: 'en',

  // Byline (imported default for every post's `author`; see content.config.ts).
  author: PEN_NAME,

  // {{PORTRAIT}} — path to a portrait/illustration in /public. Leave '' to hide.
  portrait: '', // e.g. '/portrait.jpg'  (TODO: owner supplies)

  // TikTok the whole site points back to (header + About).
  // The Overcurious TikTok. (Individual posts' `tiktokUrl` point at specific videos,
  // some on the older @bitesofmedicine handle — those URLs still redirect.)
  tiktok: 'https://www.tiktok.com/@.overcurious',
  tiktokHandle: '@.overcurious',

  // --- BUTTONDOWN --------------------------------------------------------
  // After you make a free Buttondown account, put your username here.
  // The form posts to https://buttondown.com/api/emails/embed-subscribe/<username>
  buttondownUser: 'overcurious',

  // --- CLOUDFLARE WEB ANALYTICS (cookieless, no banner) ------------------
  // Cloudflare dashboard → Web Analytics → add site → copy the token here.
  // Leave '' to keep analytics OFF (the beacon script simply won't render).
  cloudflareAnalyticsToken: '', // e.g. '01234567abcdef...'
} as const;

// The one Buttondown form action, reused by every signup surface.
export const BUTTONDOWN_ACTION = `https://buttondown.com/api/emails/embed-subscribe/${SITE.buttondownUser}`;

// Single section: premed. (Cosmology/space was removed — this is a body-science blog.)
export const SECTIONS = {
  premed: {
    label: 'Premed',
    wordmark: 'Overcurious',
    href: '/', // home is the archive; posts live at /premed/<slug>
    intro: 'How the body actually works — one mechanism at a time.',
    keywords: 'premed, human biology, physiology, disease explained, how the body works',
  },
} as const;

export type SectionKey = keyof typeof SECTIONS;
