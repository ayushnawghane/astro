import React, { useState } from 'react';

const SERVICES = [
  {
    index: '01',
    title: 'Janam Kundli',
    sub: 'Natal Chart',
    desc: 'Your complete birth chart — planets, houses, dashas and divisional charts calculated to the second of arc.',
  },
  {
    index: '02',
    title: 'Live Consultation',
    sub: 'One-on-One',
    desc: 'Direct dialogue with a vetted Vedic specialist. Text or voice. Deep analysis, no platitudes.',
  },
  {
    index: '03',
    title: 'Guna Milan',
    sub: 'Compatibility',
    desc: 'Ashta-koot matching for marriage — 36-point Vedic compatibility with exhaustive remedial guidance.',
  },
  {
    index: '04',
    title: 'Panchang',
    sub: 'Daily Almanac',
    desc: 'Tithi, Nakshatra, Yoga, Karana, Rahukalam — every classical time-quality factor for decision-making.',
  },
  {
    index: '05',
    title: 'Transit Horoscope',
    sub: 'Forecast',
    desc: 'Planetary transit analysis against your natal chart — weekly and monthly interpretation by sign.',
  },
  {
    index: '06',
    title: 'AstroStore',
    sub: 'Remedies',
    desc: 'Curated yantras, rudraksha, and gemstones prescribed against astrological assessment — not superstition.',
  },
];

export default function ServicesSection() {
  const [hovered, setHovered] = useState(null);

  return (
    <section style={s.sec} id="services">
      <style>{`
        .svc-row {
          display:grid;
          grid-template-columns: 64px 1fr 1fr auto;
          align-items:center;
          gap:24px;
          padding:22px 0;
          border-top:1px solid rgba(200,138,42,.1);
          cursor:default;
          transition:background .2s;
        }
        .svc-row:last-child { border-bottom:1px solid rgba(200,138,42,.1); }
        .svc-row.hov {
          background:rgba(200,138,42,.04);
          border-color:rgba(200,138,42,.22);
        }
        .svc-row.hov .svc-idx { color:#C88A2A; }
        .svc-row.hov .svc-arr { opacity:1; transform:translateX(0); }
        .svc-arr {
          font-family:'IBM Plex Mono',monospace;
          font-size:11px; color:#C88A2A;
          opacity:0; transform:translateX(-8px);
          transition:all .25s ease;
        }
        @media(max-width:680px) {
          .svc-row { grid-template-columns:40px 1fr; gap:12px; }
          .svc-desc, .svc-arr { display:none; }
        }
      `}</style>

      {/* Header */}
      <div style={s.head}>
        <span style={s.eyebrow}>I — Disciplines</span>
        <div style={s.headRight}>
          <h2 style={s.title}>What we offer</h2>
          <p style={s.sub}>
            Six precision instruments rooted in classical Vedic tradition,<br />
            refined for the contemporary seeker.
          </p>
        </div>
      </div>

      {/* Rows */}
      <div>
        {SERVICES.map((svc, i) => (
          <div
            key={svc.index}
            className={`svc-row${hovered === i ? ' hov' : ''}`}
            onMouseEnter={() => setHovered(i)}
            onMouseLeave={() => setHovered(null)}
          >
            {/* Index */}
            <span className="svc-idx" style={s.idx}>{svc.index}</span>

            {/* Name */}
            <div>
              <div style={s.rowTitle}>{svc.title}</div>
              <div style={s.rowSub}>{svc.sub}</div>
            </div>

            {/* Description */}
            <p className="svc-desc" style={s.desc}>{svc.desc}</p>

            {/* Arrow */}
            <span className="svc-arr">→</span>
          </div>
        ))}
      </div>
    </section>
  );
}

const s = {
  sec: { padding: '100px 0 80px', width: '100%' },
  head: {
    display: 'grid',
    gridTemplateColumns: '1fr 2fr',
    gap: '48px',
    marginBottom: '48px',
    alignItems: 'end',
  },
  eyebrow: {
    fontFamily: 'IBM Plex Mono, monospace',
    fontSize: '11px', letterSpacing: '.2em',
    color: '#C88A2A',
    textTransform: 'uppercase',
    alignSelf: 'start',
    paddingTop: '6px',
  },
  headRight: { display: 'flex', flexDirection: 'column', gap: '12px' },
  title: {
    fontFamily: 'Cinzel, serif',
    fontWeight: 400, fontSize: 'clamp(28px,4vw,52px)',
    color: '#E2D5B8', margin: 0, letterSpacing: '.04em',
  },
  sub: {
    fontFamily: 'Crimson Pro, Georgia, serif',
    fontSize: '16px', fontStyle: 'italic',
    color: 'rgba(140,130,121,.85)',
    margin: 0, lineHeight: 1.6,
  },
  idx: {
    fontFamily: 'IBM Plex Mono, monospace',
    fontSize: '11px', color: 'rgba(140,130,121,.45)',
    letterSpacing: '.06em', transition: 'color .2s',
  },
  rowTitle: {
    fontFamily: 'Cinzel, serif',
    fontSize: 'clamp(14px,2vw,20px)',
    fontWeight: 400, color: '#E2D5B8',
    letterSpacing: '.05em',
  },
  rowSub: {
    fontFamily: 'IBM Plex Mono, monospace',
    fontSize: '9px', color: 'rgba(140,130,121,.55)',
    letterSpacing: '.12em', textTransform: 'uppercase',
    marginTop: '3px',
  },
  desc: {
    fontFamily: 'Crimson Pro, Georgia, serif',
    fontSize: '14px', color: 'rgba(226,213,184,.55)',
    lineHeight: 1.6, margin: 0,
    fontStyle: 'italic',
  },
};
