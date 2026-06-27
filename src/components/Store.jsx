import React, { useState } from 'react';
import { ShoppingCart, Heart, ShieldAlert, Award, Star, CheckCircle, IndianRupee, Trash2, X } from 'lucide-react';

const STORE_PRODUCTS = [
  {
    id: 1, name: 'Natural Yellow Sapphire (Pukhraj)', category: 'Gemstones', price: 8500, oldPrice: 12000,
    rating: 4.8, reviews: 142, img: 'https://images.unsplash.com/photo-1617038260897-41a1f14a8ca0?w=150',
    tag: 'Jupiter Power', desc: 'Premium quality 4.25 Ratti natural unheated Ceylon sapphire.',
    benefits: 'Enhances career success, financial wealth, academic excellence, and marital harmony.',
    usage: 'Wear on the index finger of the right hand on Thursday morning after soaking in raw milk.'
  },
  {
    id: 2, name: 'Five Mukhi Nepalese Rudraksha', category: 'Rudraksha', price: 450, oldPrice: 750,
    rating: 4.9, reviews: 218, img: 'https://images.unsplash.com/photo-1590736969955-71cb94801758?w=150',
    tag: 'Shiva Protection', desc: 'Authentic 5 Mukhi bead sourced directly from Nepalese forests.',
    benefits: 'Brings mental peace, regulates blood pressure, wards off negativity, and aids meditation.',
    usage: 'Wear around the neck stringed on red silk thread or copper wire after Shiva prayers.'
  },
  {
    id: 3, name: 'Energized Kuber Yantra Copper plate', category: 'Yantras', price: 950, oldPrice: 1500,
    rating: 4.7, reviews: 93, img: 'https://images.unsplash.com/photo-1605721911519-3dfeb3be25e7?w=150',
    tag: 'Wealth Magnet', desc: 'Thick copper plate etched with precise Vedic Kuber geometrical codes.',
    benefits: 'Attracts new income opportunities, releases stuck debts, and protects family wealth.',
    usage: 'Place in your office drawer, home cash vault, or temple facing East on Friday morning.'
  },
  {
    id: 4, name: 'Brass Ganesha Idol for Temple', category: 'Idols', price: 1800, oldPrice: 2400,
    rating: 5.0, reviews: 67, img: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=150',
    tag: 'Obstacle Remover', desc: 'Heavy brass statue handcrafted by traditional artisans.',
    benefits: 'Removes work obstacles, increases wisdom, and brings auspicious vibes to the house entrance.',
    usage: 'Place on the Northeast corner of your temple or desk, never facing a bathroom wall.'
  },
  {
    id: 5, name: 'Natural Emerald Gemstone (Panna)', category: 'Gemstones', price: 6200, oldPrice: 9000,
    rating: 4.6, reviews: 104, img: 'https://images.unsplash.com/photo-1617038260897-41a1f14a8ca0?w=150',
    tag: 'Mercury Intellect', desc: 'Beautiful green 3.5 Ratti Brazilian emerald with excellent clarity.',
    benefits: 'Boosts speech skills, improves memory, aids calculation capability, and speeds up business growth.',
    usage: 'Wear on the little finger of the right hand on Wednesday morning after Mercury mantra chanting.'
  },
  {
    id: 6, name: 'Seven Chakra Crystal Healing Bracelet', category: 'Bracelets', price: 350, oldPrice: 600,
    rating: 4.7, reviews: 312, img: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=150',
    tag: 'Aura Balancer', desc: 'Elastic bracelet carrying beads of Amethyst, Lapis, Turquoise, Tiger eye.',
    benefits: 'Realigns the 7 energy centers (chakras), reduces stress, and increases general vitality.',
    usage: 'Wear on the left wrist during yoga, meditation, or daily commutes.'
  }
];

export default function Store({ walletBalance, onUpdateWallet, onAddTransaction }) {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [cart, setCart] = useState([]);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [cartOpen, setCartOpen] = useState(false);

  // Filters
  const filteredProducts = STORE_PRODUCTS.filter(p => {
    return selectedCategory === 'All' || p.category === selectedCategory;
  });

  const addToCart = (product) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item => item.id === product.id ? { ...item, qty: item.qty + 1 } : item);
      }
      return [...prev, { ...product, qty: 1 }];
    });
    alert(`${product.name} added to cart!`);
  };

  const updateQty = (id, newQty) => {
    if (newQty <= 0) {
      setCart(prev => prev.filter(item => item.id !== id));
      return;
    }
    setCart(prev => prev.map(item => item.id === id ? { ...item, qty: newQty } : item));
  };

  const getCartTotal = () => {
    return cart.reduce((acc, item) => acc + item.price * item.qty, 0);
  };

  const handleCheckout = () => {
    const total = getCartTotal();
    if (total <= 0) return;

    if (walletBalance < total) {
      alert(`Insufficient wallet balance. Total is ₹${total}, but your balance is only ₹${walletBalance.toFixed(2)}. Please top up your wallet.`);
      return;
    }

    // Deduct from wallet
    onUpdateWallet(prev => prev - total);
    
    // Log transaction
    onAddTransaction({
      id: Math.floor(Math.random() * 10000),
      date: new Date().toISOString().split('T')[0],
      type: 'purchase',
      desc: `AstroStore: Purchased ${cart.map(i => `${i.name} (x${i.qty})`).join(', ')}`,
      amount: -total
    });

    alert("Order Placed Successfully! ₹" + total + " deducted from your wallet. Your energized spiritual items will be shipped shortly.");
    setCart([]);
    setCartOpen(false);
  };

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            <h2 style={{ fontSize: '26px' }}>AstroStore</h2>
            <p style={{ color: 'var(--color-text-secondary)' }}>Energized gemstones, Vedic yantras, and ritual vastu protectors</p>
          </div>
          
          {/* Cart Button */}
          <button onClick={() => setCartOpen(true)} className="gold-btn" style={styles.cartBtn}>
            <ShoppingCart size={18} />
            <span>Cart ({cart.reduce((a,b)=>a+b.qty, 0)})</span>
          </button>
        </div>
      </div>

      {/* Category selector */}
      <div style={styles.categoriesRow} className="no-print">
        {['All', 'Gemstones', 'Rudraksha', 'Yantras', 'Idols', 'Bracelets'].map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            style={{
              ...styles.catBtn,
              backgroundColor: selectedCategory === cat ? 'var(--color-gold-primary)' : 'var(--bg-input)',
              color: selectedCategory === cat ? 'var(--bg-deep)' : 'var(--color-text-secondary)',
              border: '1px solid var(--color-gold-border)'
            }}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Grid of products */}
      <div className="grid-container">
        {filteredProducts.map(p => (
          <div key={p.id} className="cosmic-card" style={styles.productCard}>
            <div style={styles.imgContainer}>
              <img src={p.img} alt={p.name} style={styles.productImg} />
              <span style={styles.tagBadge}>{p.tag}</span>
            </div>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', padding: '12px 0 0' }}>
              <div style={styles.ratingRow}>
                <span className="rating-gold">{'★'.repeat(Math.floor(p.rating)) + (p.rating % 1 !== 0 ? '½' : '')}</span>
                <span style={styles.reviewsText}>({p.reviews} sold)</span>
              </div>
              <h3 style={styles.prodName} onClick={() => setSelectedProduct(p)}>{p.name}</h3>
              <p style={styles.prodDesc}>{p.desc}</p>
              
              <div style={styles.priceRow}>
                <div style={styles.priceCol}>
                  <span style={styles.currentPrice}>₹{p.price}</span>
                  <span style={styles.oldPrice}>₹{p.oldPrice}</span>
                </div>
                <span style={styles.recommendBadge}>Astrologer Recommended</span>
              </div>

              <div style={styles.actions}>
                <button onClick={() => addToCart(p)} className="gold-btn" style={{ flex: 1, fontSize: '12px', justifyContent: 'center' }}>
                  Add to Cart
                </button>
                <button onClick={() => setSelectedProduct(p)} className="gold-btn-outline" style={{ padding: '8px 10px' }}>
                  Details
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Product Details Dialog */}
      {selectedProduct && (
        <div style={styles.modalOverlay} onClick={() => setSelectedProduct(null)}>
          <div style={styles.modalContent} className="cosmic-card" onClick={e => e.stopPropagation()}>
            <span style={styles.modalClose} onClick={() => setSelectedProduct(null)}><X size={20} /></span>
            
            <div style={styles.modalGrid}>
              <img src={selectedProduct.img} alt={selectedProduct.name} style={styles.modalImg} />
              <div>
                <span style={styles.tagBadge}>{selectedProduct.tag}</span>
                <h3 style={{ fontSize: '20px', margin: '8px 0 4px', color: 'var(--color-text-primary)', fontWeight: 'bold' }}>{selectedProduct.name}</h3>
                <span style={styles.currentPrice}>₹{selectedProduct.price}</span>

                <div style={styles.detailSection}>
                  <h4 style={styles.detailHeader}>Vedic & Remedial Benefits</h4>
                  <p style={styles.detailText}>{selectedProduct.benefits}</p>
                </div>

                <div style={styles.detailSection}>
                  <h4 style={styles.detailHeader}>How to Wear / Use</h4>
                  <p style={styles.detailText}>{selectedProduct.usage}</p>
                </div>

                <button 
                  onClick={() => { addToCart(selectedProduct); setSelectedProduct(null); }} 
                  className="gold-btn" 
                  style={{ width: '100%', justifyContent: 'center', marginTop: '16px' }}
                >
                  Add to Cart & Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Shopping Cart Side drawer */}
      {cartOpen && (
        <div style={styles.drawerOverlay} onClick={() => setCartOpen(false)}>
          <div style={styles.drawer} className="cosmic-card" onClick={e => e.stopPropagation()}>
            <div style={styles.drawerHeader}>
              <h3 style={{ fontSize: '18px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                <ShoppingCart size={20} /> Your Shopping Cart
              </h3>
              <button onClick={() => setCartOpen(false)} style={styles.drawerClose}><X size={20} /></button>
            </div>

            <div style={styles.drawerItems}>
              {cart.map(item => (
                <div key={item.id} style={styles.cartItem}>
                  <img src={item.img} alt={item.name} style={styles.cartItemImg} />
                  <div style={{ flexGrow: 1 }}>
                    <h5 style={styles.cartItemName}>{item.name}</h5>
                    <span style={styles.cartItemPrice}>₹{item.price} each</span>
                    <div style={styles.qtyControls}>
                      <button onClick={() => updateQty(item.id, item.qty - 1)} style={styles.qtyBtn}>-</button>
                      <span style={{ fontSize: '13px' }}>{item.qty}</span>
                      <button onClick={() => updateQty(item.id, item.qty + 1)} style={styles.qtyBtn}>+</button>
                    </div>
                  </div>
                  <button onClick={() => updateQty(item.id, 0)} style={styles.deleteBtn}>
                    <Trash2 size={16} />
                  </button>
                </div>
              ))}

              {cart.length === 0 && (
                <div style={styles.emptyCart}>
                  <ShoppingCart size={32} style={{ color: 'var(--color-text-muted)', marginBottom: '8px' }} />
                  <p>Your cart is empty.</p>
                </div>
              )}
            </div>

            {cart.length > 0 && (
              <div style={styles.drawerFooter}>
                <div style={styles.cartSummaryRow}>
                  <span>Total Amount:</span>
                  <b>₹{getCartTotal()}</b>
                </div>
                <div style={styles.cartSummaryRow}>
                  <span>Payment Method:</span>
                  <span style={{ color: 'var(--color-gold-primary)' }}>Simulated Wallet</span>
                </div>
                <div style={styles.walletCheckRow}>
                  <span>Your Wallet Balance:</span>
                  <b style={{ color: walletBalance >= getCartTotal() ? 'var(--status-online)' : 'var(--status-busy)' }}>
                    ₹{walletBalance.toFixed(2)}
                  </b>
                </div>

                <button onClick={handleCheckout} className="gold-btn" style={{ width: '100%', justifyContent: 'center', marginTop: '16px' }}>
                  Checkout & Place Order
                </button>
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
  cartBtn: {
    padding: '8px 16px',
    fontSize: '13px',
  },
  categoriesRow: {
    display: 'flex',
    gap: '10px',
    flexWrap: 'wrap',
  },
  catBtn: {
    padding: '6px 14px',
    border: '1px solid var(--color-gold-border)',
    backgroundColor: 'var(--bg-input)',
    color: 'var(--color-text-primary)',
    borderRadius: '0px',
    cursor: 'pointer',
    fontSize: '13px',
    fontWeight: 'bold',
    fontFamily: 'var(--font-heading)',
    transition: 'var(--transition-smooth)',
  },
  productCard: {
    display: 'flex',
    flexDirection: 'column',
    padding: '16px',
  },
  imgContainer: {
    position: 'relative',
    width: '100%',
    height: '140px',
    backgroundColor: 'var(--bg-input)',
    borderRadius: '0px',
    border: '1px solid var(--color-gold-border)',
    overflow: 'hidden',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  productImg: {
    maxHeight: '100%',
    maxWidth: '100%',
    objectFit: 'contain',
  },
  tagBadge: {
    position: 'absolute',
    top: '8px',
    left: '8px',
    backgroundColor: 'var(--color-orange-accent)',
    color: '#fff',
    fontSize: '9px',
    fontFamily: 'var(--font-mono)',
    fontWeight: 'bold',
    padding: '2px 6px',
    borderRadius: '0px',
  },
  ratingRow: {
    display: 'flex',
    alignItems: 'center',
    gap: '6px',
  },
  reviewsText: {
    fontSize: '11px',
    fontFamily: 'var(--font-mono)',
    color: 'var(--color-text-muted)',
  },
  prodName: {
    fontSize: '16px',
    color: 'var(--color-text-primary)',
    fontWeight: 'bold',
    cursor: 'pointer',
  },
  prodDesc: {
    fontSize: '13px',
    color: 'var(--color-text-secondary)',
    lineHeight: '1.4',
    height: '36px',
    overflow: 'hidden',
    textOverflow: 'ellipsis',
    display: '-webkit-box',
    WebkitLineClamp: 2,
    WebkitBoxOrient: 'vertical',
  },
  priceRow: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: '6px',
    borderTop: '1px solid var(--color-gold-border)',
    paddingTop: '8px',
  },
  priceCol: {
    display: 'flex',
    alignItems: 'baseline',
    gap: '6px',
  },
  currentPrice: {
    fontSize: '18px',
    fontWeight: 'bold',
    fontFamily: 'var(--font-mono)',
    color: 'var(--color-orange-accent)',
  },
  oldPrice: {
    fontSize: '12px',
    fontFamily: 'var(--font-mono)',
    color: 'var(--color-text-muted)',
    textDecoration: 'line-through',
  },
  recommendBadge: {
    fontSize: '9px',
    fontFamily: 'var(--font-mono)',
    color: 'var(--status-online)',
    backgroundColor: 'rgba(59, 126, 79, 0.08)',
    border: '1px solid rgba(59, 126, 79, 0.2)',
    padding: '2px 4px',
    borderRadius: '0px',
    fontWeight: 600,
  },
  actions: {
    display: 'flex',
    gap: '8px',
    marginTop: '10px',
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
    width: '90%',
    maxWidth: '560px',
    padding: '24px',
    position: 'relative',
    borderRadius: '0px',
    backgroundColor: '#fff',
    border: '1px solid var(--color-text-primary)',
    boxShadow: '8px 8px 0px rgba(43, 41, 37, 0.1)',
  },
  modalClose: {
    position: 'absolute',
    top: '15px',
    right: '15px',
    cursor: 'pointer',
    color: 'var(--color-text-muted)',
  },
  modalGrid: {
    display: 'grid',
    gridTemplateColumns: '150px 1fr',
    gap: '20px',
    marginTop: '10px',
  },
  modalImg: {
    width: '100%',
    height: 'auto',
    borderRadius: '0px',
    backgroundColor: 'var(--bg-input)',
    border: '1px solid var(--color-gold-border)',
  },
  detailSection: {
    marginTop: '12px',
  },
  detailHeader: {
    fontSize: '12px',
    color: 'var(--color-gold-primary)',
    fontFamily: 'var(--font-heading)',
    marginBottom: '4px',
  },
  detailText: {
    fontSize: '12px',
    color: 'var(--color-text-secondary)',
    lineHeight: '1.4',
  },
  drawerOverlay: {
    position: 'fixed',
    inset: 0,
    backgroundColor: 'rgba(43, 41, 37, 0.45)',
    backdropFilter: 'blur(2px)',
    zIndex: 9999,
    display: 'flex',
    justifyContent: 'flex-end',
  },
  drawer: {
    width: '360px',
    height: '100%',
    backgroundColor: 'var(--bg-deep)',
    borderRadius: 0,
    borderLeft: '1px solid var(--color-text-primary)',
    borderTop: 'none',
    borderBottom: 'none',
    display: 'flex',
    flexDirection: 'column',
    padding: '20px',
  },
  drawerHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderBottom: '1px solid var(--color-gold-border)',
    paddingBottom: '14px',
  },
  drawerClose: {
    background: 'none',
    border: 'none',
    color: 'var(--color-text-muted)',
    cursor: 'pointer',
  },
  drawerItems: {
    flexGrow: 1,
    overflowY: 'auto',
    padding: '16px 0',
    display: 'flex',
    flexDirection: 'column',
    gap: '16px',
  },
  cartItem: {
    display: 'flex',
    gap: '12px',
    backgroundColor: 'var(--bg-input)',
    border: '1px solid var(--color-gold-border)',
    padding: '10px',
    borderRadius: '0px',
    alignItems: 'center',
  },
  cartItemImg: {
    width: '50px',
    height: '50px',
    objectFit: 'cover',
    borderRadius: '0px',
    border: '1px solid var(--color-gold-border)',
    backgroundColor: 'var(--bg-card)',
  },
  cartItemName: {
    fontSize: '14px',
    color: 'var(--color-text-primary)',
    marginBottom: '2px',
  },
  cartItemPrice: {
    fontSize: '13px',
    fontFamily: 'var(--font-mono)',
    color: 'var(--color-orange-accent)',
    display: 'block',
    marginBottom: '6px',
  },
  qtyControls: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
  },
  qtyBtn: {
    width: '20px',
    height: '20px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'var(--bg-space)',
    border: '1px solid var(--color-gold-border)',
    color: 'var(--color-text-primary)',
    borderRadius: '0px',
    cursor: 'pointer',
  },
  deleteBtn: {
    background: 'none',
    border: 'none',
    color: 'var(--color-text-muted)',
    cursor: 'pointer',
    padding: '6px',
  },
  emptyCart: {
    textAlign: 'center',
    padding: '40px 0',
    color: 'var(--color-text-muted)',
  },
  drawerFooter: {
    borderTop: '1px solid var(--color-gold-border)',
    paddingTop: '16px',
    display: 'flex',
    flexDirection: 'column',
    gap: '8px',
  },
  cartSummaryRow: {
    display: 'flex',
    justifyContent: 'space-between',
    fontSize: '14px',
  },
  walletCheckRow: {
    display: 'flex',
    justifyContent: 'space-between',
    fontSize: '12px',
    fontFamily: 'var(--font-mono)',
    backgroundColor: 'var(--bg-input)',
    border: '1px solid var(--color-gold-border)',
    padding: '8px 12px',
    borderRadius: '0px',
    marginTop: '6px',
  }
};
