import React, { useState } from 'react';
import { Sparkles, FileText, CheckCircle, HelpCircle, User, Calendar, MapPin, Printer } from 'lucide-react';

export default function Kundli({ savedProfile, onSaveProfile }) {
  const [formSubmitted, setFormSubmitted] = useState(false);
  
  // Form Details
  const [name, setName] = useState(savedProfile?.name || '');
  const [gender, setGender] = useState(savedProfile?.gender || 'Male');
  const [dob, setDob] = useState(savedProfile?.dob || '');
  const [tob, setTob] = useState(savedProfile?.tob || '');
  const [pob, setPob] = useState(savedProfile?.pob || '');

  // Report toggles
  const [chartType, setChartType] = useState('Lagna'); // 'Lagna' or 'Navamsha'
  const [activeTab, setActiveTab] = useState('chart'); // 'chart', 'planets', 'dasha', 'dosha'

  // Generate mock planetary data based on time/date
  const getPlanetaryPositions = () => {
    // Generate slight variations based on the birth details
    const hour = parseInt(tob.split(':')[0]) || 12;
    const day = parseInt(dob.split('-')[2]) || 15;
    
    return [
      { name: 'Lagna (Ascendant)', sign: 'Cancer', signNum: 4, degree: `${(hour * 2.3).toFixed(1)}°`, house: 1, position: 'Direct', significance: 'Self, Personality, Health' },
      { name: 'Sun (Surya)', sign: 'Taurus', signNum: 2, degree: `${((day * 1.1) % 30).toFixed(1)}°`, house: 11, position: 'Direct', significance: 'Soul, Father, Career, Authority' },
      { name: 'Moon (Chandra)', sign: 'Cancer', signNum: 4, degree: `${((hour * 1.5 + day) % 30).toFixed(1)}°`, house: 1, position: 'Direct', significance: 'Mind, Emotions, Mother' },
      { name: 'Mars (Mangal)', sign: 'Aries', signNum: 1, degree: '14.2°', house: 10, position: 'Direct', significance: 'Energy, Courage, Siblings' },
      { name: 'Mercury (Budh)', sign: 'Gemini', signNum: 3, degree: '28.1°', house: 12, position: 'Retrograde', significance: 'Speech, Intelligence, Business' },
      { name: 'Jupiter (Guru)', sign: 'Taurus', signNum: 2, degree: '19.4°', house: 11, position: 'Direct', significance: 'Wisdom, Wealth, Children, Luck' },
      { name: 'Venus (Shukra)', sign: 'Cancer', signNum: 4, degree: '05.6°', house: 1, position: 'Direct', significance: 'Love, Beauty, Luxury, Spouse' },
      { name: 'Saturn (Shani)', sign: 'Aquarius', signNum: 11, degree: '24.9°', house: 8, position: 'Retrograde', significance: 'Discipline, Longevity, Obstacles' },
      { name: 'Rahu (North Node)', sign: 'Pisces', signNum: 12, degree: '11.3°', house: 9, position: 'Direct', significance: 'Desires, Ambition, Sudden Shifts' },
      { name: 'Ketu (South Node)', sign: 'Virgo', signNum: 6, degree: '11.3°', house: 3, position: 'Direct', significance: 'Spirituality, Detachment, Moksha' }
    ];
  };

  const planets = getPlanetaryPositions();

  const handleGenerate = (e) => {
    e.preventDefault();
    onSaveProfile({ name, gender, dob, tob, pob });
    setFormSubmitted(true);
  };

  const handlePrint = () => {
    window.print();
  };

  const checkDoshas = () => {
    // Basic Vedic logic simulations based on planets
    const isManglik = planets.find(p => p.name === 'Mars (Mangal)').house === 1 || 
                      planets.find(p => p.name === 'Mars (Mangal)').house === 10; // Simple check

    return {
      mangal: {
        present: isManglik,
        severity: isManglik ? 'Medium (Anshik Manglik)' : 'None',
        description: isManglik 
          ? 'Mars is placed in the 10th house. This creates career drive but might cause occasional friction in early marriage negotiations.' 
          : 'Mars is placed auspiciously. No Manglik Dosha detected.',
        remedy: 'Recite Hanuman Chalisa on Tuesdays and feed birds.'
      },
      kaalsarp: {
        present: true,
        severity: 'Mild (Karkotak Kaal Sarp)',
        description: 'All planets are hemmed between Rahu in the 9th house and Ketu in the 3rd house, causing initial career delays.',
        remedy: 'Perform Rudrabhishek Pooja at a Shiva temple and donate black sesame seeds.'
      },
      sadhesati: {
        present: false,
        severity: 'None',
        description: 'Saturn is currently transiting Aquarius, which is not in the 12th, 1st, or 2nd house from your Moon sign (Cancer).',
        remedy: 'No Saturn remedies required. Keep performing charity on Saturdays.'
      }
    };
  };

  const doshaResults = checkDoshas();

  return (
    <div style={styles.container}>
      <div style={styles.header} className="no-print">
        <h2 style={{ fontSize: '26px' }}>Free Janam Kundli</h2>
        <p style={{ color: 'var(--color-text-secondary)' }}>Generate your accurate Vedic birth chart, planetary effects, and dashas</p>
      </div>

      {!formSubmitted ? (
        /* 1. Input Form */
        <form onSubmit={handleGenerate} className="cosmic-card" style={styles.form}>
          <h3 style={{ fontSize: '18px', marginBottom: '16px', fontFamily: 'var(--font-heading)' }}>Enter Birth Details</h3>
          
          <div style={styles.formGrid}>
            <div style={styles.formGroup}>
              <label className="cosmic-label">Full Name</label>
              <input 
                type="text" 
                value={name} 
                onChange={e => setName(e.target.value)} 
                required 
                placeholder="Enter name"
                className="cosmic-input"
              />
            </div>

            <div style={styles.formGroup}>
              <label className="cosmic-label">Gender</label>
              <select value={gender} onChange={e => setGender(e.target.value)} className="cosmic-select">
                <option value="Male">Male</option>
                <option value="Female">Female</option>
                <option value="Other">Other</option>
              </select>
            </div>

            <div style={styles.formGroup}>
              <label className="cosmic-label">Date of Birth</label>
              <input type="date" value={dob} onChange={e => setDob(e.target.value)} required className="cosmic-input" />
            </div>

            <div style={styles.formGroup}>
              <label className="cosmic-label">Time of Birth</label>
              <input type="time" value={tob} onChange={e => setTob(e.target.value)} required className="cosmic-input" />
            </div>

            <div style={{ ...styles.formGroup, gridColumn: 'span 2' }}>
              <label className="cosmic-label">Place of Birth</label>
              <input 
                type="text" 
                value={pob} 
                onChange={e => setPob(e.target.value)} 
                required 
                placeholder="City, State, Country"
                className="cosmic-input"
              />
            </div>
          </div>

          <button type="submit" className="gold-btn" style={{ marginTop: '20px', width: '100%', justifyContent: 'center' }}>
            Generate Kundli Report
          </button>
        </form>
      ) : (
        /* 2. Generated Report Dashboard */
        <div style={styles.reportContainer}>
          {/* Metadata banner */}
          <div style={styles.reportMeta} className="cosmic-card">
            <div style={styles.metaInfo}>
              <div style={styles.metaItem}>
                <User size={16} style={{ color: 'var(--color-gold-primary)' }} />
                <span><b>Name:</b> {name}</span>
              </div>
              <div style={styles.metaItem}>
                <Calendar size={16} style={{ color: 'var(--color-gold-primary)' }} />
                <span><b>DOB:</b> {dob} ({tob})</span>
              </div>
              <div style={styles.metaItem}>
                <MapPin size={16} style={{ color: 'var(--color-gold-primary)' }} />
                <span><b>POB:</b> {pob}</span>
              </div>
            </div>
            
            <div style={styles.metaBtns} className="no-print">
              <button onClick={handlePrint} className="gold-btn-outline" style={{ fontSize: '13px', padding: '6px 14px' }}>
                <Printer size={14} /> PDF Print
              </button>
              <button onClick={() => setFormSubmitted(false)} className="gold-btn" style={{ fontSize: '13px', padding: '6px 14px' }}>
                New Kundli
              </button>
            </div>
          </div>

          {/* Sub-tab navigation */}
          <div style={styles.subTabNav} className="no-print">
            {['chart', 'planets', 'dasha', 'dosha'].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                style={{
                  ...styles.subTabBtn,
                  backgroundColor: activeTab === tab ? 'var(--color-gold-primary)' : 'var(--bg-input)',
                  color: activeTab === tab ? 'var(--bg-deep)' : 'var(--color-text-secondary)',
                  border: '1px solid var(--color-gold-border)'
                }}
              >
                {tab.toUpperCase()}
              </button>
            ))}
          </div>

          {/* Tab Content Areas */}
          <div style={styles.tabContent} className="cosmic-card">
            
            {/* TAB 1: Birth Chart SVG */}
            {activeTab === 'chart' && (
              <div style={styles.chartPanel}>
                <div style={styles.chartToggleRow} className="no-print">
                  <button 
                    onClick={() => setChartType('Lagna')} 
                    style={{
                      ...styles.toggleBtn, 
                      backgroundColor: chartType === 'Lagna' ? 'var(--color-gold-primary)' : 'transparent',
                      color: chartType === 'Lagna' ? 'var(--bg-deep)' : 'var(--color-text-primary)'
                    }}
                  >
                    Lagna Chart (D1)
                  </button>
                  <button 
                    onClick={() => setChartType('Navamsha')} 
                    style={{
                      ...styles.toggleBtn, 
                      backgroundColor: chartType === 'Navamsha' ? 'var(--color-gold-primary)' : 'transparent',
                      color: chartType === 'Navamsha' ? 'var(--bg-deep)' : 'var(--color-text-primary)'
                    }}
                  >
                    Navamsha Chart (D9)
                  </button>
                </div>

                <h4 style={{ textAlign: 'center', marginBottom: '16px', color: 'var(--color-gold-primary)' }}>
                  {chartType === 'Lagna' ? 'Lagna Kundli — Ascendant and Planetary Placements' : 'Navamsha Kundli — Sub-divisional Strength'}
                </h4>

                <div className="kundli-chart-container">
                  <svg viewBox="0 0 100 100" className="kundli-chart-svg" style={{ maxWidth: '280px' }}>
                    {/* Outline Square */}
                    <rect x="2" y="2" width="96" height="96" fill="none" stroke="var(--color-gold-primary)" strokeWidth="1.2" />
                    
                    {/* Diagonals */}
                    <line x1="2" y1="2" x2="98" y2="98" stroke="var(--color-gold-primary)" strokeWidth="0.8" />
                    <line x1="98" y1="2" x2="2" y2="98" stroke="var(--color-gold-primary)" strokeWidth="0.8" />
                    
                    {/* Inner Diamond */}
                    <line x1="2" y1="50" x2="50" y2="2" stroke="var(--color-gold-primary)" strokeWidth="0.8" />
                    <line x1="50" y1="2" x2="98" y2="50" stroke="var(--color-gold-primary)" strokeWidth="0.8" />
                    <line x1="98" y1="50" x2="50" y2="98" stroke="var(--color-gold-primary)" strokeWidth="0.8" />
                    <line x1="50" y1="98" x2="2" y2="50" stroke="var(--color-gold-primary)" strokeWidth="0.8" />

                    {/* House Placements & Zodiac Numbers */}
                    {/* House 1 (Top Center Diamond) */}
                    <text x="50" y="32" fill="var(--color-orange-accent)" fontSize="6" textAnchor="middle" fontWeight="bold">1</text>
                    <text x="50" y="44" fill="var(--color-text-primary)" fontSize="5" textAnchor="middle">{chartType === 'Lagna' ? 'Asc Mo Ve' : 'Asc Sa'}</text>

                    {/* House 2 (Top Left Triangular Quadrant) */}
                    <text x="36" y="18" fill="var(--color-gold-primary)" fontSize="4" textAnchor="middle">2</text>
                    <text x="25" y="15" fill="var(--color-text-secondary)" fontSize="4" textAnchor="middle">{chartType === 'Lagna' ? '' : 'Ju'}</text>

                    {/* House 3 (Left Triangular Upper Quadrant) */}
                    <text x="18" y="36" fill="var(--color-gold-primary)" fontSize="4" textAnchor="middle">3</text>
                    <text x="14" y="28" fill="var(--color-text-secondary)" fontSize="4" textAnchor="middle">{chartType === 'Lagna' ? 'Ke' : 'Ma'}</text>

                    {/* House 4 (Left Center Diamond) */}
                    <text x="32" y="50" fill="var(--color-orange-accent)" fontSize="6" textAnchor="middle" fontWeight="bold">4</text>
                    <text x="22" y="50" fill="var(--color-text-primary)" fontSize="5" textAnchor="middle">{chartType === 'Lagna' ? '' : 'Su Me'}</text>

                    {/* House 5 (Left Triangular Lower Quadrant) */}
                    <text x="18" y="64" fill="var(--color-gold-primary)" fontSize="4" textAnchor="middle">5</text>
                    <text x="12" y="72" fill="var(--color-text-secondary)" fontSize="4" textAnchor="middle">{chartType === 'Lagna' ? '' : 'Ve'}</text>

                    {/* House 6 (Bottom Left Triangular Quadrant) */}
                    <text x="36" y="82" fill="var(--color-gold-primary)" fontSize="4" textAnchor="middle">6</text>
                    <text x="25" y="85" fill="var(--color-text-secondary)" fontSize="4" textAnchor="middle">{chartType === 'Lagna' ? '' : 'Ra'}</text>

                    {/* House 7 (Bottom Center Diamond) */}
                    <text x="50" y="68" fill="var(--color-orange-accent)" fontSize="6" textAnchor="middle" fontWeight="bold">7</text>
                    <text x="50" y="58" fill="var(--color-text-primary)" fontSize="5" textAnchor="middle">{chartType === 'Lagna' ? '' : 'Mo'}</text>

                    {/* House 8 (Bottom Right Triangular Quadrant) */}
                    <text x="64" y="82" fill="var(--color-gold-primary)" fontSize="4" textAnchor="middle">8</text>
                    <text x="75" y="85" fill="var(--color-text-secondary)" fontSize="4" textAnchor="middle">{chartType === 'Lagna' ? 'Sa (R)' : 'Ke'}</text>

                    {/* House 9 (Right Triangular Lower Quadrant) */}
                    <text x="82" y="64" fill="var(--color-gold-primary)" fontSize="4" textAnchor="middle">9</text>
                    <text x="88" y="72" fill="var(--color-text-secondary)" fontSize="4" textAnchor="middle">{chartType === 'Lagna' ? 'Ra' : ''}</text>

                    {/* House 10 (Right Center Diamond) */}
                    <text x="68" y="50" fill="var(--color-orange-accent)" fontSize="6" textAnchor="middle" fontWeight="bold">10</text>
                    <text x="78" y="50" fill="var(--color-text-primary)" fontSize="5" textAnchor="middle">{chartType === 'Lagna' ? 'Ma' : ''}</text>

                    {/* House 11 (Right Triangular Upper Quadrant) */}
                    <text x="82" y="36" fill="var(--color-gold-primary)" fontSize="4" textAnchor="middle">11</text>
                    <text x="86" y="28" fill="var(--color-text-secondary)" fontSize="4" textAnchor="middle">{chartType === 'Lagna' ? 'Su Ju' : ''}</text>

                    {/* House 12 (Top Right Triangular Quadrant) */}
                    <text x="64" y="18" fill="var(--color-gold-primary)" fontSize="4" textAnchor="middle">12</text>
                    <text x="75" y="15" fill="var(--color-text-secondary)" fontSize="4" textAnchor="middle">{chartType === 'Lagna' ? 'Me (R)' : ''}</text>
                  </svg>
                </div>
              </div>
            )}

            {/* TAB 2: Planetary Details Table */}
            {activeTab === 'planets' && (
              <div style={styles.tableResponsive}>
                <table style={styles.table}>
                  <thead>
                    <tr>
                      <th style={styles.th}>Planet</th>
                      <th style={styles.th}>Sign</th>
                      <th style={styles.th}>Degree</th>
                      <th style={styles.th}>House</th>
                      <th style={styles.th}>Status</th>
                      <th style={styles.th}>Significance</th>
                    </tr>
                  </thead>
                  <tbody>
                    {planets.map((p, idx) => (
                      <tr key={idx} style={styles.tr}>
                        <td style={styles.td}><b>{p.name}</b></td>
                        <td style={styles.td}>{p.sign} (No. {p.signNum})</td>
                        <td style={styles.td}>{p.degree}</td>
                        <td style={styles.td}>House {p.house}</td>
                        <td style={{ ...styles.td, color: p.position === 'Retrograde' ? 'var(--color-orange-accent)' : 'var(--color-text-primary)' }}>
                          {p.position}
                        </td>
                        <td style={styles.td} className="small-text">{p.significance}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            {/* TAB 3: Dasha Tree */}
            {activeTab === 'dasha' && (
              <div style={styles.dashaTree}>
                <h4 style={{ color: 'var(--color-gold-primary)', marginBottom: '16px' }}>Vimshottari Dasha cycles (120 Yrs)</h4>
                <div style={styles.treeNode}>
                  <div style={styles.treeHeader}>
                    <span>✦ <b>Jupiter Mahadasha (Guru)</b></span>
                    <span style={styles.dashaYears}>2018 — 2034 (Active)</span>
                  </div>
                  <div style={styles.treeSub}>
                    <div style={styles.subNode}>
                      <span>Jupiter - Venus Antardasha</span>
                      <span>2024 — 2026 (Running)</span>
                    </div>
                    <div style={styles.subNode}>
                      <span>Jupiter - Sun Antardasha</span>
                      <span>2026 — 2027</span>
                    </div>
                    <div style={styles.subNode}>
                      <span>Jupiter - Moon Antardasha</span>
                      <span>2027 — 2029</span>
                    </div>
                  </div>
                </div>

                <div style={styles.treeNode} className="inactive-dasha">
                  <div style={styles.treeHeader}>
                    <span>✦ <b>Saturn Mahadasha (Shani)</b></span>
                    <span style={styles.dashaYears}>2034 — 2053</span>
                  </div>
                </div>

                <div style={styles.treeNode} className="inactive-dasha">
                  <div style={styles.treeHeader}>
                    <span>✦ <b>Mercury Mahadasha (Budh)</b></span>
                    <span style={styles.dashaYears}>2053 — 2070</span>
                  </div>
                </div>
              </div>
            )}

            {/* TAB 4: Doshas & Remedies */}
            {activeTab === 'dosha' && (
              <div style={styles.doshaPanel}>
                {/* Manglik */}
                <div style={styles.doshaBox}>
                  <div style={styles.doshaHeader}>
                    <span>Manglik Dosha (Mars Placement)</span>
                    <span style={{
                      ...styles.doshaStatusBadge,
                      backgroundColor: doshaResults.mangal.present ? 'rgba(239, 68, 68, 0.15)' : 'rgba(34, 197, 94, 0.15)',
                      color: doshaResults.mangal.present ? '#f87171' : '#4ade80'
                    }}>
                      {doshaResults.mangal.severity}
                    </span>
                  </div>
                  <p style={styles.doshaText}>{doshaResults.mangal.description}</p>
                  {doshaResults.mangal.present && (
                    <div style={styles.remedyLine}><b>Remedy:</b> {doshaResults.mangal.remedy}</div>
                  )}
                </div>

                {/* Kaal Sarp */}
                <div style={styles.doshaBox}>
                  <div style={styles.doshaHeader}>
                    <span>Kaal Sarp Dosha (Nodal axis placement)</span>
                    <span style={{ ...styles.doshaStatusBadge, backgroundColor: 'rgba(239, 68, 68, 0.15)', color: '#f87171' }}>
                      {doshaResults.kaalsarp.severity}
                    </span>
                  </div>
                  <p style={styles.doshaText}>{doshaResults.kaalsarp.description}</p>
                  <div style={styles.remedyLine}><b>Remedy:</b> {doshaResults.kaalsarp.remedy}</div>
                </div>

                {/* Sadhe Sati */}
                <div style={styles.doshaBox}>
                  <div style={styles.doshaHeader}>
                    <span>Sadhe Sati (Saturn Transit relative to Moon)</span>
                    <span style={{ ...styles.doshaStatusBadge, backgroundColor: 'rgba(34, 197, 94, 0.15)', color: '#4ade80' }}>
                      {doshaResults.sadhesati.severity}
                    </span>
                  </div>
                  <p style={styles.doshaText}>{doshaResults.sadhesati.description}</p>
                </div>
              </div>
            )}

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
    borderBottom: '1px solid rgba(255,255,255,0.05)',
    paddingBottom: '12px',
  },
  form: {
    maxWidth: '600px',
    margin: '0 auto',
    width: '100%',
  },
  formGrid: {
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    gap: '16px',
  },
  formGroup: {
    display: 'flex',
    flexDirection: 'column',
  },
  reportContainer: {
    display: 'flex',
    flexDirection: 'column',
    gap: '20px',
  },
  reportMeta: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: '16px',
    padding: '16px',
    backgroundColor: 'var(--bg-space)',
    border: '1px solid var(--color-gold-border)',
  },
  metaInfo: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '20px',
    fontSize: '14px',
  },
  metaItem: {
    display: 'flex',
    alignItems: 'center',
    gap: '6px',
  },
  metaBtns: {
    display: 'flex',
    gap: '10px',
  },
  subTabNav: {
    display: 'flex',
    gap: '10px',
    flexWrap: 'wrap',
  },
  subTabBtn: {
    flex: 1,
    padding: '10px 0',
    border: 'none',
    cursor: 'pointer',
    fontFamily: 'var(--font-heading)',
    fontWeight: 'bold',
    fontSize: '13px',
    borderRadius: '0px',
    transition: 'var(--transition-smooth)',
    textAlign: 'center',
  },
  tabContent: {
    padding: '30px',
    backgroundColor: 'var(--bg-card)',
  },
  chartPanel: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
  },
  chartToggleRow: {
    display: 'flex',
    gap: '8px',
    backgroundColor: 'var(--bg-input)',
    padding: '4px',
    borderRadius: '0px',
    border: '1px solid var(--color-gold-border)',
    marginBottom: '20px',
  },
  toggleBtn: {
    border: 'none',
    padding: '6px 16px',
    fontSize: '12px',
    fontWeight: 'bold',
    borderRadius: '0px',
    cursor: 'pointer',
    background: 'none',
    transition: 'var(--transition-smooth)',
  },
  tableResponsive: {
    width: '100%',
    overflowX: 'auto',
  },
  table: {
    width: '100%',
    borderCollapse: 'collapse',
    textAlign: 'left',
    fontSize: '14px',
  },
  th: {
    borderBottom: '2px solid var(--color-gold-border)',
    padding: '12px',
    color: 'var(--color-text-primary)',
    fontFamily: 'var(--font-heading)',
    fontWeight: 'bold',
  },
  tr: {
    borderBottom: '1px solid var(--color-gold-border)',
  },
  td: {
    padding: '12px',
  },
  dashaTree: {
    display: 'flex',
    flexDirection: 'column',
    gap: '16px',
  },
  treeNode: {
    backgroundColor: 'var(--bg-input)',
    border: '1px solid var(--color-gold-border)',
    borderRadius: '0px',
    padding: '14px',
  },
  'inactive-dasha': {
    opacity: 0.5,
  },
  treeHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    fontWeight: 'bold',
    fontSize: '14px',
  },
  dashaYears: {
    fontSize: '12px',
    color: 'var(--color-text-secondary)',
    fontFamily: 'var(--font-mono)',
  },
  treeSub: {
    borderLeft: '1px dashed var(--color-gold-border)',
    marginLeft: '12px',
    paddingLeft: '16px',
    marginTop: '10px',
    display: 'flex',
    flexDirection: 'column',
    gap: '6px',
  },
  subNode: {
    display: 'flex',
    justifyContent: 'space-between',
    fontSize: '13px',
    color: 'var(--color-text-secondary)',
  },
  doshaPanel: {
    display: 'flex',
    flexDirection: 'column',
    gap: '20px',
  },
  doshaBox: {
    backgroundColor: 'var(--bg-input)',
    border: '1px solid var(--color-gold-border)',
    borderRadius: '0px',
    padding: '16px',
  },
  doshaHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    fontWeight: 'bold',
    fontSize: '15px',
    fontFamily: 'var(--font-heading)',
    marginBottom: '8px',
  },
  doshaStatusBadge: {
    padding: '2px 8px',
    fontSize: '11px',
    borderRadius: '0px',
    fontFamily: 'var(--font-mono)',
  },
  doshaText: {
    fontSize: '13px',
    color: 'var(--color-text-secondary)',
    lineHeight: '1.5',
    marginBottom: '8px',
  },
  remedyLine: {
    fontSize: '13px',
    color: 'var(--color-orange-accent)',
    backgroundColor: 'var(--color-orange-glow)',
    border: '1px dashed var(--color-orange-accent)',
    padding: '6px 10px',
    borderRadius: '0px',
  }
};
