import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import './Hero.css';

const Hero = () => {
  const { scrollY } = useScroll();
  const yBackground = useTransform(scrollY, [0, 1000], [0, 400]);
  const yContent = useTransform(scrollY, [0, 600], [0, 150]);
  const opacityContent = useTransform(scrollY, [0, 400], [1, 0]);

  return (
    <section className="hero">
      <motion.div 
        className="hero-background"
        style={{ y: yBackground }}
      ></motion.div>
      <motion.div 
        className="hero-content"
        style={{ y: yContent, opacity: opacityContent }}
        initial={{ opacity: 0, scale: 0.95, y: 40 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 1.2, ease: "easeOut" }}
      >
        <motion.span 
          className="hero-subtitle text-sage"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          We're getting married
        </motion.span>
        <motion.h1 
          className="hero-title text-gold"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
        >
          Abhishek & Kajal
        </motion.h1>
        <motion.p 
          className="hero-date"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.0 }}
        >
          May 08, 2026 &bull; Guruvayoor Temple
        </motion.p>
      </motion.div>
    </section>
  );
};

export default Hero;
