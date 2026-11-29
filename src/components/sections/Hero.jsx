import { useCallback, useEffect, useRef, useState } from 'react';
import { personalInfo, projects } from '../../data/mock';
import { Signature } from '../ui/Signature';
import { Squiggle } from '../ui/Squiggle';
import { MailIcon, ArrowDownIcon, ArrowUpRightIcon, GithubIcon } from '../icons';
import skyHero from '../../assets/sky/sky-hero.webp';
import skyHeroPortrait from '../../assets/sky/sky-hero-portrait.webp';
import ditherFade from '../../assets/sky/dither-fade.png';
import palateLogo from '../../assets/logos/projects/palate.svg';
import nexusLogo from '../../assets/logos/projects/nexus.svg';
import motionLogo from '../../assets/logos/projects/motion-icons.png';
import animbitsLogo from '../../assets/logos/projects/animbits.svg';
import { tagTone } from '../../lib/tags';
import './Hero.css';

const CYCLE_MS = 6000;

/* Each project's own logo, taken from its live site. The CLI has no logo,
   so it gets a terminal prompt in the npm-package style. */
const LOGOS = {
  9: { src: palateLogo, tone: 'light' },
  8: { src: nexusLogo, tone: 'dark' },
  2: { src: motionLogo, tone: 'light', pad: 4 },
  1: { src: animbitsLogo, tone: 'light', pad: 4 },
};

function ProjectLogo({ id, size = 'md' }) {
  const logo = LOGOS[id];
  if (!logo) {
    return (
      <span className={`viewer-logo is-dark is-${size}`} aria-hidden="true">
        <span className="viewer-prompt">&gt;_</span>
      </span>
    );
  }
  return (
    <span className={`viewer-logo is-${logo.tone} is-${size}`} aria-hidden="true" style={logo.pad ? { padding: logo.pad } : undefined}>
      <img src={logo.src} alt="" width="40" height="40" decoding="async" />
    </span>
  );
}

/* Real totals across the published npm packages (api.npmjs.org, Nov 2026):
   motion-icons-react 14,495 + create-vite-shadcn-app 1,215 + @palate/cli 571 */
const NPM_TOTAL = '16K+';
const items = projects;

const hostOf = (url) => {
  try {
    return new URL(url).hostname.replace(/^www\./, '');
  } catch {
    return url;
  }
};

function PlayPauseIcon({ playing }) {
  return playing ? (
    <svg viewBox="0 0 16 16" aria-hidden="true" className="h-3.5 w-3.5"><rect x="4" y="3" width="2.6" height="10" rx="1" fill="currentColor" /><rect x="9.4" y="3" width="2.6" height="10" rx="1" fill="currentColor" /></svg>
  ) : (
    <svg viewBox="0 0 16 16" aria-hidden="true" className="h-3.5 w-3.5"><path d="M5 3.4v9.2a.8.8 0 0 0 1.2.7l7.4-4.6a.8.8 0 0 0 0-1.4L6.2 2.7A.8.8 0 0 0 5 3.4Z" fill="currentColor" /></svg>
  );
}

function NpmMark() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="h-4 w-4">
      <path fill="currentColor" d="M3 6h18v10h-9v2H8v-2H3V6Zm2 2v6h3V9h2v5h1V8H5Zm8 0v8h3v-2h3V8h-6Zm2 2h2v2h-2v-2Z" />
    </svg>
  );
}

function Viewer() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [hovering, setHovering] = useState(false);
  const [visible, setVisible] = useState(true);
  const [reduced, setReduced] = useState(false);
  const rootRef = useRef(null);
  const tabRefs = useRef([]);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setReduced(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  useEffect(() => {
    const el = rootRef.current;
    if (!el || !('IntersectionObserver' in window)) return;
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.25 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const playing = !paused && !hovering && visible && !reduced;

  useEffect(() => {
    if (!playing) return;
    const t = setTimeout(() => setActive((i) => (i + 1) % items.length), CYCLE_MS);
    return () => clearTimeout(t);
  }, [playing, active]);

  const select = useCallback((i) => {
    setActive(i);
    tabRefs.current[i]?.focus();
  }, []);

  const onKeyDown = (e) => {
    const last = items.length - 1;
    const fwd = active === last ? 0 : active + 1;
    const back = active === 0 ? last : active - 1;
    const next = { ArrowDown: fwd, ArrowRight: fwd, ArrowUp: back, ArrowLeft: back, Home: 0, End: last }[e.key];
    if (next === undefined) return;
    e.preventDefault();
    select(next);
  };

  const p = items[active];

  return (
    <div
      ref={rootRef}
      className={`viewer ${playing ? 'is-playing' : ''}`}
      style={{ '--cycle': `${CYCLE_MS}ms` }}
      onMouseEnter={() => setHovering(true)}
      onMouseLeave={() => setHovering(false)}
    >
      {/* Title bar */}
      <div className="viewer-bar">
        <div className="viewer-crumb">
          <img src={personalInfo.avatar} alt="" width="22" height="22" className="viewer-avatar" />
          <span className="font-medium text-ink">{personalInfo.name}</span>
          <span aria-hidden="true" className="viewer-slash">/</span>
          <span>Shipped work</span>
        </div>
        <div className="viewer-controls">
          <span className="num viewer-count">
            {String(active + 1).padStart(2, '0')}
            <span className="viewer-count-total"> / {String(items.length).padStart(2, '0')}</span>
          </span>
          <button
            type="button"
            className="viewer-ctrl"
            onClick={() => setPaused((v) => !v)}
            aria-pressed={paused}
            aria-label={paused ? 'Play the project tour' : 'Pause the project tour'}
            disabled={reduced}
          >
            <PlayPauseIcon playing={!paused && !reduced} />
          </button>
        </div>
      </div>

      <div className="viewer-body">
        {/* Project list */}
        <div className="viewer-side">
          <div className="viewer-list" role="tablist" aria-label="Projects" aria-orientation="vertical" onKeyDown={onKeyDown}>
            {items.map((it, i) => (
              <button
                key={it.id}
                ref={(el) => (tabRefs.current[i] = el)}
                id={`viewer-tab-${it.id}`}
                role="tab"
                type="button"
                aria-selected={i === active}
                aria-controls="viewer-panel"
                tabIndex={i === active ? 0 : -1}
                className="viewer-item"
                onClick={() => setActive(i)}
              >
                <ProjectLogo id={it.id} />
                <span className="viewer-item-text">
                  <span className="viewer-item-name">{it.title}</span>
                  <span className="viewer-item-tag">{it.tagline}</span>
                </span>
                <span className="viewer-tick" aria-hidden="true"><span key={`${active}-${playing}`} /></span>
              </button>
            ))}
          </div>
          <dl className="viewer-glance">
            <div>
              <dt>npm downloads</dt>
              <dd className="num">{NPM_TOTAL}</dd>
            </div>
            <div>
              <dt>Projects live</dt>
              <dd className="num">{items.length}</dd>
            </div>
          </dl>
          <a className="viewer-more" href={`https://github.com/${personalInfo.github}`} target="_blank" rel="noopener noreferrer">
            <GithubIcon className="h-4 w-4" />
            More on GitHub
            <ArrowUpRightIcon className="ml-auto h-3.5 w-3.5 text-muted" />
          </a>
        </div>

        {/* Active project */}
        <div className="viewer-stage" id="viewer-panel" role="tabpanel" aria-labelledby={`viewer-tab-${p.id}`}>
          <div className="viewer-head" key={p.id}>
            <div className="min-w-0">
              <div className="flex items-center gap-2.5">
                <p className="viewer-title">{p.title}</p>
                {p.stat?.value === 'New' ? <span className="viewer-badge">New</span> : <span className="viewer-year num">{p.year}</span>}
              </div>
              <p className="viewer-tagline">{p.tagline}</p>
            </div>
            <div className="viewer-actions">
              {p.githubUrl && (
                <a className="viewer-btn" href={p.githubUrl} target="_blank" rel="noopener noreferrer" aria-label={`${p.title} source code on GitHub`}>
                  <GithubIcon className="h-4 w-4" /> Code
                </a>
              )}
              {p.npmUrl && p.npmUrl !== p.liveUrl && (
                <a className="viewer-btn" href={p.npmUrl} target="_blank" rel="noopener noreferrer" aria-label={`${p.title} on npm`}>
                  <NpmMark /> npm
                </a>
              )}
              <a className="viewer-btn is-primary" href={p.liveUrl} target="_blank" rel="noopener noreferrer">
                Visit <span className="viewer-host">{hostOf(p.liveUrl)}</span> <ArrowUpRightIcon className="h-4 w-4" />
              </a>
            </div>
          </div>

          <div className="viewer-facts" key={`f-${p.id}`}>
            {p.stat && p.stat.value !== 'New' && (
              <span className="viewer-stat">
                <span className="num font-semibold text-ink">{p.stat.value}</span> {p.stat.label}
              </span>
            )}
            {p.technologies.map((t) => (
              <span key={t} className="tag" data-tone={tagTone(t)}>{t}</span>
            ))}
          </div>

          <div className="viewer-shot">
            {items.map((it, i) => (
              <img
                key={it.id}
                src={it.image}
                alt={i === active ? `${it.title}: the live site` : ''}
                aria-hidden={i === active ? undefined : true}
                width="1200"
                height="675"
                loading={i === 0 ? 'eager' : 'lazy'}
                decoding="async"
                fetchPriority={i === 0 ? 'high' : undefined}
                className={i === active ? 'is-active' : ''}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Hero() {
  return (
    <section id="hero" className="hero" aria-labelledby="hero-title">
      <div className="container-page hero-lockup">
        <h1 id="hero-title" className="hero-title h-two-tone">
          I build web products <span className="tone-2">that feel <span className="hero-good">good<Squiggle className="hero-squiggle" /></span> to use.</span>
        </h1>
        <p className="hero-lead">
          Full stack developer at Advran. I ship interfaces, APIs and the ML models behind them.
        </p>
        <div className="hero-actions">
          <a className="btn-primary" href={`mailto:${personalInfo.email}`}>
            <MailIcon className="btn-icon" /> Email me
          </a>
          <a className="btn-secondary" href="#experience">
            <ArrowDownIcon className="btn-icon" /> See my experience
          </a>
        </div>
      </div>

      <div className="hero-sky" style={{ '--sky': `url(${skyHero})`, '--sky-portrait': `url(${skyHeroPortrait})`, '--dither': `url(${ditherFade})` }}>
        <div className="hero-sky-photo" aria-hidden="true" />
        <div className="hero-sky-dither" aria-hidden="true" />
        <div className="container-page hero-sky-inner">
          <div className="hero-sign" data-signature>
            <Signature text="Garvit Joshi" fontSize={36} duration={1.1} delay={0.35} label="Signed, Garvit Joshi" />
          </div>
          <Viewer />
        </div>
      </div>
    </section>
  );
}
