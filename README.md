# Garvit Joshi · Portfolio

The personal site of **Garvit Joshi**, full stack developer at Advran. I build web products, from the interface down to the ML models behind them.

**Live:** [garvit.me](https://www.garvit.me/) · **2025 site:** [garvit.me/archive](https://www.garvit.me/archive)

![Preview](public/og-image.png)

## What's inside

- **Hero.** A real CC0 sky photo that dissolves into the page through an ordered dither, a hand-drawn animated signature, and a project viewer. The viewer has a sidebar of real project logos, autoplays, and pauses on hover, off-screen and under reduced motion.
- **Experience** before work, the way an employer reads it. Each role is a tab. The Advran card shows the results from the résumé (the voice-detection dot grid, the PII model's range, 20+ client sites), and the internships show what shipped.
- **Work.** An asymmetric bento of palate, Nexus, Motion Icons, AnimBits and create-vite-shadcn-app, with real screenshots, npm numbers and a copyable `npx` command.
- **About.** Education, achievements, skills as pastel tags, and a live GitHub contribution graph (cached for an hour).
- **Contact** on the sky again, with copy-to-clipboard and local time in India.
- **Footer.** A signed sign-off, a "Now" card, stamps that open the archive, and the name cut out of the sky photo.
- **Archive.** The 2025 postal-themed site and its Lab (the Postmarked stamp tool) are kept as their own app at `/archive`.

### Design details

- **Type:** [Allo](https://allo.joshpuckett.me) by Josh Puckett (OFL) for everything. The signature is set in Lastoria and drawn stroke by stroke with opentype.js, after the componentry.dev Signature component.
- **Icons:** drawn for this site with the draw-icons skill: 1.5 stroke, squircle corners and a soft duotone tint that sections can turn pastel through `--icon-tint`. The rules are in [`icons.yaml`](icons.yaml), the sources in `src/assets/icons/source/`. Only the GitHub, LinkedIn and X logos stay official.
- **Tags:** one pastel tone per technology, loosely after its brand colour, so a tool looks the same everywhere ([`src/lib/tags.js`](src/lib/tags.js)).
- **Motion:** after Emil Kowalski's and Jakub Krehel's rules. Strong ease-out curves, UI motion under 300ms, `scale(0.97)` on press, no animation on repeated keyboard actions, and reduced motion respected throughout.
- **Stickers:** a few from [Trazo](https://trazo.akoder.xyz) (MIT).

## Tech stack

| | |
|---|---|
| Framework | React 19, React Router 7 |
| Build | Vite 8 (two apps: the site and `/archive`) |
| Styling | Tailwind CSS 3 with CSS-variable design tokens |
| Motion | Framer Motion, CSS transitions, Lenis smooth scroll |
| Icons | Custom drawn set (draw-icons) |
| Analytics | Vercel Analytics and Speed Insights |

## Getting started

Requires **Node 20.19+** (or 22.12+).

```bash
git clone https://github.com/Garvit1000/portfolio-main.git
cd portfolio-main
npm install
npm run dev
```

The dev server runs at <http://localhost:5173>, and serves the archive at <http://localhost:5173/archive> too.

On Windows, if PowerShell says "running scripts is disabled", run `Set-ExecutionPolicy -Scope CurrentUser RemoteSigned` once, or use `npm.cmd`.

## Scripts

| Command | What it does |
|---|---|
| `npm run dev` | Dev server for the site, with `/archive` mounted inside it |
| `npm run dev:archive` | The archive on its own (port 5174) |
| `npm run build` | Builds the site into `dist/` and the archive into `dist/archive/` |
| `npm run preview` | Serves the production build locally, archive included |

## Project structure

```
src/
├── App.jsx                   # Routes: / (old /lab links forward to /archive/lab)
├── index.css                 # Base styles, tags, icon tint
├── styles/tokens.css         # Design tokens: colours, type, radii, shadows, buttons
├── data/mock.js              # All content: bio, projects, experience, links
├── lib/tags.js               # Pastel tone per technology
├── assets/icons/             # Drawn icons: source/ (edit these) + built SVGs
├── components/
│   ├── Header.jsx
│   ├── icons.jsx             # The icon set every section imports
│   ├── stickers.jsx          # Trazo stickers in use
│   ├── ui/Signature.jsx      # Animated signature
│   └── sections/             # Hero, Experience, Work, About, Contact, Footer (+ CSS)
└── pages/Home.jsx
archive/                      # The 2025 site, built to /archive (frozen)
icons.yaml                    # Icon style rules (draw-icons)
```

## Editing content

Almost everything lives in [`src/data/mock.js`](src/data/mock.js): name, bio, education, skills, projects (screenshots in `src/assets/`, logos in `src/assets/logos/projects/`), experience (logos in `src/assets/logos/`) and social links.

Project screenshots should be about 1200px wide. Anything larger is wasted, because the viewer renders them at around 760px.

To add an icon, draw it with the draw-icons skill, run `build`, and export it from [`src/components/icons.jsx`](src/components/icons.jsx).

## Deployment

Deployed on Vercel. `vercel.json` sends `/archive/*` to the archive's own `index.html`, redirects the old `/lab` links there, and rewrites everything else to the site.

When you change `public/og-image.png`, bump the `?v=` query on the `og:image` URLs in `index.html`. Link previews on Discord, Slack and LinkedIn are cached by URL. The archive keeps its own `og-image-2025.png`.

## License

MIT. See [LICENSE](LICENSE). Allo and Lastoria keep their own licences.

## Contact

**Garvit Joshi** · [garvitjoshi543@gmail.com](mailto:garvitjoshi543@gmail.com) · [LinkedIn](https://linkedin.com/in/garvit-joshi1) · [GitHub](https://github.com/Garvit1000) · [X](https://x.com/Garvit1000)
