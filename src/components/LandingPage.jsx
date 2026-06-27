import React from 'react';
import HeroSection from './HeroSection';
import ServicesSection from './ServicesSection';
import AstrologersSection from './AstrologersSection';
import StatsSection from './StatsSection';

// Simple no-op for section anchors — nav is handled by href="#id" anchors in Navbar
const scrollTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });

export default function LandingPage({ astrologers }) {
  return (
    <div style={s.page}>
      {/* 1 ── Full-screen video hero */}
      <section id="hero">
        <HeroSection onConsult={() => scrollTo('astrologers')} onKundli={() => scrollTo('services')} />
      </section>

      {/* Inner constrained wrapper */}
      <div style={s.inner}>

        {/* 2 ── Services */}
        <section id="services">
          <ServicesSection />
        </section>

        {/* 3 ── Astrologers */}
        <section id="astrologers">
          <AstrologersSection astrologers={astrologers} />
        </section>

        {/* 4 ── Stats + Testimonials + CTA */}
        <section id="horoscope">
          <StatsSection />
        </section>

      </div>
    </div>
  );
}

const s = {
  page: {
    display: 'flex',
    flexDirection: 'column',
    width: '100%',
  },
  inner: {
    width: '100%',
    maxWidth: '1280px',
    margin: '0 auto',
    padding: '0 clamp(16px, 4vw, 56px)',
  },
};
