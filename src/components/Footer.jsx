import React from 'react';
import { ShieldAlert, Compass } from 'lucide-react';

export default function Footer() {
  return (
    <footer style={footerStyles.footer}>
      <div style={footerStyles.container}>
        <div style={footerStyles.left}>
          <div style={footerStyles.brand}>
            <Compass size={20} style={{ color: 'var(--color-gold-primary)' }} />
            <span style={footerStyles.brandText}>AstroConnect</span>
          </div>
          <p style={footerStyles.desc}>
            Empowering your life path with authentic astrological consultations and detailed Vedic reports. Online 24/7.
          </p>
        </div>

        <div style={footerStyles.right}>
          <h4 style={footerStyles.header}>Astrologer Trust Guarantee</h4>
          <p style={footerStyles.trustDesc}>
            All experts pass a rigorous 3-stage screening: Credential Review, Blind Reading Audits, and a 30-Day Probation evaluation to ensure 100% accurate and empathetic guidance.
          </p>
        </div>
      </div>

      <div style={footerStyles.disclaimer}>
        <ShieldAlert size={14} style={{ color: 'var(--color-orange-accent)' }} />
        <span>
          <b>Disclaimer:</b> Astrology consultations, predictions, horoscope forecasts, and matching reports are for entertainment and guidance purposes only. Financial, legal, health, or major life decisions should be verified with qualified professionals.
        </span>
      </div>

      <div style={footerStyles.bottom}>
        <span>© {new Date().getFullYear()} AstroConnect Inc. All rights reserved.</span>
        <span>Confidential — Internal Use Only</span>
      </div>
    </footer>
  );
}

const footerStyles = {
  footer: {
    backgroundColor: 'var(--bg-space)',
    borderTop: '1px solid var(--color-gold-border)',
    padding: '40px 32px 20px',
    marginTop: 'auto',
    position: 'relative',
    zIndex: 10,
  },
  container: {
    display: 'flex',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    gap: '30px',
    marginBottom: '30px',
    maxWidth: '1200px',
    margin: '0 auto 30px',
  },
  left: {
    flex: '1 1 350px',
  },
  brand: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    marginBottom: '12px',
  },
  brandText: {
    fontFamily: 'var(--font-heading)',
    fontSize: '18px',
    fontWeight: '700',
    color: 'var(--color-text-primary)',
    letterSpacing: '0.05em',
  },
  desc: {
    fontSize: '14px',
    color: 'var(--color-text-secondary)',
    lineHeight: '1.6',
    maxWidth: '450px',
  },
  right: {
    flex: '1 1 300px',
    backgroundColor: 'var(--color-gold-glow)',
    border: '1px dashed var(--color-gold-border)',
    borderRadius: '0px',
    padding: '16px 20px',
  },
  header: {
    fontSize: '14px',
    marginBottom: '8px',
    color: 'var(--color-gold-primary)',
  },
  trustDesc: {
    fontSize: '13px',
    color: 'var(--color-text-secondary)',
    lineHeight: '1.5',
  },
  disclaimer: {
    display: 'flex',
    alignItems: 'flex-start',
    gap: '8px',
    backgroundColor: 'var(--color-orange-glow)',
    border: '1px solid var(--color-orange-accent)',
    padding: '12px 16px',
    borderRadius: '0px',
    fontSize: '12px',
    color: 'var(--color-text-secondary)',
    lineHeight: '1.5',
    maxWidth: '1200px',
    margin: '0 auto 20px',
  },
  bottom: {
    display: 'flex',
    justifyContent: 'space-between',
    fontSize: '12px',
    color: 'var(--color-text-muted)',
    borderTop: '1px solid var(--color-gold-border)',
    paddingTop: '20px',
    maxWidth: '1200px',
    margin: '0 auto',
  }
};
