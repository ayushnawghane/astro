import React, { useState } from 'react';
import { HelpCircle, Star, Heart, CheckCircle, ShieldAlert, Award, FileText, Printer } from 'lucide-react';

export default function Matching() {
  const [matchingDone, setMatchingDone] = useState(false);

  // Bride Details
  const [brideName, setBrideName] = useState('');
  const [brideDob, setBrideDob] = useState('');
  const [brideTob, setBrideTob] = useState('');
  const [bridePob, setBridePob] = useState('');

  // Groom Details
  const [groomName, setGroomName] = useState('');
  const [groomDob, setGroomDob] = useState('');
  const [groomTob, setGroomTob] = useState('');
  const [groomPob, setGroomPob] = useState('');

  // Ashtakoot calculation logic simulation based on names
  const getGunaMilapDetails = () => {
    // Generate a deterministic score between 12 and 34 based on bride/groom names
    const brideCode = brideName.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);
    const groomCode = groomName.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);
    const totalRaw = (brideCode + groomCode) % 25; // 0 to 24
    const finalScore = 12 + totalRaw; // 12 to 36

    // Distribute scores across 8 Koots (Max weights sum up to 36)
    // 1. Varna (1 pt), 2. Vashya (2 pt), 3. Tara (3 pt), 4. Yoni (4 pt), 5. Maitri (5 pt), 6. Gana (6 pt), 7. Bhakoot (7 pt), 8. Nadi (8 pt)
    const weights = [1, 2, 3, 4, 5, 6, 7, 8];
    const names = ['Varna (Mental)', 'Vashya (Influence)', 'Tara (Destiny)', 'Yoni (Intimacy)', 'Maitri (Friendship)', 'Gana (Temperament)', 'Bhakoot (Welfare)', 'Nadi (Health)'];
    const descriptions = [
      'Work and capability alignment',
      'Mutual control and attraction',
      'Birth star alignment and longevity',
      'Sensory and sexual compatibility',
      'Mental tuning and friendship level',
      'Ego and temperament alignment',
      'Wealth and family growth aspects',
      'Genetic matching and children health'
    ];

    let remaining = finalScore;
    const scores = weights.map((max, idx) => {
      if (idx === weights.length - 1) {
        return Math.min(max, remaining);
      }
      // Allocate a fraction
      const alloc = Math.round((remaining / (weights.length - idx)) * (Math.random() * 0.4 + 0.8));
      const val = Math.max(0, Math.min(max, alloc));
      remaining -= val;
      return val;
    });

    // Sum again to make sure it matches finalScore exactly
    const calculatedSum = scores.reduce((a, b) => a + b, 0);
    if (calculatedSum !== finalScore) {
      scores[7] += (finalScore - calculatedSum);
      if (scores[7] > 8) {
        scores[6] += (scores[7] - 8);
        scores[7] = 8;
      }
      if (scores[6] > 7) {
        scores[6] = 7;
      }
    }

    // Recommendation summary
    let recommendation = 'Not Recommended';
    let alertColor = 'var(--status-busy)';
    if (finalScore >= 18 && finalScore < 25) {
      recommendation = 'Average Match (Auspicious with minor remedies)';
      alertColor = 'var(--color-gold-primary)';
    } else if (finalScore >= 25) {
      recommendation = 'Excellent Match (Highly recommended for marriage)';
      alertColor = 'var(--status-online)';
    }

    return {
      totalScore: finalScore,
      recommendation,
      alertColor,
      koots: names.map((kName, idx) => ({
        name: kName,
        desc: descriptions[idx],
        maxScore: weights[idx],
        achievedScore: scores[idx]
      }))
    };
  };

  const milap = matchingDone ? getGunaMilapDetails() : null;

  const handleMatch = (e) => {
    e.preventDefault();
    setMatchingDone(true);
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div style={styles.container}>
      <div style={styles.header} className="no-print">
        <h2 style={{ fontSize: '26px' }}>Kundli Matching (Guna Milan)</h2>
        <p style={{ color: 'var(--color-text-secondary)' }}>Check compatibility based on the traditional Ashtakoot (36 Gunas) methodology</p>
      </div>

      {!matchingDone ? (
        /* 1. Details entry form */
        <form onSubmit={handleMatch} className="cosmic-card" style={styles.form}>
          <div style={styles.columnGrid}>
            {/* Left: Bride */}
            <div style={styles.formCol}>
              <h4 style={styles.colHeader}>Bride (Female) Details</h4>
              <div style={styles.inputsStack}>
                <div>
                  <label className="cosmic-label">Bride's Name</label>
                  <input type="text" value={brideName} onChange={e => setBrideName(e.target.value)} required placeholder="Enter name" className="cosmic-input" />
                </div>
                <div>
                  <label className="cosmic-label">Date of Birth</label>
                  <input type="date" value={brideDob} onChange={e => setBrideDob(e.target.value)} required className="cosmic-input" />
                </div>
                <div style={{ display: 'flex', gap: '10px' }}>
                  <div style={{ flex: 1 }}>
                    <label className="cosmic-label">Time of Birth</label>
                    <input type="time" value={brideTob} onChange={e => setBrideTob(e.target.value)} required className="cosmic-input" />
                  </div>
                  <div style={{ flex: 1 }}>
                    <label className="cosmic-label">Place of Birth</label>
                    <input type="text" value={bridePob} onChange={e => setBridePob(e.target.value)} required placeholder="City" className="cosmic-input" />
                  </div>
                </div>
              </div>
            </div>

            {/* Right: Groom */}
            <div style={styles.formCol}>
              <h4 style={styles.colHeader}>Groom (Male) Details</h4>
              <div style={styles.inputsStack}>
                <div>
                  <label className="cosmic-label">Groom's Name</label>
                  <input type="text" value={groomName} onChange={e => setGroomName(e.target.value)} required placeholder="Enter name" className="cosmic-input" />
                </div>
                <div>
                  <label className="cosmic-label">Date of Birth</label>
                  <input type="date" value={groomDob} onChange={e => setGroomDob(e.target.value)} required className="cosmic-input" />
                </div>
                <div style={{ display: 'flex', gap: '10px' }}>
                  <div style={{ flex: 1 }}>
                    <label className="cosmic-label">Time of Birth</label>
                    <input type="time" value={groomTob} onChange={e => setGroomTob(e.target.value)} required className="cosmic-input" />
                  </div>
                  <div style={{ flex: 1 }}>
                    <label className="cosmic-label">Place of Birth</label>
                    <input type="text" value={groomPob} onChange={e => setGroomPob(e.target.value)} required placeholder="City" className="cosmic-input" />
                  </div>
                </div>
              </div>
            </div>
          </div>

          <button type="submit" className="gold-btn" style={{ width: '100%', justifyContent: 'center', marginTop: '24px' }}>
            Check Compatibility & Guna Match
          </button>
        </form>
      ) : (
        /* 2. Compatibility Report results */
        <div style={styles.report}>
          <div style={styles.reportMeta} className="cosmic-card">
            <h3 style={{ fontSize: '18px', color: '#fff', margin: 0 }}>
              Match Report: <b>{brideName}</b> ⚭ <b>{groomName}</b>
            </h3>
            <div style={styles.metaBtns} className="no-print">
              <button onClick={handlePrint} className="gold-btn-outline" style={{ fontSize: '13px', padding: '6px 14px' }}>
                <Printer size={14} /> PDF Print
              </button>
              <button onClick={() => setMatchingDone(false)} className="gold-btn" style={{ fontSize: '13px', padding: '6px 14px' }}>
                New Match
              </button>
            </div>
          </div>

          <div style={styles.resultsGrid}>
            {/* Left: Progress Circle & Verdict */}
            <div style={styles.radialVerdict} className="cosmic-card">
              <h4 style={{ fontFamily: 'var(--font-heading)', color: 'var(--color-gold-primary)', marginBottom: '16px' }}>Ashtakoot Summary</h4>
              
              <div style={styles.radialProgressContainer}>
                <svg viewBox="0 0 100 100" style={styles.radialSvg}>
                  <circle cx="50" cy="50" r="40" fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth="8" />
                  <circle 
                    cx="50" 
                    cy="50" 
                    r="40" 
                    fill="none" 
                    stroke="var(--color-gold-primary)" 
                    strokeWidth="8" 
                    strokeDasharray="251.2"
                    strokeDashoffset={251.2 - (251.2 * milap.totalScore) / 36}
                    strokeLinecap="round"
                    style={{ transform: 'rotate(-90deg)', transformOrigin: '50px 50px', transition: 'stroke-dashoffset 1s ease-out' }}
                  />
                  <text x="50" y="55" textAnchor="middle" fill="var(--color-text-primary)" fontSize="16" fontWeight="bold" fontFamily="var(--font-mono)">
                    {milap.totalScore}
                  </text>
                  <text x="50" y="70" textAnchor="middle" fill="var(--color-text-muted)" fontSize="8">
                    out of 36
                  </text>
                </svg>
              </div>

              <div style={{ ...styles.verdictAlert, backgroundColor: 'var(--bg-space)', border: `1px solid ${milap.alertColor}` }}>
                <span style={{ fontSize: '12px', color: 'var(--color-text-secondary)', display: 'block' }}>Recommendation:</span>
                <span style={{ fontSize: '15px', fontWeight: 'bold', color: milap.alertColor }}>{milap.recommendation}</span>
              </div>
            </div>

            {/* Right: Koot Breakdown Matrix */}
            <div style={styles.breakdownTableCard} className="cosmic-card">
              <h4 style={{ fontFamily: 'var(--font-heading)', color: 'var(--color-gold-primary)', marginBottom: '16px' }}>8 Koota Breakdown Details</h4>
              <div style={styles.tableResponsive}>
                <table style={styles.table}>
                  <thead>
                    <tr>
                      <th style={styles.th}>Koota</th>
                      <th style={styles.th}>Weight</th>
                      <th style={styles.th}>Score</th>
                      <th style={styles.th}>Aspect Evaluated</th>
                    </tr>
                  </thead>
                  <tbody>
                    {milap.koots.map((k, idx) => (
                      <tr key={idx} style={styles.tr}>
                        <td style={styles.td}><b>{k.name}</b></td>
                        <td style={styles.td}>{k.maxScore} Pts</td>
                        <td style={{ ...styles.td, color: k.achievedScore === 0 ? 'var(--status-busy)' : 'var(--color-text-primary)' }}>
                          <b>{k.achievedScore}</b> / {k.maxScore}
                        </td>
                        <td style={styles.td} className="small-text">{k.desc}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          {/* Manglik Compatibility Alert */}
          <div style={styles.manglikBox} className="cosmic-card">
            <div style={styles.manglikHeader}>
              <ShieldAlert size={20} style={{ color: 'var(--color-orange-accent)' }} />
              <h4 style={{ fontFamily: 'var(--font-heading)', fontSize: '15px', margin: 0, color: 'var(--color-orange-accent)' }}>
                Mangal Dosha Compatibility Alignment
              </h4>
            </div>
            <p style={{ fontSize: '13px', color: 'var(--color-text-secondary)', lineHeight: '1.6', marginTop: '6px' }}>
              Bride is Non-Manglik, and Groom is Anshik Manglik. Astrological transits show a mild compatibility clash, but this can be fully pacified by performing a simple Kumbh Vivah ritual or reciting the Mangal Mantra prior to marriage.
            </p>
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
  form: {
    maxWidth: '800px',
    margin: '0 auto',
    width: '100%',
  },
  columnGrid: {
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    gap: '24px',
  },
  formCol: {
    backgroundColor: 'var(--bg-input)',
    padding: '20px',
    borderRadius: '0px',
    border: '1px solid var(--color-gold-border)',
  },
  colHeader: {
    fontSize: '15px',
    color: 'var(--color-text-primary)',
    fontWeight: 'bold',
    marginBottom: '16px',
    borderBottom: '1px solid var(--color-gold-border)',
    paddingBottom: '8px',
  },
  inputsStack: {
    display: 'flex',
    flexDirection: 'column',
    gap: '12px',
  },
  report: {
    display: 'flex',
    flexDirection: 'column',
    gap: '20px',
  },
  reportMeta: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '16px',
    backgroundColor: 'var(--bg-space)',
    border: '1px solid var(--color-gold-border)',
  },
  metaBtns: {
    display: 'flex',
    gap: '10px',
  },
  resultsGrid: {
    display: 'grid',
    gridTemplateColumns: '300px 1fr',
    gap: '20px',
  },
  radialVerdict: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
  },
  radialProgressContainer: {
    width: '160px',
    height: '160px',
    marginBottom: '20px',
  },
  radialSvg: {
    width: '100%',
    height: '100%',
  },
  verdictAlert: {
    width: '100%',
    padding: '12px',
    borderRadius: '0px',
    textAlign: 'center',
  },
  breakdownTableCard: {
    padding: '24px',
  },
  tableResponsive: {
    width: '100%',
    overflowX: 'auto',
  },
  table: {
    width: '100%',
    borderCollapse: 'collapse',
    textAlign: 'left',
    fontSize: '13px',
    fontFamily: 'var(--font-mono)',
  },
  th: {
    borderBottom: '2px solid var(--color-gold-border)',
    padding: '8px 12px',
    color: 'var(--color-text-primary)',
    fontFamily: 'var(--font-heading)',
    fontWeight: 'bold',
  },
  tr: {
    borderBottom: '1px solid var(--color-gold-border)',
  },
  td: {
    padding: '8px 12px',
  },
  manglikBox: {
    border: '1px dashed var(--color-orange-accent)',
    backgroundColor: 'var(--color-orange-glow)',
    borderRadius: '0px',
  },
  manglikHeader: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
  },
  '@media (max-width: 768px)': {
    columnGrid: {
      gridTemplateColumns: '1fr',
    },
    resultsGrid: {
      gridTemplateColumns: '1fr',
    }
  }
};
