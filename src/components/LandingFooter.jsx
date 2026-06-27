import React from 'react';
import { Shield, Star, ShieldCheck, ArrowRight } from 'lucide-react';

const FOOTER_LINKS = {
  Services: ['Janam Kundli', 'Live Consultation', 'Guna Milan', 'Panchang', 'Daily Horoscope', 'AstroStore'],
  Company: ['About Us', 'Our Astrologers', 'Careers', 'Press', 'Blog'],
  Support: ['Help Center', 'Privacy Policy', 'Terms of Use', 'Disclaimer', 'Contact Us'],
};

const ZODIAC_ROW = ['Aries ♈','Taurus ♉','Gemini ♊','Cancer ♋','Leo ♌','Virgo ♍','Libra ♎','Scorpio ♏','Sagittarius ♐','Capricorn ♑','Aquarius ♒','Pisces ♓'];

export default function LandingFooter() {
  return (
    <footer style={s.footer}>
      <style>{`
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .zodiac-track {
          display: flex;
          width: max-content;
          animation: marquee 60s linear infinite;
        }
        .zodiac-track:hover {
          animation-play-state: paused;
        }
        .footer-link {
          font-family: var(--font-body), serif;
          font-size: 14px;
          color: var(--color-text-secondary);
          text-decoration: none;
          line-height: 1.5;
          transition: all 0.3s ease;
          display: inline-block;
          padding: 6px 0;
          position: relative;
        }
        .footer-link::after {
          content: '✦';
          position: absolute;
          left: -12px;
          top: 50%;
          transform: translateY(-50%) scale(0.5);
          opacity: 0;
          color: var(--color-gold-primary);
          transition: all 0.3s ease;
        }
        .footer-link:hover {
          color: var(--color-gold-primary) !important;
          transform: translateX(12px);
        }
        .footer-link:hover::after {
          opacity: 0.8;
          left: -10px;
          transform: translateY(-50%) scale(0.8);
        }
        .footer-social-btn {
          width: 38px;
          height: 38px;
          border-radius: 50%;
          border: 1px solid var(--color-gold-border);
          background: var(--color-gold-glow);
          color: var(--color-text-secondary);
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transition: all 0.3s ease;
          text-decoration: none;
        }
        .footer-social-btn:hover {
          border-color: var(--color-gold-primary);
          color: var(--color-text-primary);
          background: rgba(200, 138, 42, 0.15);
          transform: translateY(-3px) rotate(8deg);
          box-shadow: 0 4px 12px rgba(200, 138, 42, 0.2);
        }
        .trust-badge-capsule {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          border: 1px solid var(--color-gold-border);
          background: var(--color-gold-glow);
          padding: 6px 14px;
          border-radius: var(--radius-pill);
          font-family: var(--font-mono), monospace;
          font-size: 10px;
          text-transform: uppercase;
          letter-spacing: 0.08em;
          color: var(--color-text-primary);
          transition: all 0.3s ease;
        }
        .trust-badge-capsule:hover {
          border-color: var(--color-gold-primary);
          background: rgba(200, 138, 42, 0.12);
          transform: translateY(-1px);
        }
        .trust-icon {
          color: var(--color-gold-primary);
        }
        .footer-email-input {
          flex: 1;
          background: var(--bg-input);
          border: 1px solid var(--color-gold-border);
          border-right: none;
          outline: none;
          padding: 12px 16px;
          font-family: var(--font-mono), monospace;
          font-size: 13px;
          color: var(--color-text-primary);
          border-radius: 4px 0 0 4px;
          transition: all 0.3s ease;
        }
        .footer-email-input:focus {
          border-color: var(--color-gold-primary);
          box-shadow: 0 0 10px rgba(200, 138, 42, 0.15);
        }
        .footer-subscribe-btn {
          background: var(--color-gold-primary);
          border: 1px solid var(--color-gold-primary);
          color: var(--void);
          padding: 12px 20px;
          cursor: pointer;
          transition: all 0.3s ease;
          border-radius: 0 4px 4px 0;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .footer-subscribe-btn:hover {
          background: var(--color-gold-secondary);
          border-color: var(--color-gold-secondary);
          color: var(--void);
          box-shadow: 0 0 12px rgba(200, 138, 42, 0.3);
        }
        @media (max-width: 1024px) {
          .footer-grid-container {
            grid-template-columns: 1fr 1fr 1fr !important;
            gap: 40px !important;
          }
          .brand-column-span {
            grid-column: span 3;
            max-width: 100% !important;
          }
        }
        @media (max-width: 768px) {
          .footer-grid-container {
            grid-template-columns: 1fr !important;
            gap: 32px !important;
          }
          .brand-column-span {
            grid-column: span 1;
          }
          .footer-bottom-bar {
            flex-direction: column !important;
            align-items: center !important;
            text-align: center;
            gap: 20px;
          }
        }
      `}</style>

      {/* Animated Zodiac stripe */}
      <div style={s.zodiacStripe}>
        <div className="zodiac-track">
          {[...ZODIAC_ROW, ...ZODIAC_ROW, ...ZODIAC_ROW, ...ZODIAC_ROW].map((z, i) => (
            <span key={i} style={s.zodiacGlyph}>{z}</span>
          ))}
        </div>
      </div>

      {/* Main grid */}
      <div className="footer-grid-container" style={s.inner}>
        {/* Brand column */}
        <div className="brand-column-span" style={s.brandCol}>
          <div style={s.logoRow}>
            <span style={s.logoWord}>Celestia</span>
            <span style={s.logoDot} />
            <span style={s.logoAccent}>Vedic</span>
          </div>
          <p style={s.tagline}>
            Ancient wisdom, rendered for the modern seeker. Precise Vedic consultations, natal charts, and planetary insights — available 24 × 7.
          </p>
          {/* Socials */}
          <div style={s.socialRow}>
            <a href="#" className="footer-social-btn" aria-label="Twitter">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"/>
              </svg>
            </a>
            <a href="#" className="footer-social-btn" aria-label="LinkedIn">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                <rect x="2" y="9" width="4" height="12" />
                <circle cx="4" cy="4" r="2" />
              </svg>
            </a>
            <a href="#" className="footer-social-btn" aria-label="YouTube">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M22.54 6.42a2.78 2.78 0 0 0-1.95-1.96C18.88 4 12 4 12 4s-6.88 0-8.59.46a2.78 2.78 0 0 0-1.95 1.96A29 29 0 0 0 1 12a29 29 0 0 0 .46 5.58 2.78 2.78 0 0 0 1.95 1.96C5.12 20 12 20 12 20s6.88 0 8.59-.46a2.78 2.78 0 0 0 1.95-1.96A29 29 0 0 0 23 12a29 29 0 0 0-.46-5.58z" />
                <polygon points="9.75 15.02 15.5 12 9.75 8.98 9.75 15.02" />
              </svg>
            </a>
            <a href="#" className="footer-social-btn" aria-label="Instagram">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
              </svg>
            </a>
          </div>
          {/* Trust badges */}
          <div style={s.trustRow}>
            <div className="trust-badge-capsule">
              <Shield size={12} className="trust-icon" />
              <span>SSL Secure</span>
            </div>
            <div className="trust-badge-capsule">
              <Star size={12} className="trust-icon" />
              <span>4.9 Rated</span>
            </div>
            <div className="trust-badge-capsule">
              <ShieldCheck size={12} className="trust-icon" />
              <span>Verified Experts</span>
            </div>
          </div>
        </div>

        {/* Link columns */}
        {Object.entries(FOOTER_LINKS).map(([col, links]) => (
          <div key={col} style={s.linkCol}>
            <h4 style={s.colHeader}>
              <span style={s.headerAccent}>✦</span> {col}
            </h4>
            <ul style={s.linkList}>
              {links.map((link) => (
                <li key={link}>
                  <a href="#" className="footer-link">{link}</a>
                </li>
              ))}
            </ul>
          </div>
        ))}

        {/* Newsletter column */}
        <div style={s.newsletterCol}>
          <h4 style={s.colHeader}>
            <span style={s.headerAccent}>✦</span> Celestial Dispatch
          </h4>
          <p style={s.newsletterSub}>
            Weekly planetary transit notes, nakshatra insights, and auspicious dates — delivered to your inbox.
          </p>
          <div style={s.inputRow}>
            <input
              type="email"
              placeholder="your@email.com"
              className="footer-email-input"
              aria-label="Email for newsletter"
            />
            <button className="footer-subscribe-btn" aria-label="Subscribe">
              <ArrowRight size={16} />
            </button>
          </div>
          <p style={s.privacyNote}>No spam. Unsubscribe anytime.</p>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="footer-bottom-bar" style={s.bottomBar}>
        <span style={s.copyright}>
          © {new Date().getFullYear()} Celestia Vedic Observatory. All rights reserved.
        </span>
        <span style={s.disclaimer}>
          For entertainment & guidance only — not a substitute for professional medical, legal, or financial advice.
        </span>
        <div style={s.bottomLinks}>
          {['Privacy', 'Terms', 'Cookies'].map((l) => (
            <a key={l} href="#" className="footer-link" style={{ fontSize: '12px', padding: '0 4px' }}>{l}</a>
          ))}
        </div>
      </div>
    </footer>
  );
}

const s = {
  footer: {
    background: 'radial-gradient(circle at 50% 0%, var(--color-gold-glow) 0%, transparent 60%), #0B0908',
    borderTop: '1px solid var(--color-gold-border)',
    marginTop: '0',
    position: 'relative',
    overflow: 'hidden',
  },
  zodiacStripe: {
    display: 'flex',
    justifyContent: 'center',
    gap: '0',
    borderBottom: '1px solid rgba(200, 138, 42, 0.08)',
    padding: '12px 0',
    overflow: 'hidden',
    background: 'rgba(11, 9, 8, 0.4)',
  },
  zodiacGlyph: {
    fontFamily: 'var(--font-heading), serif',
    fontSize: '13px',
    color: 'rgba(200, 138, 42, 0.25)',
    padding: '0 24px',
    userSelect: 'none',
    letterSpacing: '0.05em',
    whiteSpace: 'nowrap',
  },
  inner: {
    maxWidth: '1280px',
    margin: '0 auto',
    padding: 'clamp(48px, 6vw, 80px) clamp(20px, 4vw, 56px) 48px',
    display: 'grid',
    gridTemplateColumns: '2fr 1fr 1fr 1fr 2fr',
    gap: '48px',
  },
  brandCol: {
    display: 'flex',
    flexDirection: 'column',
    gap: '24px',
    maxWidth: '300px',
  },
  logoRow: {
    display: 'flex',
    alignItems: 'baseline',
    gap: '4px',
  },
  logoWord: {
    fontFamily: 'var(--font-heading), serif',
    fontStyle: 'normal',
    fontWeight: 400,
    fontSize: '26px',
    color: 'var(--color-text-primary)',
    letterSpacing: '.03em',
  },
  logoDot: {
    display: 'inline-block',
    width: '4px',
    height: '4px',
    borderRadius: '50%',
    background: 'var(--color-gold-primary)',
    marginBottom: '4px',
    opacity: .8,
  },
  logoAccent: {
    fontFamily: 'var(--font-heading), serif',
    fontStyle: 'italic',
    fontWeight: 300,
    fontSize: '26px',
    color: 'var(--color-gold-primary)',
  },
  tagline: {
    fontFamily: 'var(--font-body), serif',
    fontSize: '14px',
    lineHeight: 1.65,
    color: 'var(--color-text-secondary)',
    margin: 0,
  },
  socialRow: {
    display: 'flex',
    gap: '12px',
  },
  trustRow: {
    display: 'flex',
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: '10px',
    marginTop: '6px',
  },
  linkCol: {
    display: 'flex',
    flexDirection: 'column',
    gap: '18px',
  },
  colHeader: {
    fontFamily: 'var(--font-heading), serif',
    fontSize: '14px',
    letterSpacing: '.06em',
    color: 'var(--color-text-primary)',
    textTransform: 'uppercase',
    margin: 0,
    fontWeight: 500,
    display: 'flex',
    alignItems: 'center',
    gap: '6px',
  },
  headerAccent: {
    color: 'var(--color-gold-primary)',
    fontSize: '10px',
  },
  linkList: {
    listStyle: 'none',
    margin: 0,
    padding: 0,
    display: 'flex',
    flexDirection: 'column',
    gap: '4px',
  },
  newsletterCol: {
    display: 'flex',
    flexDirection: 'column',
    gap: '16px',
  },
  newsletterSub: {
    fontFamily: 'var(--font-body), serif',
    fontSize: '14px',
    color: 'var(--color-text-secondary)',
    lineHeight: 1.6,
    margin: 0,
  },
  inputRow: {
    display: 'flex',
    gap: '0',
    width: '100%',
  },
  privacyNote: {
    fontFamily: 'var(--font-mono), monospace',
    fontSize: '9px',
    color: 'var(--color-text-muted)',
    letterSpacing: '.06em',
    margin: 0,
  },
  bottomBar: {
    maxWidth: '1280px',
    margin: '0 auto',
    padding: '24px clamp(20px, 4vw, 56px)',
    borderTop: '1px solid var(--color-gold-border)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    flexWrap: 'wrap',
    gap: '16px',
  },
  copyright: {
    fontFamily: 'var(--font-mono), monospace',
    fontSize: '11px',
    color: 'var(--color-text-secondary)',
    letterSpacing: '.04em',
  },
  disclaimer: {
    fontFamily: 'var(--font-body), serif',
    fontSize: '12px',
    color: 'var(--color-text-muted)',
    fontStyle: 'italic',
    maxWidth: '500px',
  },
  bottomLinks: {
    display: 'flex',
    gap: '16px',
  },
};
