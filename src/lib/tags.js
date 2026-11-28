/* One pastel tone per technology, loosely after each tool's own brand colour,
   so a tag reads the same everywhere it appears (hero, experience, about).
   The tones live in index.css as .tag[data-tone]. */
const TONES = {
  React: 'sky',
  'React Native': 'sky',
  TypeScript: 'sky',
  Python: 'sky',
  PostgreSQL: 'sky',
  'Next.js': 'stone',
  'shadcn/ui': 'stone',
  Express: 'stone',
  'C++': 'stone',
  CLI: 'stone',
  Astro: 'lilac',
  WavLM: 'lilac',
  'Model fine-tuning': 'lilac',
  'AI/ML': 'lilac',
  JavaScript: 'butter',
  Vite: 'butter',
  Firebase: 'butter',
  'Tailwind CSS': 'mint',
  MCP: 'mint',
  'Node.js': 'sage',
  MongoDB: 'sage',
  Playwright: 'sage',
  'TanStack Router': 'peach',
  Zustand: 'peach',
  PyTorch: 'peach',
  Redis: 'rose',
  'Framer Motion': 'rose',
};

const FALLBACK = ['sky', 'lilac', 'butter', 'mint', 'sage', 'peach', 'rose'];

export function tagTone(name) {
  if (TONES[name]) return TONES[name];
  let h = 0;
  for (const c of name) h = (h * 31 + c.charCodeAt(0)) >>> 0;
  return FALLBACK[h % FALLBACK.length];
}
