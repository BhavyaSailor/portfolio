import { processSteps } from '../data/content.js';
import { useReveal } from '../hooks.js';

function Step({ step, n }) {
  const [ref, seen] = useReveal({ threshold: 0.4 });
  return (
    <li ref={ref} className={`step${seen ? ' is-in' : ''}`}>
      <div className="step-marker" aria-hidden="true">
        <span className="step-num">{n}</span>
      </div>
      <p className="step-time">{step.time}</p>
      <div className="step-main">
        <h3>{step.title}</h3>
        <p>{step.text}</p>
        <p className="outcome">
          <strong>Outcome:</strong> {step.outcome}
        </p>
      </div>
    </li>
  );
}

export default function Process() {
  return (
    <section id="process" className="section section-surface" aria-labelledby="process-title">
      <div className="wrap">
        <h2 id="process-title" data-reveal>How I work</h2>
        <p className="section-lede" data-reveal style={{ '--d': 80 }}>
          The path from first message to a live app. Timings are typical for a small app; the scope sets the
          real schedule.
        </p>
        <ol className="timeline">
          {processSteps.map((s, i) => (
            <Step key={s.title} step={s} n={i + 1} />
          ))}
        </ol>
      </div>
    </section>
  );
}
