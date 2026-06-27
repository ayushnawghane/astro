import React, { useState } from 'react';
import { Heart, Compass, ShieldAlert, Sparkles } from 'lucide-react';

const ZODIAC_SIGNS = [
  { name: 'Aries', symbol: '♈' },
  { name: 'Taurus', symbol: '♉' },
  { name: 'Gemini', symbol: '♊' },
  { name: 'Cancer', symbol: '♋' },
  { name: 'Leo', symbol: '♌' },
  { name: 'Virgo', symbol: '♍' },
  { name: 'Libra', symbol: '♎' },
  { name: 'Scorpio', symbol: '♏' },
  { name: 'Sagittarius', symbol: '♐' },
  { name: 'Capricorn', symbol: '♑' },
  { name: 'Aquarius', symbol: '♒' },
  { name: 'Pisces', symbol: '♓' }
];

export default function ZodiacCompatibility() {
  const [signA, setSignA] = useState('Aries');
  const [signB, setSignB] = useState('Leo');
  const [checked, setChecked] = useState(false);

  const getCompatibilityData = () => {
    // Generate deterministic values based on indices
    const idxA = ZODIAC_SIGNS.findIndex(s => s.name === signA);
    const idxB = ZODIAC_SIGNS.findIndex(s => s.name === signB);
    const diff = Math.abs(idxA - idxB);

    // Some astrological rules (e.g., trine/quadrant matches)
    let baseScore = 65;
    if (diff === 0) baseScore = 95; // Same sign
    else if (diff === 4 || diff === 8) baseScore = 92; // Trine (same element)
    else if (diff === 6) baseScore = 88; // Opposite (polarity balance)
    else if (diff === 3 || diff === 9) baseScore = 55; // Square (clashing element)
    else baseScore = 70 + (diff % 3) * 8; // Others

    const loveScore = Math.min(100, baseScore + 2);
    const trustScore = Math.min(100, baseScore - 5 + (diff % 2) * 10);
    const commScore = Math.min(100, baseScore + 4 - (diff % 3) * 6);
    const valuesScore = Math.min(100, baseScore - 2);

    let desc = 'This combination displays moderate harmony. With mutual efforts, communication, and clear understanding, a steady compatibility can be established over time.';
    if (baseScore >= 90) {
      desc = `Excellent alignment! Being of complementary elemental transits, ${signA} and ${signB} share deep spiritual values, intense romance, and immediate intellectual synergy. Highly recommended.`;
    } else if (baseScore >= 80) {
      desc = `Strong compatibility. ${signA} and ${signB} offer balanced views. Trust is robust, and communication channels remain open and helpful in resolving obstacles.`;
    } else if (baseScore < 60) {
      desc = `Challenging elemental match. High friction points regarding egos or emotional expressions might surface. Active listening and personal compromises are necessary to sustain peace.`;
    }

    return {
      total: baseScore,
      love: loveScore,
      trust: trustScore,
      communication: commScore,
      values: valuesScore,
      narrative: desc
    };
  };

  const data = checked ? getCompatibilityData() : null;

  return (
    <div style={styles.container}>
      <div style={styles.header} className="no-print">
        <h2 style={{ fontSize: '26px' }}>Zodiac Compatibility Calculator</h2>
        <p style={{ color: 'var(--color-text-secondary)' }}>Check elemental love, trust, and communication compatibility between two stars</p>
      </div>

      {/* Selector Panels */}
      <div style={styles.selectorsCard} className="cosmic-card">
        <div style={styles.selectorGrid}>
          {/* Sign A */}
          <div style={styles.selectorBox}>
            <label className="cosmic-label" style={{ textAlign: 'center', display: 'block', fontSize: '15px' }}>Your Sign</label>
            <select 
              value={signA} 
              onChange={e => { setSignA(e.target.value); setChecked(false); }}
              className="cosmic-select"
              style={{ fontSize: '16px', textAlign: 'center', marginTop: '10px' }}
            >
              {ZODIAC_SIGNS.map(s => (
                <option key={s.name} value={s.name}>{s.symbol} {s.name}</option>
              ))}
            </select>
          </div>

          <div style={styles.heartCenter}>
            <Heart size={32} style={{ color: 'var(--color-orange-accent)', animation: 'pulse 1.5s infinite' }} />
          </div>

          {/* Sign B */}
          <div style={styles.selectorBox}>
            <label className="cosmic-label" style={{ textAlign: 'center', display: 'block', fontSize: '15px' }}>Partner's Sign</label>
            <select 
              value={signB} 
              onChange={e => { setSignB(e.target.value); setChecked(false); }}
              className="cosmic-select"
              style={{ fontSize: '16px', textAlign: 'center', marginTop: '10px' }}
            >
              {ZODIAC_SIGNS.map(s => (
                <option key={s.name} value={s.name}>{s.symbol} {s.name}</option>
              ))}
            </select>
          </div>
        </div>

        <button onClick={() => setChecked(true)} className="gold-btn" style={{ width: '100%', justifyContent: 'center', marginTop: '24px' }}>
          Evaluate Cosmic Compatibility
        </button>
      </div>

      {/* Results View */}
      {checked && data && (
        <div style={styles.resultsContainer} className="cosmic-card">
          <h3 style={styles.resultTitle}>
            Compatibility Report: <b>{signA}</b> + <b>{signB}</b>
          </h3>

          <div style={styles.detailsLayout}>
            {/* Left: Overall Ring */}
            <div style={styles.scoreBlock}>
              <div style={styles.scoreRing}>
                <b style={{ fontSize: '42px', color: 'var(--color-gold-primary)' }}>{data.total}%</b>
                <span style={{ fontSize: '12px', color: 'var(--color-text-secondary)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Overall Score</span>
              </div>
            </div>

            {/* Right: Sub Metrics */}
            <div style={styles.metricsCol}>
              <div style={styles.progressRow}>
                <div style={styles.progLabelRow}>
                  <span>Love & Attraction:</span>
                  <b>{data.love}%</b>
                </div>
                <div style={styles.track}>
                  <div style={{ ...styles.bar, width: `${data.love}%` }} />
                </div>
              </div>

              <div style={styles.progressRow}>
                <div style={styles.progLabelRow}>
                  <span>Trust & Loyalty:</span>
                  <b>{data.trust}%</b>
                </div>
                <div style={styles.track}>
                  <div style={{ ...styles.bar, width: `${data.trust}%` }} />
                </div>
              </div>

              <div style={styles.progressRow}>
                <div style={styles.progLabelRow}>
                  <span>Communication & Understanding:</span>
                  <b>{data.communication}%</b>
                </div>
                <div style={styles.track}>
                  <div style={{ ...styles.bar, width: `${data.communication}%` }} />
                </div>
              </div>

              <div style={styles.progressRow}>
                <div style={styles.progLabelRow}>
                  <span>Shared Values & Goals:</span>
                  <b>{data.values}%</b>
                </div>
                <div style={styles.track}>
                  <div style={{ ...styles.bar, width: `${data.values}%` }} />
                </div>
              </div>
            </div>
          </div>

          <div style={styles.narrativeBox}>
            <Sparkles size={18} style={{ color: 'var(--color-gold-primary)', flexShrink: 0 }} />
            <p style={styles.narrativeText}>{data.narrative}</p>
          </div>
        </div>
      )}
    </div>
  );
}

const styles = {
  container: {
    display: 'flex',
    flexDirection: 'column',
    gap: '24px',
  },
  header: {
    borderBottom: '1px solid var(--color-gold-border)',
    paddingBottom: '12px',
  },
  selectorsCard: {
    maxWidth: '600px',
    margin: '0 auto',
    width: '100%',
  },
  selectorGrid: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: '20px',
  },
  selectorBox: {
    flex: 1,
    backgroundColor: 'var(--bg-input)',
    padding: '20px',
    borderRadius: '0px',
    border: '1px solid var(--color-gold-border)',
  },
  heartCenter: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  resultsContainer: {
    display: 'flex',
    flexDirection: 'column',
    gap: '20px',
  },
  resultTitle: {
    fontSize: '18px',
    fontFamily: 'var(--font-heading)',
    color: 'var(--color-text-primary)',
    fontWeight: 'bold',
    borderBottom: '1px solid var(--color-gold-border)',
    paddingBottom: '10px',
  },
  detailsLayout: {
    display: 'grid',
    gridTemplateColumns: '200px 1fr',
    gap: '30px',
    alignItems: 'center',
  },
  scoreBlock: {
    display: 'flex',
    justifyContent: 'center',
  },
  scoreRing: {
    width: '150px',
    height: '150px',
    borderRadius: '0px',
    border: '4px double var(--color-gold-primary)',
    backgroundColor: 'var(--bg-input)',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    boxShadow: 'none',
  },
  metricsCol: {
    display: 'flex',
    flexDirection: 'column',
    gap: '14px',
  },
  progressRow: {
    display: 'flex',
    flexDirection: 'column',
    gap: '4px',
  },
  progLabelRow: {
    display: 'flex',
    justifyContent: 'space-between',
    fontSize: '13px',
    color: 'var(--color-text-secondary)',
  },
  track: {
    width: '100%',
    height: '6px',
    backgroundColor: 'var(--bg-space)',
    borderRadius: '0px',
    border: '1px solid var(--color-gold-border)',
    overflow: 'hidden',
  },
  bar: {
    height: '100%',
    background: 'var(--color-gold-primary)',
    borderRadius: '0px',
  },
  narrativeBox: {
    display: 'flex',
    gap: '12px',
    backgroundColor: 'var(--color-gold-glow)',
    border: '1px dashed var(--color-gold-border)',
    borderRadius: '0px',
    padding: '16px',
    alignItems: 'flex-start',
  },
  narrativeText: {
    fontSize: '14px',
    lineHeight: '1.6',
    color: 'var(--color-text-primary)',
    margin: 0,
  },
  '@media (max-width: 768px)': {
    detailsLayout: {
      gridTemplateColumns: '1fr',
    }
  }
};
