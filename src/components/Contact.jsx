import React, { useState } from 'react';
import { Phone, MapPin, Globe, Mail, Github, Code, Terminal, ExternalLink, Copy, Check } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import './Contact.css';

const Contact = () => {
  const [copied, setCopied] = useState(false);

  const handleCopyAddress = () => {
    navigator.clipboard.writeText("Maisammaguda (V), Kompally - 500100, Hyderabad");
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const openMap = () => {
    window.open("https://www.google.com/maps/search/?api=1&query=Narsimha+Reddy+Engineering+College+Hyderabad", "_blank");
  };

  return (
    <footer id="contact" className="contact-section">
      <div className="container">
        <h2 className="section-title">Contact & Support</h2>

        <div className="contact-grid">
          <div className="contact-col">
            <h3>Faculty Coordinators</h3>
            <div className="contact-card glass-card">
              <div className="person">
                <h4>Mrs. D. Nikhitha Reddy</h4>
                <a href="tel:+918125207382" className="contact-link"><Phone size={16} /> 81252 07382</a>
              </div>
              <div className="person">
                <h4>Mr. G. Praveen Kumar</h4>
                <a href="tel:+919959732146" className="contact-link"><Phone size={16} /> 99597 32146</a>
              </div>
            </div>
          </div>

          <div className="contact-col">
            <h3>Student Coordinators</h3>
            <div className="contact-card glass-card">
              <div className="person">
                <h4>Ms. Manepally Archana</h4>
                <a href="tel:+918309734530" className="contact-link"><Phone size={16} /> 83097 34530</a>
              </div>
              <div className="person">
                <h4>Mr. Tulasitilak</h4>
                <a href="tel:+917780554004" className="contact-link"><Phone size={16} /> 77805 54004</a>
              </div>
            </div>
          </div>

          <div className="contact-col">
            <h3>Location & Official Links</h3>
            <div className="contact-card glass-card">
              <motion.div
                className="info-item interactive"
                whileHover={{ scale: 1.02, x: 5 }}
                whileTap={{ scale: 0.98 }}
              >
                <div className="info-content" onClick={openMap} title="Open in Google Maps">
                  <MapPin size={24} className="icon map-icon" />
                  <div>
                    <p className="label">Event Venue</p>
                    <p className="value">Narsimha Reddy Engineering College</p>
                    <p className="sub-value">Maisammaguda (V), Kompally - 500100</p>
                  </div>
                </div>
                <button className="action-btn" onClick={handleCopyAddress} title="Copy Address">
                  {copied ? <Check size={18} color="var(--accent-green)" /> : <Copy size={18} />}
                </button>
              </motion.div>

              <motion.div
                className="info-item interactive"
                whileHover={{ scale: 1.02, x: 5 }}
                whileTap={{ scale: 0.98 }}
              >
                <a href="https://www.nrcmec.org/" target="_blank" rel="noopener noreferrer" className="info-content">
                  <Globe size={24} className="icon globe-icon" />
                  <div>
                    <p className="label">Official Website</p>
                    <p className="value link">www.nrcmec.org</p>
                  </div>
                </a>
                <a href="https://www.nrcmec.org/" target="_blank" rel="noopener noreferrer" className="action-btn">
                  <ExternalLink size={18} />
                </a>
              </motion.div>
            </div>
          </div>
        </div>

        <div className="partners-section">
          <h3>Technical Partners</h3>
          <div className="partner-logos">
            <motion.div whileHover={{ y: -5 }} className="partner"><Code size={32} /> CodeChef</motion.div>
            <motion.div whileHover={{ y: -5 }} className="partner"><Terminal size={32} /> HackerRank</motion.div>
            <motion.div whileHover={{ y: -5 }} className="partner"><Github size={32} /> GitHub</motion.div>
          </div>
        </div>

        <div className="footer-bottom">
          <p>&copy; 2026 CODESTORM. Narsimha Reddy Engineering College. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Contact;
