import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Users, Trophy, Zap, Send, CheckCircle, ChevronRight, User, Mail, Grid } from 'lucide-react';
import './JoinRevolution.css';

const stats = [
  { icon: <Users size={28} />, value: '500+', label: 'Participants' },
  { icon: <Trophy size={28} />, value: '₹5L+', label: 'Prize Pool' },
  { icon: <Zap size={28} />, value: '36', label: 'Hours' },
  { icon: <Sparkles size={28} />, value: '100+', label: 'Projects' }
];


const JoinRevolution = ({ onRegister }) => {
  return (
    <section className="join-revolution-section">
      <div className="revolution-bg">
        <div className="revolution-gradient"></div>
        <div className="grid-pattern"></div>
      </div>

      <div className="container revolution-content-wrapper centered-layout">
        <div className="revolution-text-column">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="centered-content"
          >
            <div className="revolution-badge">
              <Sparkles size={16} />
              <span>CODESTORM 2026</span>
            </div>

            <h2 className="revolution-title">
              Join the <span className="gradient-text">Revolution</span>
            </h2>

            <p className="revolution-subtitle">
              Be part of India's most innovative hackathon. Connect with brilliant minds,
              build groundbreaking solutions, and shape the future of technology.
            </p>

            <div className="stats-grid-compact">
              {stats.map((stat, index) => (
                <div key={index} className="stat-item-compact">
                  <div className="stat-icon-compact">{stat.icon}</div>
                  <div>
                    <div className="stat-value-compact">{stat.value}</div>
                    <div className="stat-label-compact">{stat.label}</div>
                  </div>
                </div>
              ))}
            </div>

            <div className="cta-note-wrapper">
              <p className="cta-note"><CheckCircle size={14} color="var(--accent-green)" /> Free for students</p>
              <p className="cta-note"><CheckCircle size={14} color="var(--accent-green)" /> Swag kits for all</p>
            </div>

            <motion.button
              className="btn-primary hero-btn-lg"
              style={{ marginTop: '2rem' }}
              onClick={onRegister}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Secure Your Spot <ChevronRight size={20} />
            </motion.button>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default JoinRevolution;
