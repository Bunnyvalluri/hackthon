import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Lightbulb, Code2, Cpu } from 'lucide-react';
import './TrackModal.css';

const TrackModal = ({ track, onClose }) => {
  if (!track) return null;

  return (
    <AnimatePresence>
      <div className="track-modal-overlay" onClick={onClose}>
        <motion.div
          initial={{ opacity: 0, y: 50, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          onClick={(e) => e.stopPropagation()}
          className="track-modal-content glass-card"
        >
          <button className="close-btn" onClick={onClose}>
            <X size={24} />
          </button>

          <div className="track-modal-header">
            <img src={track.img} alt={track.title} className="track-modal-image" />
            <div className="track-modal-title-overlay">
              <h2>{track.title}</h2>
            </div>
          </div>

          <div className="track-modal-body">
            <p className="track-description">{track.desc}</p>

            <div className="track-details-grid">
              <div className="detail-section">
                <div className="section-header">
                  <Lightbulb className="icon" size={20} />
                  <h3>Problem Statements</h3>
                </div>
                <ul className="detail-list">
                  {track.problemStatements?.map((item, index) => (
                    <li key={index}>{item}</li>
                  )) || <li>Challenge details coming soon!</li>}
                </ul>
              </div>

              <div className="detail-section">
                <div className="section-header">
                  <Cpu className="icon" size={20} />
                  <h3>Tech Stack</h3>
                </div>
                <div className="tags-container">
                  {track.techStack?.map((tech, index) => (
                    <span key={index} className="tech-tag">{tech}</span>
                  )) || <span>Open Tech Stack</span>}
                </div>
              </div>
            </div>

            <div className="modal-actions">
              <button className="btn-primary" onClick={onClose}>Got it</button>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};

export default TrackModal;
