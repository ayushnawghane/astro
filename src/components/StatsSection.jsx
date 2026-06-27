import React from 'react';

const TESTIMONIALS = [
  {
    quote: "The Saturn transit reading was the most precise astrological analysis I have ever received. The depth of Shastri Ji\u2019s calculation was extraordinary.",
    name: 'Priya Mehta',
    detail: 'Scorpio Rising · Mumbai',
  },
  {
    quote: 'As a committed sceptic, Dr. Radhakrishnan\'s reading of my career milestones from the natal chart alone was genuinely difficult to dismiss.',
    name: 'Rohit Sharma',
    detail: 'Leo Sun · Bangalore',
  },
  {
    quote: 'The Guna Milan report gave us detailed remedies and honest assessment — not the generic compatibility score every other platform gives.',
    name: 'Arjun & Kavya',
    detail: 'Cancer · Pisces · Chennai',
  },
];

const STATS = [
  { n: '1,200+', l: 'Verified\nAstrologers' },
  { n: '2M+',   l: 'Consultations\nCompleted'  },
  { n: '4.9',   l: 'Platform\nRating'          },
  { n: '12 yr', l: 'Years of\nOperation'       },
];

export default function StatsSection() {
  return (
    <>
      {/* ── DATA STRIP ── */}
      <section style={s.strip}>
        {STATS.map(({ n, l }, i) => (
          <div key={i} style={s.stripCell}>
            <span style={s.stripN}>{n}</span>
            <span style={s.stripL}>{l}</span>
          </div>
        ))}
      </section>

      {/* ── TESTIMONIALS — pull-quote style ── */}
      <section style={s.testimonials} id="horoscope">
        <div style={s.tHead}>
          <span style={s.eyebrow}>III — Seekers Speak</span>
          <h2 style={s.title}>What the stars<br /><em>revealed for them</em></h2>
        </div>

        <div style={s.quoteList}>
          {TESTIMONIALS.map((t, i) => (
            <div key={i} style={s.quoteBlock}>
              <span style={s.quoteNum}>{String(i + 1).padStart(2, '0')}</span>
              <div style={s.quoteRight}>
                <p style={s.quoteText}>"{t.quote}"</p>
                <div style={s.quoteFooter}>
                  <span style={s.quoteName}>{t.name}</span>
                  <span style={s.quoteDetail}>{t.detail}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── MANIFESTO / CTA ── */}
      <section style={s.manifesto}>
        <div style={s.mInner}>
          <span style={s.mEyebrow}>Begin your reading</span>
          <h2 style={s.mTitle}>
            Your birth chart<br />holds answers you<br />
            <em style={{ color: '#C88A2A' }}>haven't yet asked.</em>
          </h2>
          <p style={s.mSub}>
            Thousands have found clarity in these calculations.<br />
            Yours takes less than five minutes to begin.
          </p>
          <div style={s.mActions}>
            <button style={s.mBtnFill}
              onClick={() => document.getElementById('astrologers')?.scrollIntoView({ behavior: 'smooth' })}>
              Start Consultation ↗
            </button>
            <button style={s.mBtnLine}
              onClick={() => document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' })}>
              Explore Services →
            </button>
          </div>
        </div>
        {/* Decorative large glyph */}
        <div style={s.mGlyph} aria-hidden>✦</div>
      </section>

      {/* ── CLOSING QUOTE ── */}
      <section style={s.closing}>
        <div style={s.closingRule} />
        <blockquote style={s.closingQuote}>
          "The cosmos is a quiet machine, and astrology is simply the art of<br />
          translating its mechanical tick into human terms."
        </blockquote>
        <cite style={s.closingCite}>— The Observatory Register, 1884</cite>
        <div style={s.closingRule} />
      </section>
    </>
  );
}

const s = {
  /* Strip */
  strip: {
    display: 'grid',
    gridTemplateColumns: 'repeat(4, 1fr)',
    borderTop: '1px solid rgba(200,138,42,.14)',
    borderBottom: '1px solid rgba(200,138,42,.14)',
    margin: '60px 0',
  },
  stripCell: {
    display: 'flex', flexDirection: 'column', gap: '6px',
    padding: '32px 24px',
    borderRight: '1px solid rgba(200,138,42,.1)',
  },
  stripN: {
    fontFamily: 'Cinzel, serif', fontWeight: 600,
    fontSize: 'clamp(28px,4vw,48px)',
    color: '#C88A2A', lineHeight: 1,
    letterSpacing: '.02em',
  },
  stripL: {
    fontFamily: 'IBM Plex Mono, monospace', fontSize: '9px',
    letterSpacing: '.14em', color: 'rgba(140,130,121,.6)',
    textTransform: 'uppercase', whiteSpace: 'pre-line',
  },

  /* Testimonials */
  testimonials: { padding: '60px 0 80px', width: '100%' },
  tHead: {
    display: 'flex', alignItems: 'baseline', gap: '32px',
    marginBottom: '48px',
    borderBottom: '1px solid rgba(200,138,42,.1)',
    paddingBottom: '20px',
  },
  eyebrow: {
    fontFamily: 'IBM Plex Mono, monospace', fontSize: '11px',
    letterSpacing: '.2em', color: '#C88A2A',
    textTransform: 'uppercase', flexShrink: 0,
  },
  title: {
    fontFamily: 'Cinzel, serif', fontWeight: 400,
    fontSize: 'clamp(22px,3vw,38px)',
    color: '#E2D5B8', margin: 0, letterSpacing: '.04em',
    lineHeight: 1.3,
  },
  quoteList: { display: 'flex', flexDirection: 'column', gap: '0' },
  quoteBlock: {
    display: 'grid', gridTemplateColumns: '52px 1fr',
    gap: '24px', padding: '32px 0',
    borderBottom: '1px solid rgba(200,138,42,.08)',
  },
  quoteNum: {
    fontFamily: 'IBM Plex Mono, monospace', fontSize: '10px',
    color: 'rgba(200,138,42,.3)', letterSpacing: '.08em',
    paddingTop: '4px',
  },
  quoteRight: { display: 'flex', flexDirection: 'column', gap: '16px' },
  quoteText: {
    fontFamily: 'Crimson Pro, Georgia, serif',
    fontStyle: 'italic', fontSize: 'clamp(17px,2vw,22px)',
    color: 'rgba(226,213,184,.82)',
    lineHeight: 1.55, margin: 0,
  },
  quoteFooter: { display: 'flex', alignItems: 'center', gap: '16px' },
  quoteName: {
    fontFamily: 'Cinzel, serif', fontWeight: 400,
    fontSize: '13px', color: '#E2D5B8', letterSpacing: '.06em',
  },
  quoteDetail: {
    fontFamily: 'IBM Plex Mono, monospace', fontSize: '9px',
    color: 'rgba(140,130,121,.5)', letterSpacing: '.1em',
  },

  /* Manifesto */
  manifesto: {
    position: 'relative',
    background: '#100D0B',
    border: '1px solid rgba(200,138,42,.14)',
    padding: 'clamp(48px,7vw,96px) clamp(24px,5vw,80px)',
    margin: '0 0 80px',
    overflow: 'hidden',
  },
  mInner: {
    position: 'relative', zIndex: 2,
    maxWidth: '580px',
    display: 'flex', flexDirection: 'column', gap: '22px',
  },
  mEyebrow: {
    fontFamily: 'IBM Plex Mono, monospace', fontSize: '10px',
    letterSpacing: '.22em', color: 'rgba(200,138,42,.6)',
    textTransform: 'uppercase',
  },
  mTitle: {
    fontFamily: 'Cinzel, serif', fontWeight: 400,
    fontSize: 'clamp(26px,4vw,52px)',
    color: '#E2D5B8', margin: 0,
    letterSpacing: '.04em', lineHeight: 1.25,
  },
  mSub: {
    fontFamily: 'Crimson Pro, Georgia, serif',
    fontStyle: 'italic', fontSize: '15px',
    color: 'rgba(140,130,121,.75)',
    lineHeight: 1.65, margin: 0,
  },
  mActions: { display: 'flex', gap: '16px', flexWrap: 'wrap', alignItems: 'center' },
  mBtnFill: {
    fontFamily: 'IBM Plex Mono, monospace', fontSize: '10px',
    fontWeight: 500, letterSpacing: '.12em', textTransform: 'uppercase',
    color: '#0B0908', background: '#C88A2A',
    border: 'none', padding: '11px 24px', borderRadius: '2px',
    cursor: 'pointer', transition: 'all .2s',
  },
  mBtnLine: {
    fontFamily: 'IBM Plex Mono, monospace', fontSize: '10px',
    fontWeight: 400, letterSpacing: '.12em', textTransform: 'uppercase',
    color: 'rgba(226,213,184,.55)',
    background: 'transparent', border: 'none',
    borderBottom: '1px solid rgba(200,138,42,.3)',
    padding: '11px 2px', cursor: 'pointer', transition: 'all .2s',
  },
  mGlyph: {
    position: 'absolute', right: '5%', top: '50%',
    transform: 'translateY(-50%)',
    fontFamily: 'Cinzel, serif',
    fontSize: 'clamp(100px,18vw,240px)',
    color: 'rgba(200,138,42,.04)',
    lineHeight: 1, pointerEvents: 'none', userSelect: 'none',
    zIndex: 1,
  },

  /* Closing */
  closing: {
    padding: '60px 0 80px',
    display: 'flex', flexDirection: 'column',
    alignItems: 'center', gap: '20px',
    textAlign: 'center',
  },
  closingRule: {
    width: '1px', height: '40px',
    background: 'linear-gradient(to bottom,transparent,rgba(200,138,42,.3),transparent)',
  },
  closingQuote: {
    fontFamily: 'Crimson Pro, Georgia, serif',
    fontStyle: 'italic', fontSize: 'clamp(16px,2.2vw,22px)',
    color: 'rgba(226,213,184,.5)',
    maxWidth: '640px', margin: 0, lineHeight: 1.6,
  },
  closingCite: {
    fontFamily: 'IBM Plex Mono, monospace', fontSize: '9px',
    letterSpacing: '.18em', color: 'rgba(140,130,121,.4)',
    textTransform: 'uppercase',
  },
};
