import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeftIcon, ArrowUpRightIcon } from '../components/icons';
import { PalateVisual } from '../components/sections/WorkVisuals';
import { ProjectName } from '../components/ui/ProjectName';
import { projects } from '../data/mock';
import './PalateCaseStudy.css';

const palate = projects.find(({ id }) => id === 9);

export default function PalateCaseStudy() {
  const heading = useRef(null);

  useEffect(() => {
    const previousTitle = document.title;
    document.title = 'palate case study | Garvit Joshi';
    heading.current?.focus({ preventScroll: true });
    return () => { document.title = previousTitle; };
  }, []);

  return (
    <div className="palate-study">
      <header className="palate-study__bar">
        <nav className="palate-study__wrap" aria-label="Case study navigation">
          <Link to="/#work" className="palate-study__link">
            <ArrowLeftIcon /> Selected work
          </Link>
          <Link to="/" className="palate-study__link">Garvit Joshi</Link>
        </nav>
      </header>

      <main className="palate-study__wrap">
        <section className="palate-study__intro" aria-labelledby="palate-study-title">
          <div>
            <p className="palate-study__project"><ProjectName project={palate} /></p>
            <h1 ref={heading} id="palate-study-title" tabIndex={-1}>Giving coding agents an eye for design.</h1>
            <p className="palate-study__lede">
              I built palate to carry design feedback from a running interface into the coding agent’s next edit.
              It connects the element you’re looking at, what you want changed, and the rules worth keeping.
            </p>
          </div>
          <aside className="palate-study__facts" aria-label="Project details">
            <dl>
              <div><dt>Year</dt><dd>{palate.year}</dd></div>
              <div><dt>Stack</dt><dd>{palate.technologies.join(' · ')}</dd></div>
              <div><dt>Status</dt><dd>Waitlist open</dd></div>
            </dl>
            <a href={palate.liveUrl} className="palate-study__visit" target="_blank" rel="noreferrer">
              Visit palate <ArrowUpRightIcon />
            </a>
          </aside>
        </section>

        <section className="palate-study__demo" aria-labelledby="palate-demo-title">
          <div className="palate-study__demo-intro">
            <h2 id="palate-demo-title">One comment, one visible edit.</h2>
            <p>The comment is pinned to the headline. Apply it to compare how the same screen reads with regular and semibold type.</p>
          </div>
          <PalateVisual />
        </section>

        <section className="palate-study__workflow" aria-labelledby="palate-workflow-title">
          <h2 id="palate-workflow-title">What happens around the edit</h2>
          <ul>
            <li>
              <h3>Start with the project’s rules</h3>
              <p>palate brings design rules and references into the agent’s plan so the first pass has a visual direction. It runs as an MCP server in the coding tool the developer already uses.</p>
            </li>
            <li>
              <h3>Attach feedback to the interface</h3>
              <p>A request like “make this stronger” depends on what “this” refers to. Pinning the note to the headline keeps the target next to the instruction and gives the reviewer a specific change to check.</p>
            </li>
            <li>
              <h3>Carry forward what works</h3>
              <p>palate can learn rules from edits you keep. In this example, a reusable rule could be “use semibold for the main headline.” The preview illustrates the edit itself.</p>
            </li>
          </ul>
        </section>

        <footer className="palate-study__foot">
          <Link to="/#work" className="palate-study__link"><ArrowLeftIcon /> Back to selected work</Link>
        </footer>
      </main>
    </div>
  );
}
