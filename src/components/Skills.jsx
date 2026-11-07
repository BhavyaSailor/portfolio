import { skillGroups } from '../data/profile.js';

export default function Skills() {
  return (
    <section id="skills" className="section section-surface" aria-labelledby="skills-title">
      <div className="wrap">
        <h2 id="skills-title" data-reveal>Skills</h2>
        <p className="section-lede" data-reveal style={{ '--d': 80 }}>What I use to build and ship web applications.</p>

        <div className="skill-grid">
          {skillGroups.map((g, i) => (
            <div key={g.title} className="skill-group" data-reveal style={{ '--d': (i % 3) * 90 }}>
              <h3>{g.title}</h3>
              <ul className="chips">
                {g.items.map((i) => (
                  <li key={i} className="chip">{i}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
