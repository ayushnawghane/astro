import React from 'react';
import Navbar from './components/Navbar';
import LandingPage from './components/LandingPage';
import LandingFooter from './components/LandingFooter';
import './App.css';

const ASTROLOGERS = [
  { id: 1, name: 'Dr. Radhakrishnan', specialty: ['Vedic', 'Palmistry'], languages: ['English', 'Hindi', 'Tamil'], experience: 15, rating: 4.9, reviews: 312, price: 40, status: 'online' },
  { id: 2, name: 'Meera Vyas', specialty: ['Tarot', 'Numerology'], languages: ['English', 'Hindi', 'Gujarati'], experience: 8, rating: 4.8, reviews: 198, price: 30, status: 'online' },
  { id: 3, name: 'Acharya Anupam', specialty: ['Vastu', 'Numerology'], languages: ['Hindi', 'Bengali'], experience: 12, rating: 4.7, reviews: 145, price: 35, status: 'busy' },
  { id: 4, name: 'Shastri Ji', specialty: ['Vedic', 'Remedies'], languages: ['English', 'Hindi', 'Sanskrit'], experience: 20, rating: 5.0, reviews: 489, price: 50, status: 'online' },
];

export default function App() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh', overflowX: 'hidden' }}>
      <Navbar />
      <main style={{ flex: 1, width: '100%' }}>
        <LandingPage astrologers={ASTROLOGERS} />
      </main>
      <LandingFooter />
    </div>
  );
}
