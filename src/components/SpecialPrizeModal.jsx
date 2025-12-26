import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, CheckCircle, Gift } from 'lucide-react';
import './SpecialPrizeModal.css';

const SpecialPrizeModal = ({ prize, onClose }) => {
  if (!prize) return null;

  return (
    <AnimatePresence>
      <div className="special-prize-modal-overlay" onClick={onClose}>
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.9 }}
          onClick={(e) => e.stopPropagation()}
          className="special-prize-modal-content glass-card"
        >
          <button className="modal-close-btn" onClick={onClose}>
            <X size={24} />
          </button>

          <div className="special-prize-modal-header">
            <div className="special-prize-icon-large">
              {React.cloneElement(prize.icon, { size: 48 })}
            </div>
            <h2>{prize.title}</h2>
          </div>

          <div className="special-prize-modal-body">
            <p className="special-prize-description">{prize.description}</p>

            <div className="prize-detail-section">
              <div className="prize-section-header">
                <CheckCircle className="icon" size={20} />
                <h3>Judging Criteria</h3>
              </div>
              <ul className="prize-detail-list">
                {prize.criteria.map((item, index) => (
                  <li key={index}>{item}</li>
                ))}
              </ul>
            </div>

            <div className="prize-detail-section">
              <div className="prize-section-header">
                <Gift className="icon" size={20} />
                <h3>Reward</h3>
              </div>
              <div className="prize-value">
                {prize.reward}
              </div>
            </div>

            <button className="btn-primary" style={{ width: '100%' }} onClick={onClose}>
              Awesome!
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};

export default SpecialPrizeModal;
