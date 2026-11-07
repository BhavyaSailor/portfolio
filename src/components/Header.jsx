import { useEffect, useRef, useState } from 'react';
import { profile } from '../data/profile.js';
import { navGroups } from '../data/content.js';
import { useMediaQuery } from '../hooks.js';

export default function Header() {
  const [open, setOpen] = useState(false); // mobile panel
  const [group, setGroup] = useState(null); // desktop dropdown
  const isMobile = useMediaQuery('(max-width: 820px)');
  const navRef = useRef(null);

  useEffect(() => {
    setGroup(null);
  }, [isMobile]);

  // Drives the colored progress line under the header.
  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const el = document.documentElement;
      const max = el.scrollHeight - el.clientHeight;
      el.style.setProperty('--scroll-p', (max > 0 ? Math.min(1, window.scrollY / max) : 0).toFixed(4));
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  useEffect(() => {
    if (!open && !group) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') {
        setOpen(false);
        setGroup(null);
      }
    };
    const onPointer = (e) => {
      if (group && navRef.current && !navRef.current.contains(e.target)) setGroup(null);
    };
    window.addEventListener('keydown', onKey);
    document.addEventListener('pointerdown', onPointer);
    return () => {
      window.removeEventListener('keydown', onKey);
      document.removeEventListener('pointerdown', onPointer);
    };
  }, [open, group]);

  const closeAll = () => {
    setOpen(false);
    setGroup(null);
  };

  return (
    <header className="site-header">
      <div className="wrap header-row">
        <a className="logo" href="/" aria-label={`${profile.name}, back to top`}>
          <span className="logo-mark" aria-hidden="true">
            <i style={{ background: 'var(--red)' }} />
            <i style={{ background: 'var(--yellow)' }} />
            <i style={{ background: 'var(--blue)' }} />
            <i style={{ background: 'var(--green)' }} />
            <i style={{ background: 'var(--yellow)' }} />
            <i style={{ background: 'var(--orange)' }} />
            <i style={{ background: 'var(--yellow)' }} />
            <i style={{ background: 'var(--red)' }} />
            <i style={{ background: 'var(--green)' }} />
          </span>
          <span className="logo-text">{profile.name}</span>
        </a>

        <button
          type="button"
          className="menu-btn"
          aria-expanded={open}
          aria-controls="site-nav"
          onClick={() => setOpen((o) => !o)}
        >
          {open ? 'Close' : 'Menu'}
        </button>

        <nav id="site-nav" ref={navRef} className={`site-nav${open ? ' is-open' : ''}`} aria-label="Main">
          {navGroups.map((g) =>
            isMobile ? (
              <div key={g.title} className="nav-group">
                <p className="nav-group-title">{g.title}</p>
                <ul>
                  {g.links.map((l) => (
                    <li key={l.href}>
                      <a href={l.href} onClick={closeAll}>{l.label}</a>
                    </li>
                  ))}
                </ul>
              </div>
            ) : (
              <div key={g.title} className="nav-group">
                <button
                  type="button"
                  className="nav-group-btn"
                  aria-expanded={group === g.title}
                  aria-controls={`menu-${g.title}`}
                  onClick={() => setGroup((cur) => (cur === g.title ? null : g.title))}
                >
                  {g.title}
                </button>
                {group === g.title && (
                  <ul id={`menu-${g.title}`} className="nav-menu">
                    {g.links.map((l) => (
                      <li key={l.href}>
                        <a href={l.href} onClick={closeAll}>{l.label}</a>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            )
          )}
          <a className="nav-cta" href="#contact" onClick={closeAll}>
            Contact me
          </a>
        </nav>
      </div>
      <div className="scroll-progress" aria-hidden="true" />
    </header>
  );
}
