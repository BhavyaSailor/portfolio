import { profile, emailHref, phoneHref } from '../data/profile.js';
import { navGroups } from '../data/content.js';

export default function Footer() {
  return (
    <footer className="site-footer" id="contact-details">
      <div className="wrap">
        <div className="footer-cta" data-reveal>
          <div>
            <h2>Prefer to talk directly?</h2>
            <p>Email or call whenever it suits you. Recruiters and project pitches are both welcome.</p>
          </div>
          <div className="actions">
            <a className="btn btn-primary btn-arrow" href={emailHref}>Email me</a>
            <a className="btn btn-ghost" href={phoneHref}>Call me</a>
            <a className="btn btn-ghost btn-download" href={profile.resume} download>Download resume</a>
          </div>
        </div>

        <div className="footer-cols">
          {navGroups.map((g) => (
            <nav key={g.title} aria-label={`Footer: ${g.title}`}>
              <h3>{g.title}</h3>
              <ul>
                {g.links.map((l) => (
                  <li key={l.href}><a href={l.href}>{l.label}</a></li>
                ))}
              </ul>
            </nav>
          ))}

          <div>
            <h3>Contact</h3>
            <ul>
              <li><a href={emailHref}>{profile.email}</a></li>
              <li><a href={phoneHref}>{profile.phone}</a></li>
              <li><span className="footer-location">{profile.location}</span></li>
              <li><a href={profile.github} target="_blank" rel="noopener noreferrer">GitHub</a></li>
              <li><a href={profile.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a></li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} {profile.name}</p>
          <p>Built with React and Vite.</p>
        </div>
      </div>
    </footer>
  );
}
