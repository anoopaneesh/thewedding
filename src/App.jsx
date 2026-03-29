import React from 'react';
import Hero from './components/Hero';
import Countdown from './components/Countdown';
import OurStory from './components/OurStory';
import Venue from './components/Venue';
import GuestBook from './components/GuestBook';
import { MapPin } from 'lucide-react';
import './index.css';
import './App.css';

function App() {
  const scrollToVenue = () => {
    document.getElementById('venue-section').scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="App">
      <Hero />
      <Countdown />
      <OurStory />
      <div id="venue-section">
        <Venue />
      </div>
      <GuestBook />
      
      {/* Mobile Sticky Location Button */}
      <button className="mobile-sticky-btn" onClick={scrollToVenue} aria-label="Scroll to Venue">
        <MapPin size={20} />
        <span>Location</span>
      </button>
    </div>
  );
}

export default App;
