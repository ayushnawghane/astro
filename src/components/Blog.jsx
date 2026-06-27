import React, { useState } from 'react';
import { Search, Eye, Share2, Calendar, User, ArrowLeft, BookOpen, Compass } from 'lucide-react';

const BLOG_ARTICLES = [
  {
    id: 1, title: 'Jupiter Transit in Gemini: Predictions for All 12 Signs',
    category: 'Vedic', views: '14.2k', date: 'June 10, 2026', author: 'Dr. Radhakrishnan (Vedic Specialist)',
    summary: 'Jupiter enters Gemini this month. Discover how this major 1-year transit affects your professional career and relationship status.',
    content: 'The transit of Jupiter (Guru) into Gemini brings key alignments. Gemini, an intellectual air sign ruled by Mercury, receives the expansive wisdom of Jupiter. This period highlights communication, creative collaborations, and technological innovations. For Aries and Cancer, this transit yields massive professional opportunities, whereas for Virgo it demands caution regarding contracts. To boost positive energy, chant the Guru Mantra daily.',
    remedyProduct: 'Natural Yellow Sapphire (Pukhraj)'
  },
  {
    id: 2, title: 'Demystifying the Seven Card Relationship Spread in Tarot',
    category: 'Tarot', views: '8.7k', date: 'June 08, 2026', author: 'Meera Vyas (Tarot Reader)',
    summary: 'Learn how to read the 7-card layout to reveal hidden obstacles, mutual trust, and future projections in your love life.',
    content: 'Tarot relationship spreads offer a mirror to your soul connections. The 7-card layout allocates card 1 for yourself, card 2 for your partner, card 3 for common obstacles, card 4 for shared strengths, card 5 for near future, card 6 for deep desires, and card 7 for the cosmic resolution. When the Hierophant card appears in this spread, it signals structural stability and traditional marriage alignments.',
    remedyProduct: 'Seven Chakra Crystal Healing Bracelet'
  },
  {
    id: 3, title: 'Vastu Remedies for East-Facing Main Entrances',
    category: 'Vastu', views: '11.5k', date: 'June 05, 2026', author: 'Acharya Anupam (Vastu Expert)',
    summary: 'Simple steps to clear negative energy blocks and align your home entrance with planetary wealth magnetic zones.',
    content: 'An East-facing main entrance is governed by the Sun, bringing light and vitality. However, if there is a kitchen or restroom adjacent to this doorway, it creates a serious Vastu defect (Dosha) blocking cash flow. To remedy this, hang a Sun symbol made of brass, avoid dark grey paint on the door, and place an energized copper Yantra or green plants near the threshold.',
    remedyProduct: 'Energized Kuber Yantra Copper plate'
  },
  {
    id: 4, title: 'How Five Mukhi Rudraksha Controls Stress & Negativity',
    category: 'Remedies', views: '19.8k', date: 'June 01, 2026', author: 'Shastri Shastri (Spiritual Master)',
    summary: 'Explore the scientific and astrological significance of the 5 Mukhi bead representing Lord Kalagni Rudra.',
    content: 'The Five Mukhi Rudraksha bead represents Lord Shiva in his Kalagni Rudra form. Astrologically ruled by Jupiter, this bead has electromagnetic properties that stabilize cardiac parameters and reduce anxiety. It clears the throat and heart chakra blocks, enhancing self-confidence. Ensure you wear a bead sourced from Nepalese high-altitude forests for maximum pranic vibration.',
    remedyProduct: 'Five Mukhi Nepalese Rudraksha'
  }
];

export default function Blog() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCat, setSelectedCat] = useState('All');
  const [readingArticle, setReadingArticle] = useState(null);

  // Filters
  const filteredArticles = BLOG_ARTICLES.filter(art => {
    const matchesSearch = art.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          art.summary.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCat = selectedCat === 'All' || art.category === selectedCat;
    return matchesSearch && matchesCat;
  });

  const handleShare = (title) => {
    alert(`Link for "${title}" copied to clipboard!`);
  };

  return (
    <div style={styles.container}>
      {/* 1. Article list view */}
      {!readingArticle ? (
        <>
          <div style={styles.header}>
            <h2 style={{ fontSize: '26px' }}>Vedic Knowledge Hub</h2>
            <p style={{ color: 'var(--color-text-secondary)' }}>Explore deep spiritual articles, remedies, and astrological transits</p>
          </div>

          {/* Search bar */}
          <div style={styles.filterBar} className="cosmic-card">
            <div style={styles.searchBox}>
              <Search size={18} style={{ color: 'var(--color-text-muted)' }} />
              <input 
                type="text" 
                placeholder="Search articles..." 
                value={searchTerm}
                onChange={e => setSearchTerm(e.target.value)}
                style={styles.searchInput}
              />
            </div>
            <div style={styles.categoriesRow}>
              {['All', 'Vedic', 'Tarot', 'Vastu', 'Remedies'].map(cat => (
                <button
                  key={cat}
                  onClick={() => setSelectedCat(cat)}
                  style={{
                    ...styles.catBtn,
                    backgroundColor: selectedCat === cat ? 'var(--color-gold-primary)' : 'var(--bg-input)',
                    color: selectedCat === cat ? 'var(--bg-deep)' : 'var(--color-text-secondary)',
                    border: '1px solid var(--color-gold-border)'
                  }}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* Grid of articles */}
          <div className="grid-container">
            {filteredArticles.map(art => (
              <div key={art.id} className="cosmic-card" style={styles.articleCard}>
                <div style={styles.cardHeader}>
                  <span style={styles.categoryBadge}>{art.category}</span>
                  <span style={styles.viewsText}>
                    <Eye size={12} style={{ display: 'inline-block', verticalAlign: 'middle', marginRight: '4px' }} />
                    {art.views} views
                  </span>
                </div>

                <h3 style={styles.artTitle} onClick={() => setReadingArticle(art)}>{art.title}</h3>
                <p style={styles.artSummary}>{art.summary}</p>
                
                <div style={styles.cardFooter}>
                  <span style={styles.authorText}>By {art.author}</span>
                  <button onClick={() => setReadingArticle(art)} className="gold-btn-outline" style={{ fontSize: '11px', padding: '4px 10px' }}>
                    Read Article
                  </button>
                </div>
              </div>
            ))}
          </div>
        </>
      ) : (
        /* 2. Detailed Article view */
        <div style={styles.articleDetail} className="cosmic-card">
          <button onClick={() => setReadingArticle(null)} style={styles.backBtn} className="gold-btn-outline">
            <ArrowLeft size={14} /> Back to Hub
          </button>

          <div style={styles.detailHeaderBlock}>
            <span style={styles.categoryBadge}>{readingArticle.category}</span>
            <h2 style={styles.detailTitle}>{readingArticle.title}</h2>
            
            <div style={styles.metaRow}>
              <span><User size={12} style={{ display: 'inline-block', verticalAlign: 'middle', marginRight: '4px' }} /> {readingArticle.author}</span>
              <span><Calendar size={12} style={{ display: 'inline-block', verticalAlign: 'middle', marginRight: '4px' }} /> {readingArticle.date}</span>
              <span><Eye size={12} style={{ display: 'inline-block', verticalAlign: 'middle', marginRight: '4px' }} /> {readingArticle.views} views</span>
            </div>
          </div>

          <p style={styles.fullContent}>{readingArticle.content}</p>

          {/* Embedded Remedy Advertisement linked directly to AstroStore products */}
          <div style={styles.remedyPromoBox}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <Compass size={24} style={{ color: 'var(--color-gold-primary)' }} />
              <div>
                <h4 style={{ fontFamily: 'var(--font-heading)', fontSize: '14px', margin: 0, color: 'var(--color-gold-primary)' }}>
                  Astrological Remedy Recommended:
                </h4>
                <p style={{ fontSize: '12px', color: 'var(--color-text-secondary)', margin: 0 }}>
                  You can purchase authentic energized <b>{readingArticle.remedyProduct}</b> directly from AstroStore.
                </p>
              </div>
            </div>
          </div>

          <div style={styles.detailFooter}>
            <button onClick={() => handleShare(readingArticle.title)} className="gold-btn" style={{ fontSize: '12px' }}>
              <Share2 size={14} /> Copy Share Link
            </button>
            <span style={{ fontSize: '11px', color: 'var(--color-text-muted)' }}>Confidential — Internal Use Only</span>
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
  filterBar: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '16px',
    padding: '16px',
    alignItems: 'center',
    backgroundColor: 'var(--bg-space)',
    border: '1px solid var(--color-gold-border)',
  },
  searchBox: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    backgroundColor: 'var(--bg-input)',
    border: '1px solid var(--color-gold-border)',
    borderRadius: '0px',
    padding: '8px 12px',
    flex: '1 1 200px',
  },
  searchInput: {
    background: 'none',
    border: 'none',
    color: 'var(--color-text-primary)',
    fontFamily: 'var(--font-body)',
    width: '100%',
    outline: 'none',
  },
  categoriesRow: {
    display: 'flex',
    gap: '8px',
  },
  catBtn: {
    padding: '6px 12px',
    border: '1px solid var(--color-gold-border)',
    borderRadius: '0px',
    cursor: 'pointer',
    fontSize: '12px',
    fontWeight: 'bold',
    fontFamily: 'var(--font-heading)',
    transition: 'var(--transition-smooth)',
  },
  articleCard: {
    display: 'flex',
    flexDirection: 'column',
    gap: '8px',
  },
  cardHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  categoryBadge: {
    backgroundColor: 'var(--color-gold-glow)',
    color: 'var(--color-gold-primary)',
    fontSize: '10px',
    fontWeight: 'bold',
    padding: '2px 8px',
    borderRadius: '0px',
    border: '1px solid var(--color-gold-border)',
    textTransform: 'uppercase',
  },
  viewsText: {
    fontSize: '11px',
    color: 'var(--color-text-muted)',
  },
  artTitle: {
    fontSize: '18px',
    color: 'var(--color-text-primary)',
    fontWeight: 'bold',
    cursor: 'pointer',
    lineHeight: '1.4',
  },
  artSummary: {
    fontSize: '13px',
    color: 'var(--color-text-secondary)',
    lineHeight: '1.5',
    flexGrow: 1,
  },
  cardFooter: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderTop: '1px solid var(--color-gold-border)',
    paddingTop: '10px',
    marginTop: '8px',
  },
  authorText: {
    fontSize: '11px',
    color: 'var(--color-text-muted)',
  },
  articleDetail: {
    padding: '30px',
  },
  backBtn: {
    padding: '6px 12px',
    fontSize: '12px',
    marginBottom: '20px',
  },
  detailHeaderBlock: {
    borderBottom: '1px solid var(--color-gold-border)',
    paddingBottom: '16px',
    marginBottom: '20px',
  },
  detailTitle: {
    fontSize: '28px',
    margin: '10px 0 6px',
    lineHeight: '1.3',
  },
  metaRow: {
    display: 'flex',
    gap: '16px',
    fontSize: '12px',
    color: 'var(--color-text-muted)',
  },
  fullContent: {
    fontSize: '16px',
    lineHeight: '1.8',
    color: 'var(--color-text-primary)',
    marginBottom: '24px',
  },
  remedPromoBox: {
    border: '1px dashed var(--color-gold-primary)',
    backgroundColor: 'var(--color-gold-glow)',
    borderRadius: '0px',
    padding: '16px 20px',
    marginBottom: '24px',
  },
  detailFooter: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderTop: '1px solid var(--color-gold-border)',
    paddingTop: '20px',
  }
};
