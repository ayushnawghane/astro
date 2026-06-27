import React, { useState } from 'react';
import { Sparkles, ArrowRight, ShieldCheck, Heart, Briefcase, IndianRupee, Zap } from 'lucide-react';

const ZODIAC_SIGNS = [
  { name: 'Aries', symbol: '♈', date: 'Mar 21 - Apr 19', color: '#ff7675', forecast: 'High energy today! Take action on pending decisions.' },
  { name: 'Taurus', symbol: '♉', date: 'Apr 20 - May 20', color: '#55efc4', forecast: 'Focus on financial planning. A stable day for investments.' },
  { name: 'Gemini', symbol: '♊', date: 'May 21 - Jun 20', color: '#ffeaa7', forecast: 'Communication is key today. Reach out to an old contact.' },
  { name: 'Cancer', symbol: '♋', date: 'Jun 21 - Jul 22', color: '#74b9ff', forecast: 'Emotional clarity arrives. Trust your inner intuition.' },
  { name: 'Leo', symbol: '♌', date: 'Jul 23 - Aug 22', color: '#fdcb6e', forecast: 'Leadership opportunities await you. Step up and lead.' },
  { name: 'Virgo', symbol: '♍', date: 'Aug 23 - Sep 22', color: '#a29bfe', forecast: 'Attention to detail helps solve a complex career issue.' },
  { name: 'Libra', symbol: '♎', date: 'Sep 23 - Oct 22', color: '#fd79a8', forecast: 'Balance is restored in relationship conflicts. Stay calm.' },
  { name: 'Scorpio', symbol: '♏', date: 'Oct 23 - Nov 21', color: '#d63031', forecast: 'Deep secrets may surface. Meditate to maintain peace.' },
  { name: 'Sagittarius', symbol: '♐', date: 'Nov 22 - Dec 21', color: '#e84393', forecast: 'An adventure or new learning opportunity is coming soon.' },
  { name: 'Capricorn', symbol: '♑', date: 'Dec 22 - Jan 19', color: '#2d3436', forecast: 'Hard work begins to show results. Stay disciplined.' },
  { name: 'Aquarius', symbol: '♒', date: 'Jan 20 - Feb 18', color: '#0984e3', forecast: 'Your innovative ideas will be well received. Speak up.' },
  { name: 'Pisces', symbol: '♓', date: 'Feb 19 - Mar 20', color: '#00cec9', forecast: 'Creative inspiration flows. Channel it into your projects.' }
];

export default function Dashboard({ astrologers, onSelectAstrologer, setActiveTab }) {
  const [selectedZodiac, setSelectedZodiac] = useState(null);

  // Filter online astrologers for homepage
  const featuredAstrologers = astrologers.slice(0, 4);

  return (
    <div style={styles.container}>
      {/* Hero Welcome banner */}
      <section style={styles.heroSection}>
        <div style={styles.heroLeft}>
          <div style={styles.offerBadge}>
            <Zap size={14} />
            <span>WELCOME BONUS: FIRST CHAT FREE (5 MINS)</span>
          </div>
          <h1 style={styles.heroTitle}>
            Unveil the Secrets of Your <span style={styles.goldText}>Cosmic Destiny</span>
          </h1>
          <p style={styles.heroSubtitle}>
            Consult India's top verified Vedic Astrologers, Tarot Readers, and Vastu experts in real-time. Start your journey toward clarity today.
          </p>
          <div style={styles.heroBtns}>
            <button 
              onClick={() => setActiveTab('marketplace')} 
              className="gold-btn"
            >
              Consult Astrologer Now <ArrowRight size={16} />
            </button>
            <button 
              onClick={() => setActiveTab('kundli')} 
              className="gold-btn-outline"
            >
              Generate Free Kundli
            </button>
          </div>
        </div>

        {/* Dynamic Interactive Astrolabe Zodiac Wheel */}
        <div style={styles.heroRight}>
          <div style={styles.astrolabeContainer}>
            <div style={styles.astrolabeOuter}>
              {ZODIAC_SIGNS.map((sign, idx) => {
                const angle = (idx * 360) / 12;
                return (
                  <button
                    key={sign.name}
                    onClick={() => setSelectedZodiac(sign)}
                    style={{
                      ...styles.zodiacNode,
                      transform: `rotate(${angle}deg) translate(130px) rotate(-${angle}deg)`,
                      borderColor: selectedZodiac?.name === sign.name ? 'var(--color-gold-primary)' : 'var(--color-gold-border)'
                    }}
                    title={`${sign.name} - ${sign.date}`}
                  >
                    <span style={{ fontSize: '18px' }}>{sign.symbol}</span>
                    <span style={styles.zodiacNodeName}>{sign.name.substring(0,3)}</span>
                  </button>
                );
              })}
              <div style={styles.astrolabeCore}>
                <Sparkles size={32} style={{ color: 'var(--color-gold-primary)', animation: 'pulse 2s infinite' }} />
                <span style={styles.coreText}>ZODIAC WHEEL</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Zodiac Quick Forecast Modal */}
      {selectedZodiac && (
        <div style={styles.modalOverlay} onClick={() => setSelectedZodiac(null)}>
          <div style={styles.modalContent} className="cosmic-card" onClick={e => e.stopPropagation()}>
            <span style={styles.modalClose} onClick={() => setSelectedZodiac(null)}>×</span>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '16px' }}>
              <span style={{ fontSize: '42px', color: selectedZodiac.color }}>{selectedZodiac.symbol}</span>
              <div>
                <h3 style={{ fontSize: '24px', margin: 0 }}>{selectedZodiac.name}</h3>
                <span style={{ fontSize: '13px', color: 'var(--color-text-secondary)' }}>{selectedZodiac.date}</span>
              </div>
            </div>
            <h4 style={{ color: 'var(--color-gold-primary)', fontSize: '14px', marginBottom: '8px', fontFamily: 'var(--font-heading)' }}>
              TODAY'S FORECAST SUMMARY:
            </h4>
            <p style={{ color: 'var(--color-text-primary)', fontSize: '15px', marginBottom: '20px', lineHeight: '1.6' }}>
              {selectedZodiac.forecast}
            </p>
            <div style={{ display: 'flex', gap: '10px' }}>
              <button 
                onClick={() => { setSelectedZodiac(null); setActiveTab('horoscope'); }} 
                className="gold-btn" 
                style={{ flex: 1, fontSize: '13px', padding: '8px 12px' }}
              >
                Read Full Horoscope
              </button>
              <button 
                onClick={() => setSelectedZodiac(null)} 
                className="gold-btn-outline" 
                style={{ flex: 1, fontSize: '13px', padding: '8px 12px' }}
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Trust Badges */}
      <section style={styles.trustSection}>
        <div style={styles.trustCard} className="cosmic-card">
          <ShieldCheck size={28} style={{ color: 'var(--color-gold-primary)' }} />
          <div>
            <h4 style={styles.trustTitle}>100% Verified Experts</h4>
            <p style={styles.trustDesc}>3-stage screening involving certificate checks and rigorous test readings.</p>
          </div>
        </div>
        <div style={styles.trustCard} className="cosmic-card">
          <Sparkles size={28} style={{ color: 'var(--color-gold-primary)' }} />
          <div>
            <h4 style={styles.trustTitle}>24/7 Availability</h4>
            <p style={styles.trustDesc}>Connect with premium astrologers instantly via chat or voice call anytime.</p>
          </div>
        </div>
        <div style={styles.trustCard} className="cosmic-card">
          <Heart size={28} style={{ color: 'var(--color-gold-primary)' }} />
          <div>
            <h4 style={styles.trustTitle}>Private & Confidential</h4>
            <p style={styles.trustDesc}>Your personal details and birth chart inputs are fully secure and encrypted.</p>
          </div>
        </div>
      </section>

      {/* Featured Astrologers carousel/list */}
      <section style={styles.featuredSection}>
        <div style={styles.sectionHeader}>
          <h2 style={styles.sectionTitle}>Featured Online Experts</h2>
          <button onClick={() => setActiveTab('marketplace')} className="gold-btn-outline" style={{ fontSize: '13px', padding: '6px 14px' }}>
            View All Marketplace <ArrowRight size={14} />
          </button>
        </div>

        <div className="grid-container">
          {featuredAstrologers.map((astro) => (
            <div key={astro.id} className="cosmic-card" style={styles.astroCard}>
              <div style={styles.cardHeader}>
                <img src={`https://api.dicebear.com/7.x/bottts/svg?seed=${astro.name}`} alt={astro.name} style={styles.avatar} />
                <span className={astro.status === 'online' ? 'badge-online' : astro.status === 'busy' ? 'badge-busy' : 'badge-offline'}>
                  {astro.status}
                </span>
              </div>
              <h3 style={styles.astroName}>{astro.name}</h3>
              <p style={styles.astroSpecialties}>{astro.specialty.join(', ')}</p>
              
              <div style={styles.ratingRow}>
                <span className="rating-gold">{'★'.repeat(Math.floor(astro.rating)) + (astro.rating % 1 !== 0 ? '½' : '')}</span>
                <span style={styles.reviewCount}>({astro.reviews} reviews)</span>
              </div>

              <div style={styles.priceRow}>
                <span style={styles.priceText}>
                  <IndianRupee size={14} style={{ display: 'inline-block', verticalAlign: 'middle' }} />
                  {astro.price}/min
                </span>
                <span style={styles.firstFreeBadge}>First 5m FREE</span>
              </div>

              <button 
                onClick={() => onSelectAstrologer(astro)} 
                className="gold-btn" 
                style={{ width: '100%', justifyContent: 'center', marginTop: '12px' }}
              >
                Chat Now
              </button>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

const styles = {
  container: {
    display: 'flex',
    flexDirection: 'column',
    gap: '40px',
  },
  heroSection: {
    display: 'flex',
    flexWrap: 'wrap',
    alignItems: 'center',
    gap: '30px',
    padding: '40px 0',
    borderBottom: '1px solid var(--color-gold-border)',
  },
  heroLeft: {
    flex: '1 1 500px',
    display: 'flex',
    flexDirection: 'column',
    gap: '20px',
  },
  offerBadge: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '6px',
    color: 'var(--color-orange-accent)',
    backgroundColor: 'var(--color-orange-glow)',
    border: '1px solid var(--color-orange-accent)',
    padding: '6px 12px',
    borderRadius: '0px',
    fontSize: '11px',
    fontFamily: 'var(--font-mono)',
    fontWeight: 'bold',
    width: 'fit-content',
    letterSpacing: '0.05em',
  },
  heroTitle: {
    fontFamily: 'var(--font-heading)',
    fontSize: '44px',
    fontWeight: '700',
    lineHeight: '1.2',
    color: 'var(--color-text-primary)',
  },
  goldText: {
    color: 'var(--color-orange-accent)',
  },
  heroSubtitle: {
    fontSize: '16px',
    color: 'var(--color-text-secondary)',
    lineHeight: '1.65',
    maxWidth: '550px',
  },
  heroBtns: {
    display: 'flex',
    gap: '12px',
    flexWrap: 'wrap',
  },
  heroRight: {
    flex: '1 1 350px',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
  },
  astrolabeContainer: {
    position: 'relative',
    width: '320px',
    height: '320px',
  },
  astrolabeOuter: {
    width: '100%',
    height: '100%',
    border: '1px dashed var(--color-gold-border)',
    borderRadius: '50%',
    position: 'absolute',
    animation: 'spinSlow 60s linear infinite',
  },
  zodiacNode: {
    position: 'absolute',
    top: 'calc(50% - 22px)',
    left: 'calc(50% - 22px)',
    width: '44px',
    height: '44px',
    borderRadius: '50%',
    backgroundColor: 'var(--bg-card)',
    border: '1px solid var(--color-gold-border)',
    color: 'var(--color-text-primary)',
    cursor: 'pointer',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    transition: 'var(--transition-smooth)',
    boxShadow: 'none',
    zIndex: 20,
  },
  zodiacNodeName: {
    fontSize: '8px',
    fontFamily: 'var(--font-mono)',
    textTransform: 'uppercase',
    color: 'var(--color-text-muted)',
    marginTop: '-2px',
  },
  astrolabeCore: {
    position: 'absolute',
    inset: '70px',
    backgroundColor: 'var(--bg-deep)',
    border: '1px solid var(--color-text-primary)',
    borderRadius: '50%',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    boxShadow: 'none',
    zIndex: 10,
    animation: 'spinReverse 60s linear infinite',
  },
  coreText: {
    fontSize: '9px',
    fontFamily: 'var(--font-mono)',
    fontWeight: 'bold',
    color: 'var(--color-text-primary)',
    letterSpacing: '0.1em',
    marginTop: '6px',
  },
  trustSection: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '20px',
  },
  trustCard: {
    flex: '1 1 300px',
    display: 'flex',
    alignItems: 'flex-start',
    gap: '16px',
    padding: '20px',
  },
  trustTitle: {
    fontSize: '16px',
    fontWeight: '700',
    color: 'var(--color-text-primary)',
    marginBottom: '4px',
  },
  trustDesc: {
    fontSize: '14px',
    color: 'var(--color-text-secondary)',
    lineHeight: '1.4',
  },
  featuredSection: {
    display: 'flex',
    flexDirection: 'column',
    gap: '24px',
  },
  sectionHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  sectionTitle: {
    fontSize: '24px',
    fontFamily: 'var(--font-heading)',
    color: 'var(--color-text-primary)',
  },
  astroCard: {
    display: 'flex',
    flexDirection: 'column',
    gap: '8px',
  },
  cardHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '6px',
  },
  avatar: {
    width: '56px',
    height: '56px',
    borderRadius: '0px',
    border: '1px solid var(--color-gold-border)',
    backgroundColor: 'var(--bg-space)',
  },
  astroName: {
    fontSize: '18px',
    color: 'var(--color-text-primary)',
  },
  astroSpecialties: {
    fontSize: '14px',
    color: 'var(--color-text-secondary)',
    overflow: 'hidden',
    textOverflow: 'ellipsis',
    whiteSpace: 'nowrap',
  },
  ratingRow: {
    display: 'flex',
    alignItems: 'center',
    gap: '6px',
    fontSize: '13px',
  },
  reviewCount: {
    color: 'var(--color-text-muted)',
    fontFamily: 'var(--font-mono)',
  },
  priceRow: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: '6px',
    borderTop: '1px solid var(--color-gold-border)',
    paddingTop: '8px',
  },
  priceText: {
    fontSize: '16px',
    fontWeight: 'bold',
    fontFamily: 'var(--font-mono)',
    color: 'var(--color-orange-accent)',
  },
  firstFreeBadge: {
    fontSize: '10px',
    fontFamily: 'var(--font-mono)',
    color: 'var(--color-orange-accent)',
    backgroundColor: 'var(--color-orange-glow)',
    border: '1px solid var(--color-orange-accent)',
    padding: '2px 6px',
    borderRadius: '0px',
    fontWeight: 600,
  },
  modalOverlay: {
    position: 'fixed',
    inset: 0,
    backgroundColor: 'rgba(43, 41, 37, 0.45)',
    backdropFilter: 'blur(2px)',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 9999,
  },
  modalContent: {
    width: '100%',
    maxWidth: '420px',
    padding: '30px',
    position: 'relative',
    borderRadius: '0px',
    backgroundColor: '#fff',
    border: '1px solid var(--color-text-primary)',
    boxShadow: '8px 8px 0px rgba(43, 41, 37, 0.1)',
  },
  modalClose: {
    position: 'absolute',
    top: '15px',
    right: '20px',
    fontSize: '24px',
    cursor: 'pointer',
    color: 'var(--color-text-muted)',
    transition: 'var(--transition-smooth)',
  }
};
