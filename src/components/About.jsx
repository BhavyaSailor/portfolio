export default function About() {
  return (
    <section id="about" className="section" aria-labelledby="about-title">
      <div className="wrap about-grid">
        <div>
          <h2 id="about-title" data-reveal>About</h2>
          <p className="about-text" data-reveal style={{ '--d': 80 }}>
            I'm a full stack developer in Mumbai and a B.Sc. Information Technology graduate (KES Shroff
            College). I build full-stack web applications with JavaScript, React, Node.js and Express,
            backed by MongoDB or PostgreSQL.
          </p>
          <p className="about-text" data-reveal style={{ '--d': 160 }}>
            I like understanding how technology fits into business processes, and I work best in a team
            where I can learn quickly, communicate clearly and deliver something useful.
          </p>
          <p className="about-text" data-reveal style={{ '--d': 240 }}>
            Outside of code I speedcube, which is why the cube above solves itself on every visit.
          </p>
        </div>

        <dl className="facts" data-reveal style={{ '--d': 120 }}>
          <div>
            <dt>Education</dt>
            <dd>B.Sc. Information Technology</dd>
          </div>
          <div>
            <dt>Languages</dt>
            <dd>English, Hindi, Marathi, Gujarati</dd>
          </div>
          <div>
            <dt>How I work</dt>
            <dd>Communication, adaptability, teamwork, problem-solving, time management</dd>
          </div>
          <div>
            <dt>Outside work</dt>
            <dd>Speedcubing</dd>
          </div>
        </dl>
      </div>
    </section>
  );
}
