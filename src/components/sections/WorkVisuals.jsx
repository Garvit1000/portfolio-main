import { useRef, useState } from 'react';
import { ArrowRightIcon, CheckIcon } from '../icons';
import palateArtwork from '../../assets/palate-wivenhoe.jpg';
import palateLogo from '../../assets/logos/projects/palate.svg';
import './WorkVisuals.css';

/* Live product fragments for the Work tiles, in place of screenshots.
   Each fragment sits straight in its tile (no card inside a card) and runs off
   the tile's bottom edge, so only filler rows are cut, never words. Content
   comes from each project's own site and README. One motion per tile, on
   hover or interaction, and none under reduced motion. */

// Compact version of the PointDemo on palate.sh.
export function PalateVisual() {
  const [applied, setApplied] = useState(false);

  return (
    <div className="wv-frame wv-palate" data-applied={applied}>
      <div className="wv-palate-sitebar">
        <a className="wv-palate-brand" href="https://palate.sh" target="_blank" rel="noreferrer">
          <img src={palateLogo} width="17" height="17" alt="" />
          palate
        </a>
        <a href="https://palate.sh/#demo" target="_blank" rel="noreferrer">See it work</a>
        <a href="https://palate.sh/docs" target="_blank" rel="noreferrer">Docs</a>
      </div>
      <div className="wv-palate-stage">
        {/* Wivenhoe Park, Essex (1816), John Constable, National Gallery of Art. */}
        <img className="wv-palate-art" src={palateArtwork} width="2400" height="1296" alt="" loading="lazy" decoding="async" />
        <div className="wv-palate-page">
          <div className="wv-palate-selection">
            <p className="wv-palate-headline">Design intelligence for coding agents, and it grows with you.</p>
            <span className="wv-palate-pin" aria-hidden="true">
              {applied ? <CheckIcon className="h-3.5 w-3.5" /> : '1'}
            </span>
          </div>
          <p className="wv-palate-summary">Your agent gets a screen 80% of the way. palate helps finish the last 20%.</p>
          <a className="wv-palate-join" href="https://palate.sh/#signup" target="_blank" rel="noreferrer">
            Join the waitlist <ArrowRightIcon className="h-4 w-4" />
          </a>
        </div>
      </div>
      <div className="wv-palate-request">
        <span className="wv-palate-pin" aria-hidden="true">
          {applied ? <CheckIcon className="h-3.5 w-3.5" /> : '1'}
        </span>
        <div className="wv-palate-note">
          <p className="wv-palate-status" role="status">{applied ? 'Headline updated' : 'Pinned to headline'}</p>
          <p className="wv-palate-feedback">Make the headline semibold so it reads first.</p>
        </div>
        <button type="button" onClick={() => setApplied((value) => !value)}>
          {applied ? 'Reset preview' : 'Apply change'}
          {!applied && <ArrowRightIcon className="h-4 w-4" />}
        </button>
      </div>
    </div>
  );
}

/* ── Nexus: one request, planned and checked ─────────────────────── */
const NEXUS_STEPS = [
  { label: 'Plan', command: 'df -h /', note: 'Check available disk space before proposing a change.' },
  { label: 'Review', command: 'sudo apt autoremove', note: 'Validate the command and ask for confirmation before running it with sudo.' },
  { label: 'Recheck', command: 'df -h /', note: 'Check disk space again to verify the result.' },
];

export function NexusVisual() {
  const [stage, setStage] = useState(0);
  const step = NEXUS_STEPS[stage];

  return (
    <div className="wv-frame wv-nexus">
      <div className="wv-chrome">
        <span className="wv-lights" aria-hidden="true"><i /><i /><i /></span>
        <span className="wv-chrome-title">Session preview</span>
      </div>
      <div className="wv-nexus-body">
        <p className="wv-ask"><span aria-hidden="true">›</span> Clear old packages and free some space</p>
        <div className="wv-nexus-steps" role="group" aria-label="Session steps">
          {NEXUS_STEPS.map(({ label }, index) => (
            <button type="button" key={label} aria-pressed={stage === index} onClick={() => setStage(index)}>{label}</button>
          ))}
        </div>
        <div className="wv-nexus-detail" role="status">
          <code>{step.command}</code>
          <p>{step.note}</p>
        </div>
      </div>
    </div>
  );
}

/* ── Motion Icons: five presets, and the file that uses one ──────── */
/* Icon geometry from Lucide (ISC), which Motion Icons is built on. */
const MOTION_ICONS = [
  { name: 'Heart', anim: 'heartbeat', d: ['M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z'] },
  { name: 'Bell', anim: 'wiggle', d: ['M10.268 21a2 2 0 0 0 3.464 0', 'M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326'] },
  { name: 'RefreshCw', anim: 'spin', d: ['M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8', 'M21 3v5h-5', 'M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16', 'M8 16H3v5'] },
  { name: 'Zap', anim: 'pulse', d: ['M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z'] },
  { name: 'Rocket', anim: 'bounce', d: ['M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z', 'm12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z', 'M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0', 'M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5'] },
];

export function MotionVisual() {
  const [selected, setSelected] = useState(MOTION_ICONS[1]);
  const [play, setPlay] = useState(0);

  return (
    <div className="wv-motion">
      <ul className="wv-keys" aria-label="Animation presets">
        {MOTION_ICONS.map((ic) => (
          <li key={ic.name}>
            <button
              type="button"
              className="wv-key"
              data-anim={ic.anim}
              aria-pressed={ic === selected}
              onClick={() => { setSelected(ic); setPlay((value) => value + 1); }}
            >
              <span className="wv-key-art">
                <svg key={ic === selected ? play : 'idle'} className={ic === selected && play > 0 ? 'wv-key-playing' : undefined} aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  {ic.d.map((d) => <path key={d} d={d} />)}
                </svg>
              </span>
              <span className="wv-key-label">{ic.anim}</span>
            </button>
          </li>
        ))}
      </ul>
      <div className="wv-frame wv-file">
        <div className="wv-file-tab">App.jsx</div>
        <pre className="wv-file-code" aria-live="polite">
          &lt;<span className="wv-c-t">MotionIcon</span>{'\n  '}<span className="wv-c-a">name</span>=<span className="wv-c-s">"{selected.name}"</span>{'\n  '}<span className="wv-c-a">animation</span>=<span className="wv-c-s">"{selected.anim}"</span>{'\n'}/&gt;
        </pre>
      </div>
    </div>
  );
}

/* ── create-vite-shadcn-app: the questions, then what it sets up ──── */
const CLI_STEPS = ['Vite, React, Tailwind and shadcn/ui', 'Sign-in, sign-up and protected routes', 'User model synced with Clerk'];

export function CliVisual() {
  return (
    <div
      className="wv-frame wv-cli"
      role="img"
      aria-label="The CLI asks for a package manager, authentication and database, then sets up Vite, React, Tailwind and shadcn/ui, Clerk auth and a Prisma user model synced with Clerk."
    >
      <dl className="wv-cli-asks" aria-hidden="true">
        <div><dt>Package manager</dt><dd>npm</dd></div>
        <div><dt>Authentication</dt><dd>Clerk</dd></div>
        <div><dt>Database</dt><dd>PostgreSQL + Prisma</dd></div>
      </dl>
      <ul className="wv-cli-done" aria-hidden="true">
        {CLI_STEPS.map((s) => (
          <li key={s}>
            <svg className="wv-cli-check" viewBox="0 0 16 16"><path d="M3.5 8.5 6.5 11.5 12.5 5" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" /></svg>
            {s}
          </li>
        ))}
      </ul>
    </div>
  );
}

/* ── AnimBits: three of its components, working ──────────────────── */
/* Buttons · Magnetic + Ripple: the button leans toward the pointer and
   ripples where you press. Transform only; the ripple is one span. */
function MagneticButton() {
  const ref = useRef(null);
  const [ripples, setRipples] = useState([]);
  const move = (e) => {
    const el = ref.current;
    if (!el || e.pointerType !== 'mouse' || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const r = el.parentElement.getBoundingClientRect();
    const b = el.getBoundingClientRect();
    const dx = e.clientX - (b.left + b.width / 2);
    const dy = e.clientY - (b.top + b.height / 2);
    const lim = Math.min(r.width, r.height) / 6;
    const x = Math.max(-lim, Math.min(lim, dx * 0.28));
    const y = Math.max(-lim, Math.min(lim, dy * 0.38));
    el.style.transform = `translate(${x}px, ${y}px)`;
  };
  const leave = () => { if (ref.current) ref.current.style.transform = ''; };
  const press = (e) => {
    const b = ref.current.getBoundingClientRect();
    const id = Date.now();
    setRipples((rs) => [...rs.slice(-2), { id, x: e.clientX - b.left, y: e.clientY - b.top }]);
    setTimeout(() => setRipples((rs) => rs.filter((r) => r.id !== id)), 650);
  };
  return (
    <div className="wv-cell wv-cell--wide wv-magnet" onPointerMove={move} onPointerLeave={leave}>
      <button ref={ref} type="button" className="wv-magnet-btn" onPointerDown={press} aria-label="Magnetic button demo">
        <span className="wv-magnet-label">Get started</span>
        <span className="wv-magnet-chip" aria-hidden="true">
          <svg viewBox="0 0 16 16"><path d="M3.5 8h9M9 4.5 12.5 8 9 11.5" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" /></svg>
          <svg viewBox="0 0 16 16"><path d="M3.5 8h9M9 4.5 12.5 8 9 11.5" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" /></svg>
        </span>
        {ripples.map((r) => <span key={r.id} className="wv-ripple" style={{ left: r.x, top: r.y }} />)}
      </button>
      <span className="wv-cell-label">Buttons · Magnetic, Ripple</span>
    </div>
  );
}

/* Lists · Staggered: the rows from AnimBits' own demo */
const TRACKS = [
  { t: 'Midnight Dreams', s: 'Luna Bay', c: '#d9d0fb' },
  { t: 'Neon Lights', s: 'The Synthwave', c: '#fbd5e3' },
  { t: 'Ocean Waves', s: 'Coastal Vibes', c: '#cfe3fb' },
];

/* Transitions · Theme toggle: sun to moon, and the cell goes dark */
function ThemeToggle() {
  const [dark, setDark] = useState(false);
  return (
    <div className={`wv-cell wv-theme${dark ? ' is-dark' : ''}`}>
      <button type="button" className="wv-switch" aria-pressed={dark} aria-label="Theme toggle demo" onClick={() => setDark((d) => !d)}>
        <span className="wv-knob">
          <svg className="wv-sun" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4" /><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" /></svg>
          <svg className="wv-moon" viewBox="0 0 24 24" aria-hidden="true"><path d="M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401" /></svg>
        </span>
      </button>
      <span className="wv-cell-label">Transitions · Theme toggle</span>
    </div>
  );
}

export function AnimBitsVisual() {
  return (
    <div className="wv-frame wv-preview">
      <MagneticButton />
      <div className="wv-cell wv-list-cell">
        <ul className="wv-list" aria-label="Staggered list demo">
          {TRACKS.map((tr, i) => (
            <li key={tr.t} style={{ '--i': i }}>
              <span className="wv-art" style={{ background: tr.c }} aria-hidden="true" />
              <span className="min-w-0"><span className="wv-list-t">{tr.t}</span><span className="wv-list-s">{tr.s}</span></span>
            </li>
          ))}
        </ul>
        <span className="wv-cell-label">Lists · Staggered</span>
      </div>
      <ThemeToggle />
    </div>
  );
}
