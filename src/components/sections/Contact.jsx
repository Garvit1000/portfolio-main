import { SpecimenHeading } from '../ui/SpecimenHeading';
import { useEffect, useRef, useState } from 'react';
import { personalInfo, socialLinks } from '../../data/mock';
import {
  MailIcon, CopyIcon, CheckIcon, GithubIcon, LinkedinIcon, XIcon, FileIcon, ArrowUpRightIcon,
} from '../icons';
import { PaperPlane } from '../stickers';
import skyContact from '../../assets/sky/sky-contact.webp';
import skyContactPortrait from '../../assets/sky/sky-contact-portrait.webp';
import ditherFade from '../../assets/sky/dither-fade.png';
import './Contact.css';

const EMAIL = personalInfo.email || 'garvitjoshi543@gmail.com';
const RESUME_URL = 'https://drive.google.com/file/d/1OYbuD4SnNmj66oBbIUDphRdyuQofLS5t/view?usp=sharing';

const SOCIAL_ICON = { github: GithubIcon, linkedin: LinkedinIcon, twitter: XIcon };
const SOCIAL_LABEL = { twitter: 'X' };

/* ── Clouds ─────────────────────────────────────────────────────────────
   Each cloud is a set of puffs (circles) on a flat base. The same shape is
   drawn twice: once in a deeper sky tone a few px lower (its soft belly),
   then in white with a top-lit gradient. Overlapping shapes of one fill read
   as a single cloud, and the blur filter rounds every seam. */
const SHAPES = {
  tall: { w: 420, h: 190, base: 168, puffs: [[70, 132, 40], [128, 104, 58], [196, 80, 72], [268, 98, 60], [328, 124, 46], [372, 144, 30]] },
  long: { w: 520, h: 150, base: 132, puffs: [[48, 112, 26], [100, 94, 42], [168, 78, 52], [238, 88, 46], [300, 70, 54], [370, 92, 42], [430, 108, 32], [476, 118, 20]] },
  puff: { w: 260, h: 150, base: 128, puffs: [[52, 102, 30], [104, 76, 46], [160, 82, 40], [206, 104, 28]] },
  wisp: { w: 300, h: 80, base: 66, puffs: [[40, 54, 14], [80, 44, 22], [132, 38, 26], [186, 44, 22], [236, 52, 16], [270, 58, 10]] },
};

function Cloud({ shape, id }) {
  const s = SHAPES[shape];
  const left = s.puffs[0][0] - s.puffs[0][2] * 0.4;
  const last = s.puffs[s.puffs.length - 1];
  const right = last[0] + last[2] * 0.4;
  const body = (dy = 0) => (
    <>
      {s.puffs.map(([cx, cy, r]) => <circle key={`${cx}-${cy}`} cx={cx} cy={cy + dy} r={r} />)}
      <rect x={left} y={s.base - 36 + dy} width={right - left} height={36} rx={18} />
    </>
  );
  return (
    <svg viewBox={`0 0 ${s.w} ${s.h}`} className="contact-cloud__svg" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id={`${id}-lit`} gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="0" y2={s.base}>
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="0.62" stopColor="#ffffff" />
          <stop offset="1" stopColor="#e6f4fd" />
        </linearGradient>
        <filter id={`${id}-soft`} x="-10%" y="-20%" width="120%" height="140%">
          <feGaussianBlur stdDeviation="2.4" />
        </filter>
      </defs>
      <g filter={`url(#${id}-soft)`}>
        <g fill="#b8dcf4" opacity="0.7">{body(7)}</g>
        <g fill={`url(#${id}-lit)`}>{body()}</g>
      </g>
    </svg>
  );
}

/* Where each cloud sits, how big it is, and how far and slowly it drifts.
   The left-bottom of the band stays open sky: that is where the words go. */
const CLOUDS = [
  { id: 'c1', shape: 'tall', x: '54%', y: '9%', w: 'clamp(300px, 36vw, 560px)', drift: 70, dur: 150, o: 1, z: 2 },
  { id: 'c2', shape: 'long', x: '76%', y: '44%', w: 'clamp(260px, 30vw, 460px)', drift: -60, dur: 180, o: 0.95, z: 2, cls: 'contact-cloud--wide' },
  { id: 'c3', shape: 'puff', x: '6%', y: '7%', w: 'clamp(140px, 14vw, 220px)', drift: 50, dur: 130, o: 0.8, z: 1 },
  { id: 'c4', shape: 'wisp', x: '46%', y: '60%', w: 'clamp(140px, 13vw, 210px)', drift: 90, dur: 200, o: 0.6, z: 1, cls: 'contact-cloud--wide' },
  { id: 'c5', shape: 'wisp', x: '88%', y: '13%', w: 'clamp(110px, 10vw, 160px)', drift: -40, dur: 170, o: 0.55, z: 1 },
  { id: 'c6', shape: 'long', x: '62%', y: '80%', w: 'clamp(380px, 46vw, 760px)', drift: 40, dur: 220, o: 1, z: 2, cls: 'contact-cloud--wide' },
];

function useIndiaTime() {
  const format = () => {
    try {
      return new Intl.DateTimeFormat('en-IN', { timeZone: 'Asia/Kolkata', hour: 'numeric', minute: '2-digit', hour12: true })
        .format(new Date()).replace(/\s?(am|pm)/i, (m) => ` ${m.trim().toLowerCase()}`);
    } catch {
      return null;
    }
  };
  const [time, setTime] = useState(format);
  useEffect(() => {
    const t = setInterval(() => setTime(format()), 30_000);
    return () => clearInterval(t);
  }, []);
  return time;
}

/* Copy the address. Clipboard API first, then the old execCommand path;
   if both are blocked the visible address is selected so ⌘/Ctrl C works. */
function useCopyEmail(addressRef) {
  const [state, setState] = useState('idle'); // idle | copied | failed
  const timer = useRef();
  useEffect(() => () => clearTimeout(timer.current), []);

  const legacyCopy = () => {
    const ta = document.createElement('textarea');
    ta.value = EMAIL;
    ta.setAttribute('readonly', '');
    ta.style.cssText = 'position:fixed;top:0;left:0;opacity:0;pointer-events:none;';
    document.body.appendChild(ta);
    ta.select();
    let ok = false;
    try { ok = document.execCommand('copy'); } catch { ok = false; }
    document.body.removeChild(ta);
    return ok;
  };

  const selectAddress = () => {
    const el = addressRef.current;
    if (!el) return;
    const range = document.createRange();
    range.selectNodeContents(el);
    const sel = window.getSelection();
    sel.removeAllRanges();
    sel.addRange(range);
  };

  const copy = async () => {
    clearTimeout(timer.current);
    let ok = false;
    try {
      if (navigator.clipboard?.writeText && window.isSecureContext) {
        await navigator.clipboard.writeText(EMAIL);
        ok = true;
      }
    } catch { ok = false; }
    if (!ok) ok = legacyCopy();
    if (ok) {
      setState('copied');
      timer.current = setTimeout(() => setState('idle'), 2200);
    } else {
      setState('failed');
      selectAddress();
      timer.current = setTimeout(() => setState('idle'), 6000);
    }
  };
  return [state, copy];
}

export default function Contact() {
  const rootRef = useRef(null);
  const addressRef = useRef(null);
  const [copyState, copy] = useCopyEmail(addressRef);
  const time = useIndiaTime();
  const [onScreen, setOnScreen] = useState(true);

  // Clouds only drift while the band is on screen.
  useEffect(() => {
    const el = rootRef.current;
    if (!el || !('IntersectionObserver' in window)) return;
    const io = new IntersectionObserver(([e]) => setOnScreen(e.isIntersecting), { rootMargin: '120px' });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const copyLabel = copyState === 'copied' ? 'Copied' : 'Copy address';

  return (
    <section
      id="contact"
      ref={rootRef}
      aria-labelledby="contact-title"
      className={`contact${onScreen ? '' : ' is-paused'}`}
    >
      <div
        className="contact__sky contact__sky--photo"
        aria-hidden="true"
        style={{ '--sky': `url(${skyContact})`, '--sky-portrait': `url(${skyContactPortrait})`, '--dither': `url(${ditherFade})` }}
      />


      <div className="contact__inner container-page">
        <div className="contact__copy">
          <div className="contact__plane" aria-hidden="true">
            <svg className="contact__trail" viewBox="0 0 220 90" fill="none" overflow="visible">
              <path d="M4 50 C 44 26, 84 62, 124 54 C 162 46, 184 100, 212 84" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeDasharray="2 9" />
            </svg>
            <PaperPlane size={64} rotate={-14} />
          </div>

          <SpecimenHeading id="contact-title" className="contact__title">Have something in mind?</SpecimenHeading>
          <p className="contact__lead">
            A product to build, a role to fill, or a rough idea worth talking through.
            Email is the best way to reach me.
          </p>

          <div className="contact__actions">
            <a className="btn-primary" href={`mailto:${EMAIL}`}>
              <MailIcon className="btn-icon" />
              Email me
            </a>
            <button
              type="button"
              className="btn-secondary contact__copy-btn"
              data-state={copyState}
              data-kubai-trigger=""
              onClick={copy}
              aria-describedby="contact-address"
            >
              <span className="contact__copy-icons" aria-hidden="true">
                <CopyIcon className="btn-icon contact__ico contact__ico--copy" />
                <CheckIcon className="btn-icon contact__ico contact__ico--check" />
              </span>
              <span className="contact__copy-label">{copyLabel}</span>
            </button>
          </div>

          <p className="contact__note">
            <span id="contact-address" ref={addressRef} className="contact__address">{EMAIL}</span>
            <span className="contact__status" role="status" aria-live="polite">
              {copyState === 'copied' && 'Copied to your clipboard'}
              {copyState === 'failed' && 'Couldn’t copy here. The address is selected: press Ctrl C or ⌘ C.'}
            </span>
          </p>
        </div>

        <div className="contact__foot">
          <ul className="contact__links" aria-label="Elsewhere">
            {socialLinks.map((s) => {
              const Icon = SOCIAL_ICON[s.icon] || ArrowUpRightIcon;
              return (
                <li key={s.name}>
                  <a className="contact__link" href={s.url} target="_blank" rel="noopener noreferrer">
                    <Icon className="h-[18px] w-[18px]" />
                    {SOCIAL_LABEL[s.icon] || s.name}
                    <span className="sr-only"> (opens in a new tab)</span>
                  </a>
                </li>
              );
            })}
            <li>
              <a className="contact__link" href={RESUME_URL} target="_blank" rel="noopener noreferrer">
                <FileIcon className="h-[18px] w-[18px]" />
                Résumé
                <ArrowUpRightIcon className="contact__link-arrow h-[14px] w-[14px]" />
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            </li>
          </ul>
          {time && (
            <p className="contact__time">
              Working from {personalInfo.location || 'India'} · <span className="num">{time}</span> IST
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
