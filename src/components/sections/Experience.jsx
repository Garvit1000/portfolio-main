import { SpecimenHeading } from '../ui/SpecimenHeading';
import { useRef, useState } from 'react';
import { experience } from '../../data/mock';
import { ArrowRightIcon, PinIcon } from '../icons';
import { tagTone } from '../../lib/tags';
import './Experience.css';

/* "Where I've worked.": the heading and a ruled list of roles on the left
   (sticky), the chosen role's full card on the right. The roles are tabs;
   every card sits in the same grid cell, so the card keeps one height. */

// Headline figures, each lifted verbatim from that role's bullets in mock.js.
const FIGURES = {
  3: [
    { value: '20+', label: 'client sites shipped' },
    { value: '2', label: 'ML models tuned' },
    { value: '42/45', label: 'AI calls flagged' },
  ],
};

const fmtPeriod = (p) => p.replace(/\s*-\s*/, ' – ');

// "- Built the **admin panel**" lines -> [[{ text, bold }]]
function parseBullets(md) {
  return md
    .split('\n')
    .map((l) => l.trim())
    .filter((l) => l.startsWith('- '))
    .map((l) =>
      l
        .slice(2)
        .split(/(\*\*[^*]+\*\*)/g)
        .filter(Boolean)
        .map((s) => (s.startsWith('**') ? { text: s.slice(2, -2), bold: true } : { text: s, bold: false })),
    );
}

function Rich({ parts }) {
  return parts.map((p, i) => (p.bold ? <strong key={i}>{p.text}</strong> : <span key={i}>{p.text}</span>));
}

const roles = experience.map((r) => ({
  ...r,
  current: /present/i.test(r.period),
  periodLabel: fmtPeriod(r.period),
  bullets: parseBullets(r.description),
  figures: FIGURES[r.id] || [],
}));

/* The grey second line of each card's headline: a plain summary of that
   role's bullets in mock.js (nothing beyond them). */
const HEADLINES = {
  3: 'Web products and the ML behind them.',
  2: 'Pitch OS, from Figma to production.',
  1: 'Storefront, services and admin.',
};

/* What shipped in each internship, named as in its bullets. */
const SHIPPED = {
  2: [
    { title: 'Landing page and onboarding', note: 'for Pitch OS' },
    { title: 'Admin panel', note: 'signups and engagement' },
    { title: 'Database and auth', note: 'wired to the front end' },
    { title: 'MVP delivery', note: 'led the first dev team' },
  ],
  1: [
    { title: 'Add to Cart', note: 'for an e-commerce store' },
    { title: 'Dynamic services page', note: 'designed and built' },
    { title: 'Admin panel', note: 'client service management' },
    { title: 'Responsive fixes', note: 'and critical bug fixes' },
  ],
};

/* Advran's results, drawn from the résumé's own numbers:
   42 of 45 AI-generated calls flagged, 0 of 12 real callers,
   PII detection at about 90–93%, 20+ client sites. */
function AdvranProof() {
  return (
    <div className="xr-proof">
      <figure className="xr-tile xr-tile--voice">
        <figcaption>
          <span className="xr-tile-k">Synthetic voice detection</span>
          <span className="xr-tile-v num">42<span>/45</span></span>
          <span className="xr-tile-s">AI-generated calls flagged in live testing</span>
        </figcaption>
        <div className="xr-dots" role="img" aria-label="42 of 45 AI-generated calls flagged; 0 of 12 real callers flagged">
          {Array.from({ length: 45 }, (_, i) => (
            <span key={i} className={i < 42 ? 'is-hit' : 'is-miss'} />
          ))}
        </div>
        <div className="xr-dots-real" aria-hidden="true">
          <span className="xr-dots-label">Real callers flagged: <b className="num">0 of 12</b></span>
          <span className="xr-dots-row">
            {Array.from({ length: 12 }, (_, i) => <span key={i} />)}
          </span>
        </div>
      </figure>

      <figure className="xr-tile xr-tile--pii">
        <figcaption>
          <span className="xr-tile-k">PII detection model</span>
          <span className="xr-tile-v num">90–93<span>%</span></span>
          <span className="xr-tile-s">detection performance, fine‑tuned</span>
        </figcaption>
        <div className="xr-range" role="img" aria-label="Detection performance between 90 and 93 percent">
          <span className="xr-range-band" style={{ left: '90%', width: '3%' }} />
          <span className="xr-range-ticks" aria-hidden="true"><i>0</i><i>50</i><i>100</i></span>
        </div>
      </figure>

      <figure className="xr-tile xr-tile--sites">
        <figcaption>
          <span className="xr-tile-k">Client websites</span>
          <span className="xr-tile-v num">20+</span>
          <span className="xr-tile-s">shipped for clients</span>
        </figcaption>
        <ul className="xr-stack" aria-label="Built with">
          {['Astro', 'Next.js', 'React', 'Vite'].map((t) => <li key={t} className="tag" data-tone={tagTone(t)}>{t}</li>)}
        </ul>
      </figure>
    </div>
  );
}

function ShippedList({ items }) {
  return (
    <ul className="xr-shipped">
      {items.map((it) => (
        <li key={it.title}>
          <span className="xr-check" aria-hidden="true">
            <svg viewBox="0 0 16 16"><path d="M3.5 8.5 6.5 11.5 12.5 5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
          </span>
          <span className="xr-shipped-t">{it.title}</span>
          <span className="xr-shipped-n">{it.note}</span>
        </li>
      ))}
    </ul>
  );
}

function Logo({ role, size }) {
  return (
    <span className={`xp-logo xp-logo--${size}`}>
      <img src={role.logo} alt="" width="180" height="180" loading="lazy" decoding="async" />
    </span>
  );
}

export default function Experience() {
  const [active, setActive] = useState(0);
  const tabs = useRef([]);

  if (!roles.length) {
    return (
      <section id="experience" className="section bg-surface">
        <div className="container-page">
          <SpecimenHeading className="h2">Where I&rsquo;ve worked.</SpecimenHeading>
          <p className="lead mt-5">
            Roles will be listed here. Meanwhile, see the <a className="link" href="#work">work</a>.
          </p>
        </div>
      </section>
    );
  }

  const first = roles[roles.length - 1];
  const onKey = (e) => {
    const step = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key];
    let next = null;
    if (step) next = (active + step + roles.length) % roles.length;
    if (e.key === 'Home') next = 0;
    if (e.key === 'End') next = roles.length - 1;
    if (next === null) return;
    e.preventDefault();
    setActive(next);
    tabs.current[next]?.focus();
  };

  return (
    <section id="experience" className="section bg-surface" aria-labelledby="experience-title">
      <div className="container-page xp-grid">
        <div className="xp-side">
          <SpecimenHeading id="experience-title" className="h2 h-two-tone">
            Where I&rsquo;ve worked.
            <br />
            <span className="tone-2">Small teams, <span className="xp-nowrap">real products.</span></span>
          </SpecimenHeading>
          <p className="xp-count num">
            {roles.length} roles · {fmtPeriod(first.period).split(' – ')[0]} – now
          </p>

          <div className="xp-tabs" role="tablist" aria-label="Roles" aria-orientation="vertical" onKeyDown={onKey}>
            {roles.map((r, i) => {
              const on = i === active;
              return (
                <button
                  key={r.id}
                  ref={(el) => (tabs.current[i] = el)}
                  type="button"
                  role="tab"
                  id={`xp-tab-${r.id}`}
                  aria-selected={on}
                  aria-controls={`xp-card-${r.id}`}
                  tabIndex={on ? 0 : -1}
                  className={`xp-tab${on ? ' is-on' : ''}`}
                  onClick={() => setActive(i)}
                >
                  <Logo role={r} size="sm" />
                  <span className="xp-tab-text">
                    <span className="xp-tab-name">{r.company}</span>
                    <span className="xp-tab-meta num">
                      {r.periodLabel}
                      {r.current && <span className="xp-now"> · Now</span>}
                    </span>
                  </span>
                  <ArrowRightIcon className="xp-tab-arrow h-[18px] w-[18px]" aria-hidden="true" />
                </button>
              );
            })}
          </div>
        </div>

        <div className="xp-stage">
          {roles.map((r, i) => {
            const on = i === active;
            return (
              <article
                key={r.id}
                id={`xp-card-${r.id}`}
                role="tabpanel"
                aria-labelledby={`xp-tab-${r.id}`}
                aria-hidden={!on}
                inert={!on}
                className={`xp-card${on ? ' is-on' : ''}`}
              >
                <header className="xr-head">
                  <span className="xr-company inline-brand">
                    <Logo role={r} size="sm" />
                    <span>{r.company}</span>
                  </span>
                  <span className="xr-meta">
                    <span className="xr-pill num">
                      {r.current && <span className="xp-live" aria-hidden="true" />}
                      {r.periodLabel}
                    </span>
                    {r.location && (
                      <span className="xr-pill">
                        <PinIcon className="h-[14px] w-[14px]" aria-hidden="true" />
                        {r.location}
                      </span>
                    )}
                  </span>
                </header>

                <SpecimenHeading as="h3" className="xr-title h-two-tone">
                  {r.position}.<br />
                  <span className="tone-2">{HEADLINES[r.id] ?? ''}</span>
                </SpecimenHeading>

                <div className="xr-panel">
                  {r.id === 3 ? <AdvranProof /> : <ShippedList items={SHIPPED[r.id] ?? []} />}
                </div>

                <details className="xr-details">
                  <summary>
                    <span>All {r.bullets.length} details</span>
                    <ArrowRightIcon className="xr-chev h-4 w-4" aria-hidden="true" />
                  </summary>
                  <ul className="xp-bullets">
                    {r.bullets.map((b, j) => (
                      <li key={j}>
                        <Rich parts={b} />
                      </li>
                    ))}
                  </ul>
                </details>
              </article>
            );
          })}
        </div>
      </div>
      <div className="xp-seam" aria-hidden="true" />
    </section>
  );
}
