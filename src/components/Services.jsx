import { services } from '../data/content.js';

export default function Services() {
  return (
    <section id="services" className="section" aria-labelledby="services-title">
      <div className="wrap">
        <h2 id="services-title" data-reveal>What I can do for your team</h2>
        <p className="section-lede" data-reveal style={{ '--d': 80 }}>
          Where I fit in a team or on a project, with the tools I use for each.
        </p>

        <ul className="service-grid">
          {services.map((s, i) => (
            <li key={s.title} className="service" data-reveal style={{ '--m': s.color, '--d': (i % 3) * 90 }}>
              <h3>
                <span className="service-mark" aria-hidden="true" />
                {s.title}
              </h3>
              <p>{s.text}</p>
              <ul className="chips" aria-label={`Tools for ${s.title}`}>
                {s.tags.map((t) => (
                  <li key={t} className="chip">{t}</li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
