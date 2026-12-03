import { useEffect, useState } from 'react';
import CubeSolver from './CubeSolver.jsx';
import { profile, projects, emailHref, phoneHref } from '../data/profile.js';

const liveCount = projects.filter((p) => p.links.some((l) => l.href.includes('vercel.app'))).length;
const backEnds = projects.filter((p) => p.tech.includes('Express')).length;

const proof = [
  { value: projects.length, label: 'projects built' },
  { value: liveCount, label: 'live on the web' },
  { value: backEnds, label: 'Node.js and Express back ends' },
  { value: 4, label: 'languages spoken' },
];

// Decorative drifting tiles (position, size, color, motion).
const tiles = [
  { x: '93%', y: '30%', w: '40px', c: 'var(--red)', t: '16s', dl: '0s', r0: '-8deg', r1: '14deg', dx: '-10px', dy: '26px' },
  { x: '54%', y: '60%', w: '34px', c: 'var(--blue)', t: '19s', dl: '-4s', r0: '10deg', r1: '-12deg', dx: '12px', dy: '-24px', o: true },
  { x: '47%', y: '5%', w: '30px', c: 'var(--yellow)', t: '14s', dl: '-2s', r0: '0deg', r1: '22deg', dx: '14px', dy: '18px' },
  { x: '70%', y: '94%', w: '34px', c: 'var(--green)', t: '18s', dl: '-6s', r0: '12deg', r1: '-10deg', dx: '22px', dy: '-6px' },
  { x: '84%', y: '8%', w: '52px', c: 'var(--orange)', t: '21s', dl: '-9s', r0: '-14deg', r1: '8deg', dx: '-18px', dy: '22px', o: true },
  { x: '40%', y: '96%', w: '28px', c: 'var(--red)', t: '15s', dl: '-3s', r0: '6deg', r1: '-18deg', dx: '16px', dy: '-6px' },
  { x: '12%', y: '96%', w: '40px', c: 'var(--blue)', t: '20s', dl: '-7s', r0: '-4deg', r1: '16deg', dx: '-14px', dy: '-6px', o: true },
];

function CountUp({ to }) {
  const [n, setN] = useState(0);
  useEffect(() => {
    const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) {
      setN(to);
      return undefined;
    }
    const start = performance.now() + 600;
    let raf;
    const step = (now) => {
      const t = Math.min(1, Math.max(0, (now - start) / 1000));
      setN(Math.round(to * (1 - Math.pow(1 - t, 3))));
      if (t < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [to]);
  return (
    <>
      <span className="sr-only">{to}</span>
      <span aria-hidden="true">{n}</span>
    </>
  );
}

const d = (ms) => ({ '--d': ms });

export default function Hero() {
  return (
    <section id="top" className="hero" aria-labelledby="hero-title">
      <div className="hero-tiles" aria-hidden="true">
        {tiles.map((t, i) => (
          <i
            key={i}
            className={t.o ? 'is-outline' : undefined}
            style={{ '--x': t.x, '--y': t.y, '--w': t.w, '--c': t.c, '--t': t.t, '--dl': t.dl, '--r0': t.r0, '--r1': t.r1, '--dx': t.dx, '--dy': t.dy }}
          />
        ))}
      </div>

      <div className="wrap">
        <div className="hero-grid">
          <div className="hero-copy">
            <p className="availability rise" style={d(0)}>
              <span className="dot" aria-hidden="true" />
              {profile.openTo}
            </p>
            <h1 id="hero-title" className="rise" style={d(90)}>{profile.name}</h1>
            <p className="role rise" style={d(180)}>{profile.role} in Mumbai</p>
            <p className="lede rise" style={d(270)}>
              I build web apps from database to interface: React on the front, Node.js and Express behind
              it, MongoDB or PostgreSQL underneath. Sign-in, REST APIs and live updates included.
            </p>

            <div className="actions rise" style={d(360)}>
              <a className="btn btn-primary btn-arrow" href="#contact">Contact me</a>
              <a className="btn btn-ghost btn-download" href={profile.resume} download>Download resume</a>
            </div>

            <p className="quick-contact rise" style={d(450)}>
              <a href={emailHref}>{profile.email}</a>
              <a href={phoneHref}>{profile.phone}</a>
            </p>
          </div>

          <div className="rise" style={d(250)}>
            <CubeSolver />
          </div>
        </div>

        <dl className="hero-stats rise" style={d(560)}>
          {proof.map((p) => (
            <div key={p.label}>
              <dt>{p.label}</dt>
              <dd><CountUp to={p.value} /></dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
