const W = 96;
const H = 48;

function Defs({ id }) {
  return (
    <defs>
      <marker id={`${id}-a`} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
        <path d="M0 0L10 5L0 10z" style={{ fill: 'var(--ink-soft)' }} />
      </marker>
      <marker id={`${id}-l`} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
        <path d="M0 0L10 5L0 10z" style={{ fill: 'var(--blue)' }} />
      </marker>
    </defs>
  );
}

function Node({ x, y, title, sub, accent }) {
  return (
    <g className={`d-node${accent ? ' d-node--accent' : ''}`}>
      <rect x={x} y={y} width={W} height={H} rx="10" />
      <text className="d-title" x={x + W / 2} y={y + 21} textAnchor="middle">{title}</text>
      <text className="d-sub" x={x + W / 2} y={y + 37} textAnchor="middle">{sub}</text>
    </g>
  );
}

function Edge({ id, d, live }) {
  return <path className={`d-edge${live ? ' d-edge--live' : ''}`} d={d} markerEnd={`url(#${id}-${live ? 'l' : 'a'})`} />;
}

export function AuthDiagram() {
  const id = 'auth';
  return (
    <svg className="diagram" viewBox="0 0 360 156" role="img" aria-label="Diagram: a React app sends a login request to an Express API, which checks MongoDB, returns a token, and guards a private route.">
      <Defs id={id} />
      <Edge id={id} d="M106 30H128" />
      <Edge id={id} d="M130 48H108" live />
      <Edge id={id} d="M230 38H252" />
      <Edge id={id} d="M180 62V92" />
      <Node x={8} y={14} title="React app" sub="login form" />
      <Node x={132} y={14} title="Express API" sub="auth middleware" accent />
      <Node x={256} y={14} title="MongoDB" sub="users" />
      <Node x={132} y={96} title="Private route" sub="JWT verified" />
    </svg>
  );
}

export function RestDiagram() {
  const id = 'rest';
  const methods = ['GET', 'POST', 'PUT', 'DELETE'];
  return (
    <svg className="diagram" viewBox="0 0 360 140" role="img" aria-label="Diagram: a React app calls Express API endpoints using GET, POST, PUT and DELETE, which read and write MongoDB or PostgreSQL.">
      <Defs id={id} />
      <Edge id={id} d="M106 30H128" />
      <Edge id={id} d="M130 48H108" live />
      <Edge id={id} d="M230 30H252" />
      <Edge id={id} d="M254 48H232" live />
      <Node x={8} y={14} title="React app" sub="interface" />
      <Node x={132} y={14} title="Express API" sub="CRUD routes" accent />
      <Node x={256} y={14} title="Database" sub="Mongo or SQL" />
      <text className="d-sub" x="180" y="92" textAnchor="middle">Methods per resource</text>
      {methods.map((m, i) => (
        <g key={m} className="d-chip">
          <rect x={44 + i * 70} y={100} width={62} height={26} rx="8" />
          <text x={44 + i * 70 + 31} y={117} textAnchor="middle">{m}</text>
        </g>
      ))}
    </svg>
  );
}

export function RealtimeDiagram() {
  const id = 'rt';
  return (
    <svg className="diagram" viewBox="0 0 360 176" role="img" aria-label="Diagram: a React app starts a job through an Express API, which pulls data from an external API, stores it in PostgreSQL, and pushes live status back to the app over Socket.IO.">
      <Defs id={id} />
      <Edge id={id} d="M106 30H128" />
      <Edge id={id} d="M130 48H108" live />
      <Edge id={id} d="M230 30H252" />
      <Edge id={id} d="M254 48H232" />
      <Edge id={id} d="M180 62V114" />
      <Node x={8} y={14} title="React app" sub="job status" />
      <Node x={132} y={14} title="Express API" sub="Socket.IO" accent />
      <Node x={256} y={14} title="External API" sub="trade data" />
      <Node x={132} y={118} title="PostgreSQL" sub="trades, jobs" />
    </svg>
  );
}

export const diagrams = { auth: AuthDiagram, rest: RestDiagram, realtime: RealtimeDiagram };
