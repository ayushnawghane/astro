import React, { useState } from 'react';
import { Wallet, UserPlus, CreditCard, History, Trash2, ShieldCheck, RefreshCw, BarChart2, Star, CheckCircle, Clock } from 'lucide-react';

export default function Portal({ 
  walletBalance, 
  onUpdateWallet, 
  transactions, 
  onAddTransaction,
  savedProfiles,
  onAddProfile,
  onRemoveProfile,
  astrologers,
  onSetAstroStatus
}) {
  const [activeSubView, setActiveSubView] = useState('user'); // 'user' or 'astro'
  
  // User Top Up States
  const [topUpAmount, setTopUpAmount] = useState('200');
  const [showRazorpayMock, setShowRazorpayMock] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState('upi');

  // Add Family Profile States
  const [fName, setFName] = useState('');
  const [fRelation, setFRelation] = useState('Sibling');
  const [fDob, setFDob] = useState('');
  const [fTob, setFTob] = useState('');
  const [fPob, setFPob] = useState('');

  // Astrologer Stats simulation
  const [selectedAstroId, setSelectedAstroId] = useState(1);
  const selectedAstro = astrologers.find(a => a.id === selectedAstroId) || astrologers[0];

  const handleRazorpayCheckout = (e) => {
    e.preventDefault();
    setShowRazorpayMock(true);
  };

  const completePayment = () => {
    const amount = parseFloat(topUpAmount);
    onUpdateWallet(prev => prev + amount);
    
    // Add transaction history
    onAddTransaction({
      id: Math.floor(Math.random() * 10000),
      date: new Date().toISOString().split('T')[0],
      type: 'deposit',
      desc: `Wallet Topup: Paid via ${paymentMethod.toUpperCase()}`,
      amount: amount
    });

    setShowRazorpayMock(false);
    alert(`Payment Successful! ₹${amount} added to your wallet.`);
  };

  const handleAddFamilyProfile = (e) => {
    e.preventDefault();
    if (!fName || !fDob || !fTob || !fPob) return;
    
    onAddProfile({
      id: Math.floor(Math.random() * 1000),
      name: fName,
      relation: fRelation,
      dob: fDob,
      tob: fTob,
      pob: fPob
    });

    // Clear form
    setFName('');
    setFDob('');
    setFTob('');
    setFPob('');
    alert("Family birth profile saved successfully!");
  };

  return (
    <div style={styles.container}>
      {/* View Toggle */}
      <div style={styles.toggleRow} className="no-print">
        <button 
          onClick={() => setActiveSubView('user')} 
          style={{
            ...styles.toggleBtn, 
            backgroundColor: activeSubView === 'user' ? 'var(--color-gold-primary)' : 'transparent',
            color: activeSubView === 'user' ? 'var(--bg-deep)' : '#fff'
          }}
        >
          User Account Dashboard
        </button>
        <button 
          onClick={() => setActiveSubView('astro')} 
          style={{
            ...styles.toggleBtn, 
            backgroundColor: activeSubView === 'astro' ? 'var(--color-gold-primary)' : 'transparent',
            color: activeSubView === 'astro' ? 'var(--bg-deep)' : '#fff'
          }}
        >
          Astrologer Portal Workspace
        </button>
      </div>

      {/* 1. USER ACCOUNT VIEW */}
      {activeSubView === 'user' && (
        <div style={styles.userViewGrid}>
          
          {/* Left panel: Wallet Actions */}
          <div style={styles.walletBox} className="cosmic-card">
            <h3 style={styles.boxHeader}>
              <Wallet size={18} style={{ color: 'var(--color-gold-primary)' }} /> User Wallet
            </h3>
            
            <div style={styles.balanceDisplay}>
              <span>Active Balance:</span>
              <b style={{ fontSize: '32px', color: 'var(--color-gold-primary)' }}>₹{walletBalance.toFixed(2)}</b>
            </div>

            {/* Quick Recharge Form */}
            <form onSubmit={handleRazorpayCheckout} style={styles.rechargeForm}>
              <label className="cosmic-label">Select Topup Amount</label>
              <div style={styles.quickAmts}>
                {['100', '200', '500', '1000'].map(amt => (
                  <button 
                    key={amt} 
                    type="button" 
                    onClick={() => setTopUpAmount(amt)}
                    style={{
                      ...styles.amtBtn,
                      borderColor: topUpAmount === amt ? 'var(--color-gold-primary)' : 'rgba(255,255,255,0.05)',
                      backgroundColor: topUpAmount === amt ? 'var(--color-gold-glow)' : 'var(--bg-input)'
                    }}
                  >
                    ₹{amt}
                  </button>
                ))}
              </div>
              <input 
                type="number" 
                value={topUpAmount} 
                onChange={e => setTopUpAmount(e.target.value)} 
                className="cosmic-input"
                style={{ marginTop: '10px' }}
                placeholder="Enter custom amount"
                min="50"
                required
              />
              <button type="submit" className="gold-btn" style={{ width: '100%', justifyContent: 'center', marginTop: '12px' }}>
                Add Money to Wallet
              </button>
            </form>
          </div>

          {/* Right panel: Family Profiles */}
          <div style={styles.profileBox} className="cosmic-card">
            <h3 style={styles.boxHeader}>
              <UserPlus size={18} style={{ color: 'var(--color-gold-primary)' }} /> Saved Birth Profiles
            </h3>

            {/* Existing profiles */}
            <div style={styles.profilesList}>
              {savedProfiles.map(p => (
                <div key={p.id} style={styles.profileItem}>
                  <div>
                    <b>{p.name}</b> <span style={styles.relationBadge}>{p.relation}</span>
                    <p style={{ fontSize: '11px', color: 'var(--color-text-secondary)', margin: '4px 0 0' }}>
                      {p.dob} | {p.tob} | {p.pob}
                    </p>
                  </div>
                  <button onClick={() => onRemoveProfile(p.id)} style={styles.deleteBtn}>
                    <Trash2 size={15} />
                  </button>
                </div>
              ))}

              {savedProfiles.length === 0 && (
                <p style={{ fontSize: '13px', color: 'var(--color-text-muted)', textAlign: 'center', margin: '20px 0' }}>
                  No saved birth profiles. Add family members below.
                </p>
              )}
            </div>

            {/* Add profile form */}
            <form onSubmit={handleAddFamilyProfile} style={styles.addProfileForm}>
              <h4 style={{ fontSize: '13px', borderTop: '1px solid rgba(255,255,255,0.05)', paddingTop: '12px', marginTop: '12px', color: 'var(--color-gold-primary)' }}>
                Add New Profile
              </h4>
              <div style={styles.formGrid}>
                <input type="text" placeholder="Name" value={fName} onChange={e => setFName(e.target.value)} className="cosmic-input" required />
                <select value={fRelation} onChange={e => setFRelation(e.target.value)} className="cosmic-select">
                  <option value="Self">Self</option>
                  <option value="Spouse">Spouse</option>
                  <option value="Sibling">Sibling</option>
                  <option value="Child">Child</option>
                  <option value="Parent">Parent</option>
                </select>
                <input type="date" value={fDob} onChange={e => setFDob(e.target.value)} className="cosmic-input" required />
                <input type="time" value={fTob} onChange={e => setFTob(e.target.value)} className="cosmic-input" required />
                <input type="text" placeholder="Birth Place (City)" value={fPob} onChange={e => setFPob(e.target.value)} className="cosmic-input" style={{ gridColumn: 'span 2' }} required />
              </div>
              <button type="submit" className="gold-btn-outline" style={{ width: '100%', justifyContent: 'center', marginTop: '10px', fontSize: '12px' }}>
                Save Profile
              </button>
            </form>
          </div>

          {/* Transaction logs */}
          <div style={{ ...styles.transactionBox, gridColumn: 'span 2' }} className="cosmic-card">
            <h3 style={styles.boxHeader}>
              <History size={18} style={{ color: 'var(--color-gold-primary)' }} /> Wallet Transaction History
            </h3>
            
            <div style={styles.tableResponsive}>
              <table style={styles.table}>
                <thead>
                  <tr>
                    <th style={styles.th}>Transaction ID</th>
                    <th style={styles.th}>Date</th>
                    <th style={styles.th}>Description</th>
                    <th style={styles.th}>Amount</th>
                  </tr>
                </thead>
                <tbody>
                  {transactions.map(t => (
                    <tr key={t.id} style={styles.tr}>
                      <td style={styles.td}>#{t.id}</td>
                      <td style={styles.td}>{t.date}</td>
                      <td style={styles.td}>{t.desc}</td>
                      <td style={{ ...styles.td, color: t.amount > 0 ? 'var(--status-online)' : 'var(--color-orange-accent)', fontWeight: 'bold' }}>
                        {t.amount > 0 ? '+' : ''}₹{t.amount.toFixed(2)}
                      </td>
                    </tr>
                  ))}

                  {transactions.length === 0 && (
                    <tr>
                      <td colSpan="4" style={{ textAlign: 'center', padding: '20px', color: 'var(--color-text-muted)' }}>
                        No transactions recorded.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* 2. ASTROLOGER PORTAL VIEW */}
      {activeSubView === 'astro' && (
        <div style={styles.astroViewContainer} className="cosmic-card">
          <div style={styles.astroHeader}>
            <div>
              <label className="cosmic-label">Select Astrologer Profile:</label>
              <select 
                value={selectedAstroId} 
                onChange={e => setSelectedAstroId(parseInt(e.target.value))}
                className="cosmic-select"
                style={{ width: '240px', fontSize: '15px' }}
              >
                {astrologers.map(a => (
                  <option key={a.id} value={a.id}>{a.name}</option>
                ))}
              </select>
            </div>

            {/* Live Availability Toggle */}
            <div style={styles.statusToggleRow}>
              <span style={{ fontSize: '13px', color: 'var(--color-text-secondary)' }}>Live Status:</span>
              {['online', 'busy', 'offline'].map(st => (
                <button
                  key={st}
                  onClick={() => onSetAstroStatus(selectedAstroId, st)}
                  style={{
                    ...styles.statusBtn,
                    backgroundColor: selectedAstro.status === st ? 'var(--color-gold-primary)' : 'rgba(255,255,255,0.03)',
                    color: selectedAstro.status === st ? 'var(--bg-deep)' : 'var(--color-text-secondary)'
                  }}
                >
                  {st.toUpperCase()}
                </button>
              ))}
            </div>
          </div>

          {/* Earnings & Stats Panel */}
          <div style={styles.astroStatsGrid}>
            <div style={styles.statCard}>
              <BarChart2 size={24} style={{ color: 'var(--color-gold-primary)' }} />
              <div>
                <span style={styles.statLabel}>Today's Earnings:</span>
                <span style={styles.statVal}>₹4,892.00</span>
                <span style={styles.statSub}>Platform cut (20%) deducted</span>
              </div>
            </div>

            <div style={styles.statCard}>
              <Star size={24} style={{ color: 'var(--color-gold-primary)' }} />
              <div>
                <span style={styles.statLabel}>Rating Average:</span>
                <span style={styles.statVal}>{selectedAstro.rating} ★</span>
                <span style={styles.statSub}>Based on {selectedAstro.reviews} audits</span>
              </div>
            </div>

            <div style={styles.statCard}>
              <Clock size={24} style={{ color: 'var(--color-gold-primary)' }} />
              <div>
                <span style={styles.statLabel}>Consultation Minutes:</span>
                <span style={styles.statVal}>342 Mins</span>
                <span style={styles.statSub}>Average call: 18 mins</span>
              </div>
            </div>
          </div>

          {/* Guidelines info */}
          <div style={styles.guidelinesBox}>
            <h4 style={{ fontFamily: 'var(--font-heading)', color: 'var(--color-gold-primary)', fontSize: '14px', marginBottom: '6px' }}>
              Verification Rules & Compliance Warnings
            </h4>
            <p style={{ fontSize: '12px', color: 'var(--color-text-secondary)', lineHeight: '1.5' }}>
              All specialists must maintain a quarterly rating above <b>4.0★</b>. Failing to respond to incoming chat/call consultation sessions within 15 seconds will trigger a temporary profile suspension.
            </p>
          </div>
        </div>
      )}

      {/* 3. Razorpay mock overlay */}
      {showRazorpayMock && (
        <div style={styles.razorOverlay}>
          <div style={styles.razorCard}>
            <div style={styles.razorHeader}>
              <span style={{ fontSize: '18px', fontWeight: 'bold' }}>Razorpay Secure Checkout</span>
              <span style={styles.razorMerchant}>AstroConnect Private Ltd.</span>
            </div>

            <div style={styles.razorBody}>
              <div style={styles.razorAmtRow}>
                <span>Amount Due:</span>
                <b style={{ fontSize: '20px' }}>₹{parseFloat(topUpAmount).toFixed(2)}</b>
              </div>

              <div style={styles.paymentMethodsCol}>
                <label style={styles.methodLabel}>
                  <input type="radio" checked={paymentMethod === 'upi'} onChange={() => setPaymentMethod('upi')} name="payMethod" />
                  <span>UPI (GPay / PhonePe / Paytm)</span>
                </label>
                <label style={styles.methodLabel}>
                  <input type="radio" checked={paymentMethod === 'card'} onChange={() => setPaymentMethod('card')} name="payMethod" />
                  <span>Credit / Debit Card</span>
                </label>
                <label style={styles.methodLabel}>
                  <input type="radio" checked={paymentMethod === 'netbank'} onChange={() => setPaymentMethod('netbank')} name="payMethod" />
                  <span>Net Banking</span>
                </label>
              </div>
            </div>

            <div style={styles.razorFooter}>
              <button onClick={completePayment} className="razor-pay-btn">
                Pay Securely ₹{parseFloat(topUpAmount).toFixed(2)}
              </button>
              <button onClick={() => setShowRazorpayMock(false)} className="razor-cancel-btn">
                Cancel Payment
              </button>
            </div>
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
  toggleRow: {
    display: 'flex',
    gap: '10px',
    backgroundColor: 'var(--bg-space)',
    padding: '6px',
    borderRadius: '0px',
    border: '1px solid var(--color-gold-border)',
    width: 'fit-content',
    margin: '0 auto',
  },
  toggleBtn: {
    border: 'none',
    padding: '8px 16px',
    fontSize: '13px',
    fontWeight: 'bold',
    borderRadius: '0px',
    cursor: 'pointer',
    background: 'none',
    transition: 'var(--transition-smooth)',
  },
  userViewGrid: {
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    gap: '24px',
  },
  walletBox: {
    padding: '20px',
  },
  boxHeader: {
    fontSize: '16px',
    borderBottom: '1px solid var(--color-gold-border)',
    paddingBottom: '10px',
    marginBottom: '16px',
    fontFamily: 'var(--font-heading)',
    color: 'var(--color-text-primary)',
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
  },
  balanceDisplay: {
    backgroundColor: 'var(--bg-input)',
    padding: '16px',
    borderRadius: '0px',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    fontSize: '14px',
    marginBottom: '16px',
    border: '1px solid var(--color-gold-border)',
    fontFamily: 'var(--font-mono)',
  },
  rechargeForm: {
    display: 'flex',
    flexDirection: 'column',
  },
  quickAmts: {
    display: 'flex',
    gap: '8px',
    marginTop: '6px',
  },
  amtBtn: {
    flex: 1,
    padding: '6px 0',
    border: '1px solid var(--color-gold-border)',
    color: 'var(--color-text-primary)',
    backgroundColor: 'var(--bg-input)',
    borderRadius: '0px',
    fontSize: '13px',
    fontFamily: 'var(--font-mono)',
    cursor: 'pointer',
    transition: 'var(--transition-smooth)',
  },
  profileBox: {
    padding: '20px',
  },
  profilesList: {
    display: 'flex',
    flexDirection: 'column',
    gap: '10px',
    maxHeight: '180px',
    overflowY: 'auto',
    marginBottom: '14px',
  },
  profileItem: {
    backgroundColor: 'var(--bg-input)',
    padding: '10px 14px',
    borderRadius: '0px',
    border: '1px solid var(--color-gold-border)',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    fontSize: '13px',
  },
  relationBadge: {
    backgroundColor: 'var(--color-orange-glow)',
    color: 'var(--color-orange-accent)',
    border: '1px solid var(--color-orange-accent)',
    fontSize: '9px',
    padding: '1px 6px',
    borderRadius: '0px',
    marginLeft: '6px',
    fontWeight: 'bold',
    fontFamily: 'var(--font-mono)',
  },
  deleteBtn: {
    background: 'none',
    border: 'none',
    color: 'var(--color-text-muted)',
    cursor: 'pointer',
    padding: '4px',
  },
  addProfileForm: {
    display: 'flex',
    flexDirection: 'column',
    gap: '8px',
  },
  formGrid: {
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    gap: '8px',
  },
  transactionBox: {
    padding: '20px',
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
    padding: '10px 12px',
    color: 'var(--color-text-primary)',
    fontFamily: 'var(--font-heading)',
    fontWeight: 'bold',
  },
  tr: {
    borderBottom: '1px solid var(--color-gold-border)',
  },
  td: {
    padding: '10px 12px',
  },
  astroViewContainer: {
    display: 'flex',
    flexDirection: 'column',
    gap: '24px',
    padding: '30px',
  },
  astroHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: '20px',
    borderBottom: '1px solid var(--color-gold-border)',
    paddingBottom: '16px',
  },
  statusToggleRow: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
  },
  statusBtn: {
    border: '1px solid var(--color-text-primary)',
    background: 'transparent',
    padding: '6px 14px',
    fontSize: '11px',
    fontFamily: 'var(--font-mono)',
    fontWeight: 'bold',
    borderRadius: '0px',
    cursor: 'pointer',
    transition: 'var(--transition-smooth)',
  },
  astroStatsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
    gap: '16px',
  },
  statCard: {
    display: 'flex',
    alignItems: 'center',
    gap: '16px',
    backgroundColor: 'var(--bg-input)',
    padding: '20px',
    borderRadius: '0px',
    border: '1px solid var(--color-gold-border)',
  },
  statLabel: {
    fontSize: '12px',
    color: 'var(--color-text-secondary)',
    display: 'block',
  },
  statVal: {
    fontSize: '20px',
    fontWeight: 'bold',
    fontFamily: 'var(--font-mono)',
    color: 'var(--color-text-primary)',
    display: 'block',
    margin: '2px 0',
  },
  statSub: {
    fontSize: '11px',
    color: 'var(--color-text-muted)',
  },
  guidelinesBox: {
    border: '1px dashed var(--color-gold-border)',
    backgroundColor: 'var(--color-gold-glow)',
    padding: '14px 18px',
    borderRadius: '0px',
  },
  razorOverlay: {
    position: 'fixed',
    inset: 0,
    backgroundColor: 'rgba(43, 41, 37, 0.45)',
    backdropFilter: 'blur(2px)',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 10000,
  },
  razorCard: {
    width: '100%',
    maxWidth: '380px',
    backgroundColor: '#fff',
    color: '#333',
    borderRadius: '0px',
    border: '1px solid var(--color-text-primary)',
    overflow: 'hidden',
    boxShadow: '6px 6px 0px rgba(43, 41, 37, 0.15)',
    fontFamily: 'var(--font-mono)',
  },
  razorHeader: {
    backgroundColor: 'var(--color-text-primary)',
    color: 'var(--bg-deep)',
    padding: '16px 20px',
    display: 'flex',
    flexDirection: 'column',
  },
  razorMerchant: {
    fontSize: '11px',
    opacity: 0.8,
    marginTop: '4px',
  },
  razorBody: {
    padding: '20px',
  },
  razorAmtRow: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderBottom: '1px solid #eee',
    paddingBottom: '12px',
    marginBottom: '16px',
  },
  paymentMethodsCol: {
    display: 'flex',
    flexDirection: 'column',
    gap: '12px',
  },
  methodLabel: {
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
    fontSize: '13px',
    cursor: 'pointer',
  },
  razorFooter: {
    padding: '16px 20px',
    backgroundColor: '#f9f9f9',
    display: 'flex',
    gap: '10px',
  },
  razorPayBtn: {
    flex: 1.5,
    backgroundColor: 'var(--color-orange-accent)',
    border: 'none',
    color: '#fff',
    padding: '10px',
    borderRadius: '0px',
    fontSize: '13px',
    fontWeight: 'bold',
    cursor: 'pointer',
  },
  razorCancelBtn: {
    flex: 1,
    backgroundColor: '#fff',
    border: '1px solid var(--color-text-primary)',
    color: 'var(--color-text-primary)',
    padding: '10px',
    borderRadius: '0px',
    fontSize: '13px',
    cursor: 'pointer',
  },
  // Responsive layout styling
  '@media (max-width: 768px)': {
    userViewGrid: {
      gridTemplateColumns: '1fr',
    }
  }
};
