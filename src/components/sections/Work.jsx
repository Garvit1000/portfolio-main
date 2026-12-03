import { SpecimenHeading } from '../ui/SpecimenHeading';
import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ProjectName } from '../ui/ProjectName';
import { projects } from '../../data/mock';
import { ArrowRightIcon, ArrowUpRightIcon, GithubIcon, ArchiveIcon, CopyIcon, CheckIcon } from '../icons';
import { LightningBolt } from '../stickers';
import { PalateVisual, NexusVisual, MotionVisual, CliVisual, AnimBitsVisual } from './WorkVisuals';
import './Work.css';

/* Work: an asymmetric bento. palate, the newest and the flagship, leads (two rows).
   Nexus and Motion Icons stack beside it; the inverted CLI tile and AnimBits share the last
   row. Every tile: name + tagline, its real figure, a picture of the shipped thing, links.
   Each demo shows a focused interaction or product detail (WorkVisuals.jsx). */

const byId = Object.fromEntries(projects.map((p) => [p.id, p]));
const PALATE = byId[9];
const NEXUS = byId[8];
const MOTION = byId[2];
const ANIMBITS = byId[1];
const CLI = byId[5];

/* Visit · Code · npm as small labelled pills; Code only when there is a repo. */
function Links({ project, dark = false, caseStudy }) {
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
      {caseStudy && (
        <li>
          <Link to={caseStudy} className="work-link work-link--case-study">
            Read case study <ArrowRightIcon className="h-4 w-4" />
          </Link>
        </li>
      )}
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
function Caption({ project, id, dark = false }) {
  return (
    <div className="work-cap">
      <div className="min-w-0">
        <h3 id={id} className="work-name"><ProjectName project={project} /></h3>
        <p className={`work-tagline ${dark ? 'is-dark' : ''}`}>{project.tagline}</p>
      </div>
      <Stat stat={project.stat} dark={dark} />
    </div>
  );
}

/* Copy a command; the button reports its state to screen readers too. */
function useCopy() {
  const [status, setStatus] = useState('');
  const timer = useRef();
  useEffect(() => () => clearTimeout(timer.current), []);
  const copy = async (text) => {
    let result = 'Copied to clipboard';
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
      try {
        if (!document.execCommand('copy')) result = 'Could not copy. Select the command to copy it.';
      } catch {
        result = 'Could not copy. Select the command to copy it.';
      } finally {
        ta.remove();
      }
    }
    setStatus(result);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setStatus(''), 2000);
  };
  return [status, copy];
}

function Command({ text }) {
  const [status, copy] = useCopy();
  const copied = status === 'Copied to clipboard';
  return (
    <div className="work-cmd">
      <code className="min-w-0 flex-1">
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
      <span className="sr-only" aria-live="polite">{status}</span>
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
            <h3 id="work-palate" className="work-name work-name--lead"><ProjectName project={PALATE} /></h3>
            <p className="work-tagline work-tagline--lead">{PALATE.tagline}, {PALATE.year}.</p>
          </div>
          <Stat stat={PALATE.stat} sticker={<LightningBolt size={38} rotate={12} className="work-bolt" />} />
        </div>
        <p className="work-desc">
          Pin feedback to an element in the running app. palate gives your coding agent that context
          for the next edit and learns design rules from the changes you keep.
        </p>
        <Links project={PALATE} caseStudy="/work/palate" />
      </div>
      <div className="work-slot work-slot--lead">
        <PalateVisual />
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
        <Caption project={CLI} id="work-cli" dark />
        <Links project={CLI} dark />
        <Command text="npx create-vite-shadcn-app" />
      </div>
      <div className="work-slot">
        <CliVisual />
      </div>
    </article>
  );
}

function AnimBitsTile() {
  return (
    <article className="work-tile work-tile--e" aria-labelledby="work-animbits">
      <div className="work-pad work-pad--side">
        <Caption project={ANIMBITS} id="work-animbits" />
        <p className="work-desc work-desc--small">
          Framer Motion components in TypeScript, each installed with one shadcn CLI command.
        </p>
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
          <SpecimenHeading id="work-title" className="h2 h-two-tone lg:col-span-8">
            Things I&rsquo;ve shipped.
            <br />
            <span className="tone-2">Open source and in production.</span>
          </SpecimenHeading>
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
