import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Eye, Target, Zap } from 'lucide-react';
import './VisionModal.css';

const VisionModal = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="vision-modal-overlay" onClick={onClose}>
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 30 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 30 }}
          onClick={(e) => e.stopPropagation()}
          className="vision-modal-content glass-card"
        >
          <button className="modal-close-btn" onClick={onClose}>
            <X size={24} />
          </button>

          <div className="vision-modal-header">
            <div className="vision-icon-large">
              <Eye size={40} />
            </div>
            <h2>The Vision</h2>
            <p className="subtitle" style={{ marginTop: '0.5rem', color: 'var(--text-secondary)' }}>
              Bridging Theory & Practice
            </p>
          </div>

          <div className="vision-modal-body">
            <div className="vision-text">
              <p>
                CODESTORM 2026 creates a high-energy environment where <span style={{ color: 'var(--accent-cyan)' }}>academic knowledge meets industrial reality</span>.
                We don't just want you to write code; we want you to build <strong>solutions</strong>.
              </p>
              <br />
              <p>
                Whether you're into <strong>AI</strong>, <strong>Blockchain</strong>, or <strong>IoT</strong>, this is your platform to showcase your talent to the world's leading tech companies.
                Move beyond the classroom and step into the arena of real-world innovation.
              </p>
            </div>

            <div className="vision-highlight-box">
              <Target size={32} color="var(--accent-purple)" style={{ flexShrink: 0 }} />
              <div>
                <h4 style={{ margin: '0 0 0.5rem', color: 'var(--text-primary)' }}>Our Mission</h4>
                <p style={{ margin: 0, fontSize: '0.95rem', color: 'var(--text-secondary)' }}>
                  To empower the next generation of developers to solve tomorrow's problems today.
                </p>
              </div>
            </div>

            <div className="vision-tags">
              <span className="vision-tag">Innovation</span>
              <span className="vision-tag">Collaboration</span>
              <span className="vision-tag">Excellence</span>
              <span className="vision-tag">Impact</span>
            </div>

            <button className="btn-primary" style={{ width: '100%', marginTop: '2rem' }} onClick={onClose}>
              Ready to Build?
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};

export default VisionModal;
