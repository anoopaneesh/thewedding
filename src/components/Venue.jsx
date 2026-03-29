import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Navigation } from 'lucide-react';
import './Venue.css';

const Venue = () => {
  return (
    <section className="venue-section section-padding">
      <div className="container">
        <div className="venue-grid">
          <motion.div 
            className="venue-info"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <span className="subtitle text-sage">Join Us At</span>
            <h2>The Venue</h2>
            <div className="venue-details">
              <h3>Guruvayoor Temple</h3>
              <p>Guruvayur Devaswom, East Nada<br/>Guruvayur, Kerala 680101<br/>India</p>
            </div>
            
            <div className="venue-time">
              <MapPin className="icon text-gold" size={24} />
              <div>
                <strong>Muhurtham</strong>
                <p>10:00 AM - 11:30 AM</p>
              </div>
            </div>

            <a 
              href="https://maps.google.com/?q=Guruvayoor+Temple" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="btn btn-primary"
            >
              <Navigation size={18} className="btn-icon" />
              Get Directions
            </a>
          </motion.div>

          <motion.div 
            className="venue-map"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            {/* Google Maps Embed Placeholder - using a styled div to represent the map frame */}
            <div className="map-placeholder">
              <iframe 
                title="Guruvayoor Temple Map"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15689.435742468535!2d76.03154884260383!3d10.597652399999998!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ba7947ecc568ed1%3A0xe853b0bc89be1f60!2sGuruvayur%20Temple!5e0!3m2!1sen!2sin!4v1714574928374!5m2!1sen!2sin" 
                width="100%" 
                height="100%" 
                style={{ border: 0 }} 
                allowFullScreen="" 
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Venue;
