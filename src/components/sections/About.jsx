import { SpecimenHeading } from '../ui/SpecimenHeading';
import { useCallback, useEffect, useState } from 'react';
import { personalInfo, projects, socialLinks } from '../../data/mock';
import { SolidStar } from '../stickers';
import { ArrowRightIcon, ArrowUpRightIcon, FileIcon, GithubIcon, GradCapIcon, MedalIcon, BranchIcon, LayersIcon } from '../icons';
import { tagTone } from '../../lib/tags';
import skyHero from '../../assets/sky/sky-hero.webp';
import skyHeroPortrait from '../../assets/sky/sky-hero-portrait.webp';
import skyContactPortrait from '../../assets/sky/sky-contact-portrait.webp';
import './About.css';

const RESUME_URL = 'https://drive.google.com/file/d/1OYbuD4SnNmj66oBbIUDphRdyuQofLS5t/view?usp=sharing';
const GITHUB_URL = socialLinks.find((l) => l.icon === 'github')?.url || 'https://github.com/Garvit1000';
const USERNAME = GITHUB_URL.match(/github\.com\/([^/]+)/)?.[1] || 'Garvit1000';
const WEEKS_SHOWN = 26;
const LEVELS = { NONE: 0, FIRST_QUARTILE: 1, SECOND_QUARTILE: 2, THIRD_QUARTILE: 3, FOURTH_QUARTILE: 4 };

const QUERY = `query($username: String!) {
  user(login: $username) {
    name login avatarUrl createdAt
    repositories(ownerAffiliations: OWNER, privacy: PUBLIC) { totalCount }
    followers { totalCount }
    contributionsCollection { contributionCalendar {
      weeks { contributionDays { contributionCount date contributionLevel } }
    } }
  }
}`;

/* With VITE_GITHUB_TOKEN we get the calendar plus repo counts from GitHub (GraphQL);
   without one, the public contributions calendar (no visitor rate limit). */
async function fetchGitHub(signal) {
  const token = import.meta.env.VITE_GITHUB_TOKEN;
  if (token) {
    try {
      const res = await fetch('https://api.github.com/graphql', {
        method: 'POST',
        signal,
        headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
        body: JSON.stringify({ query: QUERY, variables: { username: USERNAME } }),
      });
      const user = (await res.json())?.data?.user;
      if (user) {
        const weeks = user.contributionsCollection.contributionCalendar.weeks.slice(-WEEKS_SHOWN);
        return {
          name: user.name, login: user.login, avatarUrl: user.avatarUrl,
          since: new Date(user.createdAt).getFullYear(),
          repos: user.repositories.totalCount, followers: user.followers.totalCount,
          weeks,
          recent: weeks.reduce((n, w) => n + w.contributionDays.reduce((m, d) => m + d.contributionCount, 0), 0),
        };
      }
    } catch (err) {
      if (err.name === 'AbortError') throw err;
    }
  }
  // No token: the public contributions calendar (no rate limit for visitors),
  // cached for an hour so repeat visits don't refetch.
  const cached = readCache();
  if (cached) return cached;
  const res = await fetch(`https://github-contributions-api.jogruber.de/v4/${USERNAME}?y=last`, { signal });
  if (!res.ok) throw new Error(`The contributions service answered ${res.status}.`);
  const json = await res.json();
  const days = json.contributions ?? [];
  if (!days.length) throw new Error('No contribution data came back.');
  // Group into Sunday-first weeks, like GitHub's own graph
  const weeksAll = [];
  let week = [];
  for (const d of days) {
    if (new Date(`${d.date}T00:00:00`).getDay() === 0 && week.length) { weeksAll.push(week); week = []; }
    week.push({ date: d.date, contributionCount: d.count, contributionLevel: LEVEL_NAMES[d.level] ?? 'NONE' });
  }
  if (week.length) weeksAll.push(week);
  const weeks = weeksAll.slice(-WEEKS_SHOWN).map((w) => ({ contributionDays: w }));
  const data = {
    name: personalInfo.name, login: USERNAME, avatarUrl: personalInfo.avatar,
    weeks,
    recent: weeks.reduce((n, w) => n + w.contributionDays.reduce((m, d) => m + d.contributionCount, 0), 0),
    yearTotal: json.total?.lastYear ?? null,
  };
  writeCache(data);
  return data;
}

const LEVEL_NAMES = ['NONE', 'FIRST_QUARTILE', 'SECOND_QUARTILE', 'THIRD_QUARTILE', 'FOURTH_QUARTILE'];
const CACHE_KEY = 'gh-contrib-v1';
function readCache() {
  try {
    const c = JSON.parse(localStorage.getItem(CACHE_KEY) || 'null');
    return c && Date.now() - c.at < 3600_000 ? { ...c.data, avatarUrl: personalInfo.avatar } : null;
  } catch {
    return null;
  }
}
function writeCache(data) {
  try {
    localStorage.setItem(CACHE_KEY, JSON.stringify({ at: Date.now(), data }));
  } catch { /* storage unavailable: fine */ }
}

function Stat({ value, label }) {
  return (
    <div>
      <div className="num font-display text-[28px] leading-none tracking-[-0.03em]">{value}</div>
      <div className="mt-1.5 text-[13px] text-muted">{label}</div>
    </div>
  );
}

function GitHubCard() {
  const [state, setState] = useState({ status: 'loading', data: null, error: null });
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    const ctrl = new AbortController();
    setState({ status: 'loading', data: null, error: null });
    fetchGitHub(ctrl.signal)
      .then((data) => setState({ status: 'ready', data, error: null }))
      .catch((err) => {
        if (err.name !== 'AbortError') setState({ status: 'error', data: null, error: err.message || 'Network error.' });
      });
    return () => ctrl.abort();
  }, [attempt]);

  const retry = useCallback(() => setAttempt((a) => a + 1), []);
  const { status, data, error } = state;

  return (
    <div className="about-sheet p-4" aria-busy={status === 'loading'}>
      <a
        href={GITHUB_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="gh-profile flex items-center gap-3 p-2"
      >
        {data?.avatarUrl ? (
          <img src={data.avatarUrl} alt="" width="40" height="40" loading="lazy" className="h-10 w-10 rounded-full bg-surface-2" />
        ) : (
          <span className={`grid h-10 w-10 place-items-center rounded-full bg-surface-2 text-ink ${status === 'loading' ? 'gh-skel' : ''}`}>
            <GithubIcon className="h-5 w-5" />
          </span>
        )}
        <span className="min-w-0 flex-1">
          <span className="block truncate font-display text-[17px] leading-tight">{data?.name || personalInfo.name}</span>
          <span className="block truncate text-[13px] text-muted">@{data?.login || USERNAME} on GitHub</span>
        </span>
        <ArrowUpRightIcon className="gh-arrow h-[18px] w-[18px] text-muted" />
      </a>

      <div className="mt-2 rounded-[10px] bg-bg p-4 shadow-[inset_0_0_0_1px_var(--hairline)]">
        {status === 'loading' && (
          <div aria-label="Loading GitHub activity">
            <div className="gh-grid" style={{ gridTemplateColumns: `repeat(${WEEKS_SHOWN}, minmax(0,1fr))` }}>
              {Array.from({ length: WEEKS_SHOWN * 7 }, (_, i) => <span key={i} className="gh-cell" />)}
            </div>
            <div className="mt-4 flex gap-3"><span className="gh-skel h-4 w-40" /><span className="gh-skel h-4 w-14 ml-auto" /></div>
          </div>
        )}

        {status === 'error' && (
          <div role="alert" className="py-2">
            <p className="text-[15px] font-semibold">Couldn’t load GitHub activity.</p>
            <p className="mt-1 text-[13px] text-muted">{error} The profile is still one click away.</p>
            <button type="button" onClick={retry} className="gh-retry mt-4">Try again</button>
          </div>
        )}

        {status === 'ready' && data.weeks && (
          <>
            <div
              className="gh-grid"
              style={{ gridTemplateColumns: `repeat(${data.weeks.length}, minmax(0,1fr))` }}
              role="img"
              aria-label={`${data.recent} contributions in the last six months`}
            >
              {data.weeks.flatMap((w) =>
                w.contributionDays.map((d) => (
                  <span
                    key={d.date}
                    className="gh-cell"
                    data-l={LEVELS[d.contributionLevel] ?? 0}
                    title={`${d.contributionCount} on ${d.date}`}
                  />
                )),
              )}
            </div>
            <div className="mt-4 flex items-baseline justify-between gap-3 text-[13px] text-muted">
              <span><span className="num font-semibold text-ink">{data.recent.toLocaleString()}</span> contributions, last 6 months</span>
              {data.yearTotal != null ? <span className="shrink-0"><span className="num">{data.yearTotal.toLocaleString()}</span> in 12 months</span> : data.repos != null ? <span className="num shrink-0">{data.repos} repos</span> : null}
            </div>
          </>
        )}

        {status === 'ready' && !data.weeks && (
          <div className="grid grid-cols-3 gap-3 py-1">
            <Stat value={data.repos} label="Public repos" />
            <Stat value={data.followers} label="Followers" />
            <Stat value={data.since} label="Joined" />
          </div>
        )}
      </div>
    </div>
  );
}

/* Each technology keeps its tag colour as a dot on the glass pill */
const DOT = { sky: '#3b82f6', lilac: '#7c5cdb', butter: '#d9a514', mint: '#14a394', sage: '#4c9a43', peach: '#e2773a', rose: '#d9487e', stone: '#8a857c' };

const ACHIEVEMENTS = [
  { Icon: MedalIcon, title: 'HackCrux 2025', note: 'Runner-up · hackathon at LNMIIT' },
  { Icon: BranchIcon, title: 'GirlScript Summer of Code 2024', note: 'Contributed to an open-source hiring portal' },
  { Icon: LayersIcon, title: '25+ personal projects', note: 'Built, shipped and kept learning from' },
];

/* Each fact is a scene: one of the site's sky photos with the facts set on
   it in frosted glass, so they read as part of the sky, and a two-tone
   caption underneath. */
function Fact({ sky, pos, title, line, children }) {
  return (
    <figure className="about-tile">
      <div className="about-scene" style={{ '--scene': `url(${sky})`, '--scene-pos': pos }}>
        {children}
      </div>
      <figcaption className="about-cap">
        <strong>{title}</strong> {line}
      </figcaption>
    </figure>
  );
}

export default function About() {
  const { education, skills } = personalInfo;
  const [from, to] = education.period.match(/\d{4}/g).map(Number);
  const YEARS = Array.from({ length: to - from + 1 }, (_, i) => from + i);
  const motion = projects.find((p) => p.title === 'Motion Icons');
  const animbits = projects.find((p) => p.title === 'AnimBits');

  return (
    <section id="about" aria-labelledby="about-title" className="section container-page bg-bg">
      <SpecimenHeading id="about-title" className="h2 h-two-tone about-title">
        How I work.{' '}
        <span className="tone-2">End to end, with feel.</span>
      </SpecimenHeading>
      <div className="about-lead">
        <div className="about-essay">
          <div className="about-copy">
            <p>
              I build web products end to end: the interface, the server behind it, and when the product needs one,
              the model behind that. I like owning the whole path, from a Figma frame to the model it runs on, because
              the seams between those layers are where most products feel unfinished.
            </p>
            <p>
              How an interface feels matters as much as what it does. Motion should explain where something came
              from, then get out of the way, and it should always respect reduced motion. That idea runs
              through <a className="link" href={motion.liveUrl} target="_blank" rel="noopener noreferrer">Motion Icons</a> and{' '}
              <a className="link" href={animbits.liveUrl} target="_blank" rel="noopener noreferrer">AnimBits</a>.
            </p>
            <p>
              Most of what I know I learned by shipping: small tools first, then libraries other developers install.
              The record of that is public, on GitHub.
            </p>
          </div>
        </div>

        <figure className="about-aside m-0">
          <SolidStar size={48} rotate={12} className="about-sticker -right-3 -top-5" />
          <GitHubCard />
          <figcaption className="about-caption">My public GitHub: the last six months, day by day.</figcaption>
        </figure>
      </div>

      <div className="about-facts">
        <Fact sky={skyHeroPortrait} pos="50% 60%" title="Education." line={`Four years of engineering in ${education.place}.`}>
          <div className="about-edu">
            <span className="about-glass about-edu-chip"><GradCapIcon className="h-[18px] w-[18px]" /> Degree · <span className="num">{education.period}</span></span>
            <p className="about-edu-degree">{education.degree}</p>
            <p className="about-edu-school">{education.school}</p>
            <ol className="about-glass about-edu-track" aria-label={education.period}>
              {YEARS.map((y) => <li key={y} className="num">’{String(y).slice(2)}</li>)}
            </ol>
          </div>
        </Fact>

        <Fact sky={skyContactPortrait} pos="50% 50%" title="Along the way." line="A hackathon podium, open source, and plenty of my own.">
          <ul className="about-way">
            {ACHIEVEMENTS.map((a) => (
              <li key={a.title} className="about-glass">
                <span className="about-way-ico" aria-hidden="true"><a.Icon className="h-[18px] w-[18px]" /></span>
                <span className="min-w-0">
                  <span className="about-way-t">{a.title}</span>
                  <span className="about-way-n">{a.note}</span>
                </span>
              </li>
            ))}
          </ul>
        </Fact>

        <Fact sky={skyHero} pos="60% 40%" title="What I work with." line="TypeScript and React up front, Node and Postgres behind, PyTorch for the models.">
          <div className="about-tools">
            {Object.entries(skills).map(([group, items]) => (
              <div key={group}>
                <span className="about-tools-k">{group}</span>
                <ul className="about-tools-list">
                  {items.map((s) => <li key={s} className="about-pill" style={{ '--dot': DOT[tagTone(s)] }}>{s}</li>)}
                </ul>
              </div>
            ))}
          </div>
        </Fact>
      </div>

      <div className="about-end">
        <a className="link inline-flex items-center gap-1.5 text-[15px]" href={RESUME_URL} target="_blank" rel="noopener noreferrer">
          <FileIcon className="h-4 w-4" /> Résumé, as a PDF on Google Drive
        </a>
        <a href="#contact" className="about-next">
          <span>Tell me what you’re building</span>
          <ArrowRightIcon className="btn-arrow h-[18px] w-[18px]" />
        </a>
      </div>
    </section>
  );
}
