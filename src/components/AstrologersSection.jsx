import React, { useState } from 'react';

export default function AstrologersSection({ astrologers }) {
  const [featured, ...rest] = astrologers;
  const [active, setActive] = useState(featured);

  return (
    <section style={s.sec} id="astrologers">
      <style>{`
        .council-row {
          display:flex; align-items:center; gap:16px;
          padding:14px 0;
          border-top:1px solid rgba(200,138,42,.08);
          cursor:pointer;
          transition:background .2s;
        }
        .council-row:last-child { border-bottom:1px solid rgba(200,138,42,.08); }
        .council-row.act, .council-row:hover {
          background:rgba(200,138,42,.04);
          border-color:rgba(200,138,42,.18);
          padding-left:12px;
        }
        .council-row.act .cr-name { color:#C88A2A; }
        .cr-status-dot {
          width:7px; height:7px; border-radius:50%; flex-shrink:0;
        }
        .cr-connect {
          display:inline-flex; align-items:center; gap:7px;
          font-family:'IBM Plex Mono',monospace;
          font-size:9px; font-weight:500; letter-spacing:.12em; text-transform:uppercase;
          color:#0B0908; background:#C88A2A;
          border:none; padding:9px 20px; border-radius:2px;
          cursor:pointer; transition:all .2s; margin-top:24px;
          width:fit-content;
        }
        .cr-connect:hover { background:#d9a040; box-shadow:0 6px 18px rgba(200,138,42,.28); }
      `}</style>

      {/* Section header */}
      <div style={s.head}>
        <span style={s.eyebrow}>II — The Council</span>
        <h2 style={s.title}>Vetted Specialists</h2>
      </div>

      {/* Split layout */}
      <div style={s.split}>

        {/* Left: featured profile */}
        <div style={s.featured}>
          {/* Avatar circle */}
          <div style={s.avatar}>
            <span style={s.avatarInit}>{active.name[0]}</span>
          </div>

          <div style={s.featuredContent}>
            <span style={s.featuredId}>
              NODE-{active.id * 89} · VETTED
            </span>
            <h3 style={s.featuredName}>{active.name}</h3>

            {/* Specialties */}
            <div style={s.specs}>
              {active.specialty.map(sp => (
                <span key={sp} style={s.specChip}>{sp}</span>
              ))}
            </div>

            {/* Stats row */}
            <div style={s.featuredStats}>
              <div style={s.fStat}>
                <span style={s.fStatN}>⭐ {active.rating.toFixed(1)}</span>
                <span style={s.fStatL}>{active.reviews} reviews</span>
              </div>
              <div style={s.fStat}>
                <span style={s.fStatN}>{active.experience} yr</span>
                <span style={s.fStatL}>experience</span>
              </div>
              <div style={s.fStat}>
                <span style={{ ...s.fStatN, color: '#C88A2A' }}>₹{active.price}</span>
                <span style={s.fStatL}>per minute</span>
              </div>
            </div>

            {/* Languages */}
            <p style={s.langs}>
              <span style={s.langsLabel}>Speaks · </span>
              {active.languages.join('  /  ')}
            </p>

            {/* Status */}
            <div style={s.statusRow}>
              <span style={{
                ...s.statusDot,
                background: active.status === 'online' ? '#4ade80'
                  : active.status === 'busy' ? '#f87171' : '#6b7280',
                boxShadow: active.status === 'online'
                  ? '0 0 8px rgba(74,222,128,.4)' : 'none',
              }} />
              <span style={s.statusText}>{active.status.toUpperCase()}</span>
            </div>

            <button className="cr-connect">
              Connect Now ↗
            </button>
          </div>
        </div>

        {/* Right: directory list */}
        <div style={s.directory}>
          <p style={s.dirLabel}>All Specialists</p>
          {astrologers.map((a) => (
            <div
              key={a.id}
              className={`council-row${active.id === a.id ? ' act' : ''}`}
              onClick={() => setActive(a)}
            >
              <span className="cr-status-dot" style={{
                background: a.status === 'online' ? '#4ade80'
                  : a.status === 'busy' ? '#f87171' : '#6b7280',
              }} />
              <div style={{ flex: 1 }}>
                <div className="cr-name" style={s.crName}>{a.name}</div>
                <div style={s.crSpec}>{a.specialty.join(' · ')}</div>
              </div>
              <div style={s.crRate}>₹{a.price}/min</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

const s = {
  sec: { padding: '80px 0', width: '100%' },
  head: {
    display: 'flex', alignItems: 'baseline',
    gap: '32px', marginBottom: '48px',
    borderBottom: '1px solid rgba(200,138,42,.12)',
    paddingBottom: '20px',
  },
  eyebrow: {
    fontFamily: 'IBM Plex Mono, monospace',
    fontSize: '11px', letterSpacing: '.2em',
    color: '#C88A2A', textTransform: 'uppercase',
    flexShrink: 0,
  },
  title: {
    fontFamily: 'Cinzel, serif', fontWeight: 400,
    fontSize: 'clamp(24px,3.5vw,44px)',
    color: '#E2D5B8', margin: 0, letterSpacing: '.04em',
  },
  split: {
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    gap: '64px',
    alignItems: 'start',
  },

  /* Featured */
  featured: {
    display: 'flex', flexDirection: 'column', gap: '0',
  },
  avatar: {
    width: 80, height: 80,
    borderRadius: '50%',
    border: '1px solid rgba(200,138,42,.3)',
    background: 'rgba(200,138,42,.06)',
    display: 'flex', alignItems: 'center', justifyContent: 'center',
    marginBottom: '20px',
  },
  avatarInit: {
    fontFamily: 'Cinzel, serif', fontWeight: 600,
    fontSize: '32px', color: '#C88A2A',
  },
  featuredContent: { display: 'flex', flexDirection: 'column', gap: '12px' },
  featuredId: {
    fontFamily: 'IBM Plex Mono, monospace',
    fontSize: '9px', letterSpacing: '.15em',
    color: 'rgba(140,130,121,.5)', textTransform: 'uppercase',
  },
  featuredName: {
    fontFamily: 'Cinzel, serif', fontWeight: 400,
    fontSize: 'clamp(20px,2.8vw,34px)',
    color: '#E2D5B8', margin: 0, letterSpacing: '.04em',
  },
  specs: { display: 'flex', flexWrap: 'wrap', gap: '6px' },
  specChip: {
    fontFamily: 'IBM Plex Mono, monospace', fontSize: '9px',
    letterSpacing: '.1em', textTransform: 'uppercase',
    color: 'rgba(140,130,121,.7)',
    border: '1px solid rgba(200,138,42,.2)',
    padding: '3px 10px', borderRadius: '1px',
  },
  featuredStats: { display: 'flex', gap: '24px', flexWrap: 'wrap' },
  fStat: {
    display: 'flex', flexDirection: 'column', gap: '2px',
    borderLeft: '1px solid rgba(200,138,42,.15)', paddingLeft: '14px',
  },
  fStatN: {
    fontFamily: 'Cinzel, serif', fontSize: '18px',
    color: '#E2D5B8', lineHeight: 1,
  },
  fStatL: {
    fontFamily: 'IBM Plex Mono, monospace', fontSize: '8px',
    letterSpacing: '.1em', color: 'rgba(140,130,121,.6)',
    textTransform: 'uppercase',
  },
  langs: {
    fontFamily: 'Crimson Pro, Georgia, serif',
    fontSize: '14px', fontStyle: 'italic',
    color: 'rgba(226,213,184,.5)', margin: 0,
  },
  langsLabel: { color: 'rgba(200,138,42,.6)' },
  statusRow: { display: 'flex', alignItems: 'center', gap: '8px' },
  statusDot: {
    width: 8, height: 8, borderRadius: '50%', display: 'inline-block',
  },
  statusText: {
    fontFamily: 'IBM Plex Mono, monospace', fontSize: '9px',
    letterSpacing: '.14em', color: 'rgba(140,130,121,.6)',
  },

  /* Directory */
  directory: { display: 'flex', flexDirection: 'column' },
  dirLabel: {
    fontFamily: 'IBM Plex Mono, monospace', fontSize: '9px',
    letterSpacing: '.16em', color: 'rgba(140,130,121,.45)',
    textTransform: 'uppercase', margin: '0 0 4px',
  },
  crName: {
    fontFamily: 'Cinzel, serif', fontWeight: 400,
    fontSize: '14px', color: '#E2D5B8',
    letterSpacing: '.04em', transition: 'color .2s',
  },
  crSpec: {
    fontFamily: 'IBM Plex Mono, monospace', fontSize: '9px',
    color: 'rgba(140,130,121,.5)', letterSpacing: '.08em',
    marginTop: '2px',
  },
  crRate: {
    fontFamily: 'IBM Plex Mono, monospace', fontSize: '10px',
    color: 'rgba(200,138,42,.65)', letterSpacing: '.06em',
    flexShrink: 0,
  },
};
