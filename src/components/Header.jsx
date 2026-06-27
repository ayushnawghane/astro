import React from 'react';
import { Compass, Wallet, Globe, Award, Sparkles, MessageCircleCode } from 'lucide-react';

export default function Header({ 
  walletBalance, 
  onOpenWallet, 
  activeLanguage, 
  onChangeLanguage, 
  activeTab, 
  setActiveTab 
}) {
  const languages = [
    { code: 'en', label: 'English', native: 'English' },
    { code: 'hi', label: 'Hindi', native: 'हिन्दी' },
    { code: 'ta', label: 'Tamil', native: 'தமிழ்' },
    { code: 'te', label: 'Telugu', native: 'తెలుగు' },
    { code: 'bn', label: 'Bengali', native: 'বাংলা' },
    { code: 'mr', label: 'Marathi', native: 'मराठी' },
    { code: 'kn', label: 'Kannada', native: 'ಕನ್ನಡ' },
    { code: 'pa', label: 'Punjabi', native: 'ਪੰਜਾਬੀ' },
    { code: 'gu', label: 'Gujarati', native: 'ગુજરાતી' },
    { code: 'ml', label: 'Malayalam', native: 'മലയാളം' },
    { code: 'or', label: 'Odia', native: 'ଓଡ଼ିଆ' },
    { code: 'as', label: 'Assamese', native: 'অসমীয়া' },
    { code: 'ur', label: 'Urdu', native: 'اردو' }
  ];

  const currentLang = languages.find(l => l.code === activeLanguage) || languages[0];

  return (
    <header style={headerStyles.header}>
      <div style={headerStyles.logoContainer} onClick={() => setActiveTab('dashboard')}>
        <Compass style={headerStyles.logoIcon} size={28} className="gold-glow-text" />
        <span style={headerStyles.logoText}>
          Astro<span style={{ color: 'var(--color-orange-accent)' }}>Connect</span>
        </span>
      </div>

      {/* Live Ticker */}
      <div style={headerStyles.ticker} className="cosmic-card">
        <Sparkles size={14} style={{ color: 'var(--color-gold-primary)' }} />
        <span>Live: <b>4,923</b> Online</span>
        <span style={headerStyles.tickerDivider}>|</span>
        <span><b>1.2M+</b> Consultations Served</span>
      </div>

      {/* Header Controls */}
      <div style={headerStyles.controls}>
        {/* Language Selector */}
        <div style={headerStyles.controlItem} className="lang-selector-trigger">
          <Globe size={18} style={{ color: 'var(--color-gold-primary)' }} />
          <select 
            value={activeLanguage} 
            onChange={(e) => onChangeLanguage(e.target.value)}
            style={headerStyles.select}
          >
            {languages.map((lang) => (
              <option key={lang.code} value={lang.code}>
                {lang.native} ({lang.label})
              </option>
            ))}
          </select>
        </div>

        {/* Wallet Widget */}
        <div 
          onClick={onOpenWallet} 
          style={headerStyles.wallet} 
          className="cosmic-card"
          title="Click to top up wallet"
        >
          <Wallet size={16} style={{ color: 'var(--color-gold-primary)' }} />
          <span style={{ fontWeight: 600 }}>₹{walletBalance.toFixed(2)}</span>
          <button style={headerStyles.walletAddBtn}>+</button>
        </div>

        {/* Portal Switching Button */}
        <button 
          onClick={() => setActiveTab(activeTab === 'portal' ? 'dashboard' : 'portal')}
          className="gold-btn-outline"
          style={headerStyles.portalBtn}
        >
          <Award size={16} />
          {activeTab === 'portal' ? 'Client Area' : 'Expert Panel'}
        </button>
      </div>
    </header>
  );
}

const headerStyles = {
  header: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: '16px 32px',
    backgroundColor: 'var(--bg-deep)',
    borderBottom: '1px solid var(--color-gold-border)',
    position: 'sticky',
    top: 0,
    zIndex: 100,
  },
  logoContainer: {
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
    cursor: 'pointer',
  },
  logoIcon: {
    animation: 'spinSlow 30s linear infinite',
  },
  logoText: {
    fontFamily: 'var(--font-heading)',
    fontSize: '24px',
    fontWeight: '600',
    fontStyle: 'italic',
    letterSpacing: '0.04em',
    color: 'var(--color-text-primary)',
  },
  ticker: {
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
    padding: '6px 14px',
    fontSize: '13px',
    color: 'var(--color-text-secondary)',
    border: '1px dashed var(--color-gold-border)',
    borderRadius: 'var(--radius-card)',
    backgroundColor: 'var(--bg-card)',
  },
  tickerDivider: {
    color: 'var(--color-text-muted)',
    opacity: 0.5,
  },
  controls: {
    display: 'flex',
    alignItems: 'center',
    gap: '16px',
  },
  controlItem: {
    display: 'flex',
    alignItems: 'center',
    gap: '6px',
    backgroundColor: 'var(--bg-input)',
    border: '1px solid var(--color-gold-border)',
    borderRadius: '6px',
    padding: '4px 10px',
  },
  select: {
    background: 'none',
    border: 'none',
    color: 'var(--color-text-primary)',
    fontFamily: 'var(--font-mono)',
    fontSize: '12px',
    cursor: 'pointer',
    outline: 'none',
  },
  wallet: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    padding: '6px 14px',
    cursor: 'pointer',
    backgroundColor: 'var(--color-gold-glow)',
    borderRadius: 'var(--radius-card)',
    border: '1px solid var(--color-gold-border)',
    fontFamily: 'var(--font-mono)',
  },
  walletAddBtn: {
    backgroundColor: 'var(--color-orange-accent)',
    border: 'none',
    color: '#fff',
    borderRadius: '50%',
    width: '18px',
    height: '18px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: '12px',
    fontWeight: 'bold',
    cursor: 'pointer',
    marginLeft: '4px',
  },
  portalBtn: {
    padding: '6px 14px',
    fontSize: '13px',
  }
};
