import React, { useState } from 'react';
import { MapPin, Sun, Moon, AlertOctagon, Sparkles, Navigation, Calendar } from 'lucide-react';

export default function Panchang() {
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [location, setLocation] = useState('New Delhi, India');
  const [detecting, setDetecting] = useState(false);

  const handleDetectLocation = () => {
    setDetecting(true);
    setTimeout(() => {
      setLocation('Mumbai, Maharashtra, India (Detected)');
      setDetecting(false);
    }, 1200);
  };

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <h2 style={{ fontSize: '26px' }}>Today's Panchang</h2>
        <p style={{ color: 'var(--color-text-secondary)' }}>Vedic coordinates, auspicious muhurtas, and planetary hourly status</p>
      </div>

      {/* Date & Location Selector bar */}
      <div style={styles.controlsBar} className="cosmic-card">
        <div style={styles.controlItem}>
          <Calendar size={16} style={{ color: 'var(--color-gold-primary)' }} />
          <input 
            type="date" 
            value={date} 
            onChange={e => setDate(e.target.value)} 
            className="cosmic-input"
            style={{ border: 'none', background: 'none', padding: '0', fontSize: '13px' }}
          />
        </div>

        <div style={styles.controlItem}>
          <MapPin size={16} style={{ color: 'var(--color-gold-primary)' }} />
          <input 
            type="text" 
            value={location} 
            onChange={e => setLocation(e.target.value)} 
            className="cosmic-input"
            style={{ border: 'none', background: 'none', padding: '0', fontSize: '13px', width: '220px' }}
          />
        </div>

        <button onClick={handleDetectLocation} className="gold-btn-outline" style={{ fontSize: '12px', padding: '6px 12px' }}>
          <Navigation size={12} /> {detecting ? 'Detecting...' : 'Detect Location'}
        </button>
      </div>

      {/* Main Grid */}
      <div style={styles.mainGrid}>
        {/* Left Column: Vedic Coordinates */}
        <div style={styles.leftCol}>
          {/* Solar/Lunar Dial */}
          <div style={styles.sunMoonCard} className="cosmic-card">
            <h3 style={styles.cardHeader}>Solar & Lunar Times</h3>
            <div style={styles.dialRow}>
              <div style={styles.dialItem}>
                <Sun size={24} style={{ color: 'var(--color-gold-primary)' }} />
                <div>
                  <span style={styles.dialLabel}>Sunrise:</span>
                  <span style={styles.dialTime}>05:43 AM</span>
                </div>
                <div>
                  <span style={styles.dialLabel}>Sunset:</span>
                  <span style={styles.dialTime}>07:12 PM</span>
                </div>
              </div>
              <div style={styles.dialItem}>
                <Moon size={24} style={{ color: 'var(--color-orange-accent)' }} />
                <div>
                  <span style={styles.dialLabel}>Moonrise:</span>
                  <span style={styles.dialTime}>11:23 AM</span>
                </div>
                <div>
                  <span style={styles.dialLabel}>Moonset:</span>
                  <span style={styles.dialTime}>11:58 PM</span>
                </div>
              </div>
            </div>
          </div>

          {/* Core Panchang Elements */}
          <div style={styles.elementsCard} className="cosmic-card">
            <h3 style={styles.cardHeader}>Core Panchang Elements</h3>
            <div style={styles.elementsGrid}>
              <div style={styles.elementBox}>
                <span style={styles.elementLabel}>Tithi (Lunar Day):</span>
                <span style={styles.elementVal}>Shukla Paksha, Ekadashi</span>
                <span style={styles.elementSub}>Upto 10:43 PM (Auspicious day for fasting)</span>
              </div>
              <div style={styles.elementBox}>
                <span style={styles.elementLabel}>Nakshatra (Constellation):</span>
                <span style={styles.elementVal}>Chitra Nakshatra</span>
                <span style={styles.elementSub}>Upto 08:24 AM, then Swati Nakshatra</span>
              </div>
              <div style={styles.elementBox}>
                <span style={styles.elementLabel}>Yoga (Planetary Join):</span>
                <span style={styles.elementVal}>Shiva Yoga</span>
                <span style={styles.elementSub}>Upto 04:15 PM, then Siddha Yoga</span>
              </div>
              <div style={styles.elementBox}>
                <span style={styles.elementLabel}>Karana (Half-Tithi):</span>
                <span style={styles.elementVal}>Vanija Karana</span>
                <span style={styles.elementSub}>Upto 11:21 AM, then Vishti Karana</span>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Auspicious & Inauspicious Schedules */}
        <div style={styles.rightCol}>
          {/* Auspicious Muhurtas */}
          <div style={styles.scheduleCard} className="cosmic-card">
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '14px' }}>
              <Sparkles size={18} style={{ color: 'var(--status-online)' }} />
              <h3 style={{ fontSize: '16px', fontFamily: 'var(--font-heading)', margin: 0, color: 'var(--status-online)' }}>
                Auspicious Timings (Shubh Muhurtas)
              </h3>
            </div>
            
            <div style={styles.scheduleItem}>
              <div style={styles.timeBlock}>
                <b>Abhijit Muhurta</b>
                <span>11:54 AM — 12:48 PM</span>
              </div>
              <p style={styles.scheduleDesc}>Highly auspicious for beginning any new project, signing business deals, or investment.</p>
            </div>

            <div style={styles.scheduleItem}>
              <div style={styles.timeBlock}>
                <b>Amrit Kaal</b>
                <span>04:22 PM — 05:50 PM</span>
              </div>
              <p style={styles.scheduleDesc}>Favorable for spiritual prayers, gemstone activation, or housewarming rituals.</p>
            </div>
          </div>

          {/* Inauspicious Timings */}
          <div style={{ ...styles.scheduleCard, borderStyle: 'dashed', borderColor: 'var(--color-orange-accent)' }} className="cosmic-card">
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '14px' }}>
              <AlertOctagon size={18} style={{ color: 'var(--color-orange-accent)' }} />
              <h3 style={{ fontSize: '16px', fontFamily: 'var(--font-heading)', margin: 0, color: 'var(--color-orange-accent)' }}>
                Inauspicious Timings (Avoid Actions)
              </h3>
            </div>

            <div style={styles.scheduleItem}>
              <div style={styles.timeBlock}>
                <b style={{ color: 'var(--color-orange-accent)' }}>Rahu Kaal</b>
                <span>04:30 PM — 06:00 PM</span>
              </div>
              <p style={styles.scheduleDesc}>Saturn-ruled period. Avoid initiating marriages, new business deals, or financial transactions.</p>
            </div>

            <div style={styles.scheduleItem}>
              <div style={styles.timeBlock}>
                <b>Yamaganda Kaal</b>
                <span>09:12 AM — 10:48 AM</span>
              </div>
              <p style={styles.scheduleDesc}>Mercury-ruled delay zone. Avoid traveling or buying vehicles during this time.</p>
            </div>
          </div>
        </div>
      </div>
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
  controlsBar: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '16px',
    padding: '12px 20px',
    alignItems: 'center',
    backgroundColor: 'var(--bg-space)',
    border: '1px solid var(--color-gold-border)',
  },
  controlItem: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    backgroundColor: 'var(--bg-input)',
    padding: '6px 12px',
    borderRadius: '0px',
    border: '1px solid var(--color-gold-border)',
  },
  mainGrid: {
    display: 'grid',
    gridTemplateColumns: '1fr 340px',
    gap: '24px',
  },
  leftCol: {
    display: 'flex',
    flexDirection: 'column',
    gap: '24px',
  },
  sunMoonCard: {
    padding: '20px',
  },
  cardHeader: {
    fontSize: '16px',
    borderBottom: '1px solid var(--color-gold-border)',
    paddingBottom: '10px',
    marginBottom: '16px',
    fontFamily: 'var(--font-heading)',
    color: 'var(--color-text-primary)',
    fontWeight: 'bold',
  },
  dialRow: {
    display: 'flex',
    justifyContent: 'space-around',
    flexWrap: 'wrap',
    gap: '20px',
  },
  dialItem: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
    flex: '1 1 200px',
    backgroundColor: 'var(--bg-input)',
    padding: '12px 20px',
    borderRadius: '0px',
    border: '1px solid var(--color-gold-border)',
  },
  dialLabel: {
    fontSize: '11px',
    color: 'var(--color-text-secondary)',
    display: 'block',
  },
  dialTime: {
    fontSize: '15px',
    fontWeight: 'bold',
    fontFamily: 'var(--font-mono)',
    color: 'var(--color-text-primary)',
  },
  elementsCard: {
    padding: '20px',
  },
  elementsGrid: {
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    gap: '16px',
  },
  elementBox: {
    backgroundColor: 'var(--bg-input)',
    padding: '14px',
    borderRadius: '0px',
    border: '1px solid var(--color-gold-border)',
  },
  elementLabel: {
    fontSize: '11px',
    color: 'var(--color-gold-primary)',
    display: 'block',
    fontWeight: 600,
  },
  elementVal: {
    fontSize: '15px',
    fontWeight: 'bold',
    fontFamily: 'var(--font-mono)',
    color: 'var(--color-text-primary)',
    display: 'block',
    margin: '4px 0',
  },
  elementSub: {
    fontSize: '11px',
    color: 'var(--color-text-muted)',
    lineHeight: '1.4',
  },
  rightCol: {
    display: 'flex',
    flexDirection: 'column',
    gap: '24px',
  },
  scheduleCard: {
    padding: '20px',
  },
  scheduleItem: {
    borderBottom: '1px solid var(--color-gold-border)',
    paddingBottom: '12px',
    marginBottom: '12px',
  },
  timeBlock: {
    display: 'flex',
    justifyContent: 'space-between',
    fontSize: '13px',
    fontFamily: 'var(--font-mono)',
    marginBottom: '4px',
  },
  scheduleDesc: {
    fontSize: '11px',
    color: 'var(--color-text-muted)',
    lineHeight: '1.4',
  },
  '@media (max-width: 768px)': {
    mainGrid: {
      gridTemplateColumns: '1fr',
    },
    elementsGrid: {
      gridTemplateColumns: '1fr',
    }
  }
};
