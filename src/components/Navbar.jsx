import React, { useState, useEffect } from 'react';

const NAV_LINKS = [
  { label: 'Services', href: '#services' },
  { label: 'Astrologers', href: '#astrologers' },
  { label: 'Horoscope', href: '#horoscope' },
  { label: 'Panchang', href: '#panchang' },
  { label: 'Blog', href: '#blog' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 48);
    window.addEventListener('scroll', fn, { passive: true });
    return () => window.removeEventListener('scroll', fn);
  }, []);

  return (
    <>
      <style>{`
        .nav-r {
          position:fixed; top:0; left:0; right:0; z-index:200;
          transition: background .3s, border-color .3s, backdrop-filter .3s;
        }
        .nav-r.up  { background:transparent; border-bottom:1px solid transparent; }
        .nav-r.dn  {
          background:rgba(11,9,8,.78);
          border-bottom:1px solid rgba(200,138,42,.12);
          backdrop-filter:blur(20px);
          -webkit-backdrop-filter:blur(20px);
        }
        .nav-i {
          max-width:1280px; margin:0 auto;
          padding:0 clamp(20px,3.5vw,52px);
          height:68px;
          display:flex; align-items:center; justify-content:space-between;
          gap:28px;
        }

        /* Logo */
        .nav-logo {
          text-decoration:none;
          display:flex; align-items:center; gap:6px;
          flex-shrink:0;
        }
        .nav-logo-main {
          font-family:'Cinzel',serif;
          font-weight:600; font-size:17px;
          color:#E2D5B8; letter-spacing:.12em;
          text-transform:uppercase; line-height:1;
        }
        .nav-logo-sub {
          font-family:'IBM Plex Mono',monospace;
          font-size:8px; font-weight:300;
          color:rgba(200,138,42,.55);
          letter-spacing:.22em; text-transform:uppercase;
          border-left:1px solid rgba(200,138,42,.25);
          padding-left:8px; line-height:1;
        }

        /* Links */
        .nav-ul {
          display:flex; align-items:center; gap:2px;
          list-style:none; margin:0; padding:0;
        }
        .nav-a {
          font-family:'IBM Plex Mono',monospace;
          font-size:11px; font-weight:300;
          letter-spacing:.1em; text-transform:uppercase;
          color:rgba(226,213,184,.5);
          text-decoration:none;
          padding:6px 12px; border-radius:2px;
          transition:color .2s, background .2s;
          white-space:nowrap;
        }
        .nav-a:hover { color:#E2D5B8; background:rgba(200,138,42,.06); }

        /* Right */
        .nav-right { display:flex; align-items:center; gap:10px; flex-shrink:0; }
        .nav-cta {
          font-family:'IBM Plex Mono',monospace;
          font-size:10px; font-weight:500;
          letter-spacing:.12em; text-transform:uppercase;
          color:#0B0908; background:#C88A2A;
          border:none; padding:9px 20px; border-radius:2px;
          cursor:pointer; transition:all .2s;
          white-space:nowrap;
        }
        .nav-cta:hover { background:#d9a040; box-shadow:0 4px 16px rgba(200,138,42,.25); }

        /* Hamburger */
        .nav-hb {
          display:none; flex-direction:column; gap:5px;
          background:none; border:none; cursor:pointer; padding:4px;
        }
        .nav-hb span {
          display:block; width:20px; height:1px;
          background:#E2D5B8; transition:all .25s;
        }

        /* Drawer */
        .nav-dr {
          position:fixed; top:68px; left:0; right:0; z-index:199;
          background:rgba(11,9,8,.96); backdrop-filter:blur(20px);
          border-bottom:1px solid rgba(200,138,42,.12);
          padding:16px clamp(20px,3.5vw,52px) 24px;
          display:flex; flex-direction:column; gap:2px;
          transform:translateY(-110%); opacity:0;
          transition:transform .28s ease, opacity .28s ease;
        }
        .nav-dr.open { transform:translateY(0); opacity:1; }
        .nav-dr-a {
          font-family:'IBM Plex Mono',monospace;
          font-size:13px; letter-spacing:.1em; text-transform:uppercase;
          color:rgba(226,213,184,.6);
          text-decoration:none;
          padding:12px 0;
          border-bottom:1px solid rgba(200,138,42,.06);
          transition:color .2s;
        }
        .nav-dr-a:hover { color:#C88A2A; }

        @media(max-width:768px) {
          .nav-ul { display:none; }
          .nav-hb { display:flex; }
        }
      `}</style>

      <nav className={`nav-r ${scrolled ? 'dn' : 'up'}`}
        role="navigation" aria-label="Main navigation">
        <div className="nav-i">
          <a href="/" className="nav-logo" aria-label="Celestia home">
            <span className="nav-logo-main">Celestia</span>
            <span className="nav-logo-sub">Vedic</span>
          </a>

          <ul className="nav-ul" role="list">
            {NAV_LINKS.map(({ label, href }) => (
              <li key={label}>
                <a href={href} className="nav-a">{label}</a>
              </li>
            ))}
          </ul>

          <div className="nav-right">
            <button className="nav-cta" id="nav-consult-btn">
              Consult Now
            </button>
            <button
              className="nav-hb"
              aria-label={open ? 'Close menu' : 'Open menu'}
              aria-expanded={open}
              onClick={() => setOpen(o => !o)}
            >
              <span style={{ transform: open ? 'rotate(45deg) translateY(6px)' : 'none' }} />
              <span style={{ opacity: open ? 0 : 1 }} />
              <span style={{ transform: open ? 'rotate(-45deg) translateY(-6px)' : 'none' }} />
            </button>
          </div>
        </div>
      </nav>

      <div className={`nav-dr ${open ? 'open' : ''}`} aria-hidden={!open}>
        {NAV_LINKS.map(({ label, href }) => (
          <a key={label} href={href} className="nav-dr-a"
            onClick={() => setOpen(false)}>{label}</a>
        ))}
        <button className="nav-cta" style={{ marginTop: 16, alignSelf: 'flex-start' }}>
          Consult Now
        </button>
      </div>
    </>
  );
}
