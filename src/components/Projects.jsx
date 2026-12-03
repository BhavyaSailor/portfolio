import { projects } from '../data/profile.js';

export default function Projects() {
  return (
    <section id="projects" className="section" aria-labelledby="projects-title">
      <div className="wrap">
        <h2 id="projects-title" data-reveal>Projects</h2>
        <p className="section-lede" data-reveal style={{ '--d': 80 }}>
          Full-stack MERN and PERN apps with login, databases and live updates, plus a React front end and an Android game.
        </p>

        <ul className="project-list">
          {projects.map((p, i) => (
            <li key={p.name} className="project" data-reveal style={{ '--bar': p.color, '--d': i * 70 }}>
              <div className="project-head">
                <h3>{p.name}</h3>
                <p className="stack">{p.stack}</p>
              </div>
              <div className="project-body">
                <p>{p.description}</p>
                <ul className="chips" aria-label={`Technologies used in ${p.name}`}>
                  {p.tech.map((t) => (
                    <li key={t} className="chip">{t}</li>
                  ))}
                </ul>
                <p className="project-links">
                  {p.links.map((l) => (
                    <a
                      key={l.href}
                      href={l.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${l.label}: ${p.name} (opens in a new tab)`}
                    >
                      {l.label}
                    </a>
                  ))}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
