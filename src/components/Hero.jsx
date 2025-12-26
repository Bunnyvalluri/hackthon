import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, Clock, MapPin, ChevronRight, Terminal } from 'lucide-react';
import CodeBackground from './CodeBackground';
import './Hero.css';

const Hero = ({ onRegister }) => {
  return (
    <section className="hero">
      <div className="hero-bg">
        <div className="hero-glow"></div>
        <CodeBackground />
        <div className="grid-overlay"></div>
        <div className="vignette"></div>
      </div>

      <div className="container hero-content">
        <motion.div
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ type: "spring", stiffness: 100, damping: 20 }}
          className="hero-badge"
        >
          <span className="badge-icon">
            <Terminal size={14} />
          </span>
          <span className="badge-text">REGISTRATIONS OPEN FOR BATCH 2026</span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, scale: 0.8, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ type: "spring", stiffness: 100, damping: 20, delay: 0.1 }}
          className="hero-title"
        >
          <span className="glitch" data-text="CODESTORM">CODESTORM</span>
          <span className="gradient-text">2026</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ type: "spring", stiffness: 100, damping: 20, delay: 0.2 }}
          className="hero-subtitle"
        >
          Architect the future at India's premier <span className="highlight-term">36-hour hackathon</span>.
          Where innovative minds collide to build scalable solutions for real-world problems.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ type: "spring", stiffness: 100, damping: 20, delay: 0.3 }}
          className="hero-details"
        >
          <div className="detail-pill">
            <Calendar size={18} className="icon" />
            <span>Jan 31 - Feb 01</span>
          </div>
          <div className="detail-divider"></div>
          <div className="detail-pill">
            <Clock size={18} className="icon" />
            <span>36 Hours</span>
          </div>
          <div className="detail-divider"></div>
          <div className="detail-pill">
            <MapPin size={18} className="icon" />
            <span>Hyderabad</span>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ type: "spring", stiffness: 100, damping: 20, delay: 0.4 }}
          className="hero-actions"
        >
          <motion.button
            onClick={onRegister}
            className="btn-primary hero-btn-lg"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Register Now
          </motion.button>
          <motion.a
            href="#about"
            className="btn-secondary hero-btn-lg"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Learn More
          </motion.a>
        </motion.div>
      </div>

    </section>
  );
};

export default Hero;
