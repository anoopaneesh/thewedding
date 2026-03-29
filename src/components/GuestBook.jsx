import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Send } from 'lucide-react';
import './GuestBook.css';

const GuestBook = () => {
  const [formData, setFormData] = useState({ name: '', message: '' });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    // Simulate submission
    setTimeout(() => {
      setIsSubmitted(true);
      setFormData({ name: '', message: '' });
    }, 500);
  };

  return (
    <section className="guestbook-section section-padding">
      <div className="container">
        <motion.div 
          className="guestbook-container text-center"
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <span className="subtitle text-cream" style={{ color: "var(--color-cream)" }}>Wishes & Love</span>
          <h2 className="text-gold">Leave a Blessing</h2>
          
          {isSubmitted ? (
            <motion.div 
              className="success-message"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <h3>Thank You!</h3>
              <p>Your blessing means the world to us.</p>
              <button className="btn btn-outline mt-sm" onClick={() => setIsSubmitted(false)}>
                Leave another message
              </button>
            </motion.div>
          ) : (
            <form className="guestbook-form" onSubmit={handleSubmit}>
              <div className="form-group">
                <input 
                  type="text" 
                  id="name"
                  placeholder="Your Name"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                />
                <label htmlFor="name">Your Name</label>
              </div>
              
              <div className="form-group">
                <textarea 
                  id="message"
                  placeholder="Your Message..."
                  required
                  rows="4"
                  value={formData.message}
                  onChange={(e) => setFormData({...formData, message: e.target.value})}
                ></textarea>
                <label htmlFor="message">Your Message</label>
              </div>

              <button type="submit" className="btn btn-glow">
                <span>Send Blessing</span>
                <Send size={16} />
              </button>
            </form>
          )}
        </motion.div>
      </div>
    </section>
  );
};

export default GuestBook;
