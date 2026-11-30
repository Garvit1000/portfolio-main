import palateLogo from '../../assets/logos/projects/palate.svg';
import nexusLogo from '../../assets/logos/projects/nexus.svg';
import motionLogo from '../../assets/logos/projects/motion-icons.png';
import animbitsLogo from '../../assets/logos/projects/animbits.svg';

/* Each project's own logo, taken from its live site. The CLI has no logo,
   so it gets a terminal prompt in the npm-package style. */
const LOGOS = {
  9: { src: palateLogo, tone: 'light' },
  8: { src: nexusLogo, tone: 'dark' },
  2: { src: motionLogo, tone: 'light', padded: true },
  1: { src: animbitsLogo, tone: 'light', padded: true },
};

export function ProjectLogo({ id }) {
  const logo = LOGOS[id];
  if (!logo) {
    return (
      <span className="project-logo is-dark" aria-hidden="true">
        <span className="project-logo-prompt">&gt;_</span>
      </span>
    );
  }
  return (
    <span className={`project-logo is-${logo.tone}${logo.padded ? ' project-logo--padded' : ''}`} aria-hidden="true">
      <img src={logo.src} alt="" width="40" height="40" decoding="async" />
    </span>
  );
}

export function ProjectName({ project }) {
  return (
    <span className="inline-brand project-name">
      <ProjectLogo id={project.id} />
      <span>{project.title}</span>
    </span>
  );
}
