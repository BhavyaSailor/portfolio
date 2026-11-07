import { pipelineStages } from '../data/content.js';
import { useReveal } from '../hooks.js';

export default function Pipeline() {
  const [ref, seen] = useReveal({ threshold: 0.2 });
  return (
    <section id="pipeline" className="section" aria-labelledby="pipeline-title">
      <div className="wrap">
        <h2 id="pipeline-title" data-reveal>From plan to ongoing support</h2>
        <p className="section-lede" data-reveal style={{ '--d': 80 }}>How work moves through my delivery pipeline, and the tools used at each stage.</p>

        <ol ref={ref} className={`pipeline${seen ? ' is-in' : ''}`}>
          {pipelineStages.map((s, i) => (
            <li key={s.name} className="stage" style={{ '--i': i }}>
              <h3>{s.name}</h3>
              <p>{s.text}</p>
              <ul className="chips" aria-label={`${s.name} tools`}>
                {s.tools.map((t) => (
                  <li key={t} className="chip">{t}</li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
