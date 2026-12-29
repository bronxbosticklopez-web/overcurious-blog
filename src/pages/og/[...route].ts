import { OGImageRoute } from 'astro-og-canvas';
import { getCollection } from 'astro:content';
import { SECTIONS } from '../../consts';

const posts = await getCollection('posts', (p) => !p.data.draft);

// One OG PNG per post: title on the section's accent. Static, built at build time.
const pages = Object.fromEntries(posts.map((p) => [p.id, p]));

const ACCENT = { premed: '#0F766E' } as const;

export const { getStaticPaths, GET } = await OGImageRoute({
  param: 'route',
  pages,
  getImageOptions: (_id, post: (typeof posts)[number]) => ({
    title: post.data.title,
    description: SECTIONS[post.data.section].wordmark,
    bgGradient: [hexToRgb(ACCENT[post.data.section]), hexToRgb(darken(ACCENT[post.data.section]))],
    padding: 80,
    font: {
      title: { color: [255, 255, 255], size: 64, weight: 'Bold', lineHeight: 1.1 },
      description: { color: [235, 235, 245], size: 26, weight: 'Normal' },
    },
  }),
});

function hexToRgb(hex: string): [number, number, number] {
  const n = parseInt(hex.slice(1), 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}
function darken(hex: string): string {
  const [r, g, b] = hexToRgb(hex);
  const f = 0.62;
  const h = (v: number) => Math.round(v * f).toString(16).padStart(2, '0');
  return `#${h(r)}${h(g)}${h(b)}`;
}
