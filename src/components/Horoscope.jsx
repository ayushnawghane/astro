import React, { useState } from 'react';
import { Star, Share2, Mail, Check, Compass } from 'lucide-react';

const ZODIAC_DATA = {
  Aries: {
    symbol: '♈', date: 'Mar 21 - Apr 19', mood: 'Vibrant & Energetic', luckyNum: 9, luckyColor: 'Crimson Red',
    love: 4.5, career: 4.0, money: 3.5,
    daily: 'Today is a powerful day for starting new endeavors. Mars aligns to give you extra courage to speak your truth in relationships.',
    weekly: 'A week of significant shifts. Career meetings will yield positive long-term associations. Keep your expenses in check.',
    monthly: 'June brings emotional clarity. Mid-month transits favor buying property or signing business contracts.'
  },
  Taurus: {
    symbol: '♉', date: 'Apr 20 - May 20', mood: 'Patient & Grounded', luckyNum: 6, luckyColor: 'Emerald Green',
    love: 3.5, career: 4.5, money: 5.0,
    daily: 'Financial stable transits favor long term plans. In relationships, keep communication open to avoid misunderstandings.',
    weekly: 'Your persistence pays off. A recognition from seniors is highly likely by Wednesday. Personal life remains peaceful.',
    monthly: 'Focus on networking. You will unlock a major passive income source. Venus promises romance near the month end.'
  },
  Gemini: {
    symbol: '♊', date: 'May 21 - Jun 20', mood: 'Intellectual & Witty', luckyNum: 5, luckyColor: 'Mercury Yellow',
    love: 4.0, career: 3.5, money: 4.0,
    daily: 'A busy day filled with conversations. A creative project receives critical acclaim. Trust your logic.',
    weekly: 'Avoid making hasty decisions regarding family investments. Stay focused. Mid-week brings travel opportunities.',
    monthly: 'A month of self-discovery. Solar alignments energize your health house. Excellent time to begin a fitness regimen.'
  },
  Cancer: {
    symbol: '♋', date: 'Jun 21 - Jul 22', mood: 'Intuitive & Empathetic', luckyNum: 2, luckyColor: 'Silver White',
    love: 5.0, career: 4.0, money: 3.0,
    daily: 'Your intuition is exceptionally high. Trust your gut feelings regarding a suspicious business deal.',
    weekly: 'Relationships take center stage. An old friend might seek your counsel. Keep your heart open but maintain boundaries.',
    monthly: 'Career obstacles dissolve. Jupiter casts a friendly aspect on your sign, ushering in peace and mental stability.'
  },
  Leo: {
    symbol: '♌', date: 'Jul 23 - Aug 22', mood: 'Regal & Generous', luckyNum: 1, luckyColor: 'Imperial Gold',
    love: 4.0, career: 5.0, money: 4.5,
    daily: 'You command attention wherever you go today. An unexpected project leadership opportunity arrives.',
    weekly: 'Keep ego issues aside when dealing with partners. Wealth accumulation improves. Sun brings dynamic updates.',
    monthly: 'A high-velocity month. Business trips are fruitful. Dedicate some time to meditation and spiritual reading.'
  },
  Virgo: {
    symbol: '♍', date: 'Aug 23 - Sep 22', mood: 'Analytical & Calm', luckyNum: 3, luckyColor: 'Slate Grey',
    love: 3.5, career: 4.5, money: 4.0,
    daily: 'A great day to organize your schedule. A detailed review helps spot an error before it costs you.',
    weekly: 'Work demands will decrease, giving you time to focus on pending health checkups. Family supports your choices.',
    monthly: 'Excellent monthly transit for academic pursuits or learning a new skill. Financial health remains stable.'
  },
  Libra: {
    symbol: '♎', date: 'Sep 23 - Oct 22', mood: 'Balanced & Peaceful', luckyNum: 7, luckyColor: 'Pastel Blue',
    love: 5.0, career: 3.5, money: 4.0,
    daily: 'Harmony is restored in your relationship sphere. Venus highlights love, making it an ideal evening for date night.',
    weekly: 'You might receive an unexpected gift or money. Avoid office politics to protect your mental peace.',
    monthly: 'Creative projects get greenlit. Your social circle expands. A good month to start a partnership.'
  },
  Scorpio: {
    symbol: '♏', date: 'Oct 23 - Nov 21', mood: 'Intense & Focused', luckyNum: 8, luckyColor: 'Deep Maroon',
    love: 4.0, career: 4.0, money: 3.5,
    daily: 'A secret connection or insight gives you a business advantage. Stay calm and evaluate your steps.',
    weekly: 'Transits demand caution on the health front. Avoid spicy foods. A sudden career challenge is resolved easily.',
    monthly: 'Transformation is the theme. You will let go of old grudges, opening doors to highly rewarding connections.'
  },
  Sagittarius: {
    symbol: '♐', date: 'Nov 22 - Dec 21', mood: 'Optimistic & Free', luckyNum: 3, luckyColor: 'Bright Purple',
    love: 4.5, career: 3.5, money: 4.5,
    daily: 'An exciting new learning venture begins. Travel prospects look positive. Speak your mind with confidence.',
    weekly: 'Your optimism inspires everyone around you. Financial rewards are anticipated by Friday. Stay focused.',
    monthly: 'A month of philosophical growth. You may join a charitable trust. Relationships get deeper and meaningful.'
  },
  Capricorn: {
    symbol: '♑', date: 'Dec 22 - Jan 19', mood: 'Disciplined & Practical', luckyNum: 4, luckyColor: 'Charcoal Black',
    love: 3.0, career: 5.0, money: 4.0,
    daily: 'Your dedication shines. An administrative problem is resolved through your structured approach.',
    weekly: 'Career progression is fast. Saturn teaches patience, rewarding your previous investments. Health is stable.',
    monthly: 'Focus on work-life balance. Professional goals are achieved, but family requires your presence.'
  },
  Aquarius: {
    symbol: '♒', date: 'Jan 20 - Feb 18', mood: 'Inventive & Humanitarian', luckyNum: 11, luckyColor: 'Electric Blue',
    love: 4.0, career: 4.0, money: 4.0,
    daily: 'A breakthrough idea helps solve a pending team roadblock. A friendly chat brings laughter.',
    weekly: 'Networking opens doors to freelance opportunities. A short road trip restores your energy. Keep hydrated.',
    monthly: 'Your innovation attracts key stakeholders. A significant rise in reputation is predicted by the stars.'
  },
  Pisces: {
    symbol: '♓', date: 'Feb 19 - Mar 20', mood: 'Dreamy & Creative', luckyNum: 7, luckyColor: 'Seafoam Aquamarine',
    love: 4.5, career: 3.5, money: 3.5,
    daily: 'Artistic inspiration is at its peak. Spend time writing or painting. A loved one offers sweet support.',
    weekly: 'A warm period for domestic relations. Trust your instincts on investments. Spiritual transits guide you.',
    monthly: 'An emotional reset helps clear doubts. You feel motivated to execute creative ideas. Financial prosperity arrives.'
  }
};

export default function Horoscope() {
  const [selectedSign, setSelectedSign] = useState('Aries');
  const [activeSubTab, setActiveSubTab] = useState('daily'); // 'daily', 'weekly', 'monthly'
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const signInfo = ZODIAC_DATA[selectedSign];

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setTimeout(() => {
        setSubscribed(false);
        setEmail('');
      }, 3000);
    }
  };

  const handleShare = (platform) => {
    alert(`Sharing ${selectedSign}'s ${activeSubTab} horoscope to ${platform}!`);
  };

  const renderStars = (rating) => {
    const fullStars = Math.floor(rating);
    const halfStar = rating % 1 !== 0;
    return (
      <div style={styles.starRow}>
        <span className="rating-gold">
          {'★'.repeat(fullStars) + (halfStar ? '½' : '')}
        </span>
        <span style={{ fontSize: '12px', color: 'var(--color-text-muted)' }}>({rating}/5)</span>
      </div>
    );
  };

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <h2 style={{ fontSize: '26px' }}>Daily Horoscope Predictions</h2>
        <p style={{ color: 'var(--color-text-secondary)' }}>Get detailed cosmic forecasts curated by Vedic experts</p>
      </div>

      {/* 1. Zodiac Grid Selector */}
      <div style={styles.zodiacGrid}>
        {Object.keys(ZODIAC_DATA).map((name) => (
          <button
            key={name}
            onClick={() => setSelectedSign(name)}
            style={{
              ...styles.zodiacCard,
              borderColor: selectedSign === name ? 'var(--color-gold-primary)' : 'rgba(255,255,255,0.05)',
              backgroundColor: selectedSign === name ? 'rgba(230, 185, 92, 0.05)' : 'var(--bg-card)'
            }}
          >
            <span style={{ fontSize: '28px' }}>{ZODIAC_DATA[name].symbol}</span>
            <span style={styles.zodiacName}>{name}</span>
            <span style={styles.zodiacDate}>{ZODIAC_DATA[name].date}</span>
          </button>
        ))}
      </div>

      {/* 2. Forecast Details Card */}
      <div style={styles.forecastContainer} className="cosmic-card">
        <div style={styles.forecastHeader}>
          <div style={styles.zodiacMeta}>
            <span style={{ fontSize: '56px', lineHeight: '1' }}>{signInfo.symbol}</span>
            <div>
              <h3 style={{ fontSize: '26px' }}>{selectedSign} Forecast</h3>
              <span style={{ fontSize: '13px', color: 'var(--color-text-secondary)' }}>{signInfo.date}</span>
            </div>
          </div>

          {/* Daily/Weekly/Monthly Tabs */}
          <div style={styles.tabGroup}>
            {['daily', 'weekly', 'monthly'].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveSubTab(tab)}
                style={{
                  ...styles.tabBtn,
                  borderBottom: activeSubTab === tab ? '2px solid var(--color-gold-primary)' : '2px solid transparent',
                  color: activeSubTab === tab ? 'var(--color-text-primary)' : 'var(--color-text-secondary)'
                }}
              >
                {tab.toUpperCase()}
              </button>
            ))}
          </div>
        </div>

        {/* Prediction content grid */}
        <div style={styles.forecastContent}>
          {/* Left Narrative */}
          <div style={styles.leftNarrative}>
            <p style={styles.narrativeText}>
              {signInfo[activeSubTab]}
            </p>

            <div style={styles.attributesGrid}>
              <div style={styles.attrItem}>
                <span style={styles.attrLabel}>Mood Today:</span>
                <span style={styles.attrVal}>{signInfo.mood}</span>
              </div>
              <div style={styles.attrItem}>
                <span style={styles.attrLabel}>Lucky Number:</span>
                <span style={styles.attrVal}>{signInfo.luckyNum}</span>
              </div>
              <div style={styles.attrItem}>
                <span style={styles.attrLabel}>Lucky Color:</span>
                <span style={styles.attrVal}>{signInfo.luckyColor}</span>
              </div>
            </div>

            {/* Sharing buttons */}
            <div style={styles.shareRow}>
              <span style={{ fontSize: '13px', color: 'var(--color-text-secondary)' }}>Share prediction:</span>
              <button onClick={() => handleShare('WhatsApp')} className="gold-btn-outline" style={styles.shareBtn}>
                <Share2 size={13} /> WhatsApp
              </button>
              <button onClick={() => handleShare('Twitter')} className="gold-btn-outline" style={styles.shareBtn}>
                Twitter
              </button>
            </div>
          </div>

          {/* Right Star Ratings */}
          <div style={styles.ratingsCard}>
            <h4 style={{ fontSize: '14px', borderBottom: '1px solid rgba(255,255,255,0.05)', paddingBottom: '8px', marginBottom: '12px', fontFamily: 'var(--font-heading)' }}>
              Cosmic Ratings
            </h4>
            <div style={styles.ratingItem}>
              <span style={styles.ratingLabel}>Love & Harmony:</span>
              {renderStars(signInfo.love)}
            </div>
            <div style={styles.ratingItem}>
              <span style={styles.ratingLabel}>Career & Success:</span>
              {renderStars(signInfo.career)}
            </div>
            <div style={styles.ratingItem}>
              <span style={styles.ratingLabel}>Money & Wealth:</span>
              {renderStars(signInfo.money)}
            </div>
            <div style={styles.remedyBox}>
              <Compass size={16} style={{ color: 'var(--color-gold-primary)' }} />
              <p style={{ fontSize: '11px', color: 'var(--color-text-secondary)', margin: 0 }}>
                Wear a crystal bracelet or perform a small Lakshmi mantra prayer to boost your wealth energy rating today.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* 3. Subscription Section */}
      <section style={styles.subscribeCard} className="cosmic-card">
        <div>
          <h3 style={{ fontSize: '18px', color: 'var(--color-text-primary)', fontWeight: 'bold', marginBottom: '4px' }}>Daily Horoscope in Your Inbox</h3>
          <p style={{ color: 'var(--color-text-secondary)', fontSize: '13px' }}>
            Subscribe to receive astrological updates, lucky forecasts, and customized remedies every morning.
          </p>
        </div>
        <form onSubmit={handleSubscribe} style={styles.subForm}>
          <input
            type="email"
            value={email}
            onChange={e => setEmail(e.target.value)}
            placeholder="Enter your email address"
            className="cosmic-input"
            style={{ flexGrow: 1, maxWidth: '280px', fontSize: '13px' }}
            required
            disabled={subscribed}
          />
          <button type="submit" className="gold-btn" style={{ fontSize: '13px', padding: '10px 20px' }}>
            {subscribed ? <><Check size={14} /> Subscribed</> : <><Mail size={14} /> Subscribe</>}
          </button>
        </form>
      </section>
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
  zodiacGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(130px, 1fr))',
    gap: '12px',
  },
  zodiacCard: {
    border: '1px solid var(--color-gold-border)',
    borderRadius: '0px',
    padding: '12px 6px',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    cursor: 'pointer',
    color: 'var(--color-text-primary)',
    backgroundColor: 'var(--bg-input)',
    transition: 'var(--transition-smooth)',
  },
  zodiacName: {
    fontSize: '14px',
    fontWeight: 'bold',
    margin: '4px 0 2px',
  },
  zodiacDate: {
    fontSize: '10px',
    color: 'var(--color-text-muted)',
  },
  forecastContainer: {
    display: 'flex',
    flexDirection: 'column',
    gap: '20px',
  },
  forecastHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: '16px',
    borderBottom: '1px solid var(--color-gold-border)',
    paddingBottom: '16px',
  },
  zodiacMeta: {
    display: 'flex',
    alignItems: 'center',
    gap: '16px',
  },
  tabGroup: {
    display: 'flex',
    gap: '8px',
  },
  tabBtn: {
    background: 'none',
    border: 'none',
    padding: '6px 12px',
    fontSize: '13px',
    fontWeight: 'bold',
    cursor: 'pointer',
    transition: 'var(--transition-smooth)',
  },
  forecastContent: {
    display: 'grid',
    gridTemplateColumns: '1fr 280px',
    gap: '30px',
  },
  leftNarrative: {
    display: 'flex',
    flexDirection: 'column',
    gap: '16px',
  },
  narrativeText: {
    fontSize: '16px',
    lineHeight: '1.7',
    color: 'var(--color-text-primary)',
  },
  attributesGrid: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '16px',
    borderTop: '1px solid var(--color-gold-border)',
    paddingTop: '16px',
  },
  attrItem: {
    flex: '1 1 120px',
    backgroundColor: 'var(--bg-input)',
    padding: '8px 12px',
    borderRadius: '0px',
    border: '1px solid var(--color-gold-border)',
  },
  attrLabel: {
    fontSize: '11px',
    color: 'var(--color-text-secondary)',
    display: 'block',
  },
  attrVal: {
    fontSize: '14px',
    fontWeight: 'bold',
    color: 'var(--color-gold-primary)',
  },
  shareRow: {
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
    marginTop: '10px',
  },
  shareBtn: {
    padding: '4px 10px',
    fontSize: '11px',
  },
  ratingsCard: {
    backgroundColor: 'var(--bg-input)',
    border: '1px solid var(--color-gold-border)',
    borderRadius: '0px',
    padding: '16px',
    display: 'flex',
    flexDirection: 'column',
    gap: '12px',
  },
  ratingItem: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  ratingLabel: {
    fontSize: '13px',
    color: 'var(--color-text-secondary)',
  },
  starRow: {
    display: 'flex',
    alignItems: 'center',
    gap: '6px',
  },
  remedyBox: {
    backgroundColor: 'var(--color-gold-glow)',
    border: '1px dashed var(--color-gold-border)',
    borderRadius: '0px',
    padding: '10px',
    display: 'flex',
    gap: '8px',
    marginTop: '10px',
  },
  subscribeCard: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: '20px',
    backgroundColor: 'var(--bg-space)',
    borderStyle: 'dashed',
    border: '1px dashed var(--color-gold-border)',
    borderRadius: '0px',
  },
  subForm: {
    display: 'flex',
    gap: '10px',
    width: '100%',
    maxWidth: '400px',
  },
  '@media (max-width: 768px)': {
    forecastContent: {
      gridTemplateColumns: '1fr',
    }
  }
};
