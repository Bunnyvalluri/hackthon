import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Target, Users, Zap, Award, Globe, Rocket, Code, Laptop, ArrowRight } from 'lucide-react';
import VisionModal from './VisionModal';
import './About.css';

const features = [
  {
    icon: <Target size={28} />,
    title: "Real-World Problems",
    desc: "Tackle challenges sourced directly from industry leaders in FinTech, HealthTech, and Sustainability.",
    color: "var(--accent-cyan)"
  },
  {
    icon: <Users size={28} />,
    title: "Expert Mentorship",
    desc: "1:1 guidance from senior engineers at top tech companies throughout the 36-hour sprint.",
    color: "var(--accent-purple)"
  },
  {
    icon: <Rocket size={28} />,
    title: "Launchpad",
    desc: "Top teams get incubation support and direct referrals for internships and full-time roles.",
    color: "var(--accent-green)"
  }
];

const stats = [
  { number: "36", label: "Hours of Building" },
  { number: "₹1L+", label: "Prize Pool" },
  { number: "500+", label: "Developers" },
  { number: "20+", label: "Industry Partners" }
];

const About = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <section id="about" className="about-section">
      <div className="container">

        <div className="about-header">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="section-title"
          >
            Why Build at <span className="highlight-text-about">CODESTORM?</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="about-subtitle"
          >
            More than just a hackathon. It's a crucible for innovation, designed to push your skills to the limit.
          </motion.p>
        </div>

        <div className="about-grid">
          <motion.div
            className="about-main-card glass-card interactive-card"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            onClick={() => setIsModalOpen(true)}
          >
            <div className="card-badge">The Vision</div>
            <h3>Bridging Theory & Practice</h3>
            <p className="card-summary">
              CODESTORM 2026 creates a high-energy environment where <span className="text-highlight">academic knowledge meets industrial reality</span>.
              We don't just want you to write code; we want you to build <strong>solutions</strong>.
            </p>

            <div className="read-more-link">
              Read Our Full Vision <ArrowRight size={16} />
            </div>

            <div className="tech-stack-preview">
              <div className="stack-icon"><Code size={20} /></div>
              <div className="stack-icon"><Laptop size={20} /></div>
              <div className="stack-icon"><Zap size={20} /></div>
              <div className="stack-line"></div>
            </div>
          </motion.div>

          <div className="features-column">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="feature-card-modern glass-card"
                whileHover={{ translateY: -5 }}
              >
                <div className="feature-icon-wrapper" style={{ color: feature.color, borderColor: feature.color }}>
                  {feature.icon}
                </div>
                <div className="feature-content">
                  <h4>{feature.title}</h4>
                  <p>{feature.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        <motion.div
          className="stats-container"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          {stats.map((stat, index) => (
            <div key={index} className="stat-box">
              <div className="stat-number">{stat.number}</div>
              <div className="stat-label">{stat.label}</div>
            </div>
          ))}
        </motion.div>
      </div>

      <VisionModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </section>
  );
};

export default About;
