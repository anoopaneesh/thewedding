import React from 'react';
import { motion } from 'framer-motion';
import './OurStory.css';

const OurStory = () => {
  const events = [
    {
      year: '2019',
      title: 'Classroom to Forever',
      description: 'It all started at NSS College of Engineering, Palakkad. Between debugging code and late-night assignments, two computer science students discovered a connection that compiled perfectly.',
    },
    {
      year: '2022',
      title: 'Graduation & Growth',
      description: 'Leaving the college campus, we stepped into the professional world together. Distance and varying time zones only strengthened the algorithm of our love.',
    },
    {
      year: '2025',
      title: 'The Proposal',
      description: 'Under a sky full of stars, amidst the gentle backwaters of Kerala, a surprise question was asked. The answer was a resounding "Yes! <span className="hello"></span>"',
    }
  ];

  return (
    <section className="story-section section-padding">
      <div className="binary-watermark" aria-hidden="true">
        01001110 01010011 01010011 00100000 01000011 01010011 01000101<br/>
        01101100 01101111 01110110 01100101 00100000 01101001 01110011<br/>
        01110000 01110101 01110010 01100101 00100000 01110011 01101111 01110101 01101100 01110011<br/>
        01000001 01100010 01101000 01101001 01110011 01101000 01100101 01101011<br/>
        01001011 01100001 01101010 01100001 01101100
      </div>
      
      <div className="container">
        <motion.div 
          className="text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
        >
          <span className="subtitle text-sage">Two Pure Souls</span>
          <h2>Our Story</h2>
          <p className="story-intro">Soulmates made for each other, perfectly compiled.</p>
        </motion.div>

        <div className="timeline">
          {events.map((event, index) => (
            <motion.div 
              key={index} 
              className={`timeline-item ${index % 2 === 0 ? 'left' : 'right'}`}
              initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.7, delay: 0.2 }}
            >
              <div className="timeline-content">
                <span className="timeline-year text-gold">{event.year}</span>
                <h3 className="timeline-title">{event.title}</h3>
                <p>{event.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default OurStory;
