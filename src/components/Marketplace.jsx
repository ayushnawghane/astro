import React, { useState, useEffect, useRef } from 'react';
import { Search, Filter, MessageSquare, Phone, Clock, Send, Star, AlertTriangle, FileText, CheckCircle } from 'lucide-react';

export default function Marketplace({ 
  astrologers, 
  walletBalance, 
  onUpdateWallet, 
  activeChat, 
  setActiveChat, 
  savedProfile, 
  onSaveProfile 
}) {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedSpecialty, setSelectedSpecialty] = useState('All');
  const [selectedLanguage, setSelectedLanguage] = useState('All');
  const [sortBy, setSortBy] = useState('popular');
  const [statusFilter, setStatusFilter] = useState('All');

  // Consultation Flow States
  const [birthModalOpen, setBirthModalOpen] = useState(false);
  const [selectedAstro, setSelectedAstro] = useState(null);
  const [consultType, setConsultType] = useState('chat'); // 'chat' or 'call'
  
  // Birth Details form
  const [name, setName] = useState(savedProfile?.name || '');
  const [gender, setGender] = useState(savedProfile?.gender || 'Male');
  const [dob, setDob] = useState(savedProfile?.dob || '');
  const [tob, setTob] = useState(savedProfile?.tob || '');
  const [pob, setPob] = useState(savedProfile?.pob || '');

  // Active Chat Session states
  const [chatMessages, setChatMessages] = useState([]);
  const [inputText, setInputText] = useState('');
  const [chatDuration, setChatDuration] = useState(0); // in seconds
  const [lowBalanceAlert, setLowBalanceAlert] = useState(false);
  const [isFreeChat, setIsFreeChat] = useState(true);
  const [isBillingStarted, setIsBillingStarted] = useState(false);

  // Post Chat states
  const [showRatingModal, setShowRatingModal] = useState(false);
  const [rating, setRating] = useState(5);
  const [review, setReview] = useState('');
  const [sessionReceipt, setSessionReceipt] = useState(null);

  const messagesEndRef = useRef(null);
  const timerRef = useRef(null);
  const scriptIndexRef = useRef(0);

  // Auto-scroll chats
  useEffect(() => {
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [chatMessages]);

  // Consultation Script for Simulated Astrologer
  const consultationScript = [
    { type: 'astro', text: (astroName) => `Pranam! I am ${astroName}. I am analyzing your birth chart details. Please share your primary concern today: Career, Relationship, Wealth, or Health?` },
    { type: 'astro', text: () => `Thank you. I see a powerful planetary transit. Jupiter is in your 10th house, which is highly auspicious, but Saturn in the 7th house indicates some recent delays. Do you feel this stagnation?` },
    { type: 'astro', text: () => `I understand. To remove these obstacles, I recommend wearing an energized Ruby (Manikya) gemstone and reciting the Gayatri Mantra 108 times daily starting this Sunday. Would you like me to detail these remedies?` },
    { type: 'astro', text: () => `Excellent. I have registered these remedial charts for you. You can find authentic energized stones in our AstroStore. Remember, patience is your cosmic shield. Is there anything else you want to ask?` },
    { type: 'astro', text: () => `May the planets bless you! Our session is concluding. Have a peaceful day.` }
  ];

  // Active consultation duration & billing timer
  useEffect(() => {
    if (activeChat) {
      // Setup initial messages if empty
      if (chatMessages.length === 0) {
        setChatMessages([
          { sender: 'astrologer', text: `Connecting to ${activeChat.name}...`, system: true },
          { sender: 'astrologer', text: `System: Verification complete. First 5 minutes free applied.`, system: true },
          { sender: 'astrologer', text: consultationScript[0].text(activeChat.name) }
        ]);
        scriptIndexRef.current = 1;
      }

      timerRef.current = setInterval(() => {
        setChatDuration(prev => {
          const nextSec = prev + 1;

          // Free chat ends at 5 minutes (300 seconds)
          if (nextSec > 300) {
            setIsFreeChat(false);
            setIsBillingStarted(true);
          }

          // Billing logic: every minute (or simulated every 10 seconds for user engagement!)
          // Let's deduct the per-minute rate divided by 6 (so once every 10 seconds)
          const isTenSecMark = nextSec % 10 === 0;
          if (isTenSecMark && (!isFreeChat || nextSec > 300)) {
            const deduction = activeChat.price / 6; // Deduct per 10s
            
            onUpdateWallet(prevBal => {
              const newBal = prevBal - deduction;
              
              // Low balance alert at ₹50
              if (newBal <= 50 && newBal > 0) {
                setLowBalanceAlert(true);
              }
              
              if (newBal <= 0) {
                // Out of balance: disconnect
                clearInterval(timerRef.current);
                handleEndSession(true);
                return 0;
              }
              return newBal;
            });
          }

          return nextSec;
        });
      }, 1000);
    }

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [activeChat, isFreeChat]);

  // Filters & Search
  const filteredAstrologers = astrologers.filter(astro => {
    const matchesSearch = astro.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          astro.specialty.some(s => s.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesSpecialty = selectedSpecialty === 'All' || astro.specialty.includes(selectedSpecialty);
    const matchesLanguage = selectedLanguage === 'All' || astro.languages.includes(selectedLanguage);
    const matchesStatus = statusFilter === 'All' || astro.status === statusFilter;
    return matchesSearch && matchesSpecialty && matchesLanguage && matchesStatus;
  }).sort((a, b) => {
    if (sortBy === 'price_low') return a.price - b.price;
    if (sortBy === 'price_high') return b.price - a.price;
    if (sortBy === 'rating') return b.rating - a.rating;
    if (sortBy === 'experience') return b.experience - a.experience;
    return b.reviews - a.reviews; // popularity
  });

  const handleStartConsultation = (astro, type) => {
    setSelectedAstro(astro);
    setConsultType(type);
    setBirthModalOpen(true);
  };

  const submitBirthDetails = (e) => {
    e.preventDefault();
    setBirthModalOpen(false);

    // Save profile settings
    const profile = { name, gender, dob, tob, pob };
    onSaveProfile(profile);

    // Check if wallet balance is sufficient
    if (walletBalance < selectedAstro.price && walletBalance < 10) {
      alert("Insufficient wallet balance. Please add at least ₹100 to start your consultation.");
      return;
    }

    // Start Chat
    setChatMessages([]);
    setChatDuration(0);
    setIsFreeChat(true);
    setLowBalanceAlert(false);
    setIsBillingStarted(false);
    setActiveChat(selectedAstro);
  };

  const handleSendMessage = (e) => {
    e.preventDefault();
    if (!inputText.trim()) return;

    const userMsg = { sender: 'user', text: inputText };
    setChatMessages(prev => [...prev, userMsg]);
    setInputText('');

    // Simulate Astrologer reply after 2.5 seconds
    setTimeout(() => {
      const currentIdx = scriptIndexRef.current;
      if (currentIdx < consultationScript.length) {
        const reply = { sender: 'astrologer', text: consultationScript[currentIdx].text(activeChat.name) };
        setChatMessages(prev => [...prev, reply]);
        scriptIndexRef.current = currentIdx + 1;
      } else {
        const reply = { sender: 'astrologer', text: "Let me check our store and write remedies for you. Om Namah Shivaya." };
        setChatMessages(prev => [...prev, reply]);
      }
    }, 2000);
  };

  const handleEndSession = (isAutoDisconnected = false) => {
    if (timerRef.current) clearInterval(timerRef.current);
    
    // Calculate total cost
    const totalMins = Math.ceil(chatDuration / 60);
    const paidMins = Math.max(0, totalMins - 5);
    const totalCost = paidMins * activeChat.price;

    setSessionReceipt({
      astroName: activeChat.name,
      duration: chatDuration,
      rate: activeChat.price,
      freeDuration: Math.min(chatDuration, 300),
      totalCost: totalCost,
      autoDisconnected: isAutoDisconnected
    });

    setActiveChat(null);
    setShowRatingModal(true);
  };

  const submitRating = () => {
    setShowRatingModal(false);
    alert(`Thank you for rating ${sessionReceipt.astroName} ${rating} Stars!`);
    setSessionReceipt(null);
  };

  const formatTime = (secs) => {
    const mins = Math.floor(secs / 60);
    const remainingSecs = secs % 60;
    return `${mins.toString().padStart(2, '0')}:${remainingSecs.toString().padStart(2, '0')}`;
  };

  return (
    <div style={styles.container}>
      {/* 1. Main Marketplace List */}
      {!activeChat && (
        <>
          <div style={styles.header}>
            <h2 style={{ fontSize: '26px' }}>Astrologer Marketplace</h2>
            <p style={{ color: 'var(--color-text-secondary)' }}>Consult verified cosmic guides instantly</p>
          </div>

          {/* Filters Panel */}
          <div style={styles.filterBar} className="cosmic-card">
            {/* Search */}
            <div style={styles.searchBox}>
              <Search size={18} style={{ color: 'var(--color-text-muted)' }} />
              <input 
                type="text" 
                placeholder="Search specialty, name..." 
                value={searchTerm}
                onChange={e => setSearchTerm(e.target.value)}
                style={styles.searchInput}
              />
            </div>

            {/* Select Specialty */}
            <div style={styles.filterGroup}>
              <Filter size={14} style={{ color: 'var(--color-gold-primary)' }} />
              <select 
                value={selectedSpecialty} 
                onChange={e => setSelectedSpecialty(e.target.value)}
                className="cosmic-select"
                style={{ padding: '6px 12px', fontSize: '13px' }}
              >
                <option value="All">All Specialities</option>
                <option value="Vedic">Vedic Astrology</option>
                <option value="Tarot Card">Tarot Reading</option>
                <option value="Numerology">Numerology</option>
                <option value="Vastu">Vastu Shastra</option>
                <option value="Palmistry">Palmistry</option>
              </select>
            </div>

            {/* Select Language */}
            <div style={styles.filterGroup}>
              <select 
                value={selectedLanguage} 
                onChange={e => setSelectedLanguage(e.target.value)}
                className="cosmic-select"
                style={{ padding: '6px 12px', fontSize: '13px' }}
              >
                <option value="All">All Languages</option>
                <option value="English">English</option>
                <option value="Hindi">Hindi</option>
                <option value="Tamil">Tamil</option>
                <option value="Telugu">Telugu</option>
                <option value="Bengali">Bengali</option>
              </select>
            </div>

            {/* Select Status */}
            <div style={styles.filterGroup}>
              <select 
                value={statusFilter} 
                onChange={e => setStatusFilter(e.target.value)}
                className="cosmic-select"
                style={{ padding: '6px 12px', fontSize: '13px' }}
              >
                <option value="All">All Statuses</option>
                <option value="online">Online</option>
                <option value="busy">Busy</option>
              </select>
            </div>

            {/* Sort */}
            <div style={styles.filterGroup}>
              <select 
                value={sortBy} 
                onChange={e => setSortBy(e.target.value)}
                className="cosmic-select"
                style={{ padding: '6px 12px', fontSize: '13px' }}
              >
                <option value="popular">Popularity</option>
                <option value="rating">Rating</option>
                <option value="experience">Experience</option>
                <option value="price_low">Price: Low to High</option>
                <option value="price_high">Price: High to Low</option>
              </select>
            </div>
          </div>

          {/* Grid list of Astrologers */}
          <div className="grid-container">
            {filteredAstrologers.map(astro => (
              <div key={astro.id} className="cosmic-card" style={styles.astroCard}>
                <div style={styles.cardHeader}>
                  <img src={`https://api.dicebear.com/7.x/bottts/svg?seed=${astro.name}`} alt={astro.name} style={styles.avatar} />
                  <div style={styles.statusCol}>
                    <span className={astro.status === 'online' ? 'badge-online' : astro.status === 'busy' ? 'badge-busy' : 'badge-offline'}>
                      {astro.status}
                    </span>
                    <span style={styles.experienceText}>{astro.experience} Yrs Exp</span>
                  </div>
                </div>

                <h3 style={{ fontSize: '18px', color: 'var(--color-text-primary)', fontWeight: 'bold', marginTop: '6px' }}>{astro.name}</h3>
                <p style={styles.astroSpecialties}>{astro.specialty.join(', ')}</p>
                <p style={styles.astroLang}>{astro.languages.join(', ')}</p>

                <div style={styles.ratingRow}>
                  <span className="rating-gold">{'★'.repeat(Math.floor(astro.rating)) + (astro.rating % 1 !== 0 ? '½' : '')}</span>
                  <span style={styles.reviewCount}>({astro.reviews} reviews)</span>
                </div>

                <div style={styles.priceRow}>
                  <div>
                    <span style={{ fontSize: '12px', color: 'var(--color-text-secondary)', display: 'block' }}>Rate:</span>
                    <span style={styles.priceVal}>₹{astro.price}/min</span>
                  </div>
                  {astro.status === 'busy' && (
                    <div style={styles.queueText}>2 users in queue</div>
                  )}
                </div>

                <div style={styles.cardActions}>
                  <button 
                    onClick={() => handleStartConsultation(astro, 'chat')}
                    className="gold-btn" 
                    style={{ flex: 1, padding: '8px 10px', fontSize: '12px', justifyContent: 'center' }}
                    disabled={astro.status === 'offline'}
                  >
                    <MessageSquare size={14} /> Chat
                  </button>
                  <button 
                    onClick={() => handleStartConsultation(astro, 'call')}
                    className="gold-btn-outline" 
                    style={{ flex: 1, padding: '8px 10px', fontSize: '12px', justifyContent: 'center' }}
                    disabled={astro.status === 'offline'}
                  >
                    <Phone size={14} /> Call
                  </button>
                </div>
              </div>
            ))}

            {filteredAstrologers.length === 0 && (
              <div style={styles.noResults}>
                <AlertTriangle size={32} style={{ color: 'var(--color-orange-accent)', marginBottom: '12px' }} />
                <h3>No Astrologers Match Your Search</h3>
                <p style={{ color: 'var(--color-text-secondary)' }}>Try adjusting your filters or search keywords.</p>
              </div>
            )}
          </div>
        </>
      )}

      {/* 2. Birth Details Modal */}
      {birthModalOpen && (
        <div style={styles.modalOverlay}>
          <form onSubmit={submitBirthDetails} style={styles.modalForm} className="cosmic-card">
            <h3 style={{ fontSize: '20px', marginBottom: '4px', fontFamily: 'var(--font-heading)' }}>Birth Details Required</h3>
            <p style={{ color: 'var(--color-text-secondary)', fontSize: '13px', marginBottom: '16px' }}>
              Your chart will be generated instantly for the expert: <b>{selectedAstro.name}</b>
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <div>
                <label className="cosmic-label">Full Name</label>
                <input 
                  type="text" 
                  value={name} 
                  onChange={e => setName(e.target.value)} 
                  required 
                  className="cosmic-input"
                  placeholder="Enter name"
                />
              </div>

              <div style={{ display: 'flex', gap: '10px' }}>
                <div style={{ flex: 1 }}>
                  <label className="cosmic-label">Gender</label>
                  <select value={gender} onChange={e => setGender(e.target.value)} className="cosmic-select">
                    <option value="Male">Male</option>
                    <option value="Female">Female</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
                <div style={{ flex: 1 }}>
                  <label className="cosmic-label">Date of Birth</label>
                  <input type="date" value={dob} onChange={e => setDob(e.target.value)} required className="cosmic-input" />
                </div>
              </div>

              <div style={{ display: 'flex', gap: '10px' }}>
                <div style={{ flex: 1 }}>
                  <label className="cosmic-label">Time of Birth</label>
                  <input type="time" value={tob} onChange={e => setTob(e.target.value)} required className="cosmic-input" />
                </div>
                <div style={{ flex: 1 }}>
                  <label className="cosmic-label">Place of Birth</label>
                  <input 
                    type="text" 
                    value={pob} 
                    onChange={e => setPob(e.target.value)} 
                    required 
                    className="cosmic-input" 
                    placeholder="City, State"
                  />
                </div>
              </div>
            </div>

            <div style={styles.formActions}>
              <button type="submit" className="gold-btn">Generate Chart & Connect</button>
              <button type="button" onClick={() => setBirthModalOpen(false)} className="gold-btn-outline">Cancel</button>
            </div>
          </form>
        </div>
      )}

      {/* 3. Active Consultation Room Simulator */}
      {activeChat && (
        <div style={styles.chatRoom}>
          <div style={styles.chatRoomGrid}>
            
            {/* Left Chat Screen */}
            <div style={styles.chatScreen} className="cosmic-card">
              <div style={styles.chatHeader}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <img src={`https://api.dicebear.com/7.x/bottts/svg?seed=${activeChat.name}`} alt={activeChat.name} style={{ width: '40px', height: '40px', borderRadius: '0px', border: '1px solid var(--color-gold-border)' }} />
                  <div>
                    <h4 style={{ fontSize: '16px', color: 'var(--color-text-primary)', fontWeight: 'bold' }}>{activeChat.name}</h4>
                    <span style={{ fontSize: '11px', color: 'var(--status-online)', fontWeight: 600 }}>Active Reading Session</span>
                  </div>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <div style={styles.timerBadge}>
                    <Clock size={14} />
                    <span>{formatTime(chatDuration)}</span>
                  </div>
                  {isFreeChat ? (
                    <span style={styles.billingTypeFree}>FREE (5m limit)</span>
                  ) : (
                    <span style={styles.billingTypePaid}>₹{activeChat.price}/min</span>
                  )}
                </div>
              </div>

              {/* Warnings / Alerts */}
              {lowBalanceAlert && (
                <div style={styles.warningAlert}>
                  <AlertTriangle size={16} />
                  <span>Wallet balance low (under ₹50). Add funds to prevent immediate disconnect.</span>
                </div>
              )}

              {/* Message Log */}
              <div style={styles.chatMessagesContainer}>
                {chatMessages.map((msg, idx) => (
                  <div 
                    key={idx} 
                    className={msg.system ? '' : `chat-bubble ${msg.sender}`}
                    style={msg.system ? styles.systemMessage : {}}
                  >
                    {msg.text}
                  </div>
                ))}
                <div ref={messagesEndRef} />
              </div>

              {/* Chat Input */}
              <form onSubmit={handleSendMessage} style={styles.chatInputRow}>
                <input 
                  type="text" 
                  value={inputText}
                  onChange={e => setInputText(e.target.value)}
                  placeholder="Ask a question..."
                  style={styles.chatTextInput}
                />
                <button type="submit" className="gold-btn" style={{ padding: '10px' }}>
                  <Send size={18} />
                </button>
              </form>

              <button onClick={() => handleEndSession(false)} style={styles.endCallBtn}>
                End Consultation Session
              </button>
            </div>

            {/* Right User Birth Chart Sidebar (Live synchronization) */}
            <div style={styles.chatSidebar} className="cosmic-card">
              <h3 style={{ fontSize: '16px', borderBottom: '1px solid var(--color-gold-border)', paddingBottom: '10px', marginBottom: '12px', fontFamily: 'var(--font-heading)' }}>
                Your Synced Birth Chart
              </h3>
              
              <div style={styles.sidebarDetails}>
                <p><b>Name:</b> {name}</p>
                <p><b>DOB:</b> {dob} | {tob}</p>
                <p><b>POB:</b> {pob}</p>
              </div>

              <div style={styles.miniChartContainer}>
                {/* Standard SVG North Indian Chart Mock */}
                <svg viewBox="0 0 100 100" style={styles.miniChartSvg}>
                  <rect x="5" y="5" width="90" height="90" fill="none" stroke="var(--color-gold-primary)" strokeWidth="1" />
                  <line x1="5" y1="5" x2="95" y2="95" stroke="var(--color-gold-primary)" strokeWidth="1" />
                  <line x1="95" y1="5" x2="5" y2="95" stroke="var(--color-gold-primary)" strokeWidth="1" />
                  <line x1="5" y1="50" x2="50" y2="5" stroke="var(--color-gold-primary)" strokeWidth="1" />
                  <line x1="50" y1="5" x2="95" y2="50" stroke="var(--color-gold-primary)" strokeWidth="1" />
                  <line x1="95" y1="50" x2="50" y2="95" stroke="var(--color-gold-primary)" strokeWidth="1" />
                  <line x1="50" y1="95" x2="5" y2="50" stroke="var(--color-gold-primary)" strokeWidth="1" />
                  
                  {/* Ascendant text */}
                  <text x="50" y="32" fill="var(--color-orange-accent)" fontSize="6" textAnchor="middle" fontWeight="bold">Lagna</text>
                  <text x="50" y="44" fill="var(--color-text-primary)" fontSize="5" textAnchor="middle">{chartType === 'Lagna' ? 'Mo (Can)' : 'Mo'}</text>
                  <text x="25" y="25" fill="var(--color-gold-primary)" fontSize="4">Ju</text>
                  <text x="75" y="25" fill="var(--color-gold-primary)" fontSize="4">Sa</text>
                  <text x="50" y="70" fill="var(--color-gold-primary)" fontSize="4">Su, Ve</text>
                </svg>
              </div>

              <div style={styles.sidebarAstroTip}>
                <Clock size={12} style={{ color: 'var(--color-gold-primary)' }} />
                <span>Expert is analyzing your Lagna in Cancer and transit positions.</span>
              </div>
            </div>

          </div>
        </div>
      )}

      {/* 4. Rating & Receipt Modal */}
      {showRatingModal && sessionReceipt && (
        <div style={styles.modalOverlay}>
          <div style={styles.receiptCard} className="cosmic-card">
            <h3 style={{ fontSize: '22px', borderBottom: '1px solid var(--color-gold-border)', paddingBottom: '10px', marginBottom: '16px', color: 'var(--color-gold-primary)', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <CheckCircle size={22} style={{ color: 'var(--status-online)' }} /> Session Concluded
            </h3>

            {/* Receipt Summary */}
            <div style={styles.receiptSummary}>
              <div style={styles.receiptRowItem}>
                <span>Expert Consulted:</span>
                <b>{sessionReceipt.astroName}</b>
              </div>
              <div style={styles.receiptRowItem}>
                <span>Total Duration:</span>
                <b>{formatTime(sessionReceipt.duration)}</b>
              </div>
              <div style={styles.receiptRowItem}>
                <span>Free Minutes Applied:</span>
                <b>5 mins (Credit)</b>
              </div>
              <div style={styles.receiptRowItem}>
                <span>Billing Rate:</span>
                <b>₹{sessionReceipt.rate}/min</b>
              </div>
              <div style={{ ...styles.receiptRowItem, borderTop: '1px solid rgba(255,255,255,0.08)', paddingTop: '10px', marginTop: '10px' }}>
                <span style={{ fontSize: '16px', fontWeight: 'bold' }}>Total Deducted:</span>
                <b style={{ fontSize: '18px', color: 'var(--color-orange-accent)' }}>₹{sessionReceipt.totalCost.toFixed(2)}</b>
              </div>
            </div>

            {/* Rating Details */}
            <div style={styles.ratingSection}>
              <h4 style={{ fontSize: '14px', fontFamily: 'var(--font-heading)', color: 'var(--color-gold-primary)', marginBottom: '8px' }}>
                Rate Your Consultation Experience
              </h4>
              <div style={styles.starRatingButtons}>
                {[1, 2, 3, 4, 5].map((val) => (
                  <button 
                    key={val} 
                    type="button" 
                    onClick={() => setRating(val)}
                    style={{
                      ...styles.starBtn,
                      color: val <= rating ? 'var(--color-gold-primary)' : 'var(--color-text-muted)'
                    }}
                  >
                    ★
                  </button>
                ))}
              </div>
              <textarea 
                placeholder="Leave feedback on reading depth, remedy quality, and clarity..."
                value={review}
                onChange={e => setReview(e.target.value)}
                className="cosmic-textarea"
                rows={3}
                style={{ marginTop: '10px', fontSize: '13px' }}
              />
            </div>

            <button onClick={submitRating} className="gold-btn" style={{ width: '100%', justifyContent: 'center', marginTop: '16px' }}>
              Submit Rating & Return
            </button>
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
    gap: '14px',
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
  filterGroup: {
    display: 'flex',
    alignItems: 'center',
    gap: '6px',
  },
  astroCard: {
    display: 'flex',
    flexDirection: 'column',
    gap: '8px',
  },
  cardHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  avatar: {
    width: '60px',
    height: '60px',
    borderRadius: '0px',
    border: '1px solid var(--color-gold-border)',
    backgroundColor: 'var(--bg-space)',
  },
  statusCol: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'flex-end',
    gap: '4px',
  },
  experienceText: {
    fontSize: '11px',
    color: 'var(--color-text-muted)',
  },
  astroSpecialties: {
    fontSize: '13px',
    color: 'var(--color-text-secondary)',
    overflow: 'hidden',
    textOverflow: 'ellipsis',
    whiteSpace: 'nowrap',
    fontWeight: 500,
  },
  astroLang: {
    fontSize: '12px',
    color: 'var(--color-text-muted)',
  },
  ratingRow: {
    display: 'flex',
    alignItems: 'center',
    gap: '6px',
    fontSize: '13px',
  },
  reviewCount: {
    color: 'var(--color-text-muted)',
  },
  priceRow: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: '6px',
    borderTop: '1px solid var(--color-gold-border)',
    paddingTop: '8px',
  },
  priceVal: {
    fontSize: '16px',
    fontWeight: 'bold',
    fontFamily: 'var(--font-mono)',
    color: 'var(--color-orange-accent)',
  },
  queueText: {
    fontSize: '11px',
    color: 'var(--color-orange-accent)',
    backgroundColor: 'var(--color-orange-glow)',
    border: '1px solid var(--color-orange-accent)',
    fontFamily: 'var(--font-mono)',
    padding: '2px 6px',
    borderRadius: '0px',
  },
  cardActions: {
    display: 'flex',
    gap: '8px',
    marginTop: '10px',
  },
  noResults: {
    gridColumn: '1 / -1',
    textAlign: 'center',
    padding: '40px',
    backgroundColor: 'var(--bg-input)',
    border: '1px dashed var(--color-gold-border)',
    borderRadius: '0px',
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
  modalForm: {
    width: '100%',
    maxWidth: '460px',
    padding: '30px',
    borderRadius: '0px',
    backgroundColor: '#fff',
    border: '1px solid var(--color-text-primary)',
    boxShadow: '8px 8px 0px rgba(43, 41, 37, 0.1)',
  },
  formActions: {
    display: 'flex',
    gap: '12px',
    marginTop: '20px',
  },
  chatRoom: {
    display: 'flex',
    flexDirection: 'column',
    width: '100%',
    maxWidth: '1000px',
    margin: '0 auto',
  },
  chatRoomGrid: {
    display: 'grid',
    gridTemplateColumns: '1fr 280px',
    gap: '20px',
  },
  chatScreen: {
    display: 'flex',
    flexDirection: 'column',
    height: '520px',
    padding: 0,
    overflow: 'hidden',
  },
  chatHeader: {
    backgroundColor: 'var(--bg-space)',
    borderBottom: '1px solid var(--color-gold-border)',
    padding: '12px 18px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  timerBadge: {
    display: 'flex',
    alignItems: 'center',
    gap: '6px',
    backgroundColor: 'var(--bg-input)',
    padding: '4px 8px',
    borderRadius: '0px',
    fontSize: '13px',
    fontFamily: 'var(--font-mono)',
    border: '1px solid var(--color-gold-border)',
  },
  billingTypeFree: {
    fontSize: '11px',
    color: 'var(--color-orange-accent)',
    fontWeight: 'bold',
    fontFamily: 'var(--font-mono)',
    backgroundColor: 'var(--color-orange-glow)',
    border: '1px solid var(--color-orange-accent)',
    padding: '4px 8px',
    borderRadius: '0px',
  },
  billingTypePaid: {
    fontSize: '11px',
    color: 'var(--color-gold-primary)',
    fontWeight: 'bold',
    fontFamily: 'var(--font-mono)',
    backgroundColor: 'var(--color-gold-glow)',
    border: '1px solid var(--color-gold-border)',
    padding: '4px 8px',
    borderRadius: '0px',
  },
  warningAlert: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    backgroundColor: 'var(--color-orange-glow)',
    borderBottom: '1px solid var(--color-orange-accent)',
    padding: '8px 16px',
    fontSize: '12px',
    color: 'var(--color-orange-accent)',
  },
  chatMessagesContainer: {
    flexGrow: 1,
    padding: '16px',
    overflowY: 'auto',
    display: 'flex',
    flexDirection: 'column',
    gap: '12px',
    backgroundColor: 'var(--bg-space)',
  },
  systemMessage: {
    alignSelf: 'center',
    color: 'var(--color-text-muted)',
    fontSize: '12px',
    fontStyle: 'italic',
    padding: '4px 12px',
    backgroundColor: 'var(--bg-input)',
    border: '1px solid var(--color-gold-border)',
    borderRadius: '0px',
  },
  chatInputRow: {
    display: 'flex',
    padding: '12px',
    backgroundColor: 'var(--bg-card)',
    borderTop: '1px solid var(--color-gold-border)',
    gap: '10px',
  },
  chatTextInput: {
    flexGrow: 1,
    backgroundColor: 'var(--bg-input)',
    border: '1px solid var(--color-gold-border)',
    color: 'var(--color-text-primary)',
    borderRadius: '0px',
    padding: '10px 14px',
    fontSize: '14px',
    outline: 'none',
  },
  endCallBtn: {
    backgroundColor: '#ba5229',
    border: 'none',
    color: '#fff',
    fontFamily: 'var(--font-heading)',
    padding: '10px 20px',
    cursor: 'pointer',
    fontSize: '12px',
    fontWeight: 'bold',
    borderRadius: '0px',
    transition: 'var(--transition-smooth)',
  },
  chatSidebar: {
    display: 'flex',
    flexDirection: 'column',
  },
  sidebarDetails: {
    fontSize: '12px',
    color: 'var(--color-text-secondary)',
    lineHeight: '1.6',
    backgroundColor: 'var(--bg-input)',
    padding: '10px',
    borderRadius: '0px',
    border: '1px solid var(--color-gold-border)',
  },
  miniChartContainer: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    margin: '16px 0',
  },
  miniChartSvg: {
    width: '100%',
    maxWidth: '180px',
  },
  sidebarAstroTip: {
    marginTop: 'auto',
    display: 'flex',
    alignItems: 'flex-start',
    gap: '6px',
    fontSize: '11px',
    color: 'var(--color-text-muted)',
    backgroundColor: 'var(--color-gold-glow)',
    padding: '8px',
    border: '1px dashed var(--color-gold-border)',
    borderRadius: '0px',
  },
  receiptCard: {
    width: '100%',
    maxWidth: '420px',
    padding: '30px',
  },
  receiptSummary: {
    backgroundColor: 'var(--bg-input)',
    border: '1px solid var(--color-gold-border)',
    padding: '16px',
    borderRadius: '0px',
    display: 'flex',
    flexDirection: 'column',
    gap: '8px',
    fontSize: '13px',
    marginBottom: '20px',
  },
  receiptRowItem: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  ratingSection: {
    borderTop: '1px dashed var(--color-gold-border)',
    paddingTop: '16px',
  },
  starRatingButtons: {
    display: 'flex',
    gap: '6px',
    justifyContent: 'center',
    margin: '10px 0',
  },
  starBtn: {
    background: 'none',
    border: 'none',
    fontSize: '32px',
    cursor: 'pointer',
    transition: 'transform 0.1s',
  },
  '@media (max-width: 768px)': {
    chatRoomGrid: {
      gridTemplateColumns: '1fr',
    },
    chatSidebar: {
      display: 'none',
    }
  }
};
