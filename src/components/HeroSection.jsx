import React, { useRef, useState } from 'react';

export default function HeroSection({ onConsult, onKundli }) {
  const videoRef = useRef(null);
  const [muted, setMuted] = useState(true);

  const toggleMute = () => {
    if (videoRef.current) {
      videoRef.current.muted = !muted;
      setMuted(!muted);
    }
  };

  return (
    <section style={s.wrap}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cinzel:wght@400;600;900&family=Crimson+Pro:ital,wght@0,300;0,400;1,300;1,400&family=IBM+Plex+Mono:wght@300;400;500&display=swap');

        /* ── Page-level CSS vars injected here so all children share them ── */
        :root {
          --void:     #0B0908;
          --parch:    #E2D5B8;
          --amber:    #C88A2A;
          --amber-lo: rgba(200,138,42,.14);
          --amber-md: rgba(200,138,42,.35);
          --ash:      #8C8279;
          --card-bg:  #141210;
          --card-bd:  rgba(200,138,42,.16);
          --f-display: 'Cinzel', serif;
          --f-serif:   'Crimson Pro', Georgia, serif;
          --f-mono:    'IBM Plex Mono', monospace;
        }

        /* ── Hero reveal keyframes ── */
        @keyframes hUp {
          from { opacity:0; transform:translateY(18px); }
          to   { opacity:1; transform:translateY(0);    }
        }
        @keyframes hFade {
          from { opacity:0; }
          to   { opacity:1; }
        }
        @keyframes mastReveal {
          from { opacity:0; letter-spacing:.6em; }
          to   { opacity:1; letter-spacing:.08em; }
        }
        @keyframes ruleDraw {
          from { transform: scaleX(0); }
          to   { transform: scaleX(1); }
        }

        .h-mast  { animation: mastReveal 1.4s cubic-bezier(.16,1,.3,1) .05s both; }
        .h-rule  { animation: ruleDraw   1s   cubic-bezier(.16,1,.3,1) .7s  both; transform-origin:left; }
        .h-r1    { animation: hUp .9s cubic-bezier(.16,1,.3,1) .75s both; }
        .h-r2    { animation: hUp .9s cubic-bezier(.16,1,.3,1) .9s  both; }
        .h-r3    { animation: hUp .9s cubic-bezier(.16,1,.3,1) 1.05s both; }
        .h-r4    { animation: hUp .9s cubic-bezier(.16,1,.3,1) 1.2s  both; }

        /* ── CTA buttons ── */
        .h-cta-fill {
          display:inline-flex; align-items:center; gap:8px;
          background:#C88A2A; color:#0B0908;
          border:none; padding:10px 24px;
          font-family:'IBM Plex Mono',monospace;
          font-size:10px; font-weight:500; letter-spacing:.12em; text-transform:uppercase;
          border-radius:2px; cursor:pointer; transition:all .2s ease;
        }
        .h-cta-fill:hover { background:#d9a040; transform:translateY(-2px); box-shadow:0 8px 24px rgba(200,138,42,.28); }

        .h-cta-line {
          display:inline-flex; align-items:center; gap:8px;
          background:transparent; color:rgba(226,213,184,.6);
          border:none; border-bottom:1px solid rgba(200,138,42,.3);
          padding:10px 2px;
          font-family:'IBM Plex Mono',monospace;
          font-size:10px; font-weight:400; letter-spacing:.12em; text-transform:uppercase;
          cursor:pointer; transition:all .2s ease;
        }
        .h-cta-line:hover { color:#C88A2A; border-color:#C88A2A; }

        /* ── Mute ── */
        .h-mute {
          position:absolute; bottom:24px; right:24px; z-index:20;
          background:rgba(11,9,8,.5); border:1px solid rgba(200,138,42,.2);
          color:rgba(200,138,42,.6); width:34px; height:34px; border-radius:50%;
          display:flex; align-items:center; justify-content:center;
          cursor:pointer; font-size:13px; transition:all .2s;
          backdrop-filter:blur(10px);
        }
        .h-mute:hover { background:rgba(200,138,42,.1); color:#C88A2A; }

        /* ── Scroll cue ── */
        .h-scroll {
          position:absolute; bottom:28px; left:50%; transform:translateX(-50%);
          z-index:20; display:flex; flex-direction:column; align-items:center; gap:5px;
          animation:scrollBob 2.5s ease-in-out infinite;
        }
        @keyframes scrollBob {
          0%,100% { transform:translateX(-50%) translateY(0);  }
          50%      { transform:translateX(-50%) translateY(6px); }
        }
      `}</style>

      {/* Video */}
      <video ref={videoRef} src="/hero.mp4"
        autoPlay loop muted playsInline style={s.video} />

      {/* Overlays */}
      <div style={s.ovBase} />
      <div style={s.ovTop}  />
      <div style={s.ovWarm} />

      {/* ── MASTHEAD WORDMARK ── spans full width */}
      <div style={s.mastWrap}>
        <span className="h-mast" style={s.mastWord}>CELESTIA</span>
      </div>

      {/* ── DIVIDER RULE ── */}
      <div style={s.ruleWrap}>
        <div className="h-rule" style={s.rule} />
      </div>

      {/* ── BOTTOM CONTENT ── */}
      <div style={s.bottom}>
        {/* Left: label + headline + CTAs */}
        <div style={s.bottomLeft}>
          <p className="h-r1" style={s.label}>
            Vedic Observatory · Est. 2018
          </p>
          <h1 className="h-r2" style={s.headline}>
            Ancient wisdom<br />
            <em style={{ color: '#C88A2A' }}>rendered for</em><br />
            the modern seeker
          </h1>
          <div className="h-r3" style={s.actions}>
            <button className="h-cta-fill" onClick={onConsult}>
              Begin Consultation ↗
            </button>
            <button className="h-cta-line" onClick={onKundli}>
              Draw Natal Chart →
            </button>
          </div>
        </div>

        {/* Right: micro stats */}
        <div className="h-r4" style={s.bottomRight}>
          {[
            { n: '1,200+', l: 'Vetted\nAstrologers' },
            { n: '4.9',    l: 'Platform\nRating' },
            { n: '2M+',   l: 'Consultations\nCompleted' },
          ].map(({ n, l }, i) => (
            <div key={i} style={s.stat}>
              <span style={s.statN}>{n}</span>
              <span style={s.statL}>{l}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Mute */}
      <button className="h-mute" onClick={toggleMute}
        aria-label={muted ? 'Unmute' : 'Mute'}>
        {muted ? '🔇' : '🔊'}
      </button>

      {/* Scroll */}
      <div className="h-scroll" aria-hidden>
        <span style={{ fontFamily:'IBM Plex Mono,monospace', fontSize:'8px',
          letterSpacing:'.18em', color:'rgba(200,138,42,.4)', textTransform:'uppercase' }}>
          scroll
        </span>
        <div style={{ width:1, height:26,
          background:'linear-gradient(to bottom,rgba(200,138,42,.4),transparent)' }} />
      </div>
    </section>
  );
}

const s = {
  wrap: {
    position: 'relative',
    width: '100%',
    minHeight: '100vh',
    overflow: 'hidden',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'flex-end',
    background: '#0B0908',
  },
  video: {
    position: 'absolute', inset: 0,
    width: '100%', height: '100%',
    objectFit: 'cover', zIndex: 0,
  },
  ovBase: {
    position: 'absolute', bottom: 0, left: 0, right: 0,
    height: '75%',
    background: 'linear-gradient(to top,#0B0908 0%,rgba(11,9,8,.8) 40%,transparent 100%)',
    zIndex: 1, pointerEvents: 'none',
  },
  ovTop: {
    position: 'absolute', top: 0, left: 0, right: 0,
    height: '30%',
    background: 'linear-gradient(to bottom,rgba(11,9,8,.65) 0%,transparent 100%)',
    zIndex: 1, pointerEvents: 'none',
  },
  ovWarm: {
    position: 'absolute', inset: 0,
    background: 'radial-gradient(ellipse 70% 60% at 15% 70%,rgba(16,10,4,.55) 0%,transparent 100%)',
    zIndex: 1, pointerEvents: 'none',
  },

  /* Masthead */
  mastWrap: {
    position: 'absolute',
    top: '50%',
    left: 0, right: 0,
    transform: 'translateY(-58%)',
    zIndex: 3,
    padding: '0 clamp(20px,3vw,48px)',
    pointerEvents: 'none',
    userSelect: 'none',
  },
  mastWord: {
    display: 'block',
    fontFamily: 'Cinzel, serif',
    fontWeight: 900,
    /* Responsive: fills viewport width */
    fontSize: 'clamp(56px,12vw,168px)',
    letterSpacing: '.08em',
    color: 'rgba(226,213,184,.06)',
    lineHeight: 1,
    whiteSpace: 'nowrap',
    textAlign: 'center',
  },

  /* Rule */
  ruleWrap: {
    position: 'relative', zIndex: 4,
    padding: '0 clamp(20px,3vw,48px)',
    marginBottom: '36px',
  },
  rule: {
    height: '1px',
    background: 'linear-gradient(90deg,rgba(200,138,42,.55) 0%,rgba(200,138,42,.12) 100%)',
    display: 'block',
  },

  /* Bottom bar */
  bottom: {
    position: 'relative', zIndex: 4,
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    flexWrap: 'wrap',
    gap: '32px',
    padding: '0 clamp(20px,3vw,48px) 64px',
  },
  bottomLeft: {
    display: 'flex', flexDirection: 'column', gap: '20px',
    maxWidth: '480px',
  },
  label: {
    fontFamily: 'IBM Plex Mono, monospace',
    fontSize: '10px', letterSpacing: '.2em',
    color: 'rgba(200,138,42,.6)',
    textTransform: 'uppercase', margin: 0,
  },
  headline: {
    fontFamily: 'Cinzel, serif',
    fontWeight: 400,
    fontSize: 'clamp(22px,3.2vw,40px)',
    color: '#E2D5B8',
    lineHeight: 1.35,
    margin: 0,
    letterSpacing: '.02em',
  },
  actions: {
    display: 'flex', gap: '20px',
    flexWrap: 'wrap', alignItems: 'center',
  },

  /* Stats */
  bottomRight: {
    display: 'flex', gap: '32px', flexWrap: 'wrap',
    alignItems: 'flex-end', paddingBottom: '4px',
  },
  stat: {
    display: 'flex', flexDirection: 'column', gap: '3px',
    borderLeft: '1px solid rgba(200,138,42,.2)',
    paddingLeft: '16px',
  },
  statN: {
    fontFamily: 'Cinzel, serif',
    fontSize: '22px', fontWeight: 600,
    color: '#C88A2A', lineHeight: 1,
  },
  statL: {
    fontFamily: 'IBM Plex Mono, monospace',
    fontSize: '8px', letterSpacing: '.1em',
    color: 'rgba(140,130,121,.7)',
    textTransform: 'uppercase',
    whiteSpace: 'pre-line',
  },
};
