import { SpecimenHeading } from '../ui/SpecimenHeading';
import { useId } from 'react';
import { socialLinks, personalInfo } from '../../data/mock';
import { Signature } from '../ui/Signature';
import { IcedCoffee } from '../stickers';
import { ArrowUpRightIcon, ArrowUpIcon } from '../icons';
import palateLogo from '../../assets/logos/projects/palate.svg';
import skyHero from '../../assets/sky/sky-hero.webp';
import './Footer.css';

const EMAIL = personalInfo.email;
const RESUME_URL = 'https://drive.google.com/file/d/1OYbuD4SnNmj66oBbIUDphRdyuQofLS5t/view?usp=sharing';

const SITE = [
  { label: 'Experience', href: '#experience' },
  { label: 'Work', href: '#work' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
];

const ELSEWHERE = [
  ...socialLinks.map((s) => ({ label: s.name === 'Twitter' ? 'X' : s.name, href: s.url, external: true })),
  { label: 'Résumé', href: RESUME_URL, external: true },
  { label: 'Email', href: `mailto:${EMAIL}` },
];

function Group({ label, items }) {
  return (
    <nav className="ft-group" aria-label={label}>
      <span className="ft-label">{label}</span>
      <ul className="ft-list">
        {items.map((it) => (
          <li key={it.label}>
            <a href={it.href} {...(it.external ? { target: '_blank', rel: 'noreferrer' } : {})}>
              {it.label}
              {it.external && <ArrowUpRightIcon className="ft-ext" />}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}

/* What's true right now, in three short rows. */
function Now() {
  return (
    <ul className="ft-now" aria-label="Right now">
      <li>
        <span className="ft-now-ico ft-now-live" aria-hidden="true"><span /></span>
        <span className="ft-now-k">Working</span>
        <span className="ft-now-v">Full stack developer at Advran</span>
      </li>
      <li>
        <span className="ft-now-ico" aria-hidden="true"><img src={palateLogo} alt="" width="16" height="16" /></span>
        <span className="ft-now-k">Building</span>
        <a className="ft-now-v ft-now-link" href="https://palate.sh" target="_blank" rel="noreferrer">
          <b>palate</b><span className="ft-now-muted">, a design tool for coding agents</span>&nbsp;<ArrowUpRightIcon />
        </a>
      </li>
      <li>
        <span className="ft-now-ico ft-now-grad" aria-hidden="true">
          <svg viewBox="0 0 16 16"><path d="M8 3 1.5 6 8 9l6.5-3L8 3Z M4 7.6v2.6c0 .9 1.8 1.8 4 1.8s4-.9 4-1.8V7.6" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" /></svg>
        </span>
        <span className="ft-now-k">Education</span>
        <span className="ft-now-v">
          B.E., {personalInfo.education.school}{' '}
          <span className="ft-now-muted num ft-nowrap">{personalInfo.education.period.replace(/\s*–\s*/, '–')}</span>
        </span>
      </li>
    </ul>
  );
}

export default function Footer() {
  const year = new Date().getFullYear();
  const skyId = `ft-sky-${useId().replace(/:/g, '')}`;

  return (
    <footer id="footer" className="ft">
      <div className="container-page">
        <div className="ft-rule ft-grid">
          <div className="ft-signoff">
            <SpecimenHeading as="p" className="ft-thanks h-two-tone">
              Thanks for scrolling this far.
              <br />
              <span className="tone-2">Let’s make something good.</span>
            </SpecimenHeading>
            <div className="ft-sign">
              <Signature text="Garvit Joshi" fontSize={30} duration={1.2} inView label="Signed, Garvit Joshi" />
              <IcedCoffee size={52} rotate={8} className="ft-coffee" />
            </div>
            <Now />
          </div>

          <Group label="Site" items={SITE} />
          <Group label="Elsewhere" items={ELSEWHERE} />

          <div className="ft-group ft-archive">
            <span className="ft-label">Archive</span>
            <a className="ft-stamp-link" href="/archive/">
              <span className="ft-stamps" aria-hidden="true">
                <span className="ft-stamp-shadow ft-stamp-shadow--back">
                  <span className="ft-stamp ft-stamp--back">
                    <span className="ft-stamp-face">
                      <span className="ft-stamp-top">Lab</span>
                      <span>
                        <span className="ft-stamp-year num">25</span>
                        <span className="ft-stamp-sub">Postmarked</span>
                      </span>
                    </span>
                  </span>
                </span>
                <span className="ft-stamp-shadow">
                  <span className="ft-stamp">
                    <span className="ft-stamp-face">
                      <span className="ft-stamp-top">Portfolio</span>
                      <span>
                        <span className="ft-stamp-year num">2025</span>
                        <span className="ft-stamp-sub">Postal edition</span>
                      </span>
                      <span className="ft-stamp-mark" />
                    </span>
                  </span>
                </span>
              </span>
              <span className="ft-stamp-cap">
                The 2025 site and its Lab, kept in the archive{' '}<ArrowUpRightIcon />
              </span>
            </a>
          </div>
        </div>

        <div className="ft-rule ft-meta">
          <p className="num">© {year} {personalInfo.name}</p>
          <p>
            Set in{' '}
            <a href="https://allo.joshpuckett.me" target="_blank" rel="noreferrer">Allo</a>{' '}
            by Josh Puckett (OFL) · signature in Lastoria · stickers by Aditya Kodez (Trazo, MIT) · sky photos CC0
          </p>
          <button
            type="button"
            className="ft-top"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          >
            <ArrowUpIcon /> Back to top
          </button>
        </div>
      </div>

      <div className="container-page">
        {/* The name, cut out of the same sky the page opens with. Spans the
            container exactly: an SVG at width 100% with a fixed text length. */}
        <svg className="ft-word" viewBox="0 0 1000 166" aria-hidden="true" focusable="false">
          <defs>
            <pattern id={skyId} patternUnits="userSpaceOnUse" x="0" y="0" width="1000" height="166">
              <image className="ft-word-sky" href={skyHero} x="-40" y="-120" width="1080" height="400" preserveAspectRatio="xMidYMid slice" />
            </pattern>
          </defs>
          <text x="0" y="158" textLength="1000" lengthAdjust="spacingAndGlyphs" fill={`url(#${skyId})`}>Garvit Joshi</text>
          <text className="ft-word-edge" x="0" y="158" textLength="1000" lengthAdjust="spacingAndGlyphs">Garvit Joshi</text>
        </svg>
      </div>
    </footer>
  );
}
