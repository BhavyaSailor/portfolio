import { capabilities } from '../data/content.js';
import { diagrams } from './Diagrams.jsx';
import { useReveal } from '../hooks.js';

function Capability({ item }) {
  const [ref, seen] = useReveal();
  const Diagram = diagrams[item.key];
  return (
    <article className="capability">
      <div className="capability-text" data-reveal>
        <h3>{item.title}</h3>
        <p>{item.text}</p>
        <dl className="stats">
          {item.stats.map((s) => (
            <div key={s.label}>
              <dt>{s.label}</dt>
              <dd>{s.value}</dd>
            </div>
          ))}
        </dl>
      </div>

      <figure ref={ref} className={`diagram-card reveal${seen ? ' is-in' : ''}`}>
        <Diagram />
        <figcaption>
          <ol>
            {item.steps.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ol>
        </figcaption>
      </figure>
    </article>
  );
}

export default function Capabilities() {
  return (
    <section id="capabilities" className="section section-surface" aria-labelledby="cap-title">
      <div className="wrap">
        <h2 id="cap-title" data-reveal>Capabilities</h2>
        <p className="section-lede" data-reveal style={{ '--d': 80 }}>
          Three things I have built and can explain end to end, with the flow of each shown below.
        </p>
        <div className="capability-list">
          {capabilities.map((c) => (
            <Capability key={c.key} item={c} />
          ))}
        </div>
      </div>
    </section>
  );
}
