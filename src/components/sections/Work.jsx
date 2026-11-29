import { useEffect, useRef, useState } from 'react';
import { projects } from '../../data/mock';
import { ArrowUpRightIcon, GithubIcon, ArchiveIcon, CopyIcon, CheckIcon } from '../icons';
import { LightningBolt, CurlyArrow } from '../stickers';
import { NexusVisual, MotionVisual, CliVisual, AnimBitsVisual } from './WorkVisuals';
import './Work.css';

/* Work: an asymmetric bento. palate, the newest and the flagship, leads (cols 1–8, two rows).
   Nexus and Motion Icons stack beside it; the inverted CLI tile and AnimBits share the last
   row. Every tile: name + tagline, its real figure, a picture of the shipped thing, links.
   palate shows its real screenshot; the smaller tiles show live visuals (WorkVisuals.jsx),
   which read at tile size where a shrunken screenshot would not. */

const byId = Object.fromEntries(projects.map((p) => [p.id, p]));
const PALATE = byId[9];
const NEXUS = byId[8];
const MOTION = byId[2];
const ANIMBITS = byId[1];
const CLI = byId[5];

/* A detail crop of a screenshot: box = [x, y, w, h] in source pixels, always shown whole
   (nothing cut at the frame edge). If the slot runs taller than the crop, the frame's fill
   continues the screenshot's own background around it. */
function Shot({ src, alt, size = [1200, 675], box, fill, align = 'start', className = '' }) {
  const [W, H] = size;
  const [x, y, w, h] = box;
  return (
    <div
      className={`work-shot ${className}`}
      style={{ background: fill, justifyContent: align === 'center' ? 'center' : 'flex-start' }}
    >
      <div className="work-shot-crop" style={{ aspectRatio: `${w} / ${h}` }}>
        <img
          src={src}
          alt={alt}
          width={W}
          height={H}
          loading="lazy"
          decoding="async"
          style={{
            width: `${(W / w) * 100}%`,
            left: `${(-x / w) * 100}%`,
            top: `${(-y / h) * 100}%`,
          }}
        />
      </div>
    </div>
  );
}

/* Visit · Code · npm as small labelled pills; Code only when there is a repo. */
function Links({ project, dark = false }) {
  const name = project.title;
  const items = [
    { href: project.liveUrl, label: 'Visit', aria: `Visit ${name}`, Icon: ArrowUpRightIcon },
    project.githubUrl && { href: project.githubUrl, label: 'Code', aria: `${name} source on GitHub`, Icon: GithubIcon },
    project.npmUrl && project.npmUrl !== project.liveUrl && {
      href: project.npmUrl, label: 'npm', aria: `${name} on npm`, Icon: ArchiveIcon,
    },
  ].filter(Boolean);
  // When the live link is the npm page (the CLI), call it what it is.
  if (project.liveUrl === project.npmUrl) {
    items[0] = { ...items[0], label: 'npm', aria: `${name} on npm`, Icon: ArchiveIcon };
  }
  return (
    <ul className={`work-links ${dark ? 'is-dark' : ''}`} aria-label={`${name} links`}>
      {items.map(({ href, label, aria, Icon }) => (
        <li key={label}>
          <a href={href} target="_blank" rel="noreferrer" aria-label={aria} className="work-link">
            <Icon className="h-4 w-4" aria-hidden="true" />
            {label}
          </a>
        </li>
      ))}
    </ul>
  );
}

function Stat({ stat, dark = false, sticker = null }) {
  return (
    <p className={`work-stat num ${dark ? 'is-dark' : ''}`}>
      <span className="work-stat-value">{sticker}{stat.value}</span>
      <span className="work-stat-label">{stat.label}</span>
    </p>
  );
}

/* Name in ink, tagline in grey, the figure top-right. */
function Caption({ project, id, dark = false, nowrap = false }) {
  return (
    <div className="work-cap">
      <div className="min-w-0">
        <h3 id={id} className={`work-name ${nowrap ? 'work-name--nowrap' : ''}`}>{nowrap ? project.title.replace(/-/g, '‑') : project.title}</h3>
        <p className={`work-tagline ${dark ? 'is-dark' : ''}`}>{project.tagline}</p>
      </div>
      <Stat stat={project.stat} dark={dark} />
    </div>
  );
}

/* Copy a command; the button reports its state to screen readers too. */
function useCopy() {
  const [copied, setCopied] = useState(false);
  const timer = useRef();
  useEffect(() => () => clearTimeout(timer.current), []);
  const copy = async (text) => {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.setAttribute('readonly', '');
      ta.style.position = 'absolute';
      ta.style.left = '-9999px';
      document.body.appendChild(ta);
      ta.select();
      try { document.execCommand('copy'); } catch { /* nothing more to try */ }
      ta.remove();
    }
    setCopied(true);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setCopied(false), 1600);
  };
  return [copied, copy];
}

function Command({ text }) {
  const [copied, copy] = useCopy();
  return (
    <div className="work-cmd">
      <code className="min-w-0 flex-1 truncate">
        <span aria-hidden="true" className="work-cmd-prompt">$</span> {text}
      </code>
      <button
        type="button"
        onClick={() => copy(text)}
        className="work-cmd-copy"
        aria-label={copied ? 'Copied' : `Copy command: ${text}`}
      >
        {copied ? <CheckIcon className="h-4 w-4" /> : <CopyIcon className="h-4 w-4" />}
      </button>
      <span className="sr-only" aria-live="polite">{copied ? 'Copied to clipboard' : ''}</span>
    </div>
  );
}

/* ── Tiles ─────────────────────────────────────────────── */

function PalateTile() {
  return (
    <article className="work-tile work-tile--lead" aria-labelledby="work-palate">
      <div className="work-pad">
        <div className="work-cap">
          <div className="min-w-0">
            <h3 id="work-palate" className="work-name work-name--lead">{PALATE.title}</h3>
            <p className="work-tagline work-tagline--lead">{PALATE.tagline}, {PALATE.year}.</p>
          </div>
          <Stat stat={PALATE.stat} sticker={<LightningBolt size={38} rotate={12} className="work-bolt" />} />
        </div>
        <p className="work-desc">
          Your coding agent gets a screen 80% of the way; palate does the last 20%, checking every
          state and detail against your taste. It runs as an MCP server inside the agent you already use.
        </p>
        <Links project={PALATE} />
      </div>
      <div className="work-slot work-slot--lead">
        <Shot
          src={PALATE.image}
          size={[1600, 900]}
          box={[310, 140, 980, 612]}
          fill="#5d6863"
          align="center"
          alt="palate.sh: 'Design intelligence for coding agents, and it grows with you.', a waitlist form, and the agents it works inside: Claude Code, Codex, Cursor, Windsurf, Gemini CLI."
          className="work-shot--frame"
        />
      </div>
    </article>
  );
}

function NexusTile() {
  return (
    <article className="work-tile work-tile--b" aria-labelledby="work-nexus">
      <div className="work-pad">
        <Caption project={NEXUS} id="work-nexus" />
        <Links project={NEXUS} />
      </div>
      <div className="work-slot">
        <NexusVisual />
      </div>
    </article>
  );
}

function MotionTile() {
  return (
    <article className="work-tile work-tile--c work-tile--tint" aria-labelledby="work-motion">
      <div className="work-pad">
        <Caption project={MOTION} id="work-motion" />
        <Links project={MOTION} />
      </div>
      <div className="work-slot">
        <MotionVisual />
      </div>
    </article>
  );
}

function CliTile() {
  return (
    <article className="work-tile work-tile--d work-tile--dark" aria-labelledby="work-cli">
      <div className="work-pad">
        <Caption project={CLI} id="work-cli" dark nowrap />
        <Links project={CLI} dark />
        <div className="work-cmd-wrap">
          <span className="work-try" aria-hidden="true">
            <span className="work-try-text">try it</span>
            <CurlyArrow size={72} rotate={112} />
          </span>
          <Command text="npx create-vite-shadcn-app" />
        </div>
      </div>
      <div className="work-slot">
        <CliVisual />
      </div>
    </article>
  );
}

/* The categories AnimBits ships, as named on its site */
const ANIMBITS_CATEGORIES = ['Text', 'Icons', 'Lists', 'Cards', 'Buttons', 'Transitions', 'Loaders', 'Pages', 'Hooks'];

function AnimBitsTile() {
  return (
    <article className="work-tile work-tile--e" aria-labelledby="work-animbits">
      <div className="work-pad work-pad--side">
        <Caption project={ANIMBITS} id="work-animbits" />
        <p className="work-desc work-desc--small hidden lg:block">
          Framer Motion components in TypeScript, each installed with one shadcn CLI command.
        </p>
        <ul className="work-cats" aria-label="Component categories">
          {ANIMBITS_CATEGORIES.map((c) => <li key={c}>{c}</li>)}
        </ul>
        <Links project={ANIMBITS} />
      </div>
      <div className="work-slot work-slot--side">
        <AnimBitsVisual />
      </div>
    </article>
  );
}

export default function Work() {
  return (
    <section id="work" aria-labelledby="work-title" className="section bg-bg">
      <div className="container-page">
        <header className="grid gap-4 lg:grid-cols-12 lg:items-end">
          <h2 id="work-title" className="h2 h-two-tone lg:col-span-8">
            Things I&rsquo;ve shipped.
            <br />
            <span className="tone-2">Open source and in production.</span>
          </h2>
          <p className="lead max-w-[36ch] lg:col-span-4 lg:col-start-9 lg:pb-2">
            A design tool for coding agents, an AI assistant for the terminal, two React libraries and a CLI
            with 16K+ npm downloads between them.
          </p>
        </header>

        <div className="work-grid" style={{ marginTop: 'var(--s-7)' }}>
          <PalateTile />
          <NexusTile />
          <MotionTile />
          <CliTile />
          <AnimBitsTile />
        </div>
      </div>
    </section>
  );
}
